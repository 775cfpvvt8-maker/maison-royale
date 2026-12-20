var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var u=1e3,d=1001,f=1002,p=1003,m=1004,h=1005,g=1006,_=1007,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,ee=1021,M=1022,te=1023,N=1026,ne=1027,re=1028,ie=1029,ae=1030,oe=1031,se=1033,ce=33776,le=33777,P=33778,ue=33779,de=35840,fe=35841,F=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,I=37491,be=37808,xe=37809,Se=37810,Ce=37811,we=37812,Te=37813,Ee=37814,et=37815,tt=37816,nt=37817,rt=37818,it=37819,at=37820,L=37821,ot=36492,st=36494,ct=36495,R=36283,lt=36284,z=36285,ut=36286,dt=2300,ft=2301,pt=2302,mt=2303,ht=2400,gt=2401,_t=2402,vt=3200,yt=`srgb`,bt=`srgb-linear`,xt=`linear`,St=`srgb`,Ct=7680,wt=35044,Tt=2e3;function Et(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function en(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nn(){let e=tn(`canvas`);return e.style.display=`block`,e}var rn={};function an(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function on(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function sn(...e){let t=e.join(` `);t in rn||(rn[t]=!0,B(...e))}function cn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ln={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fn=1234567,pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+`-`+dn[t&255]+dn[t>>8&255]+`-`+dn[t>>16&15|64]+dn[t>>24&255]+`-`+dn[n&63|128]+dn[n>>8&255]+`-`+dn[n>>16&255]+dn[n>>24&255]+dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]).toLowerCase()}function gn(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t){return(e%t+t)%t}function vn(e,t,n){return(1-n)*e+n*t}function yn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function bn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function xn(e,t){if(t.constructor===Float32Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Sn(e,t){if(t.constructor===Float32Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Cn={DEG2RAD:pn,RAD2DEG:mn,generateUUID:hn,clamp:gn,euclideanModulo:_n,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:vn,damp:function(e,t,n,r){return vn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(_n(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(fn=e);let t=fn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*pn},radToDeg:function(e){return e*mn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:yn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Sn,denormalize:xn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(En.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(En.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tn.copy(this).projectOnVector(e),this.sub(Tn)}reflect(e){return this.sub(Tn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tn=new U,En=new wn,er=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return sn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(tr.makeScale(e,t)),this}rotate(e){return sn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(tr.makeRotation(-e)),this}translate(e,t){return sn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(tr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tr=new er,nr=new er().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rr=new er().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ir=function(){let e={enabled:!0,workingColorSpace:bt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=or(e.r),e.g=or(e.g),e.b=or(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:nr,fromXYZ:rr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:nr,fromXYZ:rr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),e}();function ar(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function or(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var sr,cr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=tn(`canvas`)),sr.width=e.width,sr.height=e.height;let t=sr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ar(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ar(t[e]/255)*255):t[e]=ar(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},lr=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(dr(r[t].image)):e.push(dr(r[t]))}else e=dr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function dr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?cr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var fr=0,pr=new U,mr=class e extends un{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=d,i=d,a=g,o=v,s=te,c=y,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=hn(),this.name=``,this.source=new ur(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new er,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pr).x}get height(){return this.source.getSize(pr).y}get depth(){return this.source.getSize(pr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u:e.x-=Math.floor(e.x);break;case d:e.x=e.x<0?0:1;break;case f:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case u:e.y-=Math.floor(e.y);break;case d:e.y=e.y<0?0:1;break;case f:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mr.DEFAULT_IMAGE=null,mr.DEFAULT_MAPPING=300,mr.DEFAULT_ANISOTROPY=1;var hr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this.w=gn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this.w=gn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gr=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new hr(0,0,e,t),this.scissorTest=!1,this.viewport=new hr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new mr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:g,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class extends gr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends mr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yr=class extends mr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},br=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),i=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cr,e,wr)}lookAt(e,t,n){let r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Tr.crossVectors(n,ei),Tr.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Tr.crossVectors(n,ei)),Tr.normalize(),Er.crossVectors(ei,Tr),r[0]=Tr.x,r[4]=Er.x,r[8]=ei.x,r[1]=Tr.y,r[5]=Er.y,r[9]=ei.y,r[2]=Tr.z,r[6]=Er.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=xr.set(r[0],r[1],r[2]).length(),o=xr.set(r[4],r[5],r[6]).length(),s=xr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Sr.copy(this);let c=1/a,l=1/o,u=1/s;return Sr.elements[0]*=c,Sr.elements[1]*=c,Sr.elements[2]*=c,Sr.elements[4]*=l,Sr.elements[5]*=l,Sr.elements[6]*=l,Sr.elements[8]*=u,Sr.elements[9]*=u,Sr.elements[10]*=u,t.setFromRotationMatrix(Sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new U,Sr=new br,Cr=new U(0,0,0),wr=new U(1,1,1),Tr=new U,Er=new U,ei=new U,ti=new br,ni=new wn,ri=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ti.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ti,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ni.setFromEuler(this),this.setFromQuaternion(ni,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER=`XYZ`;var ii=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ai=0,oi=new U,si=new wn,ci=new br,li=new U,ui=new U,di=new U,fi=new wn,pi=new U(1,0,0),mi=new U(0,1,0),hi=new U(0,0,1),gi={type:`added`},_i={type:`removed`},vi={type:`childadded`,child:null},yi={type:`childremoved`,child:null},bi=class e extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new ri,r=new wn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new br},normalMatrix:{value:new er}}),this.matrix=new br,this.matrixWorld=new br,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ii,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.multiply(si),this}rotateOnWorldAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.premultiply(si),this}rotateX(e){return this.rotateOnAxis(pi,e)}rotateY(e){return this.rotateOnAxis(mi,e)}rotateZ(e){return this.rotateOnAxis(hi,e)}translateOnAxis(e,t){return oi.copy(e).applyQuaternion(this.quaternion),this.position.add(oi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pi,e)}translateY(e){return this.translateOnAxis(mi,e)}translateZ(e){return this.translateOnAxis(hi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?li.copy(e):li.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ui,li,this.up):ci.lookAt(li,ui,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),si.setFromRotationMatrix(ci),this.quaternion.premultiply(si.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,e,di),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,fi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};bi.DEFAULT_UP=new U(0,1,0),bi.DEFAULT_MATRIX_AUTO_UPDATE=!0,bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=class extends bi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Si={type:`move`},Ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Si)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ti={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function ea(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ir.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ir.workingColorSpace){return this.r=e,this.g=t,this.b=n,ir.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ir.workingColorSpace){if(e=_n(e,1),t=gn(t,0,1),n=gn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ea(i,r,e+1/3),this.g=ea(i,r,e),this.b=ea(i,r,e-1/3)}return ir.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=wi[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ir.workingToColorSpace(ta.copy(this),e),Math.round(gn(ta.r*255,0,255))*65536+Math.round(gn(ta.g*255,0,255))*256+Math.round(gn(ta.b*255,0,255))}getHexString(e=yt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ir.workingColorSpace){ir.workingToColorSpace(ta.copy(this),t);let n=ta.r,r=ta.g,i=ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ir.workingColorSpace){return ir.workingToColorSpace(ta.copy(this),t),e.r=ta.r,e.g=ta.g,e.b=ta.b,e}getStyle(e=yt){ir.workingToColorSpace(ta.copy(this),e);let t=ta.r,n=ta.g,r=ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Ei);let n=vn(Ti.h,Ei.h,t),r=vn(Ti.s,Ei.s,t),i=vn(Ti.l,Ei.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ta=new W;W.NAMES=wi;var na=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ra=class extends bi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new U,ua=new U,da=new U,fa=new U,pa=new U,ma=new hr,ha=new hr,ga=new hr,_a=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ia.subVectors(e,t),r.cross(ia);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ia.subVectors(r,t),aa.subVectors(n,t),oa.subVectors(e,t);let a=ia.dot(ia),o=ia.dot(aa),s=ia.dot(oa),c=aa.dot(aa),l=aa.dot(oa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sa)!==null&&sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sa.x),s.addScaledVector(a,sa.y),s.addScaledVector(o,sa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ma.setScalar(0),ha.setScalar(0),ga.setScalar(0),ma.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ma,i.x),a.addScaledVector(ha,i.y),a.addScaledVector(ga,i.z),a}static isFrontFacing(e,t,n,r){return ia.subVectors(n,t),aa.subVectors(e,t),ia.cross(aa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ia.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),ia.cross(aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ca.subVectors(r,n),la.subVectors(i,n),da.subVectors(e,n);let s=ca.dot(da),c=la.dot(da);if(s<=0&&c<=0)return t.copy(n);fa.subVectors(e,r);let l=ca.dot(fa),u=la.dot(fa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ca,a);pa.subVectors(e,i);let f=ca.dot(pa),p=la.dot(pa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(la,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ua.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ua,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ca,a).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},va=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ba.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ba.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ba.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ba):ba.fromBufferAttribute(r,t),ba.applyMatrix4(e.matrixWorld),this.expandByPoint(ba);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ba),ba.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),no.subVectors(this.max,to),Sa.subVectors(e.a,to),Ca.subVectors(e.b,to),wa.subVectors(e.c,to),Ta.subVectors(Ca,Sa),Ea.subVectors(wa,Ca),eo.subVectors(Sa,wa);let t=[0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,0,-eo.z,eo.y,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,eo.z,0,-eo.x,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0,-eo.y,eo.x,0];return!ao(t,Sa,Ca,wa,no)||(t=[1,0,0,0,1,0,0,0,1],!ao(t,Sa,Ca,wa,no))?!1:(ro.crossVectors(Ta,Ea),t=[ro.x,ro.y,ro.z],ao(t,Sa,Ca,wa,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ba).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ba).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ya=[new U,new U,new U,new U,new U,new U,new U,new U],ba=new U,xa=new va,Sa=new U,Ca=new U,wa=new U,Ta=new U,Ea=new U,eo=new U,to=new U,no=new U,ro=new U,io=new U;function ao(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){io.fromArray(e,a);let o=i.x*Math.abs(io.x)+i.y*Math.abs(io.y)+i.z*Math.abs(io.z),s=t.dot(io),c=n.dot(io),l=r.dot(io);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var oo=new U,so=new H,co=0,lo=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:co++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wt,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=e===void 0?void 0:bn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix4(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyNormalMatrix(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.transformDirection(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.array):Math.round(e*t)}},uo=class extends lo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fo=class extends lo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},po=class extends lo{constructor(e,t,n){super(new Float32Array(e),t,n)}},mo=new va,ho=new U,go=new U,_o=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ho,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(go)),this.expandByPoint(ho.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vo=0,yo=new br,bo=new bi,xo=new U,So=new va,Co=new va,wo=new U,To=class e extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Et(e)?fo:uo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new er().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yo.makeRotationFromQuaternion(e),this.applyMatrix4(yo),this}rotateX(e){return yo.makeRotationX(e),this.applyMatrix4(yo),this}rotateY(e){return yo.makeRotationY(e),this.applyMatrix4(yo),this}rotateZ(e){return yo.makeRotationZ(e),this.applyMatrix4(yo),this}translate(e,t,n){return yo.makeTranslation(e,t,n),this.applyMatrix4(yo),this}scale(e,t,n){return yo.makeScale(e,t,n),this.applyMatrix4(yo),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new po(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,So.min),this.boundingBox.expandByPoint(wo),wo.addVectors(this.boundingBox.max,So.max),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(So.min),this.boundingBox.expandByPoint(So.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(So.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(So.min,Co.min),So.expandByPoint(wo),wo.addVectors(So.max,Co.max),So.expandByPoint(wo)):(So.expandByPoint(Co.min),So.expandByPoint(Co.max))}So.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wo.fromBufferAttribute(a,t),o&&(xo.fromBufferAttribute(e,t),wo.add(xo)),r=Math.max(r,n.distanceToSquared(wo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wo.fromBufferAttribute(e,t),wo.normalize(),e.setXYZ(t,wo.x,wo.y,wo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lo(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=wt,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function es(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=hn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ts=new U,ns=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:bn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix4(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyNormalMatrix(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.transformDirection(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){an(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new lo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){an(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.data.array):Math.round(e*t)}},rs=new U,is=new U,as=new er,os=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ct,this.stencilZFail=Ct,this.stencilZPass=Ct,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends cs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,ds=new U,fs=new U,ps=new U,ms=new H,hs=new H,gs=new br,_s=new U,vs=new U,ys=new U,bs=new H,xs=new H,Ss=new H,Cs=class extends bi{constructor(e=new ls){if(super(),this.isSprite=!0,this.type=`Sprite`,us===void 0){us=new To;let e=new Eo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);us.setIndex([0,1,2,0,2,3]),us.setAttribute(`position`,new ns(e,3,0,!1)),us.setAttribute(`uv`,new ns(e,2,3,!1))}this.geometry=us,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),fs.setFromMatrixScale(this.matrixWorld),gs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ws(_s.set(-.5,-.5,0),ps,a,fs,r,i),ws(vs.set(.5,-.5,0),ps,a,fs,r,i),ws(ys.set(.5,.5,0),ps,a,fs,r,i),bs.set(0,0),xs.set(1,0),Ss.set(1,1);let o=e.ray.intersectTriangle(_s,vs,ys,!1,ds);if(o===null&&(ws(vs.set(-.5,.5,0),ps,a,fs,r,i),xs.set(0,1),(o=e.ray.intersectTriangle(_s,ys,vs,!1,ds))===null))return;let s=e.ray.origin.distanceTo(ds);s<e.near||s>e.far||t.push({distance:s,point:ds.clone(),uv:_a.getInterpolation(ds,_s,vs,ys,bs,xs,Ss,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ws(e,t,n,r,i,a){ms.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?hs.copy(ms):(hs.x=a*ms.x-i*ms.y,hs.y=i*ms.x+a*ms.y),e.copy(t),e.x+=hs.x,e.y+=hs.y,e.applyMatrix4(gs)}var Ts=new U,Es=new U,ec=new U,tc=new U,nc=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Es.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(Es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ec),o=tc.dot(this.direction),s=-tc.dot(ec),c=tc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Es).addScaledVector(ec,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),r=Ts.dot(Ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,ce=ee-N*M,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=ne*(le*D+P*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rc=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ic=new br,ac=new nc,oc=new _o,sc=new U,cc=new U,lc=new U,uc=new U,dc=new U,fc=new U,pc=new U,mc=new U,G=class extends bi{constructor(e=new To,t=new rc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(dc.fromBufferAttribute(s,e),a?fc.addScaledVector(dc,r):fc.addScaledVector(dc.sub(t),r))}t.add(fc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(i),ac.copy(e.ray).recast(e.near),oc.containsPoint(ac.origin)===!1&&(ac.intersectSphere(oc,sc)===null||ac.origin.distanceToSquared(sc)>(e.far-e.near)**2)||(ic.copy(i).invert(),ac.copy(e.ray).applyMatrix4(ic),(n.boundingBox===null||ac.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ac)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mc.copy(s),mc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mc);return c<n.near||c>n.far?null:{distance:c,point:mc.clone(),object:e}}function gc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,cc),e.getVertexPosition(c,lc),e.getVertexPosition(l,uc);let u=hc(e,t,n,r,cc,lc,uc,pc);if(u){let e=new U;_a.getBarycoord(pc,cc,lc,uc,e),i&&(u.uv=_a.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=_a.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=_a.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};_a.getNormal(cc,lc,uc,t.normal),u.face=t,u.barycoord=e}return u}var _c=class extends mr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=p,l=p,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vc=class extends lo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yc=new br,bc=new br,xc=[],Sc=new va,Cc=new br,wc=new G,Tc=new _o,Ec=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new va),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Sc.copy(e.boundingBox).applyMatrix4(yc),this.boundingBox.union(Sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Tc.copy(e.boundingSphere).applyMatrix4(yc),this.boundingSphere.union(Tc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wc.geometry=this.geometry,wc.material=this.material,wc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(n),e.ray.intersectsSphere(Tc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yc),bc.multiplyMatrices(n,yc),wc.matrixWorld=bc,wc.raycast(e,xc);for(let e=0,n=xc.length;e<n;e++){let n=xc[e];n.instanceId=i,n.object=this,t.push(n)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(r*this.count),r,this.count,re,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},el=new _o,tl=new H(.5,.5),nl=new U,rl=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),el.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),el.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(el)}intersectsSprite(e){return el.center.set(0,0,0),el.radius=.7071067811865476+tl.distanceTo(e.center),el.applyMatrix4(e.matrixWorld),this.intersectsSphere(el)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},il=new br,al=class e{constructor(){this.coordinateSystem=Tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];il.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rl),n[e].setFromProjectionMatrix(il,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ol=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sl=new br,cl=new nc,ll=new _o,ul=new U,dl=class extends bi{constructor(e=new To,t=new ol){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),ll.radius+=i,e.ray.intersectsSphere(ll)===!1)return;sl.copy(r).invert(),cl.copy(e.ray).applyMatrix4(sl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ul.fromBufferAttribute(l,n),fl(ul,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ul.fromBufferAttribute(l,a),fl(ul,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fl(e,t,n,r,i,a,o){let s=cl.distanceSqToPoint(e);if(s<n){let n=new U;cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pl=class extends mr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends mr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hl=class extends mr{constructor(e,t,n=w,r,i,a,o=p,s=p,c,l=N,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gl=class extends hl{constructor(e,t=w,n=301,r,i,a=p,o=p,s,c=N){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_l=class extends mr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vl=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yl=class e extends To{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new po(o,3)),this.setAttribute(`normal`,new po(s,3)),this.setAttribute(`uv`,new po(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bl=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new po(a,3)),this.setAttribute(`normal`,new po(o,3)),this.setAttribute(`uv`,new po(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xl=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sl=class e extends xl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cl=class e extends To{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new po(i,3)),this.setAttribute(`normal`,new po(i.slice(),3)),this.setAttribute(`uv`,new po(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wl=class e extends Cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tl=class e extends To{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=gn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new po(a,3)),this.setAttribute(`uv`,new po(o,2)),this.setAttribute(`normal`,new po(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},El=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},eu=class e extends To{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new po(s,3)),this.setAttribute(`normal`,new po(c,3)),this.setAttribute(`uv`,new po(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},tu=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},nu=class e extends To{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ru(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(au(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(au(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function iu(e){let t={};for(let n=0;n<e.length;n++){let r=ru(e[n]);for(let e in r)t[e]=r[e]}return t}function au(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ou(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function su(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ir.workingColorSpace}var cu={clone:ru,merge:iu},lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,du=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lu,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ru(e.uniforms),this.uniformsGroups=ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new hr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new er().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new br().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fu=class extends du{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pu=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mu=class extends cs{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},hu=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gu=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _u(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bu=class extends yu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ht,endingEnd:ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xu=class extends yu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Su=class extends yu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cu=class extends yu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Eu(n,t,g,y,r);i[p]=wu(x,o,_,b,m)}return i}};function wu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Tu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Eu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Tu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ed=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_u(t,this.TimeBufferType),this.values=_u(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_u(e.times,Array),values:_u(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vu(e.settings)&&(n.settings={inTangents:_u(e.settings.inTangents,Array),outTangents:_u(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vu(this.settings)&&(td(this.settings.inTangents,e),td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vu(this.settings)&&(nd(this.settings.inTangents,e),nd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&en(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function td(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function nd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ed.prototype.ValueTypeName=``,ed.prototype.TimeBufferType=Float32Array,ed.prototype.ValueBufferType=Float32Array,ed.prototype.DefaultInterpolation=ft;var rd=class extends ed{constructor(e,t,n){super(e,t,n)}};rd.prototype.ValueTypeName=`bool`,rd.prototype.ValueBufferType=Array,rd.prototype.DefaultInterpolation=dt,rd.prototype.InterpolantFactoryMethodLinear=void 0,rd.prototype.InterpolantFactoryMethodSmooth=void 0;var id=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}};id.prototype.ValueTypeName=`color`;var ad=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}};ad.prototype.ValueTypeName=`number`;var od=class extends yu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)wn.slerpFlat(i,0,a,c-o,a,c,s);return i}},sd=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new od(this.times,this.values,this.getValueSize(),e)}};sd.prototype.ValueTypeName=`quaternion`,sd.prototype.InterpolantFactoryMethodSmooth=void 0;var cd=class extends ed{constructor(e,t,n){super(e,t,n)}};cd.prototype.ValueTypeName=`string`,cd.prototype.ValueBufferType=Array,cd.prototype.DefaultInterpolation=dt,cd.prototype.InterpolantFactoryMethodLinear=void 0,cd.prototype.InterpolantFactoryMethodSmooth=void 0;var ld=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}};ld.prototype.ValueTypeName=`vector`;var ud=class extends bi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},dd=class extends ud{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fd=new br,pd=new U,md=new U,hd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new br,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new hr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gd=new U,_d=new wn,vd=new U,yd=class extends bi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new br,this.projectionMatrix=new br,this.projectionMatrixInverse=new br,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gd,_d,vd),vd.x===1&&vd.y===1&&vd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gd,_d,vd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(gd,_d,vd),vd.x===1&&vd.y===1&&vd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gd,_d,vd.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bd=new U,xd=new H,Sd=new H,Cd=class extends yd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bd.x,bd.y).multiplyScalar(-e/bd.z),bd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bd.x,bd.y).multiplyScalar(-e/bd.z)}getViewSize(e,t){return this.getViewBounds(e,xd,Sd),t.subVectors(Sd,xd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wd=class extends hd{constructor(){super(new Cd(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Td=class extends ud{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.target=new bi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new wd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ed=class extends hd{constructor(){super(new Cd(90,1,.5,500)),this.isPointLightShadow=!0}},ef=class extends ud{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ed}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tf=class extends yd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nf=class extends hd{constructor(){super(new tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rf=class extends ud{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.target=new bi,this.shadow=new nf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},af=-90,of=1,sf=class extends bi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cd(af,of,e,t);r.layers=this.layers,this.add(r);let i=new Cd(af,of,e,t);i.layers=this.layers,this.add(i);let a=new Cd(af,of,e,t);a.layers=this.layers,this.add(a);let o=new Cd(af,of,e,t);o.layers=this.layers,this.add(o);let s=new Cd(af,of,e,t);s.layers=this.layers,this.add(s);let c=new Cd(af,of,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cf=class extends Cd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=uf.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function uf(){this._document.hidden===!1&&this.reset()}var df=RegExp(`[\\[\\]\\.:\\/]`,`g`),ff=`[^\\[\\]\\.:\\/]`,pf=`((?:WC+[\\/:])*)`.replace(`WC`,ff),mf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ff),hf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ff),gf=RegExp(`^`+pf+`([^\\[\\]:\\/]+)?`+mf+hf+`$`),_f=[`material`,`materials`,`bones`,`map`],vf=class{constructor(e,t,n){let r=n||yf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(df,``)}static parseTrackName(e){let t=gf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_f.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yf.Composite=vf,yf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yf.prototype.GetterByBindingType=[yf.prototype._getValue_direct,yf.prototype._getValue_array,yf.prototype._getValue_arrayElement,yf.prototype._getValue_toArray],yf.prototype.SetterByBindingTypeAndVersioning=[[yf.prototype._setValue_direct,yf.prototype._setValue_direct_setNeedsUpdate,yf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yf.prototype._setValue_array,yf.prototype._setValue_array_setNeedsUpdate,yf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yf.prototype._setValue_arrayElement,yf.prototype._setValue_arrayElement_setNeedsUpdate,yf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yf.prototype._setValue_fromArray,yf.prototype._setValue_fromArray_setNeedsUpdate,yf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function bf(e,t,n,r){let i=xf(r);switch(n){case ee:return e*t;case re:case ie:return e*t/i.components*i.byteLength;case ae:case oe:return e*t*2/i.components*i.byteLength;case M:return e*t*3/i.components*i.byteLength;case te:case se:return e*t*4/i.components*i.byteLength;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:case pe:return Math.max(e,16)*Math.max(t,8)/4;case de:case F:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case I:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case L:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ot:case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16;case R:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case z:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xf(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Sf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var wf={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new er},alphaMap:{value:null},alphaMapTransform:{value:new er},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new er}},envmap:{envMap:{value:null},envMapRotation:{value:new er},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new er}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new er}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new er},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new er},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new er},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new er}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new er}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new er}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new er},alphaTest:{value:0},uvTransform:{value:new er}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new er},alphaMap:{value:null},alphaMapTransform:{value:new er},alphaTest:{value:0}}},Tf={basic:{uniforms:iu([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:wf.meshbasic_vert,fragmentShader:wf.meshbasic_frag},lambert:{uniforms:iu([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:wf.meshlambert_vert,fragmentShader:wf.meshlambert_frag},phong:{uniforms:iu([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wf.meshphong_vert,fragmentShader:wf.meshphong_frag},standard:{uniforms:iu([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wf.meshphysical_vert,fragmentShader:wf.meshphysical_frag},toon:{uniforms:iu([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:wf.meshtoon_vert,fragmentShader:wf.meshtoon_frag},matcap:{uniforms:iu([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:wf.meshmatcap_vert,fragmentShader:wf.meshmatcap_frag},points:{uniforms:iu([K.points,K.fog]),vertexShader:wf.points_vert,fragmentShader:wf.points_frag},dashed:{uniforms:iu([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wf.linedashed_vert,fragmentShader:wf.linedashed_frag},depth:{uniforms:iu([K.common,K.displacementmap]),vertexShader:wf.depth_vert,fragmentShader:wf.depth_frag},normal:{uniforms:iu([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:wf.meshnormal_vert,fragmentShader:wf.meshnormal_frag},sprite:{uniforms:iu([K.sprite,K.fog]),vertexShader:wf.sprite_vert,fragmentShader:wf.sprite_frag},background:{uniforms:{uvTransform:{value:new er},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wf.background_vert,fragmentShader:wf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new er}},vertexShader:wf.backgroundCube_vert,fragmentShader:wf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wf.cube_vert,fragmentShader:wf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wf.equirect_vert,fragmentShader:wf.equirect_frag},distance:{uniforms:iu([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wf.distance_vert,fragmentShader:wf.distance_frag},shadow:{uniforms:iu([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:wf.shadow_vert,fragmentShader:wf.shadow_frag}};Tf.physical={uniforms:iu([Tf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new er},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new er},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new er},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new er},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new er},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new er},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new er},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new er},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new er},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new er},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new er},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new er},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new er}}]),vertexShader:wf.meshphysical_vert,fragmentShader:wf.meshphysical_frag};var Ef={r:0,b:0,g:0},ep=new br,tp=new er;tp.set(-1,0,0,0,1,0,0,0,1);function np(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Ef,su(e)),n.buffers.color.setClear(Ef.r,Ef.g,Ef.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new vl(1,1,1),new du({name:`BackgroundCubeMaterial`,uniforms:ru(Tf.backgroundCube.uniforms),vertexShader:Tf.backgroundCube.vertexShader,fragmentShader:Tf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ep.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tp),l.material.toneMapped=ir.getTransfer(i.colorSpace)!==St,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new El(2,2),new du({name:`BackgroundMaterial`,uniforms:ru(Tf.background.uniforms),vertexShader:Tf.background.vertexShader,fragmentShader:Tf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ir.getTransfer(i.colorSpace)!==St,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function rp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ip(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ap(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function op(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new er,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sp=class extends _r{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vl(5,5,5),i=new du({name:`CubemapFromEquirect`,uniforms:ru(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=g),new sf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cp=256,lp=3,up=20,dp=256,fp=16,pp=3,mp=new U,hp=new W,gp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sf(1,10,null),this._boxMesh=new G(new vl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hp));let h=new sf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cp,yn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_p(e,!1,!1),n=Math.log2(e)-lp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_p(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yp(),this._integrationMaterial=bp());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pp)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function _p(e,t,n){return new sp(e,{minFilter:v,generateMipmaps:t,type:E,colorSpace:bt,depthBuffer:n})}function vp(e,t,n){return new du({name:e,uniforms:t,vertexShader:wf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yp(){return vp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function bp(){return vp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function xp(){return vp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${up}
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
	`)}function Sp(){return vp(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cp(){return vp(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new sp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new gp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Tp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&sn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ep(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?fo:uo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function em(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function tm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function nm(e,t,n){let r=new WeakMap,i=new hr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new vr(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function rm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var im={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function am(e,t,n,r,i,a){let o=new _r(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new po([0,2,0,0,2,0],2));let d=new fu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new tf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new _r(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new _r(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hl(t,n),a===!0&&(l.format=ne,l.type=k)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ir.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=im[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var om=new mr,sm=new hl(1,1),cm=new gl(1),lm=new vr,um=new yr,dm=new pl,fm=[],pm=[],mm=new Float32Array(16),hm=new Float32Array(9),gm=new Float32Array(4);function _m(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fm[i];if(a===void 0&&(a=new Float32Array(i),fm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ym(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bm(e,t){let n=pm[t];n===void 0&&(n=new Int32Array(t),pm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vm(n,t))return;e.uniform2fv(this.addr,t),ym(n,t)}}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vm(n,t))return;e.uniform3fv(this.addr,t),ym(n,t)}}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vm(n,t))return;e.uniform4fv(this.addr,t),ym(n,t)}}function Tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ym(n,t)}else{if(vm(n,r))return;gm.set(r),e.uniformMatrix2fv(this.addr,!1,gm),ym(n,r)}}function Em(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ym(n,t)}else{if(vm(n,r))return;hm.set(r),e.uniformMatrix3fv(this.addr,!1,hm),ym(n,r)}}function eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ym(n,t)}else{if(vm(n,r))return;mm.set(r),e.uniformMatrix4fv(this.addr,!1,mm),ym(n,r)}}function th(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vm(n,t))return;e.uniform2iv(this.addr,t),ym(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vm(n,t))return;e.uniform3iv(this.addr,t),ym(n,t)}}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vm(n,t))return;e.uniform4iv(this.addr,t),ym(n,t)}}function ah(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vm(n,t))return;e.uniform2uiv(this.addr,t),ym(n,t)}}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vm(n,t))return;e.uniform3uiv(this.addr,t),ym(n,t)}}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vm(n,t))return;e.uniform4uiv(this.addr,t),ym(n,t)}}function lh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function uh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?lh(sm):om,n.setTexture2D(t||a,i)}function dh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||um,i)}function fh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?lh(cm):dm,n.setTextureCube(t||a,i)}function ph(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lm,i)}function mh(e){switch(e){case 5126:return xm;case 35664:return Sm;case 35665:return Cm;case 35666:return wm;case 35674:return Tm;case 35675:return Em;case 35676:return eh;case 5124:case 35670:return th;case 35667:case 35671:return nh;case 35668:case 35672:return rh;case 35669:case 35673:return ih;case 5125:return ah;case 36294:return oh;case 36295:return sh;case 36296:return ch;case 35678:case 36198:case 36298:case 36306:case 35682:return uh;case 35679:case 36299:case 36307:return dh;case 35680:case 36300:case 36308:case 36293:return fh;case 36289:case 36303:case 36311:case 36292:return ph}}function hh(e,t){e.uniform1fv(this.addr,t)}function gh(e,t){let n=_m(t,this.size,2);e.uniform2fv(this.addr,n)}function _h(e,t){let n=_m(t,this.size,3);e.uniform3fv(this.addr,n)}function vh(e,t){let n=_m(t,this.size,4);e.uniform4fv(this.addr,n)}function yh(e,t){let n=_m(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bh(e,t){let n=_m(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xh(e,t){let n=_m(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sh(e,t){e.uniform1iv(this.addr,t)}function Ch(e,t){e.uniform2iv(this.addr,t)}function wh(e,t){e.uniform3iv(this.addr,t)}function Th(e,t){e.uniform4iv(this.addr,t)}function Eh(e,t){e.uniform1uiv(this.addr,t)}function eg(e,t){e.uniform2uiv(this.addr,t)}function tg(e,t){e.uniform3uiv(this.addr,t)}function ng(e,t){e.uniform4uiv(this.addr,t)}function rg(e,t,n){let r=this.cache,i=t.length,a=bm(n,i),o;vm(r,a)||(e.uniform1iv(this.addr,a),ym(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?lh(sm):om;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ig(e,t,n){let r=this.cache,i=t.length,a=bm(n,i);vm(r,a)||(e.uniform1iv(this.addr,a),ym(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||um,a[e])}function ag(e,t,n){let r=this.cache,i=t.length,a=bm(n,i),o;vm(r,a)||(e.uniform1iv(this.addr,a),ym(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?lh(cm):dm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function og(e,t,n){let r=this.cache,i=t.length,a=bm(n,i);vm(r,a)||(e.uniform1iv(this.addr,a),ym(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lm,a[e])}function sg(e){switch(e){case 5126:return hh;case 35664:return gh;case 35665:return _h;case 35666:return vh;case 35674:return yh;case 35675:return bh;case 35676:return xh;case 5124:case 35670:return Sh;case 35667:case 35671:return Ch;case 35668:case 35672:return wh;case 35669:case 35673:return Th;case 5125:return Eh;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var cg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mh(t.type)}},lg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}},ug=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dg=/(\w+)(\])?(\[|\.)?/g;function fg(e,t){e.seq.push(t),e.map[t.id]=t}function pg(e,t,n){let r=e.name,i=r.length;for(dg.lastIndex=0;;){let a=dg.exec(r),o=dg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fg(n,l===void 0?new cg(s,e,t):new lg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ug(s),fg(n,e)),n=e}}}var mg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gg=37297,_g=0;function vg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var yg=new er;function bg(e){ir._getMatrix(yg,ir.workingColorSpace,e);let t=`mat3( ${yg.elements.map(e=>e.toFixed(4))} )`;switch(ir.getTransfer(e)){case xt:return[t,`LinearTransferOETF`];case St:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vg(e.getShaderSource(t),r)}return i}var Sg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Cg=new U;function wg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Tg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Eg(e){return e!==``}function e_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function t_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function r_(e){return e.replace(n_,i_)}function i_(e,t){let n=wf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return r_(n)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o_(e){return e.replace(a_,s_)}function s_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function c_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var l_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},u_={302:`ENVMAP_MODE_REFRACTION`},d_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function f_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return l_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:u_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:d_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Eg).join(`
`),p=wg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Eg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Eg).join(`
`)).length>0&&(g+=`
`)):(h=[c_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Eg).join(`
`),g=[c_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:wf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Sg[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,wf.colorspace_pars_fragment,function(e,t){let n=bg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ir.getLuminanceCoefficients(Cg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Cg.x.toFixed(4)}, ${Cg.y.toFixed(4)}, ${Cg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Eg).join(`
`)),o=r_(o),o=e_(o,n),o=t_(o,n),s=r_(s),s=e_(s,n),s=t_(s,n),o=o_(o),s=o_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hg(i,i.VERTEX_SHADER,v),x=hg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xg(i,b,`vertex`),n=xg(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new mg(i,m),w=Tg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_g++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var p_=0,m_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new h_(e),t.set(e,n)),n}},h_=class{constructor(e){this.id=p_++,this.code=e,this.usedTimes=0}};function g_(e,t,n,r,i,a){let o=new ii,s=new m_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Tf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,P=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,F=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=fe&&!!i.anisotropyMap,I=F&&!!i.clearcoatMap,be=F&&!!i.clearcoatNormalMap,xe=F&&!!i.clearcoatRoughnessMap,Se=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=ve&&!!i.transmissionMap,it=ve&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,R=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ir.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?lt.length-1:null,envMapSize:ie?lt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:P,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:pe,diffuseRoughnessMap:Se,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:ve,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:I&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&ir.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&ir.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Tf[t];n=cu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new f_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function __(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function v_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function b_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||v_),r.length>1&&r.sort(t||y_),i.length>1&&i.sort(t||y_)}}}function x_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new b_,e.set(t,[i])):n>=r.length?(i=new b_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function S_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new W};break;case`SpotLight`:n={position:new U,direction:new U,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function C_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var w_=0;function T_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function E_(e){let t=new S_,n=C_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new br,o=new br;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(T_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=w_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function e1(e){let t=new E_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function t1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new e1(e),t.set(n,[a])):r>=i.length?(a=new e1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,i1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],a1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],o1=new br,s1=new U,c1=new U;function l1(e,t,n){let r=new rl,i=new H,a=new H,o=new hr,s=new hu,c=new gu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new du({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:n1,fragmentShader:r1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new To;h.setAttribute(`position`,new lo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new G(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new _r(i.x,i.y,{format:ae,type:E,minFilter:g,magFilter:g,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new hl(i.x,i.y,T),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=N,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p}else l.isPointLight?(d.map=new sp(i.x),d.map.depthTexture=new gl(i.x,w)):(d.map=new _r(i.x,i.y),d.map.depthTexture=new hl(i.x,i.y,w)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=N,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),s1.setFromMatrixPosition(l.matrixWorld),e.position.copy(s1),c1.copy(e.position),c1.add(i1[t]),e.up.copy(a1[t]),e.lookAt(c1),e.updateMatrixWorld(),n.makeTranslation(-s1.x,-s1.y,-s1.z),o1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(o1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new _r(i.x,i.y,{format:ae,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function u1(e,t){let n=new function(){let t=!1,n=new hr,r=null,i=new hr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new hr().fromArray(N),ie=new hr().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function F(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),F(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:F,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function d1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tn(`canvas`)}function D(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xt:ir.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function le(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?I(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let F={[u]:e.REPEAT,[d]:e.CLAMP_TO_EDGE,[f]:e.MIRRORED_REPEAT},pe={[p]:e.NEAREST,[m]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[g]:e.LINEAR,[_]:e.LINEAR_MIPMAP_NEAREST,[v]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ir.getPrimaries(ir.workingColorSpace),r=o.colorSpace===``?null:ir.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=et(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===ne,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ve(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=bf(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=bf(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=tt(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=tt(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ir.getPrimaries(ir.workingColorSpace),r=o.colorSpace===``?null:ir.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=et(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h),C;if(he(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=ee(o.format===ne,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=tt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=Te(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ir.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function f1(e,t){return{convert:function(n,r=``){let i,a=ir.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`,h1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _l(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new du({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new El(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},g1=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new h1,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new H,T=null,E=null,D=new Cd;D.viewport=new hr;let O=new Cd;O.viewport=new hr;let A=[D,O],j=new cf,ee=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Ci,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Ci,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Ci,x[e]=t),t.getHandSpace()};function re(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ne:N,a=_.stencil?k:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new _r(d.textureWidth,d.textureHeight,{format:te,type:y,depthTexture:new hl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new _r(f.framebufferWidth,f.framebufferHeight,{format:te,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(ee!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,M=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),se(e,j,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ce=null,le=new Sf;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new Cd,o.layers.enable(n),o.viewport=new hr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new _l,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},_1=new br,v1=new er;v1.set(-1,0,0,0,1,0,0,0,1);function y1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(v1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,su(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function b1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var x1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S1=null;function C1(){return S1===null&&(S1=new _c(x1,16,16,ae,E),S1.name=`DFG_LUT`,S1.minFilter=g,S1.magFilter=g,S1.wrapS=d,S1.wrapT=d,S1.generateMipmaps=!1,S1.needsUpdate=!0),S1}var w1=class{constructor(e={}){let{canvas:t=nn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=y}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([se,oe,ie]),g=new Set([y,w,S,k,D,O]),_=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},C=null,T=null,A=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,N=null,ne=null,re=null,ae=null;this._outputColorSpace=yt;let ce=0,le=0,P=null,ue=-1,de=null,fe=new hr,F=new hr,pe=null,me=new W(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,I=null,be=new hr(0,0,ge,_e),xe=new hr(0,0,ge,_e),Se=!1,Ce=new rl,we=new al,Te=!1,Ee=!1,et=new br,tt=new U,nt=new hr,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return P===null?ve:1}let L=n;function ot(e,n){return t.getContext(e,n)}let st,ct,R,lt,z,ut,dt,ft,pt,mt,ht,gt,_t,vt,bt,xt,St,Ct,wt,Et,en,tn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),L===null){let t=`webgl2`;if((L=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),V(`WebGLRenderer: `+e.message),e}function on(){st=new Tp(L),st.init(),en=new f1(L,st),ct=new ap(L,st,e,en),R=new u1(L,st),ct.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),ne=L.createFramebuffer(),re=L.createFramebuffer(),ae=L.createFramebuffer(),lt=new tm(L),z=new __,ut=new d1(L,st,R,z,ct,en,lt),dt=new wp(M),ft=new Cf(L),tn=new rp(L,ft),pt=new Ep(L,ft,lt,tn),mt=new rm(L,pt,ft,tn,lt),Ct=new nm(L,ct,ut),bt=new op(z),ht=new g_(M,dt,st,ct,tn,bt),gt=new y1(M,z),_t=new x_,vt=new t1(st),St=new np(M,dt,R,mt,p,s),xt=new l1(M,mt,ct),rn=new b1(L,lt,ct,R),wt=new ip(L,st,lt),Et=new em(L,st,lt),lt.programs=ht.programs,M.capabilities=ct,M.extensions=st,M.properties=z,M.renderLists=_t,M.shadowMap=xt,M.state=R,M.info=lt}m!==1009&&(ee=new am(m,t.width,t.height,o,r,i));let sn=new g1(M,L);this.xr=sn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){sn.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(fe.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(F.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){I=e},this.getClearColor=function(e){return e.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=St.getClearColor(),r=St.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,L.clearBufferiv(L.COLOR,0,b))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),St.dispose(),_t.dispose(),vt.dispose(),ut.dispose(),z.dispose(),dt.dispose(),mt.dispose(),pt.dispose(),tn.dispose(),rn.dispose(),ht.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,hn),sn.removeEventListener(`sessionend`,gn),_n.stop()};function ln(e){e.preventDefault(),an(`WebGLRenderer: Context Lost.`),te=!0}function un(){an(`WebGLRenderer: Context Restored.`),te=!1;let e=lt.autoReset,t=xt.enabled,n=xt.autoUpdate,r=xt.needsUpdate,i=xt.type;on(),lt.autoReset=e,xt.enabled=t,xt.autoUpdate=n,xt.needsUpdate=r,xt.type=i}function dn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){ht.releaseProgram(e)}),e.isShaderMaterial&&ht.releaseShaderCache(e))})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=er(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tn.setup(i,r,s,n,c);let h,g=wt;if(c!==null&&(h=ft.get(c),(g=Et).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*at()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*at()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ft.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pn(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Te===!0&&bt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,H(e,t,r),e.side=0,e.needsUpdate=!0,H(e,t,r),e.side=2):H(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),T=vt.get(n),T.init(t),j.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Ee=this.localClippingEnabled,(Te=bt.init(this.clippingPlanes,Ee))===!0&&bt.setGlobalState(this.clippingPlanes,t),N!==null&&xt.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),T=j.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new Sf;_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,sn.setAnimationLoop(e),e===null?_n.stop():_n.start()},sn.addEventListener(`sessionstart`,hn),sn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;N!==null&&N.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=ee!==null&&(P===null||n)&&ee.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),T=vt.get(e,j.length),T.init(t),T.state.textureUnits=ut.getTextureUnits(),j.push(T),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,Tt,t.reversedDepth),Ee=this.localClippingEnabled,Te=bt.init(this.clippingPlanes,Ee),C=_t.get(e,A.length),C.init(),A.push(C),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,M.sortObjects)}vn(e,t,0,M.sortObjects),C.finish(),N!==null&&N.updateLights(T.state.lightsArray),M.sortObjects===!0&&C.sort(ye,I),(it=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&St.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&bt.beginShadows();let i=T.state.shadowsArray;if(xt.render(i,e,t),Te===!0&&bt.endShadows(),(r&&ee.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);it&&St.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(C,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),it&&St.render(e),yn(C,e,t)}P!==null&&le===0&&(ut.updateMultisampleRenderTarget(P),ut.updateRenderTargetMipmap(P)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),tn.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(T=j[j.length-1],ut.setTextureUnits(T.state.textureUnits),Te===!0&&bt.setGlobalState(M.clippingPlanes,T.state.camera)):T=null,A.pop(),C=A.length>0?A[A.length-1]:null,N!==null&&N.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=mt.update(e),a=e.material;a.visible&&C.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,nt.z,s,t)}}else a.visible&&C.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),Te===!0&&bt.setGlobalState(M.clippingPlanes,n),r&&R.viewport(fe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new _r(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:v,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ir.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(me),(he=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),it&&St.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),Te===!0&&bt.setGlobalState(M.clippingPlanes,r),xn(e,n,r),ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(me,he),d!==void 0&&(r.viewport=d),M.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function H(e,t,n){t.isScene!==!0&&(t=rt);let r=z.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=ht.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=ht.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=ht.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=ht.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=bt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=H(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e,t,n,r,i){t.isScene!==!0&&(t=rt),ut.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ir.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=T.state.lights;if(Te===!0&&(Ee===!0||e!==de)){let t=e===de&&r.id===ue;bt.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==bt.numPlanes||v.numIntersection!==bt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?wn(r,t,i,s,h):H(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,v));let w=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(R.useProgram(C.program)&&(D=E=w=!0),r.id!==ue&&(ue=r.id,E=!0),w||de!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(L,`projectionMatrix`,e.projectionMatrix),O.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(L,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&O.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(L,`sunShadowMap`,y.state.sunShadowMap,ut),y.state.directionalShadowMap.length>0&&O.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,ut),y.state.spotShadowMap.length>0&&O.setValue(L,`spotShadowMap`,y.state.spotShadowMap,ut),y.state.pointShadowMap.length>0&&O.setValue(L,`pointShadowMap`,y.state.pointShadowMap,ut)),i.isSkinnedMesh){O.setOptional(L,i,`bindMatrix`),O.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(L,`boneTexture`,e.boneTexture,ut))}i.isBatchedMesh&&(O.setOptional(L,i,`batchingTexture`),O.setValue(L,`batchingTexture`,i._matricesTexture,ut),O.setOptional(L,i,`batchingIdTexture`),O.setValue(L,`batchingIdTexture`,i._indirectTexture,ut),O.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(L,`batchingColorTexture`,i._colorsTexture,ut));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ct.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=C1()),E){if(O.setValue(L,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&tr(k,D),a&&r.fog===!0&&gt.refreshFogUniforms(k,a),gt.refreshMaterialUniforms(k,r,ve,_e,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}mg.upload(L,Tn(v),k,ut)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mg.upload(L,Tn(v),k,ut),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(L,`center`,i.center),O.setValue(L,`modelViewMatrix`,i.modelViewMatrix),O.setValue(L,`normalMatrix`,i.normalMatrix),O.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,C),rn.bind(n,C)}}return C}function tr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),F.copy(e.scissor),pe=e.scissorTest,R.viewport(fe),R.scissor(F),R.setScissorTest(pe),ue=-1;return}if(o.__webglFramebuffer===void 0)ut.setupRenderTarget(e);else if(o.__hasExternalTextures)ut.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ut.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ut.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),F.copy(e.scissor),pe=e.scissorTest}else fe.copy(be).multiplyScalar(ve).floor(),F.copy(xe).multiplyScalar(ve).floor(),pe=Se;if(n!==0&&(r=ne),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(fe),R.scissor(F),R.setScissorTest(pe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function nr(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,en.convert(c),en.convert(l),a)}finally{let e=P===null?null:z.get(P).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=nr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,en.convert(l),en.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=P===null?null:z.get(P).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await cn(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ut.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(ut.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ut.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(ut.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,re),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&ut.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ut.setTextureCube(e,0):e.isData3DTexture?ut.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ut.setTexture2DArray(e,0):ut.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,R.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ir._getDrawingBufferColorSpace(e),t.unpackColorSpace=ir._getUnpackColorSpace()}};function T1(e){let t=e>>>0,n=()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+n()*(t-e),n.int=(e,t)=>Math.floor(e+n()*(t-e+1)),n.pick=e=>e[Math.floor(n()*e.length)],n.chance=e=>n()<e,n}var E1=(e,t,n)=>Math.max(t,Math.min(n,e));function e0(e,t,n){let r=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return r<-Math.PI&&(r+=Math.PI*2),e+r*n}function t0(e,t){let n=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),n}var n0=[0xff6b35,4033535,3066993,0xf1c40f,0xe84393,0x9b59b6,1752220,0xe74c3c,9807270,3426654],r0=[`Bobby`,`Zorg`,`Kiki`,`Mimi`,`Rocco`,`Nina`,`Taz`,`Lulu`,`Max`,`Gégé`,`Pixel`,`Bulle`,`Rex`,`Sushi`];function i0(e,t=Math.random){return`🤖 `+r0[Math.floor(t()*r0.length)]+(e+1)}var a0=class{constructor(){this.buckets=new Map}define(e,t,n=1,r={}){this.buckets.set(e,{mat:t,tile:n,pos:[],nrm:[],uv:[],idx:[],shadow:r.shadow!==!1,group:r.group})}box(e,t,n,r,i,a,o,s=0,c=0,l=0){let u=Array.isArray(o)?o:[o,o,o,o,o,o],d=[[[1,0,0],[[r,t,a],[r,t,n],[r,i,n],[r,i,a]],`zy`],[[-1,0,0],[[e,t,n],[e,t,a],[e,i,a],[e,i,n]],`zy`],[[0,1,0],[[e,i,a],[r,i,a],[r,i,n],[e,i,n]],`xz`],[[0,-1,0],[[e,t,n],[r,t,n],[r,t,a],[e,t,a]],`xz`],[[0,0,1],[[e,t,a],[r,t,a],[r,i,a],[e,i,a]],`xy`],[[0,0,-1],[[r,t,n],[e,t,n],[e,i,n],[r,i,n]],`xy`]],f=Math.cos(s),p=Math.sin(s);d.forEach(([e,t,n],r)=>{let i=u[r];if(!i)return;let a=this.buckets.get(i),o=a.pos.length/3;for(let r of t){let t=r[0],i=r[2];if(s){let e=t-c,n=i-l;t=c+e*f-n*p,i=l+e*p+n*f}a.pos.push(t,r[1],i);let o=e[0],u=e[2];if(s){let e=o*f-u*p;u=o*p+u*f,o=e}a.nrm.push(o,e[1],u);let d=a.tile;n===`zy`?a.uv.push(r[2]/d,r[1]/d):n===`xz`?a.uv.push(r[0]/d,r[2]/d):a.uv.push(r[0]/d,r[1]/d)}a.idx.push(o,o+1,o+2,o,o+2,o+3)})}build(e,t={}){for(let[,n]of this.buckets){if(!n.pos.length)continue;let r=new To;r.setAttribute(`position`,new po(n.pos,3)),r.setAttribute(`normal`,new po(n.nrm,3)),r.setAttribute(`uv`,new po(n.uv,2)),r.setIndex(n.idx),r.computeBoundingSphere();let i=new G(r,n.mat);i.castShadow=n.shadow&&!n.mat.transparent,i.receiveShadow=!0,(n.group&&t[n.group]?t[n.group]:e).add(i)}}};function o0(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new To;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=s0(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=s0(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function s0(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new lo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var c0=new br,l0=new wn,u0=new ri,d0=new U,f0=new U,p0=class{constructor(){this.parts=[]}add(e,t,n=[0,0,0],r=[0,0,0],i=1){let a=(e.index,e.clone());u0.set(r[0],r[1],r[2]),l0.setFromEuler(u0),typeof i==`number`?d0.set(i,i,i):d0.set(i[0],i[1],i[2]),f0.set(n[0],n[1],n[2]),c0.compose(f0,l0,d0),a.applyMatrix4(c0);let o=new W(t),s=a.attributes.position.count,c=new Float32Array(s*3);for(let e=0;e<s;e++)c[e*3]=o.r,c[e*3+1]=o.g,c[e*3+2]=o.b;a.setAttribute(`color`,new lo(c,3)),a.attributes.uv||a.setAttribute(`uv`,new lo(new Float32Array(s*2),2));for(let e of Object.keys(a.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||a.deleteAttribute(e);let l=(a.index,a);return this.parts.push(l.index?l:m0(l)),this}box(e,t,n,r,i,a,o=0){return this.add(o?g0(e,t,n,o):new vl(e,t,n),r,i,a)}cyl(e,t,n,r,i,a,o=12){return this.add(new xl(e,t,n,o),r,i,a)}sphere(e,t,n,r=1,i=14){return this.add(new tu(e,i,Math.max(6,i*.7|0)),t,n,[0,0,0],r)}capsule(e,t,n,r,i,a=1){return this.add(new yl(e,t,4,10),n,r,i,a)}addBuilt(e,t=[0,0,0],n=0,r=1){let i=e.clone();return u0.set(0,n,0),l0.setFromEuler(u0),d0.set(r,r,r),f0.set(t[0],t[1],t[2]),c0.compose(f0,l0,d0),i.applyMatrix4(c0),this.parts.push(i),this}build(){if(!this.parts.length)return new To;let e=o0(this.parts,!1);return this.parts.forEach(e=>e.dispose()),this.parts=[],e.computeBoundingSphere(),e}};function m0(e){let t=e.attributes.position.count,n=[];for(let e=0;e<t;e++)n.push(e);return e.setIndex(n),e}var h0=new Map;function g0(e,t,n,r,i=2){let a=[e,t,n,r].map(e=>e.toFixed(3)).join(`_`);if(h0.has(a))return h0.get(a);r=Math.min(r,e/2-1e-4,t/2-1e-4,n/2-1e-4);let o=new vl(e,t,n,i*2+1,i*2+1,i*2+1),s=o.attributes.position,c=new U,l=new U,u=e/2-r,d=t/2-r,f=n/2-r;for(let e=0;e<s.count;e++)c.fromBufferAttribute(s,e),l.set(Math.max(-u,Math.min(u,c.x)),Math.max(-d,Math.min(d,c.y)),Math.max(-f,Math.min(f,c.z))),c.sub(l).normalize().multiplyScalar(r).add(l),s.setXYZ(e,c.x,c.y,c.z);return o.computeVertexNormals(),h0.set(a,o),o}function _0(e,t,n,r,i,a=2){let o=e/2+r,s=t/2+r,c=[],l=[],u=[],d=(e,t,n,r,i)=>{let a=c.length/3;c.push(...e,...t,...n,...r),l.push(...i),u.push(a,a+1,a+2,a,a+2,a+3)};if(i){let e=Math.hypot(s,n);d([-o,0,s],[o,0,s],[o,n,0],[-o,n,0],[0,0,2*o/a,0,2*o/a,e/a,0,e/a]),d([o,0,-s],[-o,0,-s],[-o,n,0],[o,n,0],[0,0,2*o/a,0,2*o/a,e/a,0,e/a])}else{let e=Math.hypot(o,n);d([o,0,s],[o,0,-s],[0,n,-s],[0,n,s],[0,0,2*s/a,0,2*s/a,e/a,0,e/a]),d([-o,0,-s],[-o,0,s],[0,n,s],[0,n,-s],[0,0,2*s/a,0,2*s/a,e/a,0,e/a])}let f=new To;return f.setAttribute(`position`,new po(c,3)),f.setAttribute(`uv`,new po(l,2)),f.setIndex(u),f.computeVertexNormals(),f}function v0(e,t,n,r,i){let a=e/2+r,o=t/2+r,s=[];if(i){let r=t/2*n/o;s.push(-e/2,0,t/2,-e/2,r,0,-e/2,0,-t/2),s.push(e/2,0,-t/2,e/2,r,0,e/2,0,t/2),s.push(-a,.015,-o,a,.015,-o,a,.015,o,-a,.015,-o,a,.015,o,-a,.015,o)}else{let r=e/2*n/a;s.push(e/2,0,t/2,0,r,t/2,-e/2,0,t/2),s.push(-e/2,0,-t/2,0,r,-t/2,e/2,0,-t/2),s.push(-a,.015,-o,a,.015,-o,a,.015,o,-a,.015,-o,a,.015,o,-a,.015,o)}let c=new To;c.setAttribute(`position`,new po(s,3));let l=s.length/3,u=new Float32Array(l*2);for(let e=0;e<l;e++)u[e*2]=(s[e*3]+s[e*3+2])/2.4,u[e*2+1]=s[e*3+1]/2.4;return c.setAttribute(`uv`,new lo(u,2)),c.computeVertexNormals(),c}var y0=.35,b0=1.8,x0=class{constructor(){this.boxes=[],this.cell=4,this.grid=new Map}add(e,t,n,r,i,a,o={}){let s={minX:e,minY:t,minZ:n,maxX:r,maxY:i,maxZ:a,bullet:o.bullet!==!1,solid:o.solid!==!1};return this.boxes.push(s),s}build(){this.grid.clear();let e=this.cell;this.boxes.forEach((t,n)=>{for(let r=Math.floor(t.minX/e);r<=Math.floor(t.maxX/e);r++)for(let i=Math.floor(t.minZ/e);i<=Math.floor(t.maxZ/e);i++){let e=r*10007+i,t=this.grid.get(e);t||this.grid.set(e,t=[]),t.push(n)}})}near(e,t,n){let r=this.cell,i=new Set;for(let a=Math.floor((e-n)/r);a<=Math.floor((e+n)/r);a++)for(let e=Math.floor((t-n)/r);e<=Math.floor((t+n)/r);e++){let t=this.grid.get(a*10007+e);if(t)for(let e of t)i.add(e)}return[...i].map(e=>this.boxes[e])}move(e,t,n,r){let i=y0,a=Math.max(1,Math.ceil(Math.hypot(t,n)/.2));for(let r=0;r<a;r++)e.x+=t/a,e.z+=n/a,this.resolve(e,i);e.vy-=22*r,e.y+=e.vy*r;let o=this.groundAt(e.x,e.z,e.y,i);e.y<=o?(e.y=o,e.vy=0,e.onGround=!0):e.onGround=!1}resolve(e,t){let n=e.crouch?1.2:b0;for(let r of this.near(e.x,e.z,t+.5)){if(!r.solid||r.maxY<=e.y+.4||r.minY>=e.y+n)continue;let i=Math.max(r.minX,Math.min(e.x,r.maxX)),a=Math.max(r.minZ,Math.min(e.z,r.maxZ)),o=e.x-i,s=e.z-a,c=o*o+s*s;if(c<t*t){if(c>1e-8){let n=Math.sqrt(c),r=t-n;e.x+=o/n*r,e.z+=s/n*r}else{let n=[[e.x-r.minX+t,-1,0],[r.maxX-e.x+t,1,0],[e.z-r.minZ+t,0,-1],[r.maxZ-e.z+t,0,1]];n.sort((e,t)=>e[0]-t[0]),e.x+=n[0][1]*n[0][0],e.z+=n[0][2]*n[0][0]}}}}groundAt(e,t,n,r=y0){let i=0;for(let a of this.near(e,t,r))a.solid&&(e+r*.7<a.minX||e-r*.7>a.maxX||t+r*.7<a.minZ||t-r*.7>a.maxZ||a.maxY<=n+.4&&a.maxY>i&&(i=a.maxY));return i}raycast(e,t,n,r,i,a,o){let s=o,c=null,l=1/r,u=1/i,d=1/a,f=new Set,p=this.cell,m=Math.ceil(o/(p*.5))+1;for(let i=0;i<=m;i++){let m=Math.min(o,i*p*.5);if(m>s+p)break;let h=e+r*m,g=n+a*m;for(let r=Math.floor(h/p)-1;r<=Math.floor(h/p)+1;r++)for(let i=Math.floor(g/p)-1;i<=Math.floor(g/p)+1;i++){let a=r*10007+i;if(f.has(a))continue;f.add(a);let o=this.grid.get(a);if(o)for(let r of o){let i=this.boxes[r];if(!i.bullet)continue;let a=(i.minX-e)*l,o=(i.maxX-e)*l,f=Math.min(a,o),p=Math.max(a,o);if(a=(i.minY-t)*u,o=(i.maxY-t)*u,f=Math.max(f,Math.min(a,o)),p=Math.min(p,Math.max(a,o)),a=(i.minZ-n)*d,o=(i.maxZ-n)*d,f=Math.max(f,Math.min(a,o)),(p=Math.min(p,Math.max(a,o)))>=Math.max(f,0)&&f<s){let e=Math.max(f,0);e<s&&(s=e,c=i)}}}}if(i<0){let e=-t/i;e<s&&(s=e,c=`ground`)}return{dist:s,box:c}}lineOfSight(e,t,n,r,i,a){let o=r-e,s=i-t,c=a-n,l=Math.hypot(o,s,c);return l<.01||this.raycast(e,t,n,o/l,s/l,c/l,l).dist>=l-.05}};function S0(e,t,n,r,i,a,o,s){let c=o.crouch?.7:1,l=[[.5*c,.36,!1],[1.08*c,.38,!1],[1.62*c,.25,!0]],u=null;for(let[c,d,f]of l){let l=o.x-e,p=o.y+c-t,m=o.z-n,h=l*r+p*i+m*a;if(h<0)continue;let g=l*l+p*p+m*m-h*h;if(g>d*d)continue;let _=h-Math.sqrt(d*d-g);_<s&&(!u||_<u.t)&&(u={t:_,head:f})}return u}var C0=new Map,w0=4;function T0(e,t,n){let r=document.createElement(`canvas`);return r.width=e,r.height=t,n(r.getContext(`2d`,{willReadFrequently:!0}),e,t),r}function E0(e,t=!0){let n=new ml(e);return n.wrapS=n.wrapT=u,t&&(n.colorSpace=yt),n.anisotropy=w0,n}function ev(e,t=2){let n=e.width,r=e.height,i=e.getContext(`2d`).getImageData(0,0,n,r).data,a=new Float32Array(n*r);for(let e=0;e<n*r;e++)a[e]=(i[e*4]*.3+i[e*4+1]*.59+i[e*4+2]*.11)/255;let o=document.createElement(`canvas`);o.width=n,o.height=r;let s=o.getContext(`2d`),c=s.createImageData(n,r),l=c.data;for(let e=0;e<r;e++)for(let i=0;i<n;i++){let o=a[e*n+(i-1+n)%n],s=a[e*n+(i+1)%n],c=a[(e-1+r)%r*n+i],u=a[(e+1)%r*n+i],d=(o-s)*t,f=(u-c)*t,p=Math.hypot(d,f,1),m=(e*n+i)*4;l[m]=(d/p*.5+.5)*255,l[m+1]=(f/p*.5+.5)*255,l[m+2]=(1/p*.5+.5)*255,l[m+3]=255}return s.putImageData(c,0,0),o}function tv(e,t,n,r,i={}){if(C0.has(e))return C0.get(e);let a=T0(t,n,r),o={map:E0(a)};return i.normal&&(o.normalMap=E0(ev(i.height?T0(t,n,i.height):a,i.normal),!1)),C0.set(e,o),o}function nv(e,t,n,r,i=.08,a=2){for(let o=0;o<r;o++){let r=Math.random()<.5?0:255;e.fillStyle=`rgba(${r},${r},${r},${Math.random()*i})`,e.fillRect(Math.random()*t,Math.random()*n,a,a)}}function rv(e=0){let t=[[176,128,82],[140,98,62],[200,170,130]][e];return tv(`wood`+e,512,512,(e,n,r)=>{let i=r/8;for(let r=0;r<8;r++){let a=Math.random()*n;for(let o=-2;o<3;o++){let s=(Math.random()-.5)*30;e.fillStyle=`rgb(${t[0]+s},${t[1]+s*.8},${t[2]+s*.6})`;let c=a+o*n*.55;e.fillRect(c,r*i,n*.55,i);for(let t=0;t<22;t++){e.strokeStyle=`rgba(60,30,10,${.04+Math.random()*.09})`,e.lineWidth=.6+Math.random()*1.6,e.beginPath();let t=r*i+Math.random()*i;e.moveTo(c,t),e.bezierCurveTo(c+90,t+Math.random()*5-2.5,c+180,t+Math.random()*5-2.5,c+n*.55,t),e.stroke()}Math.random()<.3&&(e.fillStyle=`rgba(70,35,10,.35)`,e.beginPath(),e.ellipse(c+Math.random()*n*.5,r*i+i/2,7,3,0,0,Math.PI*2),e.fill()),e.fillStyle=`rgba(30,15,5,.75)`,e.fillRect(c,r*i,2,i)}e.fillStyle=`rgba(30,15,5,.8)`,e.fillRect(0,r*i,n,2)}nv(e,n,r,2500,.05)},{normal:3})}function iv(e=!1){return tv(`tile`+e,256,256,(t,n,r)=>{t.fillStyle=e?`#3c3f44`:`#cfd2d6`,t.fillRect(0,0,n,r);let i=n/2;for(let n=0;n<2;n++)for(let r=0;r<2;r++){let a=e?70+Math.random()*12:228+Math.random()*14;t.fillStyle=`rgb(${a},${a},${a+3})`,t.fillRect(n*i+2,r*i+2,i-4,i-4),t.strokeStyle=e?`rgba(255,255,255,.06)`:`rgba(120,120,130,.12)`;for(let e=0;e<3;e++)t.beginPath(),t.moveTo(n*i+Math.random()*i,r*i),t.bezierCurveTo(n*i+Math.random()*i,r*i+i/3,n*i+Math.random()*i,r*i+i*2/3,n*i+Math.random()*i,r*i+i),t.stroke()}nv(t,n,r,800,.04)},{normal:4})}function av(e){return tv(`carpet`+e,256,256,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r),nv(t,n,r,12e3,.14,1.5)},{normal:1.5})}function ov(e=`#8d8f93`){return tv(`concrete`+e,256,256,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r),nv(t,n,r,9e3,.12);for(let e=0;e<30;e++)t.fillStyle=`rgba(0,0,0,${Math.random()*.05})`,t.beginPath(),t.arc(Math.random()*n,Math.random()*r,5+Math.random()*25,0,7),t.fill()},{normal:1.5})}function sv(){return tv(`paving`,256,256,(e,t,n)=>{e.fillStyle=`#6f6c66`,e.fillRect(0,0,t,n);for(let r=0;r<n/64;r++)for(let n=0;n<t/64;n++){let t=165+Math.random()*30;e.fillStyle=`rgb(${t},${t-4},${t-12})`,e.fillRect(n*64+2,r*64+2,60,60)}nv(e,t,n,4e3,.1)},{normal:3})}function cv(){return tv(`asphalt`,512,512,(e,t,n)=>{e.fillStyle=`#3b3d40`,e.fillRect(0,0,t,n),nv(e,t,n,4e4,.18,1.5);for(let r=0;r<6;r++){e.strokeStyle=`rgba(20,20,20,.35)`,e.lineWidth=1.5,e.beginPath();let r=Math.random()*t,i=Math.random()*n;e.moveTo(r,i);for(let t=0;t<6;t++)r+=Math.random()*40-20,i+=Math.random()*40-20,e.lineTo(r,i);e.stroke()}},{normal:2})}function lv(e){return tv(`plaster`+e,256,256,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r),nv(t,n,r,6e3,.04,2)},{normal:.8})}function uv(e=`#8a5a34`){return tv(`panel`+e,256,256,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r);let i=n/8;for(let e=0;e<8;e++){{let e=Math.random()<.5?0:255;t.fillStyle=`rgba(${e},${e},${e},${Math.random()*.08})`}t.fillRect(e*i,0,i,r),t.fillStyle=`rgba(20,10,0,.55)`,t.fillRect(e*i,0,2,r);for(let n=0;n<10;n++){t.strokeStyle=`rgba(40,20,5,${Math.random()*.12})`,t.beginPath();let n=e*i+Math.random()*i;t.moveTo(n,0),t.lineTo(n+Math.random()*4-2,r),t.stroke()}}},{normal:3})}function dv(){return tv(`brick`,512,256,(e,t,n)=>{e.fillStyle=`#b9b2a6`,e.fillRect(0,0,t,n);for(let r=0;r<n/32;r++)for(let n=-1;n<t/64+1;n++){let t=140+Math.random()*45;e.fillStyle=`rgb(${t},${t*.48},${t*.38})`,e.fillRect(n*64+r%2*64/2+2,r*32+2,60,28)}nv(e,t,n,6e3,.12)},{normal:5,height:(e,t,n)=>{e.fillStyle=`#000`,e.fillRect(0,0,t,n);for(let r=0;r<n/32;r++)for(let n=-1;n<t/64+1;n++)e.fillStyle=`rgb(${200+Math.random()*40},0,0)`,e.fillStyle=`#ccc`,e.fillRect(n*64+r%2*64/2+3,r*32+3,58,26);nv(e,t,n,6e3,.25)}})}function fv(){return tv(`stone`,256,256,(e,t,n)=>{e.fillStyle=`#5e5a55`,e.fillRect(0,0,t,n);for(let r=0;r<60;r++){let r=120+Math.random()*60;e.fillStyle=`rgb(${r},${r-5},${r-12})`,e.beginPath();let i=Math.random()*t,a=Math.random()*n,o=14+Math.random()*18;e.ellipse(i,a,o,o*.65,Math.random(),0,Math.PI*2),e.fill()}nv(e,t,n,4e3,.15)},{normal:6})}function pv(e){return tv(`siding`+e,256,256,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r);let i=r/8;for(let e=0;e<8;e++){let r=t.createLinearGradient(0,e*i,0,(e+1)*i);r.addColorStop(0,`rgba(255,255,255,.12)`),r.addColorStop(.85,`rgba(0,0,0,0)`),r.addColorStop(1,`rgba(0,0,0,.35)`),t.fillStyle=r,t.fillRect(0,e*i,n,i)}nv(t,n,r,2e3,.04)},{normal:4})}function mv(e=`#4a4f57`){return tv(`roof`+e,256,256,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r);let i=r/8,a=n/6;for(let n=0;n<8;n++)for(let r=-1;r<=6;r++){let o=(Math.random()-.5)*22,s=new W(e);t.fillStyle=`rgb(${s.r*255+o},${s.g*255+o},${s.b*255+o})`;let c=r*a+n%2*a/2;t.fillRect(c+1,n*i,a-2,i-1);let l=t.createLinearGradient(0,n*i,0,(n+1)*i);l.addColorStop(0,`rgba(0,0,0,.35)`),l.addColorStop(.3,`rgba(0,0,0,0)`),l.addColorStop(1,`rgba(255,255,255,.08)`),t.fillStyle=l,t.fillRect(c+1,n*i,a-2,i-1)}nv(t,n,r,3e3,.08)},{normal:5})}function hv(){return tv(`grass`,512,512,(e,t,n)=>{e.fillStyle=`#4c8433`,e.fillRect(0,0,t,n);for(let r=0;r<60;r++)e.fillStyle=`rgba(${Math.random()<.5?`90,140,40`:`50,100,30`},.25)`,e.beginPath(),e.arc(Math.random()*t,Math.random()*n,20+Math.random()*60,0,7),e.fill();for(let r=0;r<22e3;r++){let r=90+Math.random()*100;e.fillStyle=`rgba(${r*.45},${r},${r*.28},.5)`,e.fillRect(Math.random()*t,Math.random()*n,1.2,2+Math.random()*4)}},{normal:1.2})}function gv(){return tv(`bark`,128,256,(e,t,n)=>{e.fillStyle=`#5a3d26`,e.fillRect(0,0,t,n);for(let r=0;r<40;r++){e.strokeStyle=`rgba(20,10,5,${.2+Math.random()*.4})`,e.lineWidth=1+Math.random()*3,e.beginPath();let r=Math.random()*t;e.moveTo(r,0);for(let t=0;t<n;t+=20)e.lineTo(r+Math.random()*8-4,t);e.stroke()}},{normal:5})}function _v(e=`#3d7a32`){return tv(`leaves`+e,256,256,(t,n,r)=>{t.fillStyle=e,t.fillRect(0,0,n,r);let i=new W(e);for(let e=0;e<900;e++){let e=(Math.random()-.5)*80;t.fillStyle=`rgb(${i.r*255+e*.6},${i.g*255+e},${i.b*255+e*.4})`,t.beginPath(),t.ellipse(Math.random()*n,Math.random()*r,3+Math.random()*4,2,Math.random()*3,0,7),t.fill()}},{normal:3})}function vv(e,t){return tv(`rug`+e+t,256,256,(n,r,i)=>{n.fillStyle=e,n.fillRect(0,0,r,i),n.strokeStyle=t,n.lineWidth=10,n.strokeRect(18,18,r-36,i-36),n.lineWidth=4,n.strokeRect(38,38,r-76,i-76),n.fillStyle=t;for(let e=0;e<4;e++)n.save(),n.translate(r/2,i/2),n.rotate(e*Math.PI/2),n.beginPath(),n.moveTo(0,-60),n.lineTo(25,-20),n.lineTo(0,0),n.lineTo(-25,-20),n.closePath(),n.fill(),n.restore();nv(n,r,i,8e3,.12,1.5)},{normal:1.5})}function yv(e){return tv(`paint`+e,128,128,(t,n,r)=>{let i=[[`#e76f51`,`#f4a261`,`#2a9d8f`,`#264653`,`#e9c46a`],[`#ffbe0b`,`#fb5607`,`#ff006e`,`#8338ec`,`#3a86ff`],[`#606c38`,`#283618`,`#fefae0`,`#dda15e`,`#bc6c25`]][e%3];t.fillStyle=i[2],t.fillRect(0,0,n,r);for(let a=0;a<7;a++)t.fillStyle=i[(a+e)%i.length],a%2?(t.beginPath(),t.arc(Math.random()*n,Math.random()*r,10+Math.random()*30,0,7),t.fill()):t.fillRect(Math.random()*n*.7,Math.random()*r*.7,20+Math.random()*50,20+Math.random()*50)})}function bv(){return tv(`glow`,64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.3,`rgba(255,220,150,.8)`),r.addColorStop(1,`rgba(255,150,50,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}).map}function xv(){return tv(`blade`,64,64,(e,t,n)=>{for(let t=0;t<9;t++){let t=8+Math.random()*48;e.strokeStyle=`rgb(${60+Math.random()*40},${120+Math.random()*60},${40+Math.random()*20})`,e.lineWidth=3,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(t+Math.random()*10-5,n*.5,t+Math.random()*16-8,4+Math.random()*20),e.stroke()}}).map}function Sv(){return tv(`leafCluster`,256,256,(e,t,n)=>{e.clearRect(0,0,t,n),e.strokeStyle=`rgba(70,50,30,0.9)`,e.lineWidth=2;for(let r=0;r<6;r++){e.beginPath(),e.moveTo(t/2,n/2);let r=Math.random()*Math.PI*2;e.lineTo(t/2+Math.cos(r)*90,n/2+Math.sin(r)*90),e.stroke()}for(let r=0;r<260;r++){let r=Math.random()*Math.PI*2,i=Math.sqrt(Math.random())*112,a=t/2+Math.cos(r)*i,o=n/2+Math.sin(r)*i,s=110+Math.random()*80,c=.75+Math.random()*.4;e.fillStyle=`rgb(${(50+Math.random()*40)*c},${s*c},${(30+Math.random()*25)*c})`,e.save(),e.translate(a,o),e.rotate(Math.random()*Math.PI*2);let l=9+Math.random()*7;e.beginPath(),e.moveTo(-l,0),e.quadraticCurveTo(0,-l*.55,l,0),e.quadraticCurveTo(0,l*.55,-l,0),e.fill(),e.strokeStyle=`rgba(30,60,20,.5)`,e.lineWidth=.8,e.beginPath(),e.moveTo(-l,0),e.lineTo(l,0),e.stroke(),e.restore()}}).map}function Cv(){return tv(`pineFrond`,256,128,(e,t,n)=>{e.clearRect(0,0,t,n);let r=n/2;for(let n=0;n<5;n++){let i=r+(n-2)*14*!!n,a=n?30+n*25:0,o=n?a+90:t-4,s=n?n%2?-.35:.35:0;e.save(),e.translate(a,n?r:i),e.rotate(s);let c=o-a;e.strokeStyle=`rgb(80,55,35)`,e.lineWidth=n?1.5:3,e.beginPath(),e.moveTo(0,0),e.lineTo(c,0),e.stroke();for(let t=4;t<c;t+=2.2){let r=1-t/c,i=(n?12:20)*(.45+r*.7);for(let n of[-1,1]){let r=70+Math.random()*50;e.strokeStyle=`rgb(${25+Math.random()*20},${r},${35+Math.random()*20})`,e.lineWidth=1.3,e.beginPath(),e.moveTo(t,0),e.lineTo(t+i*.5,n*i),e.stroke()}}e.restore()}}).map}function wv(){return tv(`smokePuff`,128,128,(e,t,n)=>{for(let r=0;r<22;r++){let r=Math.random()*Math.PI*2,i=Math.random()*26,a=t/2+Math.cos(r)*i,o=n/2+Math.sin(r)*i,s=18+Math.random()*22,c=e.createRadialGradient(a,o,0,a,o,s),l=200+Math.floor(Math.random()*55);c.addColorStop(0,`rgba(${l},${l},${l},.35)`),c.addColorStop(1,`rgba(${l},${l},${l},0)`),e.fillStyle=c,e.fillRect(0,0,t,n)}}).map}var Tv=()=>new p0,q=(e,t,n,r,i,a,o,s,c=.03,l)=>e.add(g0(t,n,r,c),i,[a,o,s],l),Ev=(e,t=.7)=>new W(e).multiplyScalar(t).getHex(),J={oak:0xb3834f,walnut:7031342,white:0xf1f0ec,black:1776671,steel:0xb9bec4,gold:0xc8a24a,concrete:0x9a9b9d,glassDark:2240831,felt:2059077,cream:0xf3ead7};function ey(e,t,n,r){let i=Tv(),a=J.black;q(i,e,.22,t,Ev(n,.85),0,.2,0,.05);let o=e>1.8?3:2,s=(e-.36)/o;for(let r=0;r<o;r++)q(i,s-.02,.14,t-.3,n,-e/2+.18+s*(r+.5),.38,-.08,.05);for(let r=0;r<o;r++)q(i,s-.02,.42,.2,n,-e/2+.18+s*(r+.5),.6,t/2-.16,.07,[-.12,0,0]);q(i,.18,.52,t,Ev(n,.9),-e/2+.09,.36,0,.06),q(i,.18,.52,t,Ev(n,.9),e/2-.09,.36,0,.06);for(let n of[-e/2+.1,e/2-.1])for(let e of[-t/2+.1,t/2-.1])i.cyl(.02,.015,.1,a,[n,.05,e]);return q(i,.36,.34,.12,r,-e/2+.4,.6,t/2-.32,.06,[-.3,.3,0]),q(i,.36,.34,.12,r,e/2-.4,.6,t/2-.32,.06,[-.3,-.3,0]),i.build()}function ty(e,t){let n=Tv();q(n,e,.05,t,J.oak,0,.4,0,.02),q(n,e-.1,.03,t-.1,J.walnut,0,.12,0,.01);for(let r of[-e/2+.06,e/2-.06])for(let e of[-t/2+.06,t/2-.06])n.box(.035,.38,.035,J.black,[r,.2,e]);return q(n,.22,.04,.16,0xc0392b,-e/4,.445,.05,.005),q(n,.2,.03,.15,2899536,-e/4,.48,.05,.005),n.cyl(.035,.03,.09,J.white,[e/4,.47,-.05],[0,0,0],12),n.sphere(.06,4099649,[e/4-.15,.48,.08],[1,.8,1],8),n.build()}function ny(e,t){let n=Tv();q(n,e,.42,t,J.walnut,0,.27,0,.02);for(let r=0;r<3;r++)q(n,e/3-.03,.34,.02,J.oak,-e/3+r*e/3,.27,-t/2-.005,.005);for(let r of[-e/2+.08,e/2-.08])n.box(.03,.06,t-.1,J.black,[r,.03,0]);let r=Math.min(e-.1,1.5),i=r*.56;return q(n,r,i,.04,J.black,0,.52+i/2+.06,.04,.01),n.box(r-.04,i-.04,.005,991800,[0,.52+i/2+.06,.018]),n.box(.3,.02,.16,J.black,[0,.49,.03]),n.box(.05,.08,.03,J.black,[0,.53,.05]),n.box(.4,.07,.08,2763306,[0,.52,-.08]),n.build()}function ry(e,t,n){let r=Tv(),i=1.95,a=J.oak;q(r,.03,i,t,a,-e/2+.015,i/2,0,.005),q(r,.03,i,t,a,e/2-.015,i/2,0,.005),r.box(e,i,.02,Ev(a,.8),[0,i/2,t/2-.01]);let o=[0xc0392b,2719929,2600544,0xf39c12,9323693,0xecf0f1,2899536,0xd35400];for(let i=0;i<5;i++){let s=.02+i*.47;if(r.box(e-.04,.025,t,a,[0,s,0]),i===4)break;let c=-e/2+.05;for(;c<e/2-.1;){if(n()<.12){r.cyl(.04,.05,.18,o[Math.floor(n()*o.length)],[c+.06,s+.1,0],[0,0,0],10),c+=.16;continue}let e=.03+n()*.04,i=.24+n()*.14;r.box(e,i,t*.8,o[Math.floor(n()*o.length)],[c+e/2,s+.0125+i/2,0],[0,0,n()<.08?.25:0]),c+=e+.005}}return r.build()}function iy(e,t,n,r){let i=Tv();q(i,e+.08,.28,t+.04,J.walnut,0,.18,0,.03),q(i,e,.22,t-.06,J.white,0,.42,-.02,.06),q(i,e+.04,.12,t*.62,n,0,.52,-t*.18,.05),q(i,e+.06,.06,t*.2,Ev(n,.8),0,.555,-t*.42,.03);for(let n of e>1.2?[-e/4,e/4]:[0])q(i,e>1.2?e/2-.12:e-.2,.14,.34,J.cream,n,.6,t/2-.32,.06,[-.25,0,0]);q(i,e+.12,1,.1,Ev(n,.55),0,.65,t/2+.02,.04);for(let r=0;r<4;r++)i.box(.01,.75,.01,Ev(n,.4),[-e/2+(r+1)*e/5,.7,t/2-.035]);for(let n of[-e/2,e/2])for(let e of[-t/2,t/2])i.box(.05,.08,.05,J.black,[n,.04,e]);return i.build()}function ay(){let e=Tv();q(e,.45,.5,.4,J.oak,0,.3,0,.02),q(e,.4,.18,.02,J.walnut,0,.42,-.2,.005),e.box(.1,.015,.02,J.gold,[0,.42,-.215]);for(let t of[-.18,.18])for(let n of[-.15,.15])e.box(.025,.05,.025,J.black,[t,.025,n]);return e.cyl(.07,.08,.04,J.gold,[0,.57,.05]),e.cyl(.01,.01,.25,J.gold,[0,.7,.05]),e.cyl(.08,.12,.16,J.cream,[0,.87,.05],[0,0,0],16),e.build()}function oy(e,t){let n=Tv();q(n,e,2.05,t,J.white,0,1.06,0,.02),n.box(.008,1.95,.01,0xcfcfcf,[0,1.06,-t/2-.003]);for(let e of[-.05,.05])n.box(.02,.5,.025,J.black,[e,1.1,-t/2-.02]);return n.box(e,.04,t,J.black,[0,.02,0]),n.build()}function sy(e,t,n){let r=Tv(),i=[3095365,0xe9e5dc,5596746][Math.floor(n()*3)];q(r,e,.82,t-.04,i,0,.47,.02,.01),r.box(e,.08,t-.1,J.black,[0,.04,.05]);let a=Math.max(2,Math.round(e/.6));for(let n=0;n<a;n++){let o=-e/2+(n+.5)*e/a;r.box(e/a-.012,.7,.01,Ev(i,.92),[o,.47,-t/2+.015]),r.box(e/a*.5,.015,.025,J.steel,[o,.79,-t/2+0])}q(r,e+.02,.04,t+.02,2829102,0,.9,0,.008);let o=-e/4;r.box(.5,.01,.38,J.steel,[o,.921,-.02]),r.box(.44,.012,.32,7041142,[o,.925,-.02]),r.cyl(.015,.015,.3,J.steel,[o,1.07,.16]),r.cyl(.012,.012,.18,J.steel,[o,1.21,.08],[Math.PI/2,0,0]);let s=e/4;r.box(.58,.01,.5,1118740,[s,.925,-.02]);for(let[e,t]of[[-.14,-.12],[.14,-.12],[-.14,.1],[.14,.1]])r.add(new nu(.07,.006,4,18),5583667,[s+e,.932,-.02+t],[Math.PI/2,0,0]);q(r,e,.7,.35,i,0,1.85,t/2-.175,.01);for(let n=0;n<a;n++)r.box(e/a*.4,.015,.02,J.steel,[-e/2+(n+.5)*e/a,1.53,t/2-.36]);return r.box(.6,.1,.45,J.steel,[s,1.45,t/2-.25]),r.box(.25,.4,.2,J.steel,[s,1.7,t/2-.1]),r.cyl(.08,.07,.14,0xb03a2e,[e/2-.25,.99,.05],[0,0,0],14),r.cyl(.05,.05,.2,J.steel,[e/2-.45,1.02,.12],[0,0,0],10),r.build()}function cy(e,t){let n=Tv();return q(n,e,1.9,t,J.steel,0,.95,0,.03),n.box(e-.02,.008,.01,7041142,[0,1.25,-t/2-.002]),n.box(.025,.45,.04,2829099,[-e/2+.07,1.55,-t/2-.03]),n.box(.025,.6,.04,2829099,[-e/2+.07,.8,-t/2-.03]),n.box(.12,.18,.005,1779507,[e/4,1.45,-t/2-.004]),n.build()}function ly(e,t){let n=Tv();q(n,e,.05,t,J.oak,0,.74,0,.02);for(let r of[-e/2+.12,e/2-.12])n.box(.05,.7,.05,J.black,[r,.36,-t/2+.12]),n.box(.05,.7,.05,J.black,[r,.36,t/2-.12]),n.box(.04,.04,t-.24,J.black,[r,.05,0]);n.cyl(.1,.07,.12,J.white,[0,.83,0],[0,0,0],14),n.sphere(.09,6991948,[0,.95,0],[1,.7,1],8);for(let r of[-e/4,e/4])n.cyl(.12,.12,.012,J.white,[r,.772,-t/4],[0,0,0],16),n.cyl(.12,.12,.012,J.white,[r,.772,t/4],[0,0,0],16);return n.build()}function uy(e=J.oak){let t=Tv();q(t,.44,.05,.44,e,0,.46,0,.02),q(t,.42,.36,.04,e,0,.72,.2,.02,[-.1,0,0]);for(let e of[-.19,.19])for(let n of[-.19,.19])t.box(.03,.45,.03,J.black,[e,.22,n]);return t.build()}function dy(e,t){let n=Tv();return q(n,e,.58,t,J.white,0,.29,0,.08),q(n,e-.16,.04,t-.16,0x9ac7d8,0,.5,0,.06),n.cyl(.015,.015,.25,J.steel,[e/2-.12,.7,t/2-.05]),n.cyl(.012,.012,.15,J.steel,[e/2-.12,.82,t/2-.12],[Math.PI/2,0,0]),n.build()}function fy(){let e=Tv();return e.cyl(.14,.12,.38,J.white,[0,.19,-.05],[0,0,0],16),e.cyl(.2,.18,.06,J.white,[0,.41,-.08],[0,0,0],18),e.add(new nu(.15,.025,6,18),J.white,[0,.45,-.08],[Math.PI/2,0,0]),q(e,.42,.4,.18,J.white,0,.62,.17,.04),e.box(.06,.02,.04,J.steel,[0,.83,.17]),e.build()}function py(e){let t=Tv();return q(t,e,.55,.46,J.walnut,0,.55,0,.02),q(t,e+.02,.05,.48,J.white,0,.85,0,.01),t.cyl(.18,.14,.1,J.white,[0,.92,-.02],[0,0,0],18),t.cyl(.012,.012,.2,J.steel,[0,1,.15]),t.cyl(.01,.01,.1,J.steel,[0,1.1,.1],[Math.PI/2,0,0]),q(t,e*.8,.8,.03,0xc9dbe3,0,1.65,.22,.015),q(t,e*.82,.82,.02,J.black,0,1.65,.235,.01),t.build()}function my(e,t,n){let r=Tv();q(r,e,.04,t,J.white,0,.74,0,.01);for(let n of[-e/2+.05,e/2-.05])r.box(.04,.72,t-.1,J.black,[n,.36,0]);let i=e>1.3;for(let e of i?[-.28,.28]:[0])q(r,.55,.33,.03,J.black,e,1.06,t/2-.2,.01,[0,e?-Math.sign(e)*.25:0,0]),r.box(.51,.29,.005,1784412,[e,1.06,t/2-.218]),r.box(.04,.16,.04,J.black,[e,.84,t/2-.18]);return r.box(.42,.02,.14,2829099,[0,.77,-.05]),q(r,.06,.025,.1,2829099,.3,.775,-.05,.01),q(r,.2,.42,.42,1381914,-e/2+.2,.24,0,.02),r.box(.01,.3,.005,58879,[-e/2+.31,.26,-.211]),r.build()}function hy(e){let t=Tv();q(t,.5,.08,.48,e,0,.5,0,.03),q(t,.46,.6,.08,e,0,.88,.24,.04,[-.12,0,0]),t.cyl(.025,.025,.35,J.black,[0,.3,0]);for(let e=0;e<5;e++){let n=e/5*Math.PI*2;t.box(.03,.03,.3,J.black,[Math.sin(n)*.15,.06,Math.cos(n)*.15],[0,n,0]),t.sphere(.03,J.black,[Math.sin(n)*.3,.03,Math.cos(n)*.3],1,6)}for(let e of[-.27,.27])t.box(.04,.2,.3,J.black,[e,.62,.02]);return t.build()}function gy(e,t){let n=Tv();q(n,e,.18,t,J.walnut,0,.72,0,.04),n.box(e-.2,.02,t-.2,J.felt,[0,.815,0]);for(let r of[-e/2+.15,e/2-.15])for(let e of[-t/2+.15,t/2-.15])n.cyl(.07,.09,.64,J.walnut,[r,.32,e],[0,0,0],10);return[0xffffff,0xf1c40f,2719929,0xc0392b,9323693,0xe67e22,2600544,1118481].forEach((e,t)=>n.sphere(.03,e,[-.2+t%4*.07,.85,-.1+Math.floor(t/4)*.07],1,8)),n.cyl(.008,.012,1.4,0xd2a86c,[.2,.84,.25],[0,.4,Math.PI/2],6),n.build()}function _y(e){let t=Tv();q(t,.7,1.8,.75,J.black,0,.9,0,.03),q(t,.72,.14,.4,e,0,1.7,-.18,.02),t.box(.56,.45,.02,731722,[0,1.3,-.3],[.2,0,0]),q(t,.66,.06,.3,2829099,0,.98,-.38,.01);for(let e=0;e<4;e++)t.cyl(.025,.025,.02,[0xe74c3c,0xf1c40f,3066993,3447003][e],[.02+e*.07,1.02,-.4],[0,0,0],8);return t.sphere(.03,0xe74c3c,[-.18,1.06,-.4],1,8),t.box(.69,.5,.01,e,[0,.45,-.376]),t.build()}function vy(e){let t=Tv(),n=7229228;t.box(e,e,e,0xa47a48,[0,e/2,0]);for(let r of[-1,1])for(let i of[`x`,`z`]){let a=i===`x`?[r*(e/2+.005),e/2,0]:[0,e/2,r*(e/2+.005)],o=i===`x`?[.012,e,.09]:[.09,e,.012];t.box(...i===`x`?[.014,.09,e]:[e,.09,.014],n,[a[0],e-.045,a[2]]),t.box(...i===`x`?[.014,.09,e]:[e,.09,.014],n,[a[0],.045,a[2]]),t.box(...o,n,[a[0]+(i===`x`?0:-e/2+.045),e/2,a[2]+(i===`x`?-e/2+.045:0)]),t.box(...o,n,[a[0]+(i===`x`?0:e/2-.045),e/2,a[2]+(i===`x`?e/2-.045:0)]),t.box(...i===`x`?[.012,e*1.3,.08]:[.08,e*1.3,.012],n,[a[0],e/2,a[2]],i===`x`?[.78,0,0]:[0,0,.78])}return t.box(e-.02,.012,e-.02,n,[0,e+.004,0]),t.build()}function yy(e=3042724){let t=Tv();t.cyl(.3,.3,.9,e,[0,.45,0],[0,0,0],18);for(let n of[.15,.45,.75])t.add(new nu(.302,.015,4,20),Ev(e,.6),[0,n,0],[Math.PI/2,0,0]);return t.cyl(.27,.27,.01,Ev(e,.8),[0,.905,0],[0,0,0],18),t.build()}function by(e,t=!1){let n=Tv(),r=[0xb5563a,J.white,2829099,0xc9b79c][Math.floor(e()*4)],i=t?.5:.36;n.cyl(.2,.15,i,r,[0,i/2,0],[0,0,0],16),n.cyl(.18,.18,.02,3877402,[0,i-.01,0],[0,0,0],14);let a=t?12:8;for(let r=0;r<a;r++){let o=r/a*Math.PI*2+e(),s=.35+e()*(t?.6:.3);n.add(new Sl(.06,s,4),[4099649,3112242,5025616][r%3],[Math.sin(o)*.08,i+s/2-.05,Math.cos(o)*.08],[Math.cos(o)*.4,0,-Math.sin(o)*.4],[1,1,.35])}return n.build()}function xy(){let e=Tv();return e.cyl(.16,.18,.03,J.black,[0,.015,0],[0,0,0],16),e.cyl(.012,.012,1.5,J.black,[0,.77,0]),e.cyl(.14,.22,.3,J.cream,[0,1.6,0],[0,0,0],18),e.build()}function Sy(e){let t=Tv(),n=1911350;q(t,1.8,.6,4.3,e,0,.62,0,.18),q(t,1.62,.55,2.2,e,0,1.15,.2,.2),t.box(1.5,.42,.02,n,[0,1.13,-.91],[-.55,0,0]),t.box(1.5,.4,.02,n,[0,1.13,1.31],[.6,0,0]);for(let e of[-.815,.815])t.box(.02,.36,1.9,n,[e,1.16,.2]);for(let e of[-.8,.8])for(let n of[-1.35,1.35])t.cyl(.34,.34,.24,1315860,[+e,.34,n],[0,0,Math.PI/2],18),t.cyl(.2,.2,.25,0xc9ced4,[+e,.34,n],[0,0,Math.PI/2],10);for(let e of[-.6,.6])t.box(.38,.12,.03,0xfff6d5,[e,.75,-2.15]),t.box(.36,.1,.03,0xd62424,[e,.78,2.15]);t.box(.9,.18,.03,1776411,[0,.55,-2.16]),t.box(.5,.12,.02,0xf0f0f0,[0,.45,2.17]),t.box(1.82,.12,4.32,1776411,[0,.33,0]);for(let n of[-.95,.95])t.box(.12,.08,.16,e,[n,1,-.75]);return t.box(1.4,.02,.02,0xd8dde2,[0,.95,-2.16]),t.build()}var Cy={value:0},wy=new Map;function Ty(e){if(wy.has(e))return wy.get(e);let t=new pu({map:e,alphaTest:.45,side:2,vertexColors:!0,roughness:.85});return t.onBeforeCompile=e=>{e.uniforms.uWind=Cy,e.vertexShader=`uniform float uWind;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      float wk = max(0.0, position.y - 1.2) * 0.035;
      float ph = position.x * 0.7 + position.z * 0.5;
      transformed.x += sin(uWind * 1.7 + ph) * wk + sin(uWind * 4.3 + ph * 3.0) * wk * 0.25;
      transformed.z += cos(uWind * 1.3 + ph) * wk * 0.7;`)},wy.set(e,t),t}var Ey=null;function e2(e){if(!Ey){let t=e.map.clone();t.repeat.set(2,3),t.needsUpdate=!0;let n=e.normalMap?e.normalMap.clone():null;n&&(n.repeat.set(2,3),n.needsUpdate=!0),Ey=new pu({map:t,normalMap:n,vertexColors:!0,roughness:.95})}return Ey}function t2(e,t,n,r,i,a,o=7){let s=new U().subVectors(n,t),c=new xl(i,r,s.length(),o,1),l=new wn().setFromUnitVectors(new U(0,1,0),s.normalize()),u=new ri().setFromQuaternion(l),d=t.clone().add(n).multiplyScalar(.5);e.add(c,a,[d.x,d.y,d.z],[u.x,u.y,u.z])}function n2(e,t,n,r,i){for(let a=0;a<3;a++){let a=new El(n,n);e.add(a,r,[t.x,t.y,t.z],[i()*Math.PI,i()*Math.PI,i()*Math.PI])}}function r2(e,t,n,r,i=1){let a=e.attributes.position,o=e.attributes.normal,s=new U;for(let e=0;e<a.count;e++)s.set(a.getX(e)-t,(a.getY(e)-n)/i,a.getZ(e)-r).normalize(),s.y=s.y*.8+.25,s.normalize(),o.setXYZ(e,s.x,s.y,s.z);return o.needsUpdate=!0,e}var i2=0xc9b8a4,a2=0x9c8a76;function o2(e,t=1){let n=Tv(),r=Tv(),i=t,a=(2.3+e()*.8)*i,o=new U((e()-.5)*.3,0,(e()-.5)*.3).multiplyScalar(i),s=new U(o.x,a,o.z);t2(n,new U(0,0,0),s,.26*i,.15*i,i2,10);for(let t=0;t<5;t++){let r=t/5*Math.PI*2+e()*.5;t2(n,new U(Math.cos(r)*.45*i,.02,Math.sin(r)*.45*i),new U(Math.cos(r)*.08*i,.5*i,Math.sin(r)*.08*i),.06*i,.12*i,a2,6)}let c=new U(o.x,a+1.5*i,o.z),l=[],u=5+Math.floor(e()*3);for(let t=0;t<u;t++){let r=t/u*Math.PI*2+e()*.6,s=a*(.65+e()*.35),c=new U(o.x*s/a,s,o.z*s/a),d=.6+e()*.7,f=(1.4+e()*.9)*i,p=c.clone().add(new U(Math.cos(r)*f,d*f,Math.sin(r)*f));t2(n,c,p,.1*i,.05*i,i2,6),l.push(p);for(let t=0;t<2;t++){let t=r+(e()-.5)*1.6,a=f*(.45+e()*.3),o=c.clone().lerp(p,.5+e()*.3),s=o.clone().add(new U(Math.cos(t)*a,(.3+e()*.8)*a,Math.sin(t)*a));t2(n,o,s,.045*i,.02*i,i2,5),l.push(s)}}l.push(s.clone().add(new U(0,1.4*i,0))),t2(n,s,l[l.length-1],.12*i,.04*i,i2,6);let d=[0x9fc27a,8826978,0xb5cf86,8365658,0xa9c98a];for(let t of l)for(let n=0;n<3;n++)n2(r,t.clone().add(new U((e()-.5)*.9,(e()-.3)*.7,(e()-.5)*.9).multiplyScalar(i)),(1.8+e()*.7)*i,d[Math.floor(e()*5)],e);for(let t=0;t<22;t++){let t=e()*Math.PI*2,n=Math.sqrt(e())*2*i;n2(r,c.clone().add(new U(Math.cos(t)*n,(e()-.4)*1.7*i,Math.sin(t)*n)),(1.9+e()*.7)*i,d[Math.floor(e()*5)],e)}let f=r2(r.build(),c.x,c.y,c.z,.8);return{trunk:n.build(),leaves:f}}function s2(e,t=1){let n=Tv(),r=Tv(),i=t,a=(6.5+e()*2)*i;t2(n,new U(0,0,0),new U(0,a,0),.22*i,.03*i,0xa08a78,9);let o=[0xa6c49a,9680264,0xb8d0a8];for(let t=0;t<13;t++){let n=t/12,s=(1.3+n*(a/i-1.9))*i,c=(2.3*(1-n)+.45)*i,l=10-Math.floor(n*4);for(let a=0;a<l;a++){let u=a/l*Math.PI*2+e()*.5+t,d=new El(c,Math.max(.6*i,c*.75));d.translate(c/2,0,0),d.rotateX(Math.PI/2*(.25+e()*.5)),d.rotateZ(-(.25+e()*.2)-n*.1),d.rotateY(u),r.add(d,o[Math.floor(e()*3)],[0,s,0])}}let s=new El(.5*i,1.1*i);s.rotateZ(Math.PI/2),r.add(s,o[0],[0,a-.2*i,0],[0,0,Math.PI/2]),r.add(s,o[0],[0,a-.2*i,0],[0,Math.PI/2,Math.PI/2]);let c=r2(r.build(),0,a*.45,0,1.8);return{trunk:n.build(),leaves:c}}function c2(e,t=1,n=!1){let r=Tv();for(let n=0;n<4;n++){let i=e()*6.28,a=e()*.3*t;r.add(new wl(.45*t,1),[3108650,3899187][n%2],[Math.cos(i)*a,.35*t,Math.sin(i)*a],[e(),e(),0],[1,.8,1])}if(n)for(let n=0;n<10;n++){let i=e()*6.28,a=.35*t;r.sphere(.05,[0xff6f91,0xffd166,0xffffff,0xc77dff][n%4],[Math.cos(i)*a,.4*t+e()*.3*t,Math.sin(i)*a],1,6)}return r.build()}function l2(){let e=Tv();return e.cyl(.1,.14,.4,2829875,[0,.2,0]),e.cyl(.05,.06,5.2,2829875,[0,2.8,0],[0,0,0],8),e.box(.08,.08,1.2,2829875,[0,5.35,-.55]),q(e,.3,.1,.55,2829875,0,5.3,-1.1,.03),e.box(.24,.02,.45,0xfff1c4,[0,5.24,-1.1]),e.build()}function u2(){let e=Tv();return e.box(.08,1,.08,3815994,[0,.5,0]),q(e,.3,.26,.45,3039114,0,1.12,0,.08),e.box(.03,.14,.03,0xd62424,[.16,1.2,.1]),e.build()}function d2(){let e=Tv();e.cyl(.55,.55,.04,J.white,[0,.72,0],[0,0,0],20),e.cyl(.03,.03,.72,J.black,[0,.36,0]),e.cyl(.03,.03,2.3,J.black,[0,1.15,0]),e.add(new Sl(1.4,.45,10),0xe76f51,[0,2.3,0]);for(let t=0;t<4;t++){let n=t*Math.PI/2;q(e,.42,.04,.42,J.white,Math.sin(n)*.85,.45,Math.cos(n)*.85,.02),q(e,.42,.4,.04,J.white,Math.sin(n)*1.05,.67,Math.cos(n)*1.05,.02,[0,n,0])}return e.build()}function f2(e){let t=Tv();q(t,.65,.08,1.4,J.white,0,.32,.2,.03),q(t,.6,.08,.6,e,0,.55,-.6,.03,[.6,0,0]),q(t,.6,.06,1.3,e,0,.38,.22,.03);for(let e of[-.28,.28])for(let n of[-.4,.8])t.box(.04,.3,.04,J.white,[e,.15,n]);return t.build()}function p2(){let e=Tv();e.sphere(.32,J.black,[0,.85,0],[1,.6,1],14),e.cyl(.33,.33,.04,3355443,[0,.85,0],[0,0,0],16);for(let t=0;t<3;t++){let n=t/3*6.28;e.box(.03,.75,.03,3355443,[Math.sin(n)*.22,.38,Math.cos(n)*.22],[Math.cos(n)*.15,0,-Math.sin(n)*.15])}return e.box(.1,.03,.03,J.steel,[0,1.06,0]),e.build()}function m2(e,t){let n=Tv();for(let t of[-e/2,e/2])for(let e of[-.2,.2])n.box(.04,1.9,.04,8028038,[t,.95,e]);for(let r=0;r<4;r++){let i=.15+r*.55;if(n.box(e,.03,.45,9080726,[0,i,0]),r===3)break;let a=-e/2+.05;for(;a<e/2-.3;){let e=.25+t()*.2,r=.18+t()*.25;q(n,e,r,.36,[0xc9a26b,9132587,3042724,0xc0392b,6122878][Math.floor(t()*5)],a+e/2,i+.015+r/2,0,.01),a+=e+.04}}return n.build()}function h2(e=J.black){let t=Tv();return t.cyl(.006,.006,.9,J.black,[0,-.45,0],[0,0,0],4),t.cyl(.05,.25,.22,e,[0,-1,0],[0,0,0],20),t.cyl(.2,.2,.01,0xfff3d1,[0,-1.11,0],[0,0,0],18),t.build()}var g2={petite:{cols:3,rows:2,size:[6.5,8],yard:8,items:[2,3],label:`Petite maison`},moyenne:{cols:4,rows:3,size:[6.5,8.5],yard:10,items:[2,3],label:`Maison moyenne`},grande:{cols:6,rows:4,size:[7,9],yard:12,items:[2,4],label:`Grande maison`},ecole:{cols:5,rows:3,size:[7,8.5],rowSizes:[[7,8],[3.4,3.8],[7,8]],yard:12,items:[2,3],label:`École`,layout:(e,t,n)=>t===1?`couloir`:t===0?[`classe`,`classe`,`cantine`,`cantine`,`classe`][e]:[`gymnase`,`gymnase`,`classe`,`bain`,`bureau`][e],open:(e,t)=>e===t&&[`couloir`,`cantine`,`gymnase`].includes(e)?!0:void 0},supermarche:{cols:4,rows:3,size:[9,10.5],yard:12,items:[3,4],label:`Supermarché`,layout:(e,t)=>t===0?[`caisse`,`caisse`,`caisse`,`bureau`][e]:t===1?`rayon`:[`reserve`,`rayon`,`rayon`,`reserve`][e],open:(e,t)=>[`rayon`,`caisse`].includes(e)&&[`rayon`,`caisse`].includes(t)?!0:e===`reserve`&&t===`reserve`?!1:void 0},manoir:{cols:5,rows:4,size:[7.5,9.5],yard:14,items:[2,3],label:`Manoir`,types:[`grandsalon`,`salleamanger`,`bibliotheque`,`chambre`,`chambre`,`bain`,`bureau`,`jeux`,`cuisine`,`hall`],layout:(e,t,n,r)=>e===2&&t<=1?`hall`:null,open:(e,t)=>e===`hall`&&t===`hall`||void 0}},_2=3.1,v2=.24,y2=1.5,b2=2.3,x2=[`salon`,`cuisine`,`chambre`,`bain`,`bureau`,`jeux`,`garage`],S2=[`#e9e4da`,`#dfe6e8`,`#e8ddd6`,`#dde3d6`,`#f0ece4`,`#d9dde6`];function C2(e,t,n={trees:200,grass:1500}){let r=g2[e]||g2.moyenne,i=T1(t),a=new x0,o=new xi,s=new xi;o.add(s);let c=new a0,l=new p0,u=new p0,d=new p0,f=e=>new pu(e);c.define(`grass`,f({...hv(),roughness:1}),5),c.define(`path`,f({...sv(),roughness:.9}),1.6),c.define(`asphalt`,f({...cv(),roughness:.92}),6),c.define(`sidewalk`,f({...ov(`#a3a29e`),roughness:.9}),2),c.define(`render`,f({...lv(`#efede8`),roughness:.92}),3),c.define(`renderGrey`,f({...lv(`#6d7177`),roughness:.9}),3),c.define(`cladding`,f({...uv(`#8a5a34`),roughness:.7}),2),c.define(`brick`,f({...dv(),roughness:.9}),2.4),c.define(`stone`,f({...fv(),roughness:.95}),1.5),c.define(`wood0`,f({...rv(0),roughness:.55}),3),c.define(`wood1`,f({...rv(1),roughness:.5}),3),c.define(`wood2`,f({...rv(2),roughness:.55}),3),c.define(`tile`,f({...iv(!1),roughness:.25}),1.4),c.define(`tileDark`,f({...iv(!0),roughness:.3}),1.4),c.define(`carpetR`,f({...av(`#7d2f3a`),roughness:1}),2),c.define(`carpetB`,f({...av(`#2f4d7d`),roughness:1}),2),c.define(`concrete`,f({...ov(),roughness:.9}),2),c.define(`trim`,f({color:0xf5f3ee,roughness:.45}),1),c.define(`frame`,f({color:2829875,roughness:.4,metalness:.3}),1),c.define(`wallTop`,f({color:0x9a948a,roughness:.9}),1),c.define(`ceiling`,f({color:0xf7f6f2,roughness:.95,emissive:0xece8e0,emissiveIntensity:.8}),1,{shadow:!1}),S2.forEach((e,t)=>c.define(`paint`+t,f({...lv(e),roughness:.9}),2.5)),c.define(`accent0`,f({...uv(`#7b5434`),roughness:.6}),1.6),c.define(`accent1`,f({...lv(`#3d5a6c`),roughness:.9}),2.5),c.define(`accent2`,f({...lv(`#6b7a4f`),roughness:.9}),2.5),c.define(`glass`,new pu({color:0xa8d4f0,transparent:!0,opacity:.18,roughness:.02,metalness:.9,depthWrite:!1,envMapIntensity:1.5}),1),c.define(`doorWood`,f({...uv(`#6b4527`),roughness:.6}),1.2);let p=[],m=new xi,h=f({...uv(`#6b4527`),roughness:.6}),g=new tu(.035,10,8),_=f({color:0xc8a24a,roughness:.3,metalness:.9});c.define(`hedge`,f({..._v(`#2f6b2a`),roughness:1}),1.2),c.define(`fence`,f({...uv(`#9c7650`),roughness:.8}),1.5),c.define(`dirt`,f({...tv(`dirt`,256,256,(e,t,n)=>{e.fillStyle=`#6b5035`,e.fillRect(0,0,t,n),nv(e,t,n,12e3,.2,2)},{normal:2}),roughness:1}),1.5),c.define(`rugA`,f({...vv(`#c9b79c`,`#7d2f3a`),roughness:1}),1,{shadow:!1}),c.define(`rugB`,f({...vv(`#2f3e56`,`#d9a441`),roughness:1}),1,{shadow:!1}),c.define(`water`,new pu({color:2795209,roughness:.05,metalness:.2,transparent:!0,opacity:.85,envMapIntensity:1.6}),3),c.define(`roof`,f({...mv(`#3f444c`),roughness:.8,side:2}),1,{group:`roof`}),c.define(`roofRed`,f({...mv(`#8c3b2a`),roughness:.8}),1),c.define(`roofGrey`,f({...mv(`#4b5058`),roughness:.8}),1),c.define(`gable`,f({...lv(`#efede8`),roughness:.92,side:2}),3,{group:`roof`}),c.define(`chimney`,f({...dv(),roughness:.9}),2.4,{group:`roof`});for(let e of[`siding0`,`siding1`,`siding2`])c.define(e,f({...pv([`#d8d2c4`,`#a9b8c2`,`#c9a98e`][+e.slice(-1)]),roughness:.85}),2);c.define(`paintings0`,f({...yv(0),roughness:.6}),1,{shadow:!1}),c.define(`paintings1`,f({...yv(1),roughness:.6}),1,{shadow:!1}),c.define(`paintings2`,f({...yv(2),roughness:.6}),1,{shadow:!1});let v=[],y=[];for(let e=0;e<r.cols;e++){let t=r.colSizes?.[e]||r.size;v.push(Math.round(i.range(t[0],t[1])*2)/2)}for(let e=0;e<r.rows;e++){let t=r.rowSizes?.[e]||r.size;y.push(Math.round(i.range(t[0],t[1])*2)/2)}let b=v.reduce((e,t)=>e+t,0),x=y.reduce((e,t)=>e+t,0),S=-b/2,C=-x/2,w=[S];v.forEach(e=>w.push(w[w.length-1]+e));let T=[C];y.forEach(e=>T.push(T[T.length-1]+e));let E=[];for(let e=0;e<r.rows;e++)for(let t=0;t<r.cols;t++){let n=i()<.45;E.push({i:t,j:e,x0:w[t],x1:w[t+1],z0:T[e],z1:T[e+1],type:(r.types||x2)[Math.floor(i()*(r.types||x2).length)],paper:`paint`+Math.floor(i()*S2.length),accentSide:n?i.int(0,3):-1,accentMat:`accent`+i.int(0,2),rects:[]})}if(r.layout)for(let e of E){let t=r.layout(e.i,e.j,i,r);t&&(e.type=t)}else E[0].type=`salon`,E.length>2&&(E[E.length-1].type=`cuisine`),E.length>4&&(E[1].type=`chambre`);let D=(e,t)=>E[t*r.cols+e],O=(e,t)=>e.accentSide===t?e.accentMat:e.paper,k=r.yard,A={minX:S-k,maxX:S+b+k,minZ:C-k,maxZ:C+x+k},j=(e,t)=>e.x0<t.x1&&e.x1>t.x0&&e.z0<t.z1&&e.z1>t.z0;c.box(-400,-.5,-400,400,0,400,[null,null,`grass`,null,null,null]),c.box(S-1.4,0,C-1.4,S+b+1.4,.025,C+x+1.4,[null,null,`path`,null,null,null]);let ee={salon:`wood0`,cuisine:`tileDark`,chambre:i()<.5?`wood2`:`carpetB`,bain:`tile`,bureau:`wood1`,jeux:`carpetR`,garage:`concrete`,classe:`wood1`,couloir:`tile`,cantine:`tileDark`,gymnase:`wood0`,rayon:`tile`,caisse:`tile`,reserve:`concrete`,grandsalon:`wood2`,salleamanger:`wood0`,bibliotheque:`carpetR`,hall:`tileDark`};for(let e of E)c.box(e.x0,.025,e.z0,e.x1,.04,e.z1,[null,null,ee[e.type],null,null,null]);for(let e of E){let t=ee[e.type];e.step=t.startsWith(`wood`)?`wood`:t.startsWith(`carpet`)?`carpet`:t===`concrete`?`concrete`:`tile`}for(let e of E){c.box(e.x0,_2,e.z0,e.x1,3.11,e.z1,[null,null,null,`ceiling`,null,null]),a.add(e.x0,_2,e.z0,e.x1,3.3000000000000003,e.z1,{solid:!1});let t=v2/2;c.box(e.x0+t,3.02,e.z0+t,e.x1-t,_2,e.z0+t+.05,`trim`),c.box(e.x0+t,3.02,e.z1-t-.05,e.x1-t,_2,e.z1-t,`trim`),c.box(e.x0+t,3.02,e.z0+t,e.x0+t+.05,_2,e.z1-t,`trim`),c.box(e.x1-t-.05,3.02,e.z0+t,e.x1-t,_2,e.z1-t,`trim`);let n=(e.x0+e.x1)/2,r=(e.z0+e.z1)/2;if([`cuisine`,`bureau`,`garage`,`bain`,`classe`,`couloir`,`cantine`,`gymnase`,`rayon`,`caisse`,`reserve`].includes(e.type))for(let e of[-1.4,1.4])for(let t of[-1.4,1.4])d.cyl(.09,.09,.02,0xfff4d6,[n+e,3.0900000000000003,r+t],[0,0,0],12);else d.cyl(.32,.32,.03,0xfff4d6,[n,3.08,r],[0,0,0],24),l.cyl(.36,.36,.02,0xdedede,[n,3.095,r],[0,0,0],24)}let M=[],te=[],N=[],ne=[],re=[],ie=0;function ae(e,t,n,r,i,o){let s=new vl(r-e,i-t,o-n);s.translate((e+r)/2,(t+i)/2,(n+o)/2);let c=s.attributes.position.count,l=a.add(e,t,Math.min(n,o)-.02,r,i,Math.max(n,o)+.02,{bullet:!1});ne.push({id:ne.length,x0:e,y0:t,z0:n-.02,x1:r,y1:i,z1:o+.02,box:l,vStart:ie,vCount:c,broken:!1}),ie+=c,re.push(s)}function oe(e,t,n,r,i,o,s){c.box(e,t,n,r,i,o,s),a.add(e,t,n,r,i,o)}function se(e,t,n){let r=[],i=e;n.sort((e,t)=>e.at-t.at);for(let a of n){let n=Math.max(e+.35,a.at-a.w/2),o=Math.min(t-.35,a.at+a.w/2);o<=n||n<i+.05||(n>i&&r.push({a:i,b:n,kind:`solid`}),r.push({a:n,b:o,kind:a.kind}),i=o)}return i<t&&r.push({a:i,b:t,kind:`solid`}),r}function ce(e,t,n,r,a,o,s=0,l=-1){let u=e-v2/2,d=e+v2/2;for(let f of se(t,n,r)){let r=[null,null,`wallTop`,null,o,a];if(f.kind===`solid`&&oe(f.a,0,u,f.b,_2,d,[f.b>=n?o:null,f.a<=t?o:null,`wallTop`,null,o,a]),f.kind!==`solid`){let e=f.kind===`door`?0:.95,t=f.kind===`door`?b2:2.25;c.box(f.a,e,u,f.a,t,d,[o,null,null,null,null,null]),c.box(f.b,e,u,f.b,t,d,[null,o,null,null,null,null])}if(f.kind===`door`?(oe(f.a,b2,u,f.b,_2,d,r),P(f.a,f.b,e,`x`,0,b2,s),M.push({x0:f.a-.25,x1:f.b+.25,z0:e-1.4,z1:e+1.4}),s?N.push({x:(f.a+f.b)/2,z:e,axis:`x`,out:s,w:f.b-f.a}):i()<.8&&ue(f.a,f.b,e,`x`,l)):f.kind===`window`&&(oe(f.a,0,u,f.b,.95,d,r),oe(f.a,2.25,u,f.b,_2,d,r),ae(f.a,.95,e-.012,f.b,2.25,e+.012),P(f.a,f.b,e,`x`,.95,2.25,s,!0),te.push({x0:f.a-.3,x1:f.b+.3,z0:e-.6,z1:e+.6})),s&&f.kind!==`door`){let e=s<0?u:d;c.box(f.a,0,Math.min(e,e+s*.05),f.b,.5,Math.max(e,e+s*.05),`stone`)}}}function le(e,t,n,r,a,o,s=0,l=-1){let u=e-v2/2,d=e+v2/2;for(let f of se(t,n,r)){let r=[o,a,`wallTop`,null,null,null];if(f.kind===`solid`&&oe(u,0,f.a,d,_2,f.b,[o,a,`wallTop`,null,f.b>=n?o:null,f.a<=t?o:null]),f.kind!==`solid`){let e=f.kind===`door`?0:.95,t=f.kind===`door`?b2:2.25;c.box(u,e,f.a,d,t,f.a,[null,null,null,null,o,null]),c.box(u,e,f.b,d,t,f.b,[null,null,null,null,null,o])}if(f.kind===`door`?(oe(u,b2,f.a,d,_2,f.b,r),P(f.a,f.b,e,`z`,0,b2,s),M.push({x0:e-1.4,x1:e+1.4,z0:f.a-.25,z1:f.b+.25}),s?N.push({x:e,z:(f.a+f.b)/2,axis:`z`,out:s,w:f.b-f.a}):i()<.8&&ue(f.a,f.b,e,`z`,l)):f.kind===`window`&&(oe(u,0,f.a,d,.95,f.b,r),oe(u,2.25,f.a,d,_2,f.b,r),ae(e-.012,.95,f.a,e+.012,2.25,f.b),P(f.a,f.b,e,`z`,.95,2.25,s,!0),te.push({x0:e-.6,x1:e+.6,z0:f.a-.3,z1:f.b+.3})),s&&f.kind!==`door`){let e=s<0?u:d;c.box(Math.min(e,e+s*.05),0,f.a,Math.max(e,e+s*.05),.5,f.b,`stone`)}}}function P(e,t,n,r,a,o,s,u){let d=.155,f=.07,p=u?`frame`:`trim`,m=(e,t,n,i,a,o,s)=>r===`x`?c.box(e,a,n,t,o,i,s):c.box(n,a,e,i,o,t,s);if(m(e-f,e,n-d,n+d,a,o+f,p),m(t,t+f,n-d,n+d,a,o+f,p),m(e-f,t+f,n-d,n+d,o,o+f,p),u){m(e-f,t+f,n-d,n+d,a-.04,a,`frame`);let c=(e+t)/2;if(m(c-.025,c+.025,n-.04,n+.04,a,o,`frame`),m(e,t,n-.04,n+.04,a+(o-a)*.62,a+(o-a)*.62+.04,`frame`),s){let o=s;m(e-.12,t+.12,o<0?n-d-.12:n+d-.02,o<0?n-d+.02:n+d+.12,a-.07,a-.02,`trim`);let c=-o,u=c<0?n-d-.09:n+d+.03,f=u+.06,p=[0xd8cbb3,8162201,0xa65f4b,0xe7e3da][Math.floor(i()*4)];for(let[n,i]of[[e-.35,e+.05],[t-.05,t+.35]])for(let e=0;e<4;e++){let t=(i-n)/4,a=new vl(r===`x`?t*1.05:.06,2.45,r===`x`?.06:t*1.05),o=n+t*(e+.5),s=(u+f)/2+(e%2?.025:-.025)*c;l.add(a,e%2?p:new W(p).multiplyScalar(.88).getHex(),r===`x`?[o,1.45,s]:[s,1.45,o])}l.add(new xl(.015,.015,t-e+.9,6),2829099,r===`x`?[(e+t)/2,2.72,(u+f)/2]:[(u+f)/2,2.72,(e+t)/2],r===`x`?[0,0,Math.PI/2]:[Math.PI/2,0,0])}}}function ue(e,t,n,r,i){let o=t-e-.05,s=.05,c=i<0?n-v2/2-o:n+v2/2,l=i<0?n-v2/2:n+v2/2+o,u=p.length,d=r===`x`?a.add(e,0,c,e+.06,b2,l):a.add(c,0,e,l,b2,e+.06),f=r===`x`?a.add(e,0,n-.05,t,b2,n+.05,{solid:!1,bullet:!1}):a.add(n-.05,0,e,n+.05,b2,t,{solid:!1,bullet:!1});d.mat=f.mat=`w`,d.door=f.door=u;let v=new xi,y=new G(r===`x`?new vl(o,2.26,s):new vl(s,2.26,o),h);y.castShadow=y.receiveShadow=!0,r===`x`?(v.position.set(e+.03,0,n),y.position.set(o/2+.01,1.14,0)):(v.position.set(n,0,e+.03),y.position.set(0,1.14,o/2+.01)),v.add(y);for(let e of[-1,1]){let t=new G(g,_);r===`x`?t.position.set(o-.07,1.05,e*.055):t.position.set(e*.055,1.05,o-.07),v.add(t)}let b=r===`x`?i>0?-Math.PI/2:Math.PI/2:i>0?Math.PI/2:-Math.PI/2;v.rotation.y=b,m.add(v);let x=r===`x`?(e+t)/2:n,S=r===`x`?n:(e+t)/2;p.push({id:u,axis:r,a:e,b:t,c:n,side:i,L:o,pivot:v,openBox:d,closedBox:f,openAng:b,ang:b,open:!0,barr:0,x,z:S})}for(let e=0;e<r.rows;e++)for(let t=0;t<r.cols-1;t++){let n=w[t+1],a=T[e],o=T[e+1],s=D(t,e),c=D(t+1,e),l=r.open?.(s.type,c.type)??r.open?.(c.type,s.type);if(l===!0||l==null&&i()<.12&&s.type!==`bain`&&c.type!==`bain`){M.push({x0:n-1.4,x1:n+1.4,z0:a,z1:o});continue}let u=[{at:i.range(a+1.5,o-1.5),w:y2,kind:`door`}];i()<.2&&u.push({at:u[0].at<(a+o)/2?o-1.3:a+1.3,w:1.1,kind:`door`}),le(n,a,o,u,O(s,3),O(c,2),0,i()<.5?-1:1)}for(let e=0;e<r.rows-1;e++)for(let t=0;t<r.cols;t++){let n=T[e+1],a=w[t],o=w[t+1],s=D(t,e),c=D(t,e+1),l=r.open?.(s.type,c.type)??r.open?.(c.type,s.type);l===!0||l==null&&i()<.12&&s.type!==`bain`&&c.type!==`bain`?M.push({x0:a,x1:o,z0:n-1.4,z1:n+1.4}):ce(n,a,o,[{at:i.range(a+1.5,o-1.5),w:y2,kind:`door`}],O(s,1),O(c,0),0,i()<.5?-1:1)}let de=()=>i()<.3?`cladding`:`render`,fe=(e,t,n)=>{let r=[],a=Math.max(1,Math.round(e/4.2));for(let o=0;o<a;o++){let s=t+(o+.5)*e/a+i.range(-.4,.4),c=n(o,a);r.push({at:s,w:c?y2:i.range(1.4,2),kind:c?`door`:`window`})}return r};for(let e=0;e<r.cols;e++){let t=w[e],n=w[e+1],a=n-t;ce(C,t,n,fe(a,t,t=>t===0&&(e===1||i()<.3)),de(),O(D(e,0),0),-1),ce(C+x,t,n,fe(a,t,(t,n)=>t===n-1&&(e===r.cols-2||i()<.25)),O(D(e,r.rows-1),1),de(),1)}for(let e=0;e<r.rows;e++){let t=T[e],n=T[e+1],a=n-t;le(S,t,n,fe(a,t,()=>i()<.3),de(),O(D(0,e),2),-1),le(S+b,t,n,fe(a,t,()=>i()<.3),O(D(r.cols-1,e),3),de(),1)}for(let e of[S,S+b])for(let t of[C,C+x])oe(e-.2,0,t-.2,e+.2,3.15,t+.2,`renderGrey`);for(let e of E){let t=v2/2;c.box(e.x0+t,.04,e.z0+t,e.x1-t,.13,e.z0+t+.02,`trim`),c.box(e.x0+t,.04,e.z1-t-.02,e.x1-t,.13,e.z1-t,`trim`),c.box(e.x0+t,.04,e.z0+t,e.x0+t+.02,.13,e.z1-t,`trim`),c.box(e.x1-t-.02,.04,e.z0+t,e.x1-t,.13,e.z1-t,`trim`)}{let e=b>=x,t=e?x:b,n=Math.min(5.5,t*.32),r=.6,a=_0(b+.4,x+.4,n,r,e,1.6),o=v0(b+.4,x+.4,n,r,e),l=c.buckets.get(`roof`).mat,d=c.buckets.get(`gable`).mat,f=new G(a,l);f.position.y=_2,f.castShadow=!0,f.receiveShadow=!0,s.add(f);let p=new G(o,d);p.position.y=_2,p.castShadow=!0,p.receiveShadow=!0,s.add(p);let m=(b+.4)/2+r,h=(x+.4)/2+r;if(e)for(let e of[-1,1]){u.box(m*2,.18,.05,2829875,[0,3.0500000000000003,e*h]),u.cyl(.07,.07,m*2,7172471,[0,3.06,e*(h+.05)],[0,0,Math.PI/2],8);for(let t of[-m+.3,m-.3])u.cyl(.045,.045,_2,7172471,[t,_2/2,e*(h+.05)],[0,0,0],8)}else for(let e of[-1,1]){u.box(.05,.18,h*2,2829875,[e*m,3.0500000000000003,0]),u.cyl(.07,.07,h*2,7172471,[e*(m+.05),3.06,0],[Math.PI/2,0,0],8);for(let t of[-h+.3,h-.3])u.cyl(.045,.045,_2,7172471,[e*(m+.05),_2/2,t],[0,0,0],8)}let g=e?b*.25:t*.18,_=e?-t*.18:x*.25;if(c.box(g-.4,_2,_-.4,g+.4,_2+n+1,_+.4,`chimney`),u.box(.95,.1,.95,3816770,[g,_2+n+1.05,_]),u.cyl(.1,.1,.4,3816770,[g,_2+n+1.3,_],[0,0,0],10),i()<.7){let t=Math.atan2(n,(e?x:b)/2+r),i=Math.max(2,Math.floor((e?b:x)/3));for(let a=0;a<i;a++){let o=-((i-1)/2)+a,s=new p0;s.box(1.6,.05,1,1780292,[0,0,0]);for(let e=-1;e<=1;e++)s.box(.01,.052,1,9082536,[e*.53,0,0]);s.box(1.62,.055,.02,0xc9ced4,[0,0,.5]),s.box(1.62,.055,.02,0xc9ced4,[0,0,-.5]);let c=s.build(),l=((e?x:b)/2+r)*.5,d=_2+n*.5+.06;e?(c.rotateX(t),u.addBuilt(c,[o*1.75,d,l],0)):(c.rotateX(t),u.addBuilt(c,[l,d,o*1.75],Math.PI/2)),c.dispose()}}}for(let e of N){let t=e.out,n=e.w+.8;if(e.axis===`x`){let r=e.z+v2/2*t;c.box(e.x-n/2,.025,Math.min(r,r+t*1.3),e.x+n/2,.14,Math.max(r,r+t*1.3),`stone`),c.box(e.x-n/2-.2,2.55,Math.min(r,r+t*1.4),e.x+n/2+.2,2.65,Math.max(r,r+t*1.4),`frame`);for(let n of[-1,1])l.box(.12,.25,.12,2829875,[e.x+n*(e.w/2+.3),1.9,r+t*.08]),d.box(.08,.15,.04,0xffe2a8,[e.x+n*(e.w/2+.3),1.9,r+t*.15]);l.box(1,.02,.6,5981750,[e.x,.15,r+t*.5])}else{let r=e.x+v2/2*t;c.box(Math.min(r,r+t*1.3),.025,e.z-n/2,Math.max(r,r+t*1.3),.14,e.z+n/2,`stone`),c.box(Math.min(r,r+t*1.4),2.55,e.z-n/2-.2,Math.max(r,r+t*1.4),2.65,e.z+n/2+.2,`frame`);for(let n of[-1,1])l.box(.12,.25,.12,2829875,[r+t*.08,1.9,e.z+n*(e.w/2+.3)]),d.box(.04,.15,.08,0xffe2a8,[r+t*.15,1.9,e.z+n*(e.w/2+.3)]);l.box(.6,.02,1,5981750,[r+t*.5,.15,e.z])}}let F=(e,t,n,r,i,o,s)=>a.add(e,t,n,r,i,o,s),pe=[Math.PI,-Math.PI/2,0,Math.PI/2];function me(e,t,n,r,a=16,o=!1){let s=.16;for(let c=0;c<a;c++){let a=i.int(0,3),c,l;if(a===0){let r=i.range(e.x0+s,e.x1-s-t);c={x0:r,x1:r+t,z0:e.z0+s,z1:e.z0+s+n},l=0}else if(a===1){let r=i.range(e.x0+s,e.x1-s-t);c={x0:r,x1:r+t,z0:e.z1-s-n,z1:e.z1-s},l=2}else if(a===2){let r=i.range(e.z0+s,e.z1-s-t);c={x0:e.x0+s,x1:e.x0+s+n,z0:r,z1:r+t},l=1}else{let r=i.range(e.z0+s,e.z1-s-t);c={x0:e.x1-s-n,x1:e.x1-s,z0:r,z1:r+t},l=3}if(c.x0<e.x0+s-.01||c.x1>e.x1-s+.01||c.z0<e.z0+s-.01||c.z1>e.z1-s+.01||M.some(e=>j(e,c))||o&&te.some(e=>j(e,c)))continue;let u={x0:c.x0-.5,x1:c.x1+.5,z0:c.z0-.5,z1:c.z1+.5};if(!e.rects.some(e=>j(e,u)))return c.tall=o,e.rects.push(c),r(c,l,(c.x0+c.x1)/2,(c.z0+c.z1)/2),c}return null}function he(e,t,n,r,a=16,o=1){for(let s=0;s<a;s++){if(e.x1-e.x0-2*o-t<0||e.z1-e.z0-2*o-n<0)return null;let a=i.range(e.x0+o,e.x1-o-t),s=i.range(e.z0+o,e.z1-o-n),c={x0:a,x1:a+t,z0:s,z1:s+n};if(M.some(e=>j(e,c)))continue;let l={x0:a-.7,x1:a+t+.7,z0:s-.7,z1:s+n+.7};if(!e.rects.some(e=>j(e,l)))return e.rects.push(c),r(c,(a+a+t)/2,(s+s+n)/2),c}return null}let ge=(e,t,n,r)=>{l.addBuilt(e,[t,.04,n],r),e.dispose()};function _e(e,t,n,r,i,a,o=1.3){let s=e.x1-e.x0-2*o,c=e.z1-e.z0-2*o,l=Math.max(0,Math.floor((s+r)/(t+r))),u=Math.max(0,Math.floor((c+i)/(n+i))),d=e.x0+o+(s-(l*t+(l-1)*r))/2,f=e.z0+o+(c-(u*n+(u-1)*i))/2;for(let o=0;o<l;o++)for(let s=0;s<u;s++){let c=d+o*(t+r),l=f+s*(n+i),u={x0:c,x1:c+t,z0:l,z1:l+n};if(M.some(e=>j(e,u)))continue;let p={x0:c-.3,x1:c+t+.3,z0:l-.3,z1:l+n+.3};e.rects.some(e=>j(e,p))||(e.rects.push(u),a(u,c+t/2,l+n/2))}}let ve=(e,t,n)=>F(e.x0,0,e.z0,e.x1,t,e.z1,n),ye=e=>e===0||e===2,I={sofa(e){let t=i.pick([7176074,9071962,5204824,0x9a8f80,4149099]);me(e,2.3,.95,(e,n,r,a)=>{ge(ey(2.3,.95,t,i.pick([0xe9c46a,0xe76f51,0xf4f1de])),r,a,pe[n]),ve(e,.55)})},tv(e){me(e,1.9,.45,(e,t,n,r)=>{ge(ny(1.9,.45),n,r,pe[t]),ve(e,.5)})},coffee(e){he(e,1.1,.65,(e,t,n)=>{ge(ty(1.1,.65),t,n,0),F(e.x0,0,e.z0,e.x1,.45,e.z1,{bullet:!1});let r=new G(new El(e.x1-e.x0+1.6,e.z1-e.z0+1.2).rotateX(-Math.PI/2),c.buckets.get(i()<.5?`rugA`:`rugB`).mat);r.position.set(t,.052,n),r.receiveShadow=!0,o.add(r)})},lamp(e){me(e,.4,.4,(e,t,n,r)=>{ge(xy(),n,r,0),F(n-.15,0,r-.15,n+.15,1.75,r+.15),d.cyl(.12,.12,.02,0xfff1c4,[n,1.5,r],[0,0,0],12)})},shelf(e){me(e,1.4,.36,(e,t,n,r)=>{ge(ry(1.4,.36,i),n,r,pe[t]),ve(e,1.95)},16,!0)},dining(e){he(e,1.8,.95,(e,t,n)=>{ge(ly(1.8,.95),t,n,0),F(e.x0,0,e.z0,e.x1,.77,e.z1,{bullet:!1}),F(e.x0,.72,e.z0,e.x1,.77,e.z1,{solid:!1});let r=i.pick([J.oak,2829875,0xf1f0ec]);for(let e of[-.45,.45])ge(uy(r),t+e,n-.75,Math.PI),F(t+e-.22,0,n-.97,t+e+.22,.48,n-.53,{bullet:!1}),ge(uy(r),t+e,n+.75,0),F(t+e-.22,0,n+.53,t+e+.22,.48,n+.97,{bullet:!1});let a=h2(i.pick([1776671,0xc8a24a,0xf1f0ec]));l.addBuilt(a,[t,_2,n],0),a.dispose(),d.cyl(.19,.19,.01,0xfff3d1,[t,1.985,n],[0,0,0],16)})},kitchen(e){let t=Math.min(3.4,Math.max(e.x1-e.x0,e.z1-e.z0)-2);me(e,t,.65,(e,n,r,a)=>{ge(sy(t,.65,i),r,a,pe[n]),ve(e,.94)},20,!0),me(e,.8,.72,(e,t,n,r)=>{ge(cy(.8,.72),n,r,pe[t]),ve(e,1.9).mat=`m`},16,!0)},bed(e){let t=i.pick([0xc9824a,3891086,9321295,5208666,0xd9c7a6]);me(e,1.7,2.15,(n,r,a,o)=>{ge(iy(1.6,2.05,t,i),a,o,pe[r]),ve(n,.55);for(let t of[-1,1]){let i=t*1.12,s=[[0,-.82],[-.82,0],[0,.82],[.82,0]][r],c=(ye(r)?a+i:a)+s[0],l=(ye(r)?o:o+i)+s[1],u={x0:c-.25,x1:c+.25,z0:l-.25,z1:l+.25};u.x0<e.x0+.15||u.x1>e.x1-.15||u.z0<e.z0+.15||u.z1>e.z1-.15||M.some(e=>j(e,u))||e.rects.some(e=>e!==n&&j(e,u))||(ge(ay(),c,l,pe[r]),F(u.x0,0,u.z0,u.x1,.55,u.z1))}},24)},wardrobe(e){me(e,1.4,.62,(e,t,n,r)=>{ge(oy(1.4,.62),n,r,pe[t]),ve(e,2.08)},16,!0)},desk(e){me(e,1.5,.72,(e,t,n,r)=>{ge(my(1.5,.72,i),n,r,pe[t]),F(e.x0,0,e.z0,e.x1,.78,e.z1,{bullet:!1}),F(e.x0,.72,e.z0,e.x1,.78,e.z1,{solid:!1});let a=[[0,.7],[.7,0],[0,-.7],[-.7,0]][t];ge(hy(i.pick([1776671,4020844,8007214])),n+a[0],r+a[1],pe[(t+2)%4])})},bath(e){me(e,1.75,.82,(e,t,n,r)=>{ge(dy(1.75,.82),n,r,pe[t]),ve(e,.58)}),me(e,.5,.7,(e,t,n,r)=>{ge(fy(),n,r,pe[t]),ve(e,.5)}),me(e,.9,.48,(e,t,n,r)=>{ge(py(.9),n,r,pe[t]),ve(e,.9)})},pool(e){he(e,2.5,1.4,(e,t,n)=>{ge(gy(2.5,1.4),t,n,0),ve(e,.85)})},arcade(e){me(e,.72,.76,(e,t,n,r)=>{ge(_y(i.pick([0xe74c3c,9323693,1482885])),n,r,pe[t]),ve(e,1.8)},16,!0)},car(e){he(e,1.9,4.4,(e,t,n)=>{ge(Sy(i.pick([0xc0392b,2899536,0xecf0f1,1482885])),t,n,0),be(t,n,!1)},10,.6)},garageShelf(e){me(e,1.8,.48,(e,t,n,r)=>{ge(m2(1.8,i),n,r,pe[t]),ve(e,1.95)},16,!0)},crates(e,t=2){for(let n=0;n<t;n++){let t=i.range(.8,1);he(e,t,t,(e,n,r)=>{if(ge(vy(t),n,r,0),ve(e,t),i()<.4){let e=t*.72;l.addBuilt(vy(e),[n,t+.04,r],i()*.5),F(n-e/2,t,r-e/2,n+e/2,t+e,r+e/2)}},16,.8)}},barrel(e){me(e,.62,.62,(e,t,n,r)=>{ge(yy(i.pick([3042724,0xc0392b,4938282])),n,r,0),ve(e,.9).mat=`m`})},board(e){me(e,2.8,.12,(e,t,n,r)=>{let i=ye(t),a=[[0,.05],[.05,0],[0,-.05],[-.05,0]][t];l.box(i?2.8:.04,1.15,i?.04:2.8,3103299,[n+a[0]*0,1.55,r+a[1]*0]),l.box(i?2.9:.06,.06,i?.08:2.9,0xb9a27a,[n,.95,r]),l.box(i?2.95:.05,1.25,i?.03:2.95,0x9b7b52,[n-a[0]*.4,1.55,r-a[1]*.4])},16,!0)},pupils(e){_e(e,1.15,.55,.9,1.25,(e,t,n)=>{l.box(1.15,.04,.55,0xd9c7a0,[t,.74,n]);for(let e of[-.52,.52])for(let r of[-.22,.22])l.box(.04,.72,.04,5595243,[t+e,.37,n+r]);for(let e of[-.3,.3])ge(uy(4026280),t+e,n+.55,0);F(e.x0,0,e.z0,e.x1,.76,e.z1,{bullet:!1})})},lockers(e){let t=i.int(3,5),n=t*.42;me(e,n,.45,(e,r,a,o)=>{let s=ye(r),c=i.pick([4026280,0xc0392b,3050327,0xd4a017]);for(let e=0;e<t;e++){let t=-n/2+.21+e*.42;l.box(s?.4:.45,1.9,s?.45:.4,c,[s?a+t:a,.95,s?o:o+t]),l.box(s?.06:.47,.12,s?.47:.06,0xdddddd,[s?a+t+.12:a,1.2,s?o:o+t+.12])}ve(e,1.9).mat=`m`},20,!0)},canteen(e){let t=(e,t,n)=>{l.box(2.4,.05,.8,0xe6e1d6,[t,.74,n]);for(let e of[-1.1,1.1])l.box(.06,.72,.7,7173244,[t+e,.37,n]);for(let e of[-.62,.62])l.box(2.3,.05,.3,4026280,[t,.44,n+e]),l.box(.05,.42,.25,7173244,[t-1,.21,n+e]),l.box(.05,.42,.25,7173244,[t+1,.21,n+e]);F(e.x0,0,e.z0-.5,e.x1,.47,e.z1+.5,{bullet:!1}),F(e.x0,0,e.z0,e.x1,.77,e.z1,{bullet:!1})},n=0;for(let r=e.z0+1;r+.8<=e.z1-1&&n<5;r+=.3)for(let i=e.x0+.7;i+2.4<=e.x1-.7&&n<5;i+=.3){let a={x0:i,x1:i+2.4,z0:r,z1:r+.8},o={x0:i-.7,x1:i+3.1,z0:r-1,z1:r+1.8};M.some(e=>j(e,a))||e.rects.some(e=>j(e,o))||(e.rects.push(a),t(a,i+1.2,r+.4),n++)}},hoop(e){let t=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2,r=v2/2,i=e.x1-e.x0>e.z1-e.z0;for(let a of[-1,1])if(i){let t=a<0?e.x0+r+.06:e.x1-r-.06;l.box(.05,1.05,1.8,0xf4f4f4,[t,2.75,n]),l.cyl(.23,.23,.03,0xe67e22,[t-a*.3,2.35,n],[0,0,0],16)}else{let n=a<0?e.z0+r+.06:e.z1-r-.06;l.box(1.8,1.05,.05,0xf4f4f4,[t,2.75,n]),l.cyl(.23,.23,.03,0xe67e22,[t,2.35,n-a*.3],[0,0,0],16)}l.cyl(1.6,1.6,.005,0xc0392b,[t,.045,n],[0,0,0],32)},mats(e){for(let t=0;t<3;t++)he(e,2,1,(e,t,n)=>{let r=i.pick([.3,.6,.9]);for(let e=0;e<r-.01;e+=.3)l.box(2,.28,1,e%.6<.1?3108789:3900100,[t,e+.14,n]);ve(e,r)},12,1)},aisles(e){let t=1.55,n=e.x1-e.x0>=e.z1-e.z0,r=(n?e.x1-e.x0:e.z1-e.z0)-2*t,a=n?e.z1-e.z0:e.x1-e.x0,o=Math.max(1,Math.floor((a-1.6)/2.6)),s=[0xe74c3c,0xf1c40f,2600544,2719929,0xe67e22,9323693,0xecf0f1,1482885];for(let c=0;c<o;c++){let u=(n?e.z0:e.x0)+(a-(o-1)*2.6)/2+c*2.6,d=i()<.6?1.4:0,f=d?[[0,r/2-d/2],[r/2+d/2,r]]:[[0,r]];for(let[r,a]of f){let o=a-r,c=(n?e.x0:e.z0)+t+(r+a)/2,d=n?{x0:c-o/2,x1:c+o/2,z0:u-.35,z1:u+.35}:{x0:u-.35,x1:u+.35,z0:c-o/2,z1:c+o/2};if(M.some(e=>j(e,d)))continue;e.rects.push({...d,tall:!0});let f=(d.x0+d.x1)/2,p=(d.z0+d.z1)/2;l.box(n?o:.7,.08,n?.7:o,9080985,[f,.05,p]),l.box(n?o:.06,1.75,n?.06:o,0x9aa1aa,[f,.9,p]);for(let e of[.45,.95,1.45]){l.box(n?o:.7,.03,n?.7:o,0xbfc5cc,[f,e,p]);let t=Math.max(1,Math.floor(o/.35));for(let r=0;r<t;r++){if(i()<.12)continue;let a=-o/2+.18+r*(o-.36)/Math.max(1,t-1),c=i.range(.18,.4),u=s[Math.floor(i()*s.length)];for(let t of[-.18,.18])l.box(n?.28:.26,c,n?.26:.28,u,n?[f+a,e+.015+c/2,p+t]:[f+t,e+.015+c/2,p+a])}}F(d.x0,0,d.z0,d.x1,1.8,d.z1)}}},checkout(e){_e(e,.8,2.2,1.6,9,(e,t,n)=>{l.box(.8,.9,2.2,3426654,[t,.45,n]),l.box(.5,.03,1.4,2236962,[t,.915,n-.3]),l.box(.35,.25,.3,2899536,[t,1.05,n+.75]),l.box(.3,.2,.03,8379391,[t,1.25,n+.75]),l.cyl(.03,.03,1.2,0xbdc3c7,[t,1.5,n+1],[0,0,0],6),d.box(.25,.2,.05,3066993,[t,2.2,n+1]),ve(e,.92).mat=`m`},1)},fireplace(e){me(e,1.8,.5,(e,t,n,r)=>{let i=ye(t);l.box(i?1.8:.5,1.2,i?.5:1.8,0xb8ad9c,[n,.6,r]),l.box(i?2:.6,.1,i?.6:2,8022613,[n,1.25,r]);let a=[[0,.26],[.26,0],[0,-.26],[-.26,0]][t];l.box(i?.9:.02,.7,i?.02:.9,1841688,[n+a[0],.45,r+a[1]]),d.box(i?.6:.03,.22,i?.03:.6,0xff8a2a,[n+a[0]*1.04,.25,r+a[1]*1.04]),ve(e,1.25)},16,!0)},plant(e){me(e,.45,.45,(e,t,n,r)=>{ge(by(i,i()<.5),n,r,i()*6),F(n-.2,0,r-.2,n+.2,.5,r+.2)})}};function be(e,t,n){let r=e=>{e.mat=`m`};n?(r(F(e-2.15,.3,t-.9,e+2.15,.95,t+.9)),r(F(e-1.3,.95,t-.8,e+.9,1.45,t+.8)),r(F(e-2.15,0,t-.9,e+2.15,.3,t+.9))):(r(F(e-.9,.3,t-2.15,e+.9,.95,t+2.15)),r(F(e-.8,.95,t-.9,e+.8,1.45,t+1.3)),r(F(e-.9,0,t-2.15,e+.9,.3,t+2.15)))}let xe=[],Se=1.04,Ce=.64;function we(e){let t=.18,n=[];for(let r of[0,1])for(let i of[0,1])for(let a of[!0,!1]){let o=a?Se:Ce,s=a?Ce:Se,c=r?e.x1-t-o-.05:e.x0+t+.05,l=i?e.z1-t-s-.05:e.z0+t+.05,u=a?i?0:Math.PI:r?Math.PI/2:-Math.PI/2;n.push({rect:{x0:c,x1:c+o,z0:l,z1:l+s},rot:u})}for(let e=n.length-1;e>0;e--){let t=Math.floor(i()*(e+1));[n[e],n[t]]=[n[t],n[e]]}for(let t of n){let n=t.rect,r={x0:n.x0-.5,x1:n.x1+.5,z0:n.z0-.5,z1:n.z1+.5};if(M.some(e=>j(e,r))||e.rects.some(e=>j(e,r)))continue;e.rects.push(n);let i=-Math.sin(t.rot),a=-Math.cos(t.rot),o=1.1;return e.rects.push({x0:Math.min(n.x0,n.x0+i*o),x1:Math.max(n.x1,n.x1+i*o),z0:Math.min(n.z0,n.z0+a*o),z1:Math.max(n.z1,n.z1+a*o)}),t}return null}function Te(e){let t=e.rect,n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2;F(t.x0,0,t.z0,t.x1,.56,t.z1);let i=-Math.sin(e.rot),a=-Math.cos(e.rot);xe.push({x:n,z:r,rot:e.rot,fx:Math.round(i),fz:Math.round(a)})}{let e=E.slice();for(let t=e.length-1;t>0;t--){let n=Math.floor(i()*(t+1));[e[t],e[n]]=[e[n],e[t]]}for(let t of e){let e=we(t);e&&Te(e)}let t=Math.max(1,Math.round(E.length/4));for(let n=0;n<t;n++){let t=we(e[n%e.length]);t&&Te(t)}}for(let e of E){switch(e.type){case`salon`:I.sofa(e),I.tv(e),I.coffee(e),I.shelf(e),I.lamp(e),I.plant(e);break;case`cuisine`:I.kitchen(e),I.dining(e),I.plant(e);break;case`chambre`:I.bed(e),I.wardrobe(e),I.desk(e),I.plant(e);break;case`bain`:I.bath(e),I.plant(e);break;case`bureau`:I.desk(e),I.shelf(e),I.shelf(e),I.crates(e,1),I.plant(e);break;case`jeux`:I.pool(e),I.sofa(e),I.tv(e),I.arcade(e);break;case`garage`:e.x1-e.x0>4.2&&e.z1-e.z0>6.4&&I.car(e),I.crates(e,3),I.garageShelf(e),I.barrel(e);break;case`classe`:I.board(e),I.desk(e),I.pupils(e),I.shelf(e),I.plant(e);break;case`couloir`:I.lockers(e),I.lockers(e),I.plant(e);break;case`cantine`:I.canteen(e),I.kitchen(e);break;case`gymnase`:I.hoop(e),I.mats(e),I.crates(e,1);break;case`rayon`:I.aisles(e);break;case`caisse`:I.checkout(e),I.plant(e);break;case`reserve`:I.crates(e,4),I.garageShelf(e),I.garageShelf(e),I.barrel(e),I.barrel(e);break;case`grandsalon`:I.sofa(e),I.sofa(e),I.coffee(e),I.fireplace(e),I.lamp(e),I.lamp(e),I.plant(e),I.plant(e);break;case`salleamanger`:I.dining(e),I.dining(e),I.shelf(e),I.plant(e);break;case`bibliotheque`:for(let t=0;t<6;t++)I.shelf(e);I.desk(e),I.lamp(e),I.sofa(e);break;case`hall`:I.plant(e),I.plant(e),I.lamp(e),I.coffee(e)}i()<.5&&I.crates(e,1);for(let t=0;t<2;t++)Ee(e)}function Ee(e){let t=.13;for(let n=0;n<10;n++){let n=i.int(0,3),r=i.range(.7,1.3),a=r*i.range(.6,.9),o=1.55,s;if(n<2){let l=i.range(e.x0+.5,e.x1-.5-r),u=n===0?e.z0+t:e.z1-t;if(s={x0:l,x1:l+r,z0:u-.3,z1:u+.3},te.some(e=>j(e,s))||M.some(e=>j(e,s))||e.rects.some(e=>e.tall&&j(e,{x0:s.x0,x1:s.x1,z0:s.z0-.4,z1:s.z1+.4})))continue;let d=n===0?u:u-.03;c.box(l-.04,1.51,d,l+r+.04,o+a+.04,d+.03,`frame`);let f=n===0?d+.036:d-.006;c.box(l,o,f,l+r,o+a,f+.001,[null,null,null,null,n===0?`paintings`+i.int(0,2):null,n===1?`paintings`+i.int(0,2):null])}else{let l=i.range(e.z0+.5,e.z1-.5-r),u=n===2?e.x0+t:e.x1-t;if(s={x0:u-.3,x1:u+.3,z0:l,z1:l+r},te.some(e=>j(e,s))||M.some(e=>j(e,s))||e.rects.some(e=>e.tall&&j(e,{x0:s.x0-.4,x1:s.x1+.4,z0:s.z0,z1:s.z1})))continue;let d=n===2?u:u-.03;c.box(d,1.51,l-.04,d+.03,o+a+.04,l+r+.04,`frame`);let f=n===2?d+.036:d-.006;c.box(f,o,l,f+.001,o+a,l+r,[n===2?`paintings`+i.int(0,2):null,n===3?`paintings`+i.int(0,2):null,null,null,null,null])}return}}let et=A.minX,tt=A.maxX,nt=A.minZ,rt=A.maxZ;a.add(et-1,0,nt-1,et,6,rt+1,{bullet:!1}),a.add(tt,0,nt-1,tt+1,6,rt+1,{bullet:!1}),a.add(et-1,0,nt-1,tt+1,6,nt,{bullet:!1}),a.add(et-1,0,rt,tt+1,6,rt+1,{bullet:!1});let it=(e,t,n,r)=>{for(let i=0;i<5;i++)c.box(e,.12+i*.24,t,n,.12+i*.24+.17,r,`fence`)};it(et,rt-.04,tt,rt+.04),it(et-.04,nt,et+.04,rt),it(tt-.04,nt,tt+.04,rt);let at=w[1]+v[1]/2;it(et,nt-.04,at-1.8,nt+.04),it(at+1.8,nt-.04,tt,nt+.04);for(let e=et;e<=tt+.01;e+=2.4)for(let t of[nt,rt])l.box(.1,1.35,.1,2829875,[e,.675,t]);for(let e=nt;e<=rt+.01;e+=2.4)for(let t of[et,tt])l.box(.1,1.35,.1,2829875,[t,.675,e]);l.box(3.6,1.2,.06,2829875,[at,.7,nt-.05]);for(let e=0;e<12;e++)l.box(.03,1.1,.07,3816770,[at-1.65+e*.3,.7,nt-.05]);c.box(at-1.2,0,nt,at+1.2,.03,C-1.4,[null,null,`path`,null,null,null]),l.addBuilt(u2(),[at+2.2,0,nt+.5],0);let L=[{x0:S-1.6,x1:S+b+1.6,z0:C-1.6,z1:C+x+1.6},{x0:at-1.4,x1:at+1.4,z0:nt,z1:C}],ot=e=>!L.some(t=>j(t,e))&&e.x0>et+.8&&e.x1<tt-.8&&e.z0>nt+.8&&e.z1<rt-.8,st=(e,t,n,r=40)=>{for(let a=0;a<r;a++){let r=i.range(et+1,tt-1-e),a=i.range(nt+1,rt-1-t),o={x0:r,x1:r+e,z0:a,z1:a+t},s={x0:r-1.2,x1:r+e+1.2,z0:a-1.2,z1:a+t+1.2};if(ot(s))return L.push(o),n(o,r+e/2,a+t/2),o}return null};{let e=2+ +(E.length>8);for(let t=0;t<e;t++){let e=[0,Math.PI/2,Math.PI,-Math.PI/2][i.int(0,3)],t=Math.abs(Math.sin(e))<.5;st(t?Se:Ce,t?Ce:Se,t=>Te({rect:t,rot:e}))}}for(let e of[-1,1]){let t=e<0?S+.5:at+1.8,n=e<0?at-1.8:S+b-.5;if(!(n-t<1)){c.box(t,0,C-2.4,n,.12,C-1.6,[null,null,`dirt`,null,`stone`,`stone`]);for(let e=t+.4;e<n-.3;e+=.9){let t=c2(i,.55,!0);l.addBuilt(t,[e,.08,C-2],i()*6),t.dispose()}}}let ct=new p0,R=new p0,lt=new p0,z=Math.round((b+x)/4);for(let e=0;e<z;e++)st(.8,.8,(e,t,n)=>{let r=i()<.35,a=r?s2(i,i.range(.9,1.15)):o2(i,i.range(.95,1.25)),o=i()*6;lt.addBuilt(a.trunk,[t,0,n],o),(r?R:ct).addBuilt(a.leaves,[t,0,n],o),a.trunk.dispose(),a.leaves.dispose(),F(t-.25,0,n-.25,t+.25,3,n+.25)});let ut=Math.round((b+x)/8);for(let e=0;e<ut;e++){let e=i()<.5,t=i.range(2.5,4.5);st(e?t:.8,e?.8:t,e=>{c.box(e.x0,0,e.z0,e.x1,1.15,e.z1,`hedge`),F(e.x0,0,e.z0,e.x1,1.15,e.z1)})}st(1.9,4.4,(e,t,n)=>{l.addBuilt(Sy(i.pick([2899536,0xc0392b,0xf1c40f,0xbdc3c7])),[t,0,n],0),be(t,n,!1)}),e!==`petite`&&st(4.4,1.9,(e,t,n)=>{l.addBuilt(Sy(i.pick([1482885,9323693,3426654])),[t,0,n],Math.PI/2),be(t,n,!0)}),e!==`petite`&&st(4.2,2.6,e=>{c.box(e.x0,0,e.z0,e.x1,.75,e.z1,[`stone`,`stone`,`path`,null,`stone`,`stone`]),c.box(e.x0+.25,.75,e.z0+.25,e.x1-.25,.76,e.z1-.25,`water`),F(e.x0,0,e.z0,e.x1,.75,e.z1);let t=f2(2792847);l.addBuilt(t,[e.x1+.8,0,(e.z0+e.z1)/2],Math.PI/2),t.dispose()}),st(2.4,2.4,(e,t,n)=>{l.addBuilt(d2(),[t,0,n],i()*6),F(t-.55,0,n-.55,t+.55,.76,n+.55)}),st(.8,.8,(e,t,n)=>{l.addBuilt(p2(),[t,0,n],0),F(t-.3,0,n-.3,t+.3,1,n+.3)});for(let e=0;e<Math.round(ut*.8);e++)st(1,1,(e,t,n)=>{l.addBuilt(vy(.95),[t,0,n],i()*.4),F(e.x0,0,e.z0,e.x1,.95,e.z1)});for(let e=0;e<ut;e++)st(.9,.9,(e,t,n)=>{let r=c2(i,.9,i()<.4);l.addBuilt(r,[t,0,n],0),r.dispose(),F(t-.35,0,n-.35,t+.35,.8,n+.35)});let dt={z0:nt-12,z1:nt-4};c.box(-400,0,dt.z0,400,.02,dt.z1,[null,null,`asphalt`,null,null,null]),c.box(-400,0,dt.z1,400,.14,nt-1.2,[null,null,`sidewalk`,null,null,`sidewalk`]),c.box(-400,0,dt.z0-2.8,400,.14,dt.z0,[null,null,`sidewalk`,null,`sidewalk`,null]);let ft=(dt.z0+dt.z1)/2;for(let e=-150;e<150;e+=6)l.box(3,.005,.15,0xe8e8e8,[e,.025,ft]);c.box(at-1.4,0,nt-1.2,at+1.4,.15,nt,[null,null,`path`,null,null,null]);for(let e=Math.floor(et/20)*20-60;e<tt+60;e+=20){let t=l2();l.addBuilt(t,[e,0,dt.z1+1.2],0),t.dispose(),d.box(.24,.02,.45,0xfff1c4,[e,5.23,dt.z1+.1])}for(let e=0;e<4;e++){let e=i.range(et-30,tt+30),t=Sy(i.pick([0xc0392b,2899536,0xecf0f1,1482885,0xf39c12]));l.addBuilt(t,[e,0,dt.z0+1.3],Math.PI/2*(i()<.5?1:-1)),t.dispose()}let pt=[];for(let e=et-40;e<tt+40;e+=i.range(17,22))pt.push({x:e,z:dt.z0-13,face:1});for(let e=et-10;e<tt+10;e+=i.range(18,24))pt.push({x:e,z:rt+16,face:-1});for(let e of pt)mt(e.x,e.z,e.face);function mt(e,t,n){let r=i.range(9,13),a=i.range(8,10),s=i.range(3,3.4)*(i()<.4?2:1),u=i.pick([`siding0`,`siding1`,`siding2`,`render`,`brick`]),f=i.pick([`roofRed`,`roofGrey`]);c.box(e-r/2,0,t-a/2,e+r/2,s,t+a/2,u),c.box(e-r/2-.03,0,t-a/2-.03,e+r/2+.03,.5,t+a/2+.03,`stone`);let p=new G(_0(r,a,Math.min(3.5,a*.35),.5,!0,1.6),c.buckets.get(f).mat);p.position.set(e,s,t),p.castShadow=!0,p.receiveShadow=!0,o.add(p);let m=new G(v0(r,a,Math.min(3.5,a*.35),.5,!0),c.buckets.get(`gable`).mat);m.position.set(e,s,t),m.castShadow=!0,o.add(m);let h=t+n*(a/2+.02),g=s>4?2:1,_=Math.floor(r/2.6);for(let t=0;t<g;t++)for(let a=0;a<_;a++){let o=e-r/2+(a+.5)*r/_;if(t===0&&a===Math.floor(_/2))continue;let s=i()<.35,c=1+t*3.1;if(l.box(1.3,1.3,.06,2829875,[o,c+.65,h]),(s?d:l).box(1.15,1.15,.07,s?0xffd89a:2767692,[o,c+.65,h+n*.005]),l.box(.04,1.15,.08,2829875,[o,c+.65,h]),l.box(1.5,.06,.2,0xf1f0ec,[o,c-.02,h+n*.08]),i()<.4)for(let e of[-1,1])l.box(.5,1.4,.05,i.pick([3039114,4025167,8007214]),[o+e*.95,c+.65,h+n*.03])}let v=e-r/2+(Math.floor(_/2)+.5)*r/_;if(l.box(1.1,2.2,.08,i.pick([8007214,3039114,1776671,7030055]),[v,1.1,h]),l.sphere(.04,0xc8a24a,[v+.38,1.05,h+n*.06],1,6),d.box(.12,.2,.06,0xffe2a8,[v+.85,2,h+n*.04]),l.box(1.6,.15,1.2,0x9a9b9d,[v,.075,h+n*.6]),i()<.6){let a=Sy(i.pick([0xecf0f1,2899536,0xc0392b]));l.addBuilt(a,[e+r/2+2,0,t+n*1.5],0),a.dispose()}for(let t=0;t<2;t++){let t=c2(i,.8,!0);l.addBuilt(t,[e+i.range(-r/2,r/2),0,h+n*1.4],0),t.dispose()}c.box(e+r*.25-.35,s,t-.35,e+r*.25+.35,s+3.2,t+.35,`brick`)}c.build(o,{roof:s});let ht=new pu({vertexColors:!0,roughness:.7,metalness:.05}),gt=new G(l.build(),ht);gt.castShadow=!(n.shadow<=1024),gt.receiveShadow=!0,o.add(gt);let _t=new G(u.build(),ht);_t.castShadow=!0,s.add(_t);let vt=new rc({vertexColors:!0,color:new W(4,4,4),toneMapped:!1}),yt=new G(d.build(),vt);o.add(yt);{let e=new G(lt.build(),e2(gv()));e.castShadow=!0,e.receiveShadow=!0,o.add(e)}for(let[e,t]of[[ct,Sv()],[R,Cv()]]){let n=new G(e.build(),Ty(t));n.castShadow=!0,n.receiveShadow=!0,o.add(n)}let bt=null;if(re.length){let e=o0(re,!1);re.forEach(e=>e.dispose()),bt=new G(e,c.buckets.get(`glass`).mat),bt.renderOrder=2,o.add(bt)}a.build(),w2(o,T1(t^0x5eed1234),A,dt,n,(e,t)=>!L.some(n=>e>n.x0-.3&&e<n.x1+.3&&t>n.z0-.3&&t<n.z1+.3));let xt=T2(a,A),St=[];for(let e=1;e<xt.h-1;e+=2)for(let t=1;t<xt.w-1;t+=2)xt.blocked[e*xt.w+t]||St.push(xt.toWorld(t,e));let Ct=e=>e.x>S+.4&&e.x<S+b-.4&&e.z>C+.4&&e.z<C+x-.4,wt=[],Tt=1,Et=[],en=(e,t,n)=>t.every(t=>(t.x-e.x)**2+(t.z-e.z)**2>n*n),tn=e=>St.filter(t=>t.x>e.x0+.6&&t.x<e.x1-.6&&t.z>e.z0+.6&&t.z<e.z1-.6);for(let e of xe)wt.push({id:Tt++,kind:`crate`,x:e.x,z:e.z,rot:e.rot,fx:e.fx,fz:e.fz}),Et.push({x:e.x+e.fx*.9,z:e.z+e.fz*.9});let nn=(e,t,n)=>{let r=i();if(r<.1){let n=i();return{id:e,kind:`armor`,rar:n<.6?0:n<.88?1:n<.97?2:3,x:t.x,z:t.z}}if(r>.955)return{id:e,kind:`att`,att:[`sil`,`scope`,`mag`][Math.floor(i()*3)],x:t.x,z:t.z};if(r<.1+n*.9){let n=i();return{id:e,kind:n<.45?`bandage`:n<.85?`med`:`bigmed`,x:t.x,z:t.z}}return{id:e,kind:`ammo`,x:t.x,z:t.z}};for(let e of E){let t=tn(e),n=Math.max(1,Math.round(i.int(r.items[0],r.items[1])*.5));for(let e=0;e<n&&t.length;e++){let e=t.splice(Math.floor(i()*t.length),1)[0];en(e,Et,1.4)&&(Et.push(e),wt.push(nn(Tt++,e,.5)))}}let rn=St.filter(e=>!Ct(e)&&(e.x<S-1.5||e.x>S+b+1.5||e.z<C-1.5||e.z>C+x+1.5));for(let e=0;e<Math.round(E.length/3)&&rn.length;e++){let e=rn.splice(Math.floor(i()*rn.length),1)[0];wt.push(nn(Tt++,e,.6))}let an=[],on=e=>xe.some(t=>(t.x-e.x)**2+(t.z-e.z)**2<2.2*2.2),B=[];for(let e of E){let t=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2,r=tn(e).filter(e=>!on(e)&&en(e,Et,.9));r.length&&(r.sort((e,r)=>(e.x-t)**2+(e.z-n)**2-((r.x-t)**2+(r.z-n)**2)),B.push(r[Math.floor(i()*Math.min(4,r.length))]))}let V=rn.filter(e=>!on(e)),sn=e=>{let t=-1,n=-1;for(let r=0;r<e.length;r++){let a=1/0;for(let t of an)a=Math.min(a,(t.x-e[r].x)**2+(t.z-e[r].z)**2);an.length||(a=i()),a>n&&(n=a,t=r)}return t<0?null:e.splice(t,1)[0]};for(;B.length&&an.length<12;)an.push(sn(B));for(;V.length&&an.length<12;){let e=sn(V);if(!e)break;an.push(e)}for(;an.length<12;)an.push(St[Math.floor(i()*St.length)]);return{key:e,label:r.label,group:o,roofGroup:s,phys:a,doors:p,doorGroup:m,nav:xt,items:wt,spawns:an,bounds:A,rooms:E,windows:ne,glassMesh:bt,house:{x0:S,x1:S+b,z0:C,z1:C+x},wallsForMinimap:a.boxes.filter(e=>e.maxY>2&&e.maxY<3.2&&e.solid&&e.bullet&&e.door==null),nextItemId:Tt+1e3,randomFreePoint:(e=Math.random)=>St[Math.floor(e()*St.length)]}}function w2(e,t,n,r,i,a){let o=(n.minX+n.maxX)/2,s=(n.minZ+n.maxZ)/2,c=Math.max(n.maxX-n.minX,n.maxZ-n.minZ)/2+30;new pu({vertexColors:!0,roughness:.85});let l=new bi,u=()=>!1,d=[o2(t,1.25),o2(t,1),s2(t,1.3),s2(t,1.05)],f=[Sv(),Sv(),Cv(),Cv()],p=Math.ceil(i.trees/d.length);d.forEach((i,a)=>{let d=new Ec(i.trunk,e2(gv()),p),m=new Ec(i.leaves,Ty(f[a]),p),h=0;for(let e=0;e<p*4&&h<p;e++){let e=t()*Math.PI*2,i=c+t()**.7*120,a=o+Math.cos(e)*i,u=s+Math.sin(e)*i;u>r.z0-30&&u<r.z1+3||u>n.maxZ+8&&u<n.maxZ+26&&a>n.minX-20&&a<n.maxX+20||(l.position.set(a,0,u),l.rotation.set(0,t()*6.28,0),l.scale.setScalar(.8+t()*.7),l.updateMatrix(),d.setMatrixAt(h,l.matrix),m.setMatrixAt(h++,l.matrix))}d.count=m.count=h,d.castShadow=m.castShadow=u(a),d.receiveShadow=m.receiveShadow=!0,e.add(d,m)});let m=new eu(c+90,420,96,6);m.rotateX(-Math.PI/2);let h=m.attributes.position,g=new Float32Array(h.count*3),_=new W;for(let e=0;e<h.count;e++){let t=h.getX(e),n=h.getZ(e),r=Math.hypot(t,n),i=Math.atan2(n,t),a=Math.min(1,(r-c-90)/120),o=a*(14+Math.sin(i*5+1.3)*10+Math.sin(i*13)*5+Math.sin(i*2.7+r*.02)*8);h.setY(e,Math.max(0,o)-.2),_.setHSL(.27+Math.sin(i*7)*.02,.45,.28+a*.08),g[e*3]=_.r,g[e*3+1]=_.g,g[e*3+2]=_.b}m.setAttribute(`color`,new lo(g,3)),m.computeVertexNormals();let v=new G(m,new pu({vertexColors:!0,roughness:1,flatShading:!0}));v.receiveShadow=!0,e.add(v);let y=new p0;for(let e=0;e<18;e++){let n=e/18*Math.PI*2+t()*.3,r=520+t()*120,i=90+t()*110,a=80+t()*70;y.add(new Sl(a,i,7,1),5662074,[Math.cos(n)*r,i/2-5,Math.sin(n)*r],[0,t()*3,0]),y.add(new Sl(a*.32,i*.32,7,1),0xf2f5f8,[Math.cos(n)*r,i-i*.16-4.8,Math.sin(n)*r],[0,t()*3,0])}let b=new G(y.build(),new pu({vertexColors:!0,roughness:1,flatShading:!0}));if(e.add(b),i.grass>0){let r=new El(.5,.45);r.translate(0,.22,0);let o=r.clone().rotateY(Math.PI/2),s=new p0;s.add(r,0xffffff),s.add(o,0xffffff);let c=new Ec(s.build(),new pu({map:xv(),alphaTest:.45,side:2,roughness:1,vertexColors:!0}),i.grass),u=0;for(let e=0;e<i.grass*3&&u<i.grass;e++){let e=t.range(n.minX+.3,n.maxX-.3),r=t.range(n.minZ+.3,n.maxZ-.3);a(e,r)&&(l.position.set(e,0,r),l.rotation.set(0,t()*3,0),l.scale.setScalar(.35+t()*.35),l.updateMatrix(),c.setMatrixAt(u++,l.matrix))}c.count=u,e.add(c),e.userData.grass=c}}function T2(e,t){let n=.5,r=Math.ceil((t.maxX-t.minX)/n),i=Math.ceil((t.maxZ-t.minZ)/n),a=new Uint8Array(r*i),o=.32;for(let s of e.boxes){if(!s.solid||s.maxY<=.4||s.minY>1.7)continue;let e=Math.max(0,Math.floor((s.minX-o-t.minX)/n)),c=Math.min(r-1,Math.floor((s.maxX+o-t.minX)/n)),l=Math.max(0,Math.floor((s.minZ-o-t.minZ)/n)),u=Math.min(i-1,Math.floor((s.maxZ+o-t.minZ)/n));for(let t=l;t<=u;t++)for(let n=e;n<=c;n++)a[t*r+n]=1}for(let e=0;e<r;e++)a[e]=1,a[(i-1)*r+e]=1;for(let e=0;e<i;e++)a[e*r]=1,a[e*r+r-1]=1;let s=(e,r)=>({x:t.minX+(e+.5)*n,z:t.minZ+(r+.5)*n}),c=(e,a)=>[Math.max(0,Math.min(r-1,Math.floor((e-t.minX)/n))),Math.max(0,Math.min(i-1,Math.floor((a-t.minZ)/n)))];function l(e,t){if(!a[t*r+e])return[e,t];for(let n=1;n<8;n++)for(let o=-n;o<=n;o++)for(let s=-n;s<=n;s++){let n=e+s,c=t+o;if(n>=0&&c>=0&&n<r&&c<i&&!a[c*r+n])return[n,c]}return[e,t]}return{w:r,h:i,cs:n,blocked:a,toWorld:s,toGrid:c,findPath:function(e,t,n,o,u=6e3){let[d,f]=l(...c(e,t)),[p,m]=l(...c(n,o)),h=f*r+d,g=m*r+p,_=new Map([[h,0]]),v=new Map,y=[[0,h]],b=new Set,x=e=>{let t=e%r,n=e/r|0,i=Math.abs(t-p),a=Math.abs(n-m);return Math.max(i,a)+.41*Math.min(i,a)},S=0;for(;y.length&&S++<u;){let e=e4(y)[1];if(e===g)break;if(b.has(e))continue;b.add(e);let t=e%r,n=e/r|0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){if(!s&&!o)continue;let c=t+s,l=n+o;if(c<0||l<0||c>=r||l>=i)continue;let u=l*r+c;if(a[u]||s&&o&&(a[n*r+c]||a[l*r+t]))continue;let d=_.get(e)+(s&&o?1.414:1);d<(_.get(u)??1/0)&&(_.set(u,d),v.set(u,e),E2(y,[d+x(u),u]))}}if(!v.has(g)&&h!==g)return null;let C=[],w=g;for(;w!==void 0&&w!==h;)C.push(s(w%r,w/r|0)),w=v.get(w);return C.reverse(),C.filter((e,t)=>t%2==1||t===C.length-1)},isFree:(e,t)=>{let[n,i]=c(e,t);return!a[i*r+n]}}}function E2(e,t){e.push(t);let n=e.length-1;for(;n>0;){let t=n-1>>1;if(e[t][0]<=e[n][0])break;[e[t],e[n]]=[e[n],e[t]],n=t}}function e4(e){let t=e[0],n=e.pop();if(e.length){e[0]=n;let t=0;for(;;){let n=2*t+1,r=n+1,i=t;if(n<e.length&&e[n][0]<e[i][0]&&(i=n),r<e.length&&e[r][0]<e[i][0]&&(i=r),i===t)break;[e[i],e[t]]=[e[t],e[i]],t=i}}return t}var t4=[{name:`Commune`,color:0xa4abb3,css:`#b8bfc7`,dmg:1,rate:1,spread:1,reload:1,mag:1,range:1},{name:`Rare`,color:3114751,css:`#4d9bff`,dmg:1.12,rate:.94,spread:.85,reload:.92,mag:1.1,range:1.06},{name:`Légendaire`,color:0xffa51f,css:`#ffb23d`,dmg:1.25,rate:.88,spread:.7,reload:.83,mag:1.22,range:1.12},{name:`Mythique`,color:0xff2d75,css:`#ff4d8d`,dmg:1.4,rate:.82,spread:.5,reload:.72,mag:1.4,range:1.2}],n4=[.55,.28,.13,.04],r4=[25,50,75,100],i4={bandage:{name:`Bandage`,hp:20,color:0xf5f0e6},med:{name:`Trousse de soin`,hp:50,color:0xff4d4d},bigmed:{name:`Grosse trousse`,hp:100,over:6,color:0xff2e63}},a4={pistol:{model:`pistol`,dmg:20,rate:.28,mag:12,reserve:48,spread:.012,range:70,reload:1.2,auto:!1,pellets:1,sound:`pistol`},smg:{model:`smg`,dmg:12,rate:.075,mag:30,reserve:90,spread:.04,range:45,reload:1.7,auto:!0,pellets:1,sound:`smg`},shotgun:{model:`shotgun`,dmg:13,rate:.85,mag:6,reserve:24,spread:.09,range:22,reload:2.3,auto:!1,pellets:8,sound:`shotgun`},rifle:{model:`rifle`,dmg:17,rate:.115,mag:30,reserve:90,spread:.022,range:90,reload:2,auto:!0,pellets:1,sound:`rifle`},lmg:{model:`rifle`,dmg:16,rate:.09,mag:75,reserve:150,spread:.04,range:85,reload:3.6,auto:!0,pellets:1,sound:`rifle`,drum:!0,bipod:!0},melee:{model:`melee`,dmg:30,rate:.5,mag:1/0,reserve:0,spread:0,range:2.1,reload:0,auto:!0,pellets:1,sound:`punch`,melee:!0},sniper:{model:`sniper`,dmg:85,rate:1.3,mag:5,reserve:15,spread:.002,range:160,reload:2.6,auto:!1,pellets:1,sound:`sniper`,scope:!0,zoom:.3,fov:18}},o4=1842721,s4=0xb39467,c4=4871472,l4=0xd9dde1,u4=7029286,d4=9080985,f4=2636375,p4=[[`pistol`,`Pistolet`,`pistol`,{}],[`compact`,`Compact 9mm`,`pistol`,{dmg:16,rate:.2,mag:15,reserve:60,body:o4,len:.85}],[`deagle`,`Aigle du désert`,`pistol`,{dmg:42,rate:.5,mag:7,reserve:28,spread:.016,sound:`sniper`,body:s4,len:1.3}],[`revolver`,`Revolver`,`pistol`,{dmg:48,rate:.62,mag:6,reserve:24,reload:2.1,body:d4,len:1.35,cyl:!0}],[`silencer`,`Pistolet silencieux`,`pistol`,{dmg:22,rate:.3,quiet:!0,body:o4,sup:!0}],[`machpistol`,`Pistolet mitrailleur`,`pistol`,{dmg:10,rate:.065,mag:20,reserve:80,spread:.04,range:50,auto:!0,sound:`smg`,body:f4}],[`blaster`,`Blaster`,`pistol`,{dmg:27,rate:.3,mag:10,reserve:40,spread:.004,range:90,body:l4,len:1.1}],[`smg`,`Mitraillette`,`smg`,{}],[`uzi`,`Micro-Uzi`,`smg`,{dmg:10,rate:.055,mag:32,reserve:96,spread:.05,range:35,body:o4,len:.8}],[`vector`,`Vecteur`,`smg`,{dmg:9,rate:.05,mag:25,reserve:100,spread:.034,range:40,body:l4}],[`p90`,`P-90 Bullpup`,`smg`,{dmg:12,rate:.065,mag:50,reserve:100,reload:2.2,body:c4,len:.95}],[`tacsmg`,`SMG tactique`,`smg`,{dmg:13,rate:.08,spread:.028,range:55,quiet:!0,body:o4,sup:!0}],[`heavysmg`,`Mitraillette lourde`,`smg`,{dmg:16,rate:.1,mag:35,reserve:105,body:8003362,len:1.25}],[`shotgun`,`Fusil à pompe`,`shotgun`,{}],[`doublebarrel`,`Double canon`,`shotgun`,{dmg:16,rate:.35,mag:2,reserve:20,reload:2,pellets:9,spread:.11,body:u4,len:.9}],[`tacshotgun`,`Pompe tactique`,`shotgun`,{dmg:12,rate:.6,mag:8,reserve:32,spread:.075,body:o4}],[`autoshotgun`,`Fusil automatique`,`shotgun`,{dmg:10,rate:.25,mag:10,reserve:30,auto:!0,spread:.1,body:c4,drum:!0}],[`sawedoff`,`Canon scié`,`shotgun`,{dmg:15,rate:.75,mag:4,reserve:24,pellets:10,spread:.14,range:14,body:u4,len:.7}],[`slug`,`Fusil à balle unique`,`shotgun`,{dmg:62,pellets:1,spread:.01,range:60,rate:.9,body:f4,len:1.1}],[`rifle`,`Fusil d'assaut`,`rifle`,{}],[`ak`,`AK Tempête`,`rifle`,{dmg:20,rate:.13,spread:.03,body:u4}],[`m4`,`Carabine M4`,`rifle`,{dmg:16,rate:.1,spread:.018,body:o4,len:.92}],[`burst`,`Fusil de précision auto`,`rifle`,{dmg:19,rate:.16,spread:.014,body:s4}],[`stealthar`,`Fusil furtif`,`rifle`,{dmg:17,spread:.02,quiet:!0,body:o4,sup:!0}],[`bullpup`,`Fusil bullpup`,`rifle`,{dmg:18,rate:.105,mag:35,reserve:105,body:c4,len:.88}],[`battle`,`Fusil de combat`,`rifle`,{dmg:24,rate:.17,mag:20,reserve:80,range:110,body:d4,len:1.15}],[`marksman`,`Fusil lourd à lunette`,`rifle`,{dmg:30,rate:.26,mag:20,reserve:60,auto:!1,spread:.008,range:125,body:f4,len:1.1,scope:!0,zoom:.5,fov:34}],[`lmg`,`Mitrailleuse`,`lmg`,{}],[`minigun`,`Minigun`,`lmg`,{dmg:9,rate:.05,mag:120,reserve:240,reload:4.5,spread:.075,body:3815994,len:1.05}],[`lightmg`,`Mitrailleuse légère`,`lmg`,{dmg:18,rate:.11,mag:50,reserve:100,reload:3,body:s4,bipod:!1}],[`sniper`,`Sniper`,`sniper`,{}],[`heavysniper`,`Sniper lourd`,`sniper`,{dmg:120,rate:1.8,mag:4,reserve:12,reload:3.2,body:o4,len:1.15}],[`dmr`,`Fusil de précision`,`sniper`,{dmg:45,rate:.4,mag:10,reserve:30,reload:2.2,spread:.004,range:130,body:c4,len:.85,zoom:.45,fov:28}],[`semisniper`,`Sniper semi-auto`,`sniper`,{dmg:60,rate:.65,mag:8,reserve:24,reload:2.5,body:d4}],[`silentsniper`,`Sniper silencieux`,`sniper`,{dmg:75,quiet:!0,body:s4,sup:!0}],[`hunting`,`Fusil de chasse`,`sniper`,{dmg:65,rate:1,mag:5,reserve:20,body:u4,len:.95,zoom:.4,fov:26}],[`knife`,`Couteau`,`melee`,{dmg:30,rate:.32,range:1.9,shape:`knife`}],[`bat`,`Batte de baseball`,`melee`,{dmg:42,rate:.6,range:2.3,shape:`bat`}],[`machete`,`Machette`,`melee`,{dmg:46,rate:.5,range:2.3,shape:`machete`}],[`katana`,`Katana`,`melee`,{dmg:55,rate:.52,range:2.7,shape:`katana`}],[`axe`,`Hache`,`melee`,{dmg:66,rate:.8,range:2.3,shape:`axe`}],[`hammer`,`Marteau de guerre`,`melee`,{dmg:82,rate:1.05,range:2.4,shape:`hammer`}],[`pan`,`Poêle`,`melee`,{dmg:38,rate:.55,range:2,shape:`pan`}],[`crowbar`,`Pied-de-biche`,`melee`,{dmg:40,rate:.48,range:2.1,shape:`crowbar`}],[`railgun`,`Railgun`,`sniper`,{dmg:150,rate:2.2,mag:3,reserve:9,reload:3.5,spread:0,range:200,body:l4,len:1.1}]],m4={};for(let[e,t,n,r]of p4)m4[e]={...a4[n],type:n,name:t,...r};var h4={name:`Poings`,dmg:18,rate:.45,mag:1/0,range:1.9,melee:!0,spread:0},g4={pistol:[`ppq`,1],compact:[`bersa`,1.05],deagle:[`m1911`,.85],revolver:[`sw642`,.95],silencer:[`supp22`,1],machpistol:[`ruger22`,1.05],blaster:[`ar15`,1.3],smg:[`m45`,1],uzi:[`ppsh`,1.1],vector:[`m45`,1.12],p90:[`ppsh`,1.04],tacsmg:[`supp22`,.85],heavysmg:[`ppsh`,.9],shotgun:[`mossberg`,1],doublebarrel:[`cd`,.95],tacshotgun:[`nova`,1],autoshotgun:[`nova`,1.08],sawedoff:[`cd`,.88],slug:[`model12`,.92],rifle:[`ar15`,1],ak:[`ak47`,1],m4:[`ar15`,1.06],burst:[`sks`,1.1],stealthar:[`supp22`,.7],bullpup:[`ar15`,.97],battle:[`sks`,.95],marksman:[`marlin`,1],lmg:[`ak47`,.92],minigun:[`m45`,.9],lightmg:[`ak47`,1.05],sniper:[`tikka`,1],heavysniper:[`mosin`,.85],dmr:[`arisaka`,1.05],semisniper:[`m1894`,1],silentsniper:[`savage`,1],hunting:[`m1917`,1],railgun:[`mosin`,.7]};for(let e in g4)m4[e]&&(m4[e].sfx=g4[e]);var _4={knife:[[`fx/kswing`,1.1],[`fx/kflesh`,1.1]],machete:[[`fx/slash`,.95],[`fx/kflesh`,.95]],katana:[[`fx/swish1`,1.05],[`fx/kflesh`,1]],axe:[[`fx/swish2`,.85],[`fx/flesh`,.85]],bat:[[`fx/swish3`,.85],[`fx/wood`,1]],hammer:[[`fx/swish3`,.72],[`fx/khit`,.75]],pan:[[`fx/swish2`,1],[`fx/pan`,1]],crowbar:[[`fx/swish1`,.9],[`fx/metal1`,.95]]};for(let e in _4)m4[e]&&([m4[e].swing,m4[e].hitSfx]=_4[e]);h4.swing=[`fx/kswing`,.75],h4.hitSfx=[`fx/khit`,1];var v4={frag:[`fx/frag`,1],impact:[`fx/boom2`,1.05],throw:[`fx/throw`,1],pin:[`fx/pin`,1],bounce:[`fx/bounce`,1],metal:[`fx/metal2`,1],smoke:[`fx/smoke`,1]},y4=(e,t=1)=>[`reload/`+e,t],b4={mag:[[.06,`magout`],[.55,`magin`],[.86,`slide`]],bolt:[[.06,`magout`],[.5,`magin`],[.78,`bolt`]],tube:[[.08,`shellin`],[.28,`shellin`],[.48,`shellin`],[.68,`shellin`],[.88,`pump`]],breakb:[[.03,`bopen`],[.38,`shellin`],[.6,`shellin`],[.85,`bclose`]],cyl:[[.03,`bopen`],[.18,`shell`],[.5,`shellin`],[.66,`shellin`],[.86,`bclose`]]},x4={revolver:`cyl`,doublebarrel:`breakb`,sawedoff:`breakb`,shotgun:`tube`,tacshotgun:`tube`,slug:`tube`,sniper:`bolt`,heavysniper:`bolt`,hunting:`bolt`,silentsniper:`bolt`},S4={pistol:1.15,smg:1.06,shotgun:1,rifle:1,lmg:.88,sniper:.95},C4={sniper:y4(`bolt`,1.05),heavysniper:y4(`bolt`,.9),hunting:y4(`bolt`,1.25),silentsniper:y4(`bolt`,1.05),shotgun:y4(`pump`),tacshotgun:y4(`pump`,1.08),slug:y4(`pump`,.95)};for(let e in m4){let t=m4[e];if(t.melee)continue;let n=S4[t.type]||1;t.reloadSeq=b4[x4[e]||`mag`].map(([e,t])=>[e,y4(t,t===`bolt`||t===`pump`?1:n)]),C4[e]&&(t.cycle=C4[e])}var w4=[...[`magout`,`magin`,`slide`,`bolt`,`pump`,`shellin`,`shell`,`bopen`,`bclose`].map(e=>`reload/`+e),...new Set([...Object.values(g4),...Object.values(_4).flat(),h4.swing,h4.hitSfx,...Object.values(v4)].map(e=>e[0]))],T4=Object.keys(m4),E4={sil:{name:`Silencieux`,icon:`🔇`,color:9279144,css:`#b9c2d3`,desc:`tirs discrets`},scope:{name:`Lunette`,icon:`🔭`,color:5089023,css:`#6fb6ff`,desc:`zoom ×2,5 en visant`},mag:{name:`Chargeur XL`,icon:`🧰`,color:0xffb02e,css:`#ffc23a`,desc:`+50 % de balles`}},e3=Object.keys(E4);function t3(e,t){let n=m4[e];return!n||n.melee||!E4[t]?!1:t===`sil`?!n.quiet&&n.type!==`shotgun`:t!==`scope`||!n.scope&&n.type!==`shotgun`&&n.type!==`pistol`}var n3=()=>e3[Math.floor(Math.random()*e3.length)],r3=new Map;function i3(e,t=0,n=null){let r=n?(n.sil?`s`:``)+(n.scope?`l`:``)+(n.mag?`m`:``):``,i=e+`:`+t+`:`+r,a=r3.get(i);if(a)return a;let o=m4[e],s=t4[t]||t4[0];return a={...o,rar:t,dmg:o.dmg*s.dmg,rate:o.rate*s.rate,spread:o.spread*s.spread,reload:o.reload*s.reload,range:o.range*s.range,mag:Math.max(o.mag,Math.round(o.mag*s.mag)),reserve:Math.max(o.reserve,Math.round(o.reserve*s.mag))},r&&(n.sil&&t3(e,`sil`)&&(a.quiet=!0,a.supAtt=!0,a.dmg*=.92,a.range*=.9),n.scope&&t3(e,`scope`)&&(a.scope=!0,a.zoom=.45,a.fov=30,a.spread*=.8,a.scopeAtt=!0),n.mag&&t3(e,`mag`)&&(a.mag=Math.round(a.mag*1.5),a.reload*=1.1)),r3.set(i,a),a}function a3(e,t=0){let n=i3(e,t);return n.melee?Math.sqrt(n.dmg/n.rate)*1.3:Math.sqrt(n.dmg*n.pellets/n.rate)*n.range**.3}function o3(){if(globalThis.crypto?.getRandomValues){let e=new Uint32Array(1);return crypto.getRandomValues(e),e[0]/4294967296}return Math.random()}function s3(){let e=o3();for(let t=0;t<n4.length;t++){if(e<n4[t])return t;e-=n4[t]}return 0}function c3(){return{weapon:T4[Math.floor(o3()*T4.length)],rar:s3()}}var l3={frag:{name:`Grenade`,color:6257210,css:`#9ccc65`,fuse:2.6,dmg:115,radius:5.5,max:6},impact:{name:`Grenade à impact`,color:0xff6a2b,css:`#ff8a50`,fuse:6,impact:!0,dmg:85,radius:4.2,max:6},smoke:{name:`Fumigène`,color:0x9aa3ad,css:`#cfd8dc`,fuse:1.6,smoke:!0,dmg:0,radius:5.5,max:6}},u3=Object.keys(l3);function d3(){let e=o3();return e<.5?`frag`:e<.75?`impact`:`smoke`}var f3={};function p3(e){if(f3[e])return f3[e];let t=new p0,n=l3[e],r=0x9aa0a8;if(e===`frag`){t.sphere(.06,n.color,[0,0,0],1.15,12);for(let e=0;e<3;e++)t.cyl(.062-Math.abs(e-1)*.014,.062-Math.abs(e-1)*.014,.006,4084260,[0,-.03+e*.03,0],[0,0,0],12)}else t.cyl(.045,.045,.13,n.color,[0,0,0],[0,0,0],12),t.cyl(.046,.046,.025,e===`smoke`?0xffffff:0xffd54a,[0,.02,0],[0,0,0],12);t.cyl(.022,.025,.035,r,[0,.075,0],[0,0,0],10),t.box(.018,.012,.09,2764080,[0,.075,.04],[.5,0,0]),t.add(new nu(.018,.004,5,12),r,[.03,.09,0],[0,Math.PI/2,0]);let i=t.build();return i.userData.shared=!0,f3[e]=i}function m3(e){let t=new G(p3(e),g3());return t.castShadow=!0,t}var h3=null,g3=()=>h3||=new pu({vertexColors:!0,roughness:.42,metalness:.55}),_3={},v3={melee:-.45,pistol:-.25,smg:-.44,shotgun:-.7,rifle:-.74,sniper:-1.04},y3={melee:0,pistol:.075,smg:.055,shotgun:.085,rifle:.07,sniper:.07},b3={pistol:[0,-.03,0],smg:[0,-.07,-.13],shotgun:[0,-.03,-.12],rifle:[0,-.09,-.17],sniper:[0,-.04,-.1]},x3=e=>{let t=m4[e];return(v3[t.model]??-.3)*(t.len||1)-(t.sup?.13:0)};function S3(e,t=0){let n=m4[e],r=n.model,i=new p0,a=2040358,o=n.body??3422270,s=8225676,c=(t4[t]||t4[0]).color,l=n.body===7029286?5911840:7029286,u=1315860,d=[Math.PI/2,0,0],f=(e,t,n,r,a,o,s=.008)=>i.add(g0(e,t,n,s),r,a,o);switch(r){case`melee`:{let e=(e,t=u)=>{i.cyl(.018,.018,e,t,[0,0,.04-e/2+.06],d,8);for(let e=0;e<4;e++)i.cyl(.02,.02,.008,a,[0,0,.08-e*.03],d,8)},t=0xc9ced4,r=0xeef2f6;switch(n.shape){case`knife`:e(.13),i.box(.06,.016,.02,s,[0,0,-.03]),i.box(.008,.035,.2,t,[0,.005,-.14]),i.box(.009,.008,.2,r,[0,-.012,-.14]),i.box(.008,.02,.04,t,[0,-.002,-.255],[.5,0,0]);break;case`machete`:e(.14,l),i.box(.05,.02,.02,s,[0,0,-.035]),i.box(.008,.06,.4,t,[0,.012,-.24]),i.box(.009,.01,.4,r,[0,-.02,-.24]),i.box(.008,.07,.06,t,[0,.018,-.44],[.3,0,0]);break;case`katana`:e(.24,1776426);for(let e=0;e<6;e++)i.box(.042,.042,.008,0xe9e1c8,[0,0,.12-e*.04],[0,0,.785]);i.cyl(.045,.045,.012,0xc9a43a,[0,0,-.09],d,12),i.box(.008,.03,.62,t,[0,.008,-.41]),i.box(.009,.007,.62,r,[0,-.01,-.41]),i.box(.008,.028,.05,t,[0,0,-.73],[.4,0,0]);break;case`bat`:i.cyl(.02,.022,.2,u,[0,0,0],d,10),i.cyl(.028,.028,.02,l,[0,0,.1],d,10),i.cyl(.022,.042,.3,l,[0,0,-.25],d,12),i.cyl(.042,.042,.18,l,[0,0,-.49],d,12),i.sphere(.042,l,[0,0,-.58],1,10);break;case`axe`:i.cyl(.02,.022,.6,l,[0,0,-.2],d,10),e(.12),i.box(.02,.06,.06,a,[0,0,-.46]),i.box(.014,.17,.09,s,[0,.07,-.46]),i.box(.016,.02,.11,r,[0,.16,-.46]);break;case`hammer`:i.cyl(.022,.024,.62,a,[0,0,-.22],d,10),e(.14),i.add(g0(.09,.09,.18,.01),s,[0,0,-.53],[0,0,0]),i.box(.1,.1,.02,a,[0,0,-.45]),i.box(.1,.1,.02,a,[0,0,-.61]);break;case`pan`:e(.16,u),i.cyl(.012,.012,.14,s,[0,0,-.08],d,8),i.cyl(.13,.11,.035,2763306,[0,0,-.27],[0,0,0],20),i.cyl(.115,.115,.005,4868682,[0,.016,-.27],[0,0,0],20);break;case`crowbar`:i.cyl(.014,.014,.55,0xb3262a,[0,0,-.18],d,8),i.cyl(.014,.014,.1,0xb3262a,[0,.04,-.47],[.9,0,0],8),i.box(.03,.006,.03,s,[0,.08,-.5]),i.cyl(.014,.014,.08,0xb3262a,[0,-.03,.12],[-.6,0,0],8)}break}case`pistol`:f(.045,.05,.2,o,[0,.075,-.07]);for(let e=0;e<5;e++)i.box(.047,.035,.005,a,[0,.08,0-e*.012]);f(.042,.035,.17,a,[0,.035,-.08]),f(.04,.12,.055,c,[0,-.025,.012],[.22,0,0]),i.add(new nu(.022,.005,5,10,Math.PI),a,[0,.02,-.04],[0,Math.PI/2,Math.PI]),i.cyl(.009,.009,.03,s,[0,.075,-.18],d,8),i.box(.012,.012,.012,a,[0,.105,-.155]),i.box(.02,.012,.01,a,[0,.105,.02]);break;case`smg`:f(.055,.075,.3,o,[0,.055,-.1]),f(.045,.04,.12,a,[0,.11,-.12]);for(let e=0;e<6;e++)i.box(.05,.008,.01,s,[0,.132,-.06-e*.02]);f(.035,.035,.045,a,[0,.15,-.1]),i.box(.025,.02,.005,0xff3030,[0,.15,-.124]),f(.04,.12,.05,c,[0,-.025,.01],[.22,0,0]),f(.036,.17,.045,a,[0,-.05,-.13],[-.08,0,0]),i.cyl(.015,.015,.1,a,[0,.055,-.3],d,10),i.cyl(.02,.02,.05,u,[0,.055,-.37],d,10),i.box(.02,.02,.2,s,[0,.06,.15]),f(.03,.07,.02,u,[0,.04,.25]);break;case`shotgun`:i.cyl(.026,.026,.62,s,[0,.085,-.36],d,12),i.cyl(.02,.02,.5,a,[0,.035,-.32],d,10),f(.06,.06,.16,l,[0,.045,-.36]);for(let e=0;e<4;e++)i.box(.062,.006,.12,4860952,[0,.023+e*.015,-.36]);f(.065,.09,.24,o,[0,.055,-.02]),f(.05,.13,.06,l,[0,-.03,.1],[.35,0,0]),f(.055,.1,.3,l,[0,0,.27],[.15,0,0]),f(.058,.11,.03,u,[0,-.02,.42],[.15,0,0]),i.sphere(.008,c,[0,.115,-.66],1,6),i.box(.068,.012,.18,c,[0,.1,-.02]);break;case`rifle`:f(.06,.1,.42,o,[0,.055,-.12]),f(.07,.085,.3,a,[0,.06,-.42]);for(let e=0;e<5;e++)i.box(.072,.02,.025,u,[0,.06,-.31-e*.05]);i.box(.04,.012,.6,s,[0,.11,-.25]);for(let e=0;e<14;e++)i.box(.045,.008,.012,a,[0,.12,-.02-e*.04]);f(.05,.05,.13,a,[0,.16,-.1]),i.cyl(.024,.024,.01,8308991,[0,.16,-.17],d,12),i.cyl(.016,.016,.16,s,[0,.07,-.64],d,10),i.cyl(.024,.024,.06,a,[0,.07,-.72],d,8),f(.045,.19,.075,c,[0,-.07,-.17],[-.28,0,0]),f(.04,.13,.05,a,[0,-.04,.03],[.28,0,0]),f(.035,.1,.04,a,[0,-.02,-.4],[.1,0,0]),f(.055,.09,.26,o,[0,.035,.22]),f(.058,.13,.04,u,[0,.03,.36]);break;case`sniper`:f(.058,.09,.5,l,[0,.04,-.12]),f(.05,.07,.16,o,[0,.085,-.02]),i.cyl(.017,.015,.66,s,[0,.07,-.68],d,10),i.cyl(.03,.03,.08,a,[0,.07,-1],d,10),i.cyl(.034,.034,.3,a,[0,.17,-.12],d,14),i.cyl(.045,.034,.06,a,[0,.17,-.3],d,14),i.cyl(.04,.034,.05,a,[0,.17,.05],d,14),i.cyl(.04,.04,.005,5219327,[0,.17,-.33],d,14),i.cyl(.014,.014,.05,c,[0,.215,-.12],[0,0,0],8);for(let e of[-.2,-.04])i.box(.03,.05,.03,a,[0,.125,e]);i.cyl(.008,.008,.06,s,[.04,.09,0],[0,0,Math.PI/2],6),i.sphere(.014,s,[.07,.09,0],1,6),f(.045,.13,.05,l,[0,-.04,.08],[.3,0,0]),f(.062,.14,.24,l,[0,0,.26]),f(.064,.15,.03,u,[0,0,.39]);for(let e of[-.02,.02])i.box(.008,.008,.22,a,[e,.01,-.5])}let p=i.build(),m=n.len||1;m!==1&&p.scale(1,1,m);let h=new p0,g=y3[r],_=(v3[r]??-.3)*m;if(n.sup&&(h.cyl(.024,.024,.15,u,[0,g,_-.07],d,12),h.cyl(.025,.025,.01,c,[0,g,_-.01],d,12)),n.cyl){h.cyl(.032,.032,.05,s,[0,.06,-.035],d,6);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;h.cyl(.006,.006,.052,a,[Math.cos(t)*.022,.06+Math.sin(t)*.022,-.035],d,5)}}if(n.drum){let e=b3[r];h.cyl(.075,.075,.07,a,[e[0],e[1]-.02,e[2]*m],[0,0,Math.PI/2],16),h.cyl(.05,.05,.075,c,[e[0],e[1]-.02,e[2]*m],[0,0,Math.PI/2],16)}if(n.bipod)for(let e of[-.035,.035])h.box(.01,.16,.01,a,[e,g-.09,_*.78],[.35,0,e*6]);if(n.scope&&r===`rifle`&&(h.cyl(.026,.026,.22,a,[0,.175,-.12],d,12),h.cyl(.032,.026,.05,a,[0,.175,-.25],d,12),h.cyl(.03,.03,.004,5219327,[0,.175,-.276],d,12)),r===`melee`)for(let e=0;e<=t;e++)h.cyl(.023,.023,.012,c,[0,0,.1-e*.03],d,10);else for(let e=0;e<=t;e++)h.box(.066+(r===`pistol`?-.016:0),.012,.014,c,[0,g+(r===`pistol`?0:-.01),-.05*m-e*.03]);let v=h.build(),y=o0([p,v])||p;return p.dispose(),v.dispose(),y.userData.shared=!0,y}function C3(e,t=0){m4[e]||(e=`pistol`);let n=e+`:`+t;_3[n]||(_3[n]=S3(e,t));let r=new G(_3[n],g3());r.castShadow=!0;let i=new xi;i.add(r);let a=new bi;return a.position.set(0,.07,x3(e)),i.add(a),i.userData.muzzle=a,i}var w3=null;function T3(){if(w3)return w3;let e=new p0;e.add(g0(.36,.22,.26,.04),0xf2f2f2,[0,.3,0]),e.add(g0(.3,.05,.27,.01),0xe53935,[0,.3,0]),e.box(.09,.03,.27,0xffffff,[0,.3,0]),e.box(.03,.09,.27,0xffffff,[0,.3,0]),e.box(.12,.03,.03,3355443,[0,.43,0]);let t=new p0;t.add(g0(.38,.2,.24,.02),4938282,[0,.27,0]),t.add(g0(.39,.05,.25,.01),3819296,[0,.36,0]),t.box(.12,.03,.03,2236962,[0,.4,0]),t.box(.2,.08,.005,0xd4af37,[0,.26,-.123]);for(let e=0;e<4;e++)t.cyl(.012,.012,.06,0xd4af37,[-.09+e*.06,.42,.06],[0,0,0],6);let n=new p0;n.cyl(.075,.075,.12,0xf5f0e6,[-.07,.11,0],[0,0,Math.PI/2],14),n.cyl(.03,.03,.122,0xd8d0c0,[-.07,.11,0],[0,0,Math.PI/2],8),n.box(.16,.012,.11,0xf5f0e6,[.06,.04,0]),n.box(.04,.013,.012,0xe53935,[.08,.047,0]),n.box(.012,.013,.04,0xe53935,[.08,.047,0]);let r=new p0;r.add(g0(.56,.3,.32,.07),0xc62828,[0,.27,0]),r.box(.16,.05,.33,0xffffff,[0,.29,0]),r.box(.05,.16,.33,0xffffff,[0,.29,0]),r.box(.58,.03,.04,2236962,[0,.4,0]);for(let e of[-.12,.12])r.box(.03,.12,.03,2236962,[e,.47,0]);r.box(.27,.03,.03,2236962,[0,.53,0]);let i=new p0;i.add(g0(.44,.5,.16,.06),3883569,[0,.36,0]),i.box(.3,.3,.02,2896420,[0,.34,-.085]);for(let e of[-.14,.14])i.box(.1,.16,.12,3883569,[e,.66,0]);i.box(.24,.12,.18,1382170,[0,.66,0]);for(let e=0;e<3;e++)i.box(.34,.025,.02,2501152,[0,.2+e*.08,-.098]);w3={med:e.build(),ammo:t.build(),bandage:n.build(),bigmed:r.build(),armor:i.build()};for(let e in w3)w3[e].userData.shared=!0;return w3}var E3=null;function e6(){if(E3)return E3;let e=2830122,t=new p0;t.add(g0(1,.44,.6,.03),5069612,[0,.27,0]);for(let n of[-.3,.3])t.box(.08,.06,.64,e,[n,.03,0]);for(let n of[-.49,.49])for(let r of[-.29,.29])t.box(.04,.46,.04,e,[n,.27,r]);t.box(1.02,.05,.62,e,[0,.07,0]),t.box(.72,.07,.005,0xf2b51d,[0,.27,-.302]);for(let e=0;e<6;e++)t.box(.05,.075,.006,1907997,[-.3+e*.12,.27,-.304],[0,0,.6]);t.box(.2,.08,.004,0xe9e4d4,[.3,.38,-.302]);for(let e of[-.3,.3])t.box(.07,.07,.03,9080724,[e,.46,-.31]);for(let n of[-.51,.51])t.box(.03,.05,.2,e,[n,.33,0]);t.box(.94,.02,.54,1975318,[0,.485,0]);let n=new p0;return n.add(g0(1.02,.08,.62,.02),3818785,[0,.04,-.31]),n.box(.3,.012,.3,0xe9e4d4,[0,.085,-.31]),n.box(.04,.02,.6,e,[-.35,.085,-.31]),n.box(.04,.02,.6,e,[.35,.085,-.31]),E3={body:t.build(),lid:n.build()},E3.body.userData.shared=E3.lid.userData.shared=!0,E3}function t6(e=!1){let t=new xi,n=e6(),r=new G(n.body,g3());r.castShadow=!0,r.receiveShadow=!0;let i=new G(n.lid,g3());i.castShadow=!0;let a=new xi;return a.position.set(0,.49,.31),a.add(i),e&&(a.rotation.x=1.95),t.add(r,a),t.userData.lid=a,t}function n6(e){if(e.kind===`crate`){let t=t6(!1);t.rotation.y=e.rot||0;let n=0xffc23a,r=new G(new eu(.72,.86,40),new rc({color:n,transparent:!0,opacity:.5,side:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.04,t.add(r);let i=new G(new xl(.15,.45,2.2,14,1,!0),new rc({color:n,transparent:!0,opacity:.1,side:2,depthWrite:!1,blending:2}));return i.position.y=1.1,t.add(i),t.userData.glow=[r,i],t}let t=new xi,n;if(e.kind===`weapon`){let r=C3(e.weapon,e.rar||0);r.rotation.y=Math.PI/2,r.scale.setScalar(1.5),r.position.y=.35,t.add(r),n=(t4[e.rar||0]||t4[0]).color}else if(e.kind===`nade`){let r=new xi;for(let t=0;t<Math.min(3,e.n||1);t++){let n=m3(e.nade);n.scale.setScalar(1.8),n.position.set((t-.5)*.16,.2,t%2*.08),r.add(n)}t.add(r),n=l3[e.nade]?.color??8956501}else if(e.kind===`att`){n=(E4[e.att]||E4.sil).color;let r=new xi,i=new pu({color:2303532,roughness:.5,metalness:.7}),a=new pu({color:n,emissive:n,emissiveIntensity:.35,roughness:.4,metalness:.5});if(e.att===`sil`){let e=new G(new xl(.06,.06,.42,16),i);e.rotation.z=Math.PI/2,r.add(e);let t=new G(new xl(.065,.065,.05,16),a);t.rotation.z=Math.PI/2,t.position.x=.15,r.add(t)}else if(e.att===`scope`){let e=new G(new xl(.05,.05,.34,16),i);e.rotation.z=Math.PI/2,r.add(e);for(let e of[-.17,.17]){let t=new G(new xl(.075,.06,.08,16),i);t.rotation.z=Math.PI/2,t.position.x=e,r.add(t);let n=new G(new bl(.06,16),a);n.position.x=e+Math.sign(e)*.041,n.rotation.y=Math.sign(e)*Math.PI/2,r.add(n)}let t=new G(new vl(.12,.05,.05),i);t.position.y=-.06,r.add(t)}else{let e=new G(new vl(.1,.36,.05),i);e.rotation.z=.18,r.add(e);let t=new G(new vl(.105,.06,.055),a);t.position.y=-.15,t.rotation.z=.18,r.add(t)}r.position.y=.28,r.scale.setScalar(1.3),r.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),t.add(r)}else if(e.kind===`armor`){let r=new xi,i=new G(T3().armor,g3());i.castShadow=!0,r.add(i),n=(t4[e.rar||0]||t4[0]).color;let a=new G(new vl(.3,.05,.01),new pu({color:n,emissive:n,emissiveIntensity:.5}));a.position.set(0,.42,-.1),r.add(a),r.scale.setScalar(.9),t.add(r)}else{let r=new G(T3()[i4[e.kind]?e.kind:`ammo`],g3());r.castShadow=!0,e.kind===`bandage`&&r.scale.setScalar(1.7),t.add(r),n=i4[e.kind]?i4[e.kind].color:0xd4af37}let r=new G(new eu(.42,.55,32),new rc({color:n,transparent:!0,opacity:.55,side:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.05,t.add(r);let i=new G(new xl(.06,.25,1.6,12,1,!0),new rc({color:n,transparent:!0,opacity:.12,side:2,depthWrite:!1,blending:2}));if(i.position.y=.8,e.kind===`weapon`||e.kind===`armor`){let t=e.rar||0;i.scale.y=1+t*.6,i.position.y=.8*i.scale.y,i.material.opacity=.12+t*.05,r.material.opacity=.55+t*.1}return t.add(i),t.userData.spin=t.children[0],t}var r6=s({Character:()=>d6}),i6=[0xf3cfae,0xe2b08a,0xc68a5f,0x9a6544,7029808,0xf7dcc4],a6=[2824718,5911313,0xd9a441,1447446,9121302,0xd8d2c8],o6=[3094080,4936480,7040624,1976890,8019006],s6=[2896960,4013368,4867381,2371647,5920070],c6=null;function l6(e,t,n=0,r=0,i=0){let a=new G(e.build(),c6||=new pu({vertexColors:!0,roughness:.68,metalness:.04}));return a.position.set(n,r,i),a.castShadow=!0,a.receiveShadow=!0,t.add(a),a}var u6=(e,t=.65)=>new W(e).multiplyScalar(t).getHex(),d6=class{constructor(e,t=Math.random(),n=-1){let r=Math.floor(t*1e6)+7,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=e=>e[Math.floor(i()*e.length)],o=a(i6),s=a(a6),c=a(o6),l=a(s6),u=e,d=u6(e,.55),f=1841688,p=2237738,m=2763306,h=Math.floor(i()*6),g=n>=0?n:h,_=i()<.6,v=i()<.75;this.root=new xi,this.body=new xi,this.root.add(this.body),this.hips=new xi,this.hips.position.y=.92,this.body.add(this.hips);{let e=new p0;e.add(g0(.36,.2,.22,.07),l,[0,0,0]),e.add(g0(.37,.05,.23,.02),m,[0,.085,0]),e.box(.06,.045,.02,9080726,[0,.085,-.118]),e.add(g0(.06,.16,.12,.02),m,[.2,-.06,0]),l6(e,this.hips)}this.legs=[];for(let e of[-1,1]){let t=new xi;t.position.set(e*.1,-.04,0),this.hips.add(t);let n=new p0;n.capsule(.088,.26,l,[0,-.2,0]),n.add(g0(.07,.12,.1,.02),u6(l,.8),[e*.08,-.2,-.01]),l6(n,t);let r=new xi;r.position.y=-.42,t.add(r);let i=new p0;i.capsule(.074,.26,l,[0,-.18,0]),_&&i.add(g0(.11,.12,.05,.025),2829875,[0,-.02,-.07]),i.add(g0(.13,.16,.15,.04),f,[0,-.39,0]),i.add(g0(.125,.08,.27,.035),f,[0,-.43,-.055]),i.add(g0(.135,.03,.29,.012),855309,[0,-.47,-.055]),i.box(.07,.01,.08,5592405,[0,-.39,-.12],[.5,0,0]),l6(i,r),this.legs.push({thigh:t,knee:r})}this.spine=new xi,this.spine.position.y=.98,this.body.add(this.spine);{let e=new p0,t=[];for(let[e,n]of[[0,0],[.15,0],[.16,.08],[.17,.2],[.2,.36],[.21,.44],[.17,.5],[.07,.54],[0,.54]])t.push(new H(e,n));e.add(new Tl(t,16),c,[0,0,0],[0,0,0],[1.08,1,.68]),e.add(g0(.38,.36,.25,.06),u,[0,.27,0]),e.add(g0(.3,.12,.04,.015),d,[0,.2,-.13]);for(let t of[-.09,0,.09])e.add(g0(.075,.13,.05,.015),d,[t,.21,-.145]);e.add(g0(.12,.08,.04,.015),d,[-.1,.36,-.13]),e.box(.02,.12,.02,1118481,[-.14,.44,-.12]);for(let t of[-.12,.12])e.box(.05,.08,.27,d,[t,.47,0]);e.add(new nu(.075,.022,6,14),c,[0,.53,0],[Math.PI/2,0,0]),v&&(e.add(g0(.3,.36,.15,.05),u6(c,.9),[0,.28,.2]),e.add(g0(.24,.14,.06,.03),u6(c,.75),[0,.2,.29]),e.cyl(.05,.05,.28,3817258,[0,.49,.2],[0,0,Math.PI/2],10)),e.capsule(.055,.06,o,[0,.58,0]),l6(e,this.spine)}this.head=new xi,this.head.position.y=.72,this.spine.add(this.head);{let e=new p0;e.sphere(.13,o,[0,.02,0],[1,1.12,1.05],18),e.sphere(.1,o,[0,-.04,-.03],[1.05,.9,1.1],14),e.sphere(.025,o,[0,.005,-.142],[.9,1.1,1.2],8);for(let t of[-1,1])e.sphere(.03,o,[t*.13,.01,0],[.6,1,1],8),e.sphere(.024,0xffffff,[t*.048,.035,-.112],[1,.8,.6],10),e.sphere(.013,2759184,[t*.048,.035,-.125],1,8),e.box(.05,.012,.015,u6(s,.8),[t*.05,.072,-.118],[0,0,-t*.12]);if(e.box(.05,.01,.01,9059894,[0,-.06,-.122]),g===0)e.sphere(.137,s,[0,.05,.012],[1,.82,1.02],16);else if(g===1)e.sphere(.138,u,[0,.06,.005],[1,.72,1.02],16),e.add(new xl(.11,.12,.015,16,1,!1,Math.PI/2,Math.PI),u6(u,.7),[0,.065,-.1],[.1,0,0]),e.sphere(.137,s,[0,0,.02],[1,.6,1],12);else if(g===2)e.sphere(.142,2960691,[0,.07,.005],[1,.85,1.02],16),e.add(new nu(.128,.022,6,18),2368554,[0,.03,.005],[Math.PI/2,0,0]);else if(g===3)e.sphere(.152,4869434,[0,.06,.01],[1,.8,1.04],18),e.box(.07,.04,.04,2236962,[0,.12,-.13]),e.box(.32,.025,.02,3355443,[0,.03,0],[0,0,0]);else if(g===4){e.sphere(.134,s,[0,.03,.015],[1,.7,1],14);for(let t=0;t<5;t++)e.add(new Sl(.03,.09,6),s,[0,.15-t*.005,-.08+t*.045],[-.4+t*.2,0,0])}else if(g===6)e.sphere(.137,s,[0,.03,.015],[1,.72,1],14),e.cyl(.16,.15,.05,8003371,[.02,.135,.01],[0,0,-.18],18),e.sphere(.018,5903390,[.04,.17,.01],1,6);else if(g===7){e.sphere(.137,s,[0,.05,.012],[1,.82,1.02],16),e.sphere(.141,0xb3202a,[0,.07,.01],[1,.62,1.03],16);for(let t of[-1,1])e.add(g0(.04,.1,.02,.008),0xb3202a,[t*.03,-0,.16],[.3,0,t*.3])}else if(g===8){e.sphere(.137,s,[0,.05,.012],[1,.82,1.02],16),e.cyl(.115,.11,.06,0xe5b72e,[0,.15,.01],[0,0,0],16);for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.add(new Sl(.025,.07,6),0xf2c94c,[Math.sin(n)*.105,.21,Math.cos(n)*.105+.01])}e.sphere(.02,0xd7263d,[0,.15,-.105],1,8)}else e.sphere(.138,s,[0,.05,.012],[1,.84,1.03],16),e.capsule(.04,.12,s,[0,-.04,.16],[.4,0,0]);l6(e,this.head)}this.arms=[];for(let e of[-1,1]){let t=new xi;t.position.set(e*.25,.46,0),this.spine.add(t);let n=new p0;n.sphere(.085,u,[0,0,0],[1,.9,1],12),n.capsule(.068,.18,c,[0,-.15,0]),e<0&&n.add(g0(.07,.07,.03,.01),u6(u,.6),[e*.065,-.1,0]),l6(n,t);let r=new xi;r.position.y=-.3,t.add(r);let i=new p0;i.capsule(.058,.17,c,[0,-.11,0]),i.cyl(.062,.062,.05,u6(c,.8),[0,-.2,0],[0,0,0],10),i.capsule(.05,.05,o,[0,-.23,0]),i.add(g0(.085,.1,.04,.018),p,[0,-.3,0]),i.add(g0(.08,.05,.035,.015),p,[0,-.36,-.012],[.5,0,0]),i.capsule(.016,.04,p,[e*-.045,-.29,-.02],[.3,0,e*.5]),l6(i,r),this.arms.push({shoulder:t,elbow:r})}this.gunPivot=new xi,this.gunPivot.position.set(0,.42,0),this.spine.add(this.gunPivot),this.gunHolder=new xi,this.gunHolder.position.set(.16,-.06,-.48),this.gunPivot.add(this.gunHolder),this.weaponKey=null,this.weaponMesh=null,this.phase=0,this.recoil=0,this.deadT=0}setWeapon(e,t=0){let n=e?e+`:`+t:null;n!==this.weaponKey&&(this.weaponKey=n,this.weaponMesh&&this.gunHolder.remove(this.weaponMesh),this.weaponMesh=e?C3(e,t):null,this.weaponMesh&&this.gunHolder.add(this.weaponMesh))}muzzleWorld(e){return this.weaponMesh?this.weaponMesh.userData.muzzle.getWorldPosition(e):this.arms[1].elbow.getWorldPosition(e)}update(e,t){let n=!!this.weaponKey;this.recoil=Math.max(0,this.recoil-e*8);let r=+!!t.crouch;this.crouchK=(this.crouchK??0)+(r-(this.crouchK??0))*Math.min(1,e*12);let i=this.crouchK;if(t.dead){this.deadT=Math.min(1,this.deadT+e*2.2);let t=1-(1-this.deadT)**3;this.body.rotation.x=Math.PI/2*t*.98,this.body.position.y=t*.12,this.body.position.z=t*.5,this.arms[0].shoulder.rotation.set(0,0,-t*1.2),this.arms[1].shoulder.rotation.set(0,0,t*1.2);return}this.deadT=0,this.body.rotation.x=0,this.body.position.z=0;let a=t.speed>.3;this.phase+=e*(a?2.2+t.speed*1.25:0);let o=a?Math.min(1,t.speed/5):0,s=Math.sin(this.phase)*o,c=+!t.onGround;this.breath=(this.breath||0)+e;let l=Math.cos(t.moveAngle||0)<-.3?-1:1;this.legs[0].thigh.rotation.x=s*.8*l-i*1.3+c*.5,this.legs[1].thigh.rotation.x=-s*.8*l-i*1.1-c*.3,this.legs[0].knee.rotation.x=Math.max(0,-Math.sin(this.phase+.6)*o)*1.1+i*2.1+c*.6,this.legs[1].knee.rotation.x=Math.max(0,Math.sin(this.phase+.6)*o)*1.1+i*1.9+c*.4;let u=Math.abs(Math.cos(this.phase))*.05*o;this.body.position.y=u-i*.38;let d=t.pitch||0;if(this.spine.rotation.x=i*.25-(a?.08*o:0)+Math.sin(this.breath*1.8)*.012,this.spine.rotation.y=Math.sin(this.phase)*.08*o,this.head.rotation.x=d*.5,n){this.gunPivot.rotation.x=d-this.spine.rotation.x,this.gunHolder.position.z=-.48+this.recoil*.08,this.gunHolder.rotation.x=this.recoil*.25;let e=Math.PI/2+d-this.spine.rotation.x;this.arms[1].shoulder.rotation.set(e-.05+this.recoil*.15,0,.08),this.arms[1].elbow.rotation.set(.35,0,0),this.arms[0].shoulder.rotation.set(e+.15,-.65,0),this.arms[0].elbow.rotation.set(.25,0,0)}else{let e=this.recoil;this.arms[0].shoulder.rotation.set(-s*.7+.9*!!t.fists,0,.08),this.arms[1].shoulder.rotation.set(s*.7+(t.fists?.9+e*.9:0),0,-.08),this.arms[0].elbow.rotation.set(t.fists?1.5:.25,0,0),this.arms[1].elbow.rotation.set(t.fists?1.5-e*1.4:.25,0,0)}}dispose(){this.root.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()}),this.root.removeFromParent()}};function f6(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=64;let r=n.getContext(`2d`);r.font=`bold 30px Segoe UI, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`;let i=Math.min(250,r.measureText(e).width+24);r.fillStyle=`rgba(0,0,0,.55)`,r.beginPath(),r.roundRect(128-i/2,10,i,44,12),r.fill(),r.fillStyle=`#`+new W(t).getHexString(),r.fillRect(128-i/2+8,48,i-16,3),r.fillStyle=`#fff`,r.fillText(e,128,32);let a=new ml(n);a.colorSpace=yt;let o=new Cs(new ls({map:a,depthWrite:!1}));return o.scale.set(1.1,.275,1),o.position.y=2.2,o}var Y=null,p6=null,m6=null,h6=null,g6=null,_6={master:1,guns:1,steps:1};function v6(e){Object.assign(_6,e),y6()}function y6(){Y&&(p6.gain.value=.5*_6.master,h6.gain.value=_6.guns,g6.gain.value=_6.steps)}function b6(){if(Y)Y.state===`suspended`&&Y.resume();else try{Y=new(window.AudioContext||window.webkitAudioContext),p6=Y.createGain(),p6.gain.value=.5,p6.connect(Y.destination),(h6=Y.createGain()).connect(p6),(g6=Y.createGain()).connect(p6),y6(),m6=Y.createBuffer(1,+Y.sampleRate,Y.sampleRate);let e=m6.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;T6()}catch{Y=null}}var x6={},S6=[],C6=0,w6=[`ui/hit`,`ui/head`,`ui/glass1`,`ui/glass2`,`ui/crate`,`ui/latch`,`ui/weapon`,`ui/dry`,`ui/fall`,`ui/bandage`,`ui/zip`,`ui/armor`,`impact/conc1`,`impact/conc2`,`impact/wood2`,`impact/dirt1`,`impact/dirt2`,`impact/ric1`,`impact/ric2`,`impact/flesh2`,`impact/flesh3`,...[`wood`,`carpet`,`concrete`,`grass`].flatMap(e=>[0,1,2,3,4].map(t=>`steps/${e}${t}`))];function T6(){for(let e of S6)x6[e]===void 0&&(x6[e]=null,fetch(`sfx/${e.includes(`/`)?e:`guns/`+e}.mp3`).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Y.decodeAudioData(e,t,n))).then(t=>{x6[e]=t}).catch(()=>{delete x6[e]}))}var E6=(e,t=1,n=0,r=0)=>eb(e,t,n,!1,r);function eb(e,t=1,n=0,r=!1,i=0){if(!Y||t<.02||!e)return!1;let a=x6[e[0]];if(!a)return!1;if(C6>28)return!0;let o=Y.currentTime,s=Y.createBufferSource();s.buffer=a,s.playbackRate.value=e[1]*(.96+Math.random()*.08);let c=s,l=(r&&e[0]!==`supp22`?2200:18e3)*(1-.8*i);if(l<17e3){let e=Y.createBiquadFilter();e.type=`lowpass`,e.frequency.value=Math.max(500,l),c.connect(e),c=e}let u=Y.createGain();if(u.gain.value=t*.95,c.connect(u),c=u,n&&Y.createStereoPanner){let e=Y.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,n)),c.connect(e),c=e}let d=e[0];return c.connect(d.startsWith(`steps/`)?g6:!d.includes(`/`)||d.startsWith(`reload/`)?h6:p6),C6++,s.onended=()=>C6--,s.start(o),!0}var tb={pistol:{dur:.16,freq:1800,q:.8,vol:.55,thump:140},smg:{dur:.09,freq:2400,q:.9,vol:.4,thump:180},rifle:{dur:.14,freq:1500,q:.7,vol:.55,thump:110},shotgun:{dur:.32,freq:900,q:.6,vol:.8,thump:70},sniper:{dur:.5,freq:700,q:.5,vol:.9,thump:55},punch:{dur:.08,freq:400,q:1,vol:.4,thump:90}};function nb(e,t=1){if(!Y||t<.02)return;let n=tb[e]||tb.pistol,r=Y.currentTime,i=Y.createBufferSource();i.buffer=m6;let a=Y.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(n.freq*3,r),a.frequency.exponentialRampToValueAtTime(n.freq*.3,r+n.dur),a.Q.value=n.q;let o=Y.createGain();o.gain.setValueAtTime(n.vol*t,r),o.gain.exponentialRampToValueAtTime(.001,r+n.dur),i.connect(a),a.connect(o),o.connect(h6),i.start(r,Math.random()*.5,n.dur+.05);let s=Y.createOscillator();s.type=`sine`,s.frequency.setValueAtTime(n.thump*2,r),s.frequency.exponentialRampToValueAtTime(n.thump*.5,r+n.dur);let c=Y.createGain();c.gain.setValueAtTime(n.vol*t*.8,r),c.gain.exponentialRampToValueAtTime(.001,r+n.dur),s.connect(c),c.connect(h6),s.start(r),s.stop(r+n.dur+.05)}function rb(e=1){if(!Y||e<.02)return;let t=Y.currentTime,n=Y.createBufferSource();n.buffer=m6;let r=Y.createBiquadFilter();r.type=`highpass`,r.frequency.value=2500;let i=Y.createGain();i.gain.setValueAtTime(.55*e,t),i.gain.exponentialRampToValueAtTime(.001,t+.35),n.connect(r),r.connect(i),i.connect(p6),n.start(t,Math.random()*.5,.4);for(let n=0;n<9;n++){let n=t+.04+Math.random()*.7,r=Y.createOscillator();r.type=`sine`,r.frequency.value=3e3+Math.random()*4500;let i=Y.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.setValueAtTime(.07*e,n),i.gain.exponentialRampToValueAtTime(1e-4,n+.12),r.connect(i),i.connect(p6),r.start(t),r.stop(n+.15)}}function ib(e=600,t=.08,n=.25,r=`square`){if(!Y)return;let i=Y.currentTime,a=Y.createOscillator();a.type=r,a.frequency.value=e;let o=Y.createGain();o.gain.setValueAtTime(n,i),o.gain.exponentialRampToValueAtTime(.001,i+t),a.connect(o),o.connect(p6),a.start(i),a.stop(i+t+.02)}function ab(e=1){if(!Y||e<.02)return;let t=Y.currentTime,n=Y.createBufferSource();n.buffer=m6;let r=Y.createBiquadFilter();r.type=`lowpass`,r.frequency.setValueAtTime(2400,t),r.frequency.exponentialRampToValueAtTime(180,t+.9);let i=Y.createGain();i.gain.setValueAtTime(1.1*e,t),i.gain.exponentialRampToValueAtTime(.001,t+1.1),n.connect(r),r.connect(i),i.connect(p6),n.start(t,0,1.2);let a=Y.createOscillator();a.type=`sine`,a.frequency.setValueAtTime(90,t),a.frequency.exponentialRampToValueAtTime(28,t+.8);let o=Y.createGain();o.gain.setValueAtTime(+e,t),o.gain.exponentialRampToValueAtTime(.001,t+.9),a.connect(o),o.connect(p6),a.start(t),a.stop(t+1)}function ob(e=1,t=2.5){if(!Y||e<.02)return;let n=Y.currentTime,r=Y.createBufferSource();r.buffer=m6,r.loop=!0;let i=Y.createBiquadFilter();i.type=`bandpass`,i.frequency.value=3200,i.Q.value=.7;let a=Y.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.25*e,n+.1),a.gain.exponentialRampToValueAtTime(.001,n+t),r.connect(i),i.connect(a),a.connect(p6),r.start(n),r.stop(n+t+.1)}function sb(e=1){if(!Y||e<.02)return;let t=Y.currentTime,n=Y.createBufferSource();n.buffer=m6;let r=Y.createBiquadFilter();r.type=`bandpass`,r.Q.value=1.2,r.frequency.setValueAtTime(500,t),r.frequency.exponentialRampToValueAtTime(2200,t+.12),r.frequency.exponentialRampToValueAtTime(700,t+.22);let i=Y.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.35*e,t+.08),i.gain.exponentialRampToValueAtTime(.001,t+.25),n.connect(r),r.connect(i),i.connect(p6),n.start(t,Math.random()*.5,.3)}var cb={wood:{f:650,q:.9,dur:.09,thump:110,tv:.7,nv:.55},tile:{f:2600,q:1.4,dur:.05,thump:170,tv:.35,nv:.5},concrete:{f:1500,q:.8,dur:.07,thump:130,tv:.45,nv:.55},carpet:{f:380,q:.6,dur:.07,thump:90,tv:.35,nv:.3},grass:{f:2800,q:.45,dur:.14,thump:0,tv:0,nv:.6}},lb={wood:[`wood`,1,.8],carpet:[`carpet`,1,.75],concrete:[`concrete`,1,.7],tile:[`concrete`,1.18,.6],grass:[`grass`,1,.55]},ub=-1;function db(e=`grass`,t=.3,n=0,r=0){if(!Y||t<.01)return;let i=lb[e]||lb.grass,a=Math.floor(Math.random()*5);if(a===ub&&(a=(a+1)%5),ub=a,eb([`steps/`+i[0]+a,i[1]],t*i[2]*2.2,n,!1,r))return;let o=cb[e]||cb.grass,s=Y.currentTime,c=.85+Math.random()*.3,l=g6;if(n&&Y.createStereoPanner){let e=Y.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,n)),e.connect(g6),l=e}let u=Y.createBufferSource();u.buffer=m6,u.playbackRate.value=c;let d=Y.createBiquadFilter();d.type=`bandpass`,d.frequency.value=o.f*c,d.Q.value=o.q;let f=Y.createGain();if(f.gain.setValueAtTime(1e-4,s),f.gain.exponentialRampToValueAtTime(o.nv*t,s+.008),f.gain.exponentialRampToValueAtTime(1e-4,s+o.dur*c),u.connect(d),d.connect(f),f.connect(l),u.start(s,Math.random()*.8,o.dur+.05),e===`grass`){let e=Y.createBufferSource();e.buffer=m6;let n=Y.createBiquadFilter();n.type=`highpass`,n.frequency.value=3500;let r=Y.createGain();r.gain.setValueAtTime(1e-4,s+.03),r.gain.exponentialRampToValueAtTime(.3*t,s+.05),r.gain.exponentialRampToValueAtTime(1e-4,s+.16),e.connect(n),n.connect(r),r.connect(l),e.start(s,Math.random()*.8,.2)}if(o.thump){let e=Y.createOscillator();e.type=`sine`,e.frequency.setValueAtTime(o.thump*c,s),e.frequency.exponentialRampToValueAtTime(o.thump*.5,s+.06);let n=Y.createGain();n.gain.setValueAtTime(o.tv*t,s),n.gain.exponentialRampToValueAtTime(1e-4,s+.07),e.connect(n),n.connect(l),e.start(s),e.stop(s+.09)}}var fb=e=>e[Math.floor(Math.random()*e.length)],pb={c:[`impact/conc1`,`impact/conc2`],w:[`fx/wood`,`impact/wood2`],m:[`fx/metal1`,`fx/metal2`],d:[`impact/dirt1`,`impact/dirt2`],f:[`fx/flesh`,`impact/flesh2`,`impact/flesh3`]};function mb(e=`c`,t=1,n=0,r=0){if(t<.03)return;let i=e===`f`?.55:e===`d`?.45:.4;eb([fb(pb[e]||pb.c),1],t*i,n,!1,r),(e===`c`||e===`m`)&&Math.random()<.18&&eb([fb([`impact/ric1`,`impact/ric2`]),1],t*.3,n,!1,r)}var hb={hit:()=>E6([`ui/hit`,1.1],.45)||ib(1200,.05,.15,`triangle`),head:()=>{E6([`ui/hit`,1.35],.5)||ib(1600,.06,.2,`triangle`),E6([`ui/head`,1],.55)},pickup:()=>{ib(660,.06,.2,`sine`),setTimeout(()=>ib(990,.08,.2,`sine`),60)},weapon:()=>E6([`ui/weapon`,1],.6)||hb.pickup(),ammo:()=>E6([`reload/magin`,1.15],.5)||hb.pickup(),bandage:()=>E6([`ui/bandage`,1],.6)||hb.heal(),medkit:()=>E6([`ui/zip`,1],.6)||hb.heal(),armor:()=>E6([`ui/armor`,.9],.65)||hb.pickup(),fall:(e=1,t=0,n=0)=>E6([`ui/fall`,1],.6*e,t,n),reload:()=>{ib(300,.05,.2),setTimeout(()=>ib(450,.05,.2),120)},empty:()=>E6([`ui/dry`,1],.5)||ib(200,.04,.15),hurt:()=>ib(140,.15,.3,`sawtooth`),kill:()=>{ib(500,.08,.25,`sine`),setTimeout(()=>ib(750,.08,.25,`sine`),90),setTimeout(()=>ib(1e3,.12,.25,`sine`),180)},heal:()=>{ib(520,.1,.2,`sine`),setTimeout(()=>ib(780,.15,.2,`sine`),100)},step:e=>nb(`punch`,.08*e),glass:(e=1,t=0)=>E6([Math.random()<.5?`ui/glass1`:`ui/glass2`,1],.75*e,t,1-e)||rb(e),rare:(e=2)=>{(e>=3?[523,659,784,1047,1319]:[587,740,880,1175]).forEach((e,t)=>setTimeout(()=>ib(e,.11,.22,`triangle`),t*75))},crate:(e=1,t=0)=>{e<.03||(E6([`ui/latch`,1],.6*e,t,1-e)?setTimeout(()=>E6([`ui/crate`,1],.75*e,t,1-e),160):(nb(`punch`,.5*e),setTimeout(()=>ib(240,.09,.18*e,`square`),40),setTimeout(()=>ib(360,.07,.12*e,`triangle`),140)))}};function gb(e=1,t=0,n=1,r=1.1){if(!Y||e<.02)return;let i=Y.currentTime,a=(68+Math.random()*38)*n,o=Y.createOscillator();o.type=`sawtooth`,o.frequency.setValueAtTime(a*1.18,i),o.frequency.linearRampToValueAtTime(a,i+r*.35),o.frequency.linearRampToValueAtTime(a*.78,i+r);let s=Y.createOscillator();s.frequency.value=5+Math.random()*6;let c=Y.createGain();c.gain.value=a*.07,s.connect(c),c.connect(o.frequency);let l=Y.createBiquadFilter();l.type=`bandpass`,l.frequency.value=420+Math.random()*180,l.Q.value=4;let u=Y.createBiquadFilter();u.type=`bandpass`,u.frequency.value=850+Math.random()*350,u.Q.value=6;let d=Y.createGain();d.gain.setValueAtTime(1e-4,i),d.gain.exponentialRampToValueAtTime(.7*e,i+.12),d.gain.setValueAtTime(.7*e,i+r*.55),d.gain.exponentialRampToValueAtTime(.001,i+r),o.connect(l),o.connect(u),l.connect(d),u.connect(d);let f=Y.createBufferSource();f.buffer=m6;let p=Y.createBiquadFilter();p.type=`bandpass`,p.frequency.value=650,p.Q.value=1.1;let m=Y.createGain();m.gain.setValueAtTime(1e-4,i),m.gain.exponentialRampToValueAtTime(.3*e,i+.1),m.gain.exponentialRampToValueAtTime(.001,i+r),f.connect(p),p.connect(m);let h=Y.createGain();h.gain.value=.65;let g=Y.createOscillator();g.frequency.value=8+Math.random()*9;let _=Y.createGain();_.gain.value=.35,g.connect(_),_.connect(h.gain),d.connect(h),m.connect(h);let v=h;if(t&&Y.createStereoPanner){let e=Y.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,t)),v.connect(e),v=e}v.connect(p6);for(let e of[o,s,g])e.start(i),e.stop(i+r+.05);f.start(i,Math.random()*.5,r+.05)}function _b(e,t=1,n=0){if(!Y||t<.02)return;let r=Y.currentTime,i=Y.createGain();i.gain.value=t;let a=i;if(n&&Y.createStereoPanner){let e=Y.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,n)),a.connect(e),a=e}a.connect(p6);let o=(e,t,n,a=`triangle`,o=.25)=>{let s=Y.createOscillator();s.type=a,s.frequency.value=e;let c=Y.createGain(),l=r+t;c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(o,l+.03),c.gain.exponentialRampToValueAtTime(.001,l+n),s.connect(c),c.connect(i),s.start(l),s.stop(l+n+.05)};e===`start`?(o(55,0,2.6,`sawtooth`,.12),o(82.4,0,2.6,`sine`,.2),[220,207.7,196,164.8].forEach((e,t)=>o(e,t*.42,.9,`triangle`,.2)),o(110,1.7,1.4,`square`,.06)):e===`end`?([196,246.9,293.7,392].forEach((e,t)=>o(e,t*.2,1.1,`triangle`,.18)),o(98,0,1.6,`sine`,.18)):e===`buy`?(o(1318,0,.12,`square`,.1),o(1760,.07,.4,`triangle`,.2),o(2637,.1,.5,`sine`,.1)):e===`pow`&&[523,659,784,1047,784,1047].forEach((e,t)=>o(e,t*.07,.25,`triangle`,.18))}var vb=.32,yb={pistol:.115,smg:.19,shotgun:.135,rifle:.205,sniper:.2},bb=0xd9a07a,xb=2303531;function Sb(e){let t=new p0;t.capsule(.052,.34,e,[0,0,.24],[Math.PI/2,0,0]),t.cyl(.058,.058,.05,new W(e).multiplyScalar(.7).getHex(),[0,0,.07],[Math.PI/2,0,0],12),t.cyl(.045,.045,.03,bb,[0,0,.035],[Math.PI/2,0,0],10),t.box(.085,.06,.1,xb,[0,0,-.02],[0,0,0],.02);for(let e=0;e<4;e++)t.box(.018,.022,.06,xb,[-.03+e*.02,-.012,-.085],[.5,0,0],.008);return t.box(.022,.022,.06,xb,[.045,.01,-.045],[0,-.6,0],.008),t.build()}var Cb=class{constructor(e){this.root=new xi,this.root.scale.setScalar(vb),this.rig=new xi,this.root.add(this.rig),this.gunHolder=new xi,this.rig.add(this.gunHolder);let t=new W(e).lerp(new W(2830134),.45).getHex(),n=new pu({vertexColors:!0,roughness:.75}),r=Sb(t);this.armR=new G(r,n),this.armL=new G(r,n),this.rig.add(this.armR,this.armL),this.geo=r,this.key=void 0,this.ads=0,this.bobT=0,this.kick=0,this.swapT=0,this.swayX=0,this.swayY=0,this.lastYaw=0,this.lastPitch=0,this.punchSide=0,this.root.traverse(e=>{e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!1})}setWeapon(e,t=0){e||=null;let n=e?e+`:`+t:null;n!==this.ck&&(this.ck=n,this.key=e?m4[e]?.model||e:null,this.weapon&&this.gunHolder.remove(this.weapon),this.weapon=e?C3(e,t):null,this.weapon&&(this.weapon.traverse(e=>{e.castShadow=!1,e.frustumCulled=!1}),this.gunHolder.add(this.weapon)),this.swapT=1)}fire(){this.kick=1,this.key||(this.punchSide^=1)}muzzleWorld(e){return this.weapon?this.weapon.userData.muzzle.getWorldPosition(e):this.armR.getWorldPosition(e)}update(e,t){this.root.visible=t.visible;let n=Math.min(1,e*12),r=this.key===`melee`;this.ads+=((t.aim&&this.key&&!r?1:0)-this.ads)*Math.min(1,e*16),this.kick=Math.max(0,this.kick-e*(r?3.2:this.key?9:5)),this.swapT=Math.max(0,this.swapT-e*3.5);let i=t.onGround&&t.speed>.5;this.bobT+=e*(i?t.speed*1.9:1.2);let a=i?Math.min(1,t.speed/5)*(1-this.ads*.85):.15*(1-this.ads),o=t.yaw-this.lastYaw;o>Math.PI&&(o-=Math.PI*2),o<-Math.PI&&(o+=Math.PI*2);let s=t.pitch-this.lastPitch;this.lastYaw=t.yaw,this.lastPitch=t.pitch,this.swayX+=(Cn.clamp(o*3,-.08,.08)-this.swayX)*n,this.swayY+=(Cn.clamp(-s*3,-.08,.08)-this.swayY)*n;let c=1-this.ads*.8,l=this.ads,u=yb[this.key]??.12,d=[.21,-.22,-.4],f=[0,-u,-.34],p=d[0]+(f[0]-d[0])*l,m=d[1]+(f[1]-d[1])*l,h=d[2]+(f[2]-d[2])*l;p+=Math.sin(this.bobT)*.012*a+this.swayX*.4*c,m+=-Math.abs(Math.cos(this.bobT))*.014*a+this.swayY*.4*c-this.swapT*.25,t.sprint&&i&&!t.aim&&(p+=.04,m-=.04),r||(h+=this.kick*(this.key===`sniper`||this.key===`shotgun`?.09:.045)),this.rig.position.set(p,m,h);let g=(r?0:this.kick*(this.key?.12:0))+this.swapT*-.6,_=0,v=this.swayX*c;if(t.sprint&&i&&!t.aim&&(v+=.5,_+=.25,g-=.1),t.reload>=0){let e=Math.sin(Math.min(1,t.reload)*Math.PI);g-=e*.5,_+=e*.6,this.rig.position.y-=e*.08}if(this.rig.rotation.set(g,v,_),r){let e=1-this.kick,t=this.kick>0?Math.sin(Math.min(1,e*1.15)*Math.PI):0,n=this.kick>.85?(this.kick-.85)/.15:0;this.gunHolder.position.set(-.24*t,.07*t+.03*n,-.1*t),this.gunHolder.rotation.set(1.05-1.1*t+.35*n,.95*t,.35-1.35*t),this.armR.position.set(0,-.02,.07).applyEuler(this.gunHolder.rotation).add(this.gunHolder.position),this.armR.rotation.set(.35-.3*t,.3+.5*t,-.1),this.rig.position.y+=.07,this.rig.position.x-=.02,this.armL.position.set(-.45,-.35,.2),this.armL.rotation.set(.2,-.3,.3)}else if(this.key){this.gunHolder.rotation.set(0,0,0),this.gunHolder.position.set(0,0,0);let e=this.key===`pistol`?-.02:this.key===`smg`?-.2:-.3;this.armR.position.set(.01,-.07,.06),this.armR.rotation.set(.25,.25,-.1),this.armL.position.set(-.02,-.06,e),this.armL.rotation.set(.15,-.55,.35);let n=t.reload>=0?Math.sin(Math.min(1,t.reload)*Math.PI):0;this.armL.position.y-=n*.12,this.armL.position.z+=n*.1}else{let e=this.kick,t=Math.sin(Math.min(1,e)*Math.PI)*.22;this.armR.position.set(.02,-.06,-.02-(this.punchSide===0?t:0)),this.armR.rotation.set(.1,.1,-.2),this.armL.position.set(-.36,-.06,-.02-(this.punchSide===1?t:0)),this.armL.rotation.set(.1,-.1,.2)}}dispose(){this.geo.dispose(),this.armR.material.dispose()}},wb=`mr_profile`,Tb={games:0,wins:0,kills:0,best:0,dmg:0,time:0};function Eb(){try{return{...Tb,...JSON.parse(localStorage.getItem(wb)||`{}`)}}catch{return{...Tb}}}function e8(e){let t=Eb(),n=t8(t.wins);return t.games++,e.win&&t.wins++,t.kills+=e.kills||0,t.best=Math.max(t.best,e.kills||0),t.dmg+=Math.round(e.dmg||0),t.time+=Math.round(e.sec||0),function(e){try{localStorage.setItem(wb,JSON.stringify(e))}catch{}}(t),{p:t,newly:[...n8,...r8].filter(n=>n.wins>0&&n.wins===t.wins&&e.win),before:n}}var t8=e=>[...n8,...r8].filter(t=>t.wins<=e).length,n8=[{c:0xff6b35,name:`Orange`,wins:0},{c:4033535,name:`Bleu`,wins:0},{c:3066993,name:`Vert`,wins:0},{c:0xf1c40f,name:`Jaune`,wins:0},{c:0xe84393,name:`Rose`,wins:0},{c:0x9b59b6,name:`Violet`,wins:0},{c:1752220,name:`Turquoise`,wins:0},{c:0xe74c3c,name:`Rouge`,wins:0},{c:9807270,name:`Gris`,wins:0},{c:3426654,name:`Marine`,wins:0},{c:4936480,name:`Camouflage`,wins:2},{c:1118999,name:`Noir`,wins:4},{c:0xf5f5f5,name:`Blanc neige`,wins:7},{c:0xd4af37,name:`Or`,wins:12}],r8=[{id:-1,name:`Au hasard`,wins:0},{id:0,name:`Cheveux courts`,wins:0},{id:1,name:`Casquette`,wins:0},{id:2,name:`Bonnet`,wins:0},{id:5,name:`Queue de cheval`,wins:0},{id:3,name:`Casque tactique`,wins:1},{id:4,name:`Crête`,wins:3},{id:6,name:`Béret`,wins:5},{id:7,name:`Bandana`,wins:8},{id:8,name:`Couronne`,wins:15}];function i8(){let e=Eb().wins,t=+(localStorage.getItem(`mr_color`)??-1),n=+(localStorage.getItem(`mr_hat`)??-1);return n8.some(n=>n.c===t&&n.wins<=e)||(t=-1),r8.some(t=>t.id===n&&t.wins<=e)||(n=-1),{color:t,hat:n}}function a8(e){localStorage.setItem(`mr_color`,e.color),localStorage.setItem(`mr_hat`,e.hat)}var o8=class e extends G{constructor(){let t=e.SkyShader,n=new du({name:t.name,uniforms:cu.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new vl(1,1,1),n),this.isSky=!0}};o8.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var s8={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},c8=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},l8=new tf(-1,1,1,-1,0,1),u8=new class extends To{constructor(){super(),this.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new po([0,2,0,0,2,0],2))}},d8=class{constructor(e){this._mesh=new G(u8,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,l8)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},f8=class extends c8{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof du?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cu.clone(e.uniforms),this.material=new du({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new d8(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},p8=class extends c8{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},m8=class extends c8{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},h8=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new _r(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:E}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new f8(s8),this.copyPass.material.blending=0,this.timer=new lf}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}p8!==void 0&&(r instanceof p8?n=!0:r instanceof m8&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},g8=class extends c8{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},_8={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new H},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new br},cameraProjectionMatrixInverse:{value:new br},cameraWorldMatrix:{value:new br},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},v8={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},y8={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function b8(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=x8(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new U(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new _c(i,t,t);return a.wrapS=u,a.wrapT=u,a.needsUpdate=!0,a}function x8(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var S8={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:C8(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new H},cameraProjectionMatrixInverse:{value:new br},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function C8(e,t,n){let r=w8(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function w8(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new U(Math.cos(a),Math.sin(a),o))}return r}var T8=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,x=b=0,C=S=1,w=0):g>=v?(y=1,x=b=0,S=1,C=0,w=1):(b=y=0,S=x=1,C=0,w=1):_<v?(b=y=0,x=1,S=0,w=C=1):g<v?(y=0,b=1,S=x=0,w=C=1):(y=0,b=1,x=0,C=S=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,ee=_-1+3*d,M=v-1+3*d,te=c&255,N=l&255,ne=u&255,re=this.perm[te+this.perm[N+this.perm[ne]]]%12,ie=this.perm[te+y+this.perm[N+b+this.perm[ne+x]]]%12,ae=this.perm[te+S+this.perm[N+C+this.perm[ne+w]]]%12,oe=this.perm[te+1+this.perm[N+1+this.perm[ne+1]]]%12,se=.6-g*g-_*_-v*v;se<0?r=0:(se*=se,r=se*se*this._dot3(this.grad3[re],g,_,v));let ce=.6-T*T-E*E-D*D;ce<0?i=0:(ce*=ce,i=ce*ce*this._dot3(this.grad3[ie],T,E,D));let le=.6-O*O-k*k-A*A;le<0?a=0:(le*=le,a=le*le*this._dot3(this.grad3[ae],O,k,A));let P=.6-j*j-ee*ee-M*M;return P<0?o=0:(P*=P,o=P*P*this._dot3(this.grad3[oe],j,ee,M)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,ee=T>D?2:0,M=+(E>D),te=O+k+A+j+ee+M,N=+(a[te][0]>=3),ne=+(a[te][1]>=3),re=+(a[te][2]>=3),ie=+(a[te][3]>=3),ae=+(a[te][0]>=2),oe=+(a[te][1]>=2),se=+(a[te][2]>=2),ce=+(a[te][3]>=2),le=+(a[te][0]>=1),P=+(a[te][1]>=1),ue=+(a[te][2]>=1),de=+(a[te][3]>=1),fe=w-N+c,F=T-ne+c,pe=E-re+c,me=D-ie+c,he=w-ae+2*c,ge=T-oe+2*c,_e=E-se+2*c,ve=D-ce+2*c,ye=w-le+3*c,I=T-P+3*c,be=E-ue+3*c,xe=D-de+3*c,Se=w-1+4*c,Ce=T-1+4*c,we=E-1+4*c,Te=D-1+4*c,Ee=h&255,et=g&255,tt=_&255,nt=v&255,rt=o[Ee+o[et+o[tt+o[nt]]]]%32,it=o[Ee+N+o[et+ne+o[tt+re+o[nt+ie]]]]%32,at=o[Ee+ae+o[et+oe+o[tt+se+o[nt+ce]]]]%32,L=o[Ee+le+o[et+P+o[tt+ue+o[nt+de]]]]%32,ot=o[Ee+1+o[et+1+o[tt+1+o[nt+1]]]]%32,st=.6-w*w-T*T-E*E-D*D;st<0?l=0:(st*=st,l=st*st*this._dot4(i[rt],w,T,E,D));let ct=.6-fe*fe-F*F-pe*pe-me*me;ct<0?u=0:(ct*=ct,u=ct*ct*this._dot4(i[it],fe,F,pe,me));let R=.6-he*he-ge*ge-_e*_e-ve*ve;R<0?d=0:(R*=R,d=R*R*this._dot4(i[at],he,ge,_e,ve));let lt=.6-ye*ye-I*I-be*be-xe*xe;lt<0?f=0:(lt*=lt,f=lt*lt*this._dot4(i[L],ye,I,be,xe));let z=.6-Se*Se-Ce*Ce-we*we-Te*Te;return z<0?p=0:(z*=z,p=z*z*this._dot4(i[ot],Se,Ce,we,Te)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},E8=class e extends c8{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=b8(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new _r(this.width,this.height,{type:E,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new du({defines:Object.assign({},_8.defines),uniforms:cu.clone(_8.uniforms),vertexShader:_8.vertexShader,fragmentShader:_8.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new mu,this.normalMaterial.blending=0,this.pdMaterial=new du({defines:Object.assign({},S8.defines),uniforms:cu.clone(S8.uniforms),vertexShader:S8.vertexShader,fragmentShader:S8.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new du({defines:Object.assign({},v8.defines),uniforms:cu.clone(v8.uniforms),vertexShader:v8.vertexShader,fragmentShader:v8.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new du({uniforms:cu.clone(s8.uniforms),vertexShader:s8.vertexShader,fragmentShader:s8.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new du({uniforms:cu.clone(y8.uniforms),vertexShader:y8.vertexShader,fragmentShader:y8.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new d8(null),this._originalClearColor=new W,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new hl;e.format=ne,e.type=k,this.normalRenderTarget=new _r(this.width,this.height,{minFilter:p,magFilter:p,type:E,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=C8(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new T8,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new _c(r,e,e,te,y);return i.wrapS=u,i.wrapT=u,i.needsUpdate=!0,i}};E8.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ex={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},tx=class e extends c8{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _r(i,a,{type:E,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new _r(i,a,{type:E,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new _r(i,a,{type:E,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=ex;this.highPassUniforms=cu.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new du({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cu.clone(s8.uniforms),this.blendMaterial=new du({uniforms:this.copyUniforms,vertexShader:s8.vertexShader,fragmentShader:s8.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new rc,this._fsQuad=new d8(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new du({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new du({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};tx.BlurDirectionX=new H(1,0),tx.BlurDirectionY=new H(0,1);var nx={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},rx=class extends c8{constructor(){super(),this.isOutputPass=!0,this.uniforms=cu.clone(nx.uniforms),this.material=new fu({name:nx.name,uniforms:this.uniforms,vertexShader:nx.vertexShader,fragmentShader:nx.fragmentShader}),this._fsQuad=new d8(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ir.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ix={startPts:500,hitPts:10,killPts:50,headPts:100,meleePts:130,claw:45,clawCd:1.15,clawRange:1.3,bleed:30,revive:4,regenDelay:4,regenRate:45,breakTime:12,maxPerks:4,rise:1.3},ax={facile:.65,normal:1,difficile:1.3},ox=(e,t)=>Math.min(160,Math.round((5+e*2.4+e*e*.16)*(.65+.35*Math.max(1,t)))),sx=e=>e<10?90+55*(e-1):Math.round(585*1.1**(e-9)),cx={cuir:{name:`Cuirasse`,icon:`🛡️`,color:0xc42a2a,css:`#ff5a5a`,cost:2500,desc:`250 PV au lieu de 100`},vif:{name:`Main leste`,icon:`⚡`,color:2336064,css:`#5dff7a`,cost:3e3,desc:`rechargement 2× plus rapide`},rafale:{name:`Double détente`,icon:`🔥`,color:0xd27a12,css:`#ffae3d`,cost:2e3,desc:`tir plus rapide et +35 % de dégâts`},souffle:{name:`Second souffle`,icon:`💙`,color:3112176,css:`#6fb0ff`,cost:1500,desc:`réanime 2× plus vite (seul : te relève une fois tout seul)`},sprint:{name:`Jambes de feu`,icon:`👟`,color:0xd9c22c,css:`#ffec5a`,cost:2e3,desc:`tu cours plus vite`}},lx=Object.keys(cx),ux={smg:1e3,shotgun:1200,rifle:1500,dmr:1800,lmg:2200},dx=[`box`,`cuir`,`w:smg`,`vif`,`forge`,`w:shotgun`,`rafale`,`souffle`,`w:rifle`,`sprint`,`w:dmr`,`w:lmg`],fx=5e3;function px(e,t=!1){if(e===`box`)return{name:`Boîte mystère`,icon:`🎁`,css:`#ffd34d`,color:0xffc23a,cost:950,desc:`une arme au hasard`};if(e===`forge`)return{name:`Forge`,icon:`⚒️`,css:`#ff8a3d`,color:0xff6a1a,cost:fx,desc:`arme en main ★ Mythique, +60 % de dégâts`};if(e.startsWith(`w:`)){let t=e.slice(2);return{name:m4[t].name,icon:`🔫`,css:`#d7dde3`,color:9080985,cost:ux[t],ammo:Math.round(ux[t]/2),key:t,desc:`arme au mur`}}let n=cx[e];return{...n,cost:e===`souffle`&&t?500:n.cost,perk:e}}var mx={ammo:{name:`MUNITIONS MAX`,icon:`🎒`,color:7143276,w:3},insta:{name:`MORT INSTANTANÉE`,icon:`💀`,color:0xff4d4d,w:2,dur:30},x2:{name:`POINTS ×2`,icon:`✖️`,color:0xffd34d,w:2,dur:30},nuke:{name:`KABOUM !`,icon:`☢️`,color:0xffa040,w:1.2},carp:{name:`CHARPENTIER`,icon:`🪵`,color:0xc08a50,w:1}},hx=Object.keys(mx);function gx(){let e=hx.reduce((e,t)=>e+mx[t].w,0),t=Math.random()*e;for(let e of hx)if((t-=mx[e].w)<=0)return e;return`ammo`}var _x=(e,t)=>!!e?.perks&&e.perks.includes(t.slice(0,2)),vx=[{skin:8820330,shirt:7036229,pants:3817032,hair:2827288},{skin:0x9aa489,shirt:0xcfc9b6,pants:2105896,hair:1315860,tie:8001568},{skin:8095842,shirt:9071685,pants:3429754,hair:5913114,overalls:1},{skin:0xa3ab92,shirt:9679016,pants:9679016,hair:7235160,bare:1}],yx=5902095,bx=1446414,xx=null,Sx=null,Cx=null,wx=[];function Tx(e){return e.userData.shared=!0,e}function Ex(e){let t=vx[e],n={};{let e=new p0;e.add(g0(.34,.2,.22,.06),t.pants,[0,0,0]),e.box(.1,.06,.02,yx,[.08,.02,-.115]),n.hips=Tx(e.build())}{let e=new p0;e.capsule(.085,.26,t.pants,[0,-.2,0]),e.box(.08,.07,.02,bx,[.03,-.28,-.08],[0,0,.4]),n.thigh=Tx(e.build())}{let e=new p0;e.capsule(.072,.26,t.bare?t.skin:t.pants,[0,-.18,0]),e.add(g0(.12,.08,.24,.03),2761758,[0,-.43,-.05]),n.shin=Tx(e.build())}{let e=new p0;if(e.add(g0(.36,.5,.24,.08),t.shirt,[0,.27,0]),t.overalls){e.add(g0(.3,.3,.25,.05),t.pants,[0,.16,0]);for(let n of[-.1,.1])e.box(.05,.28,.25,t.pants,[n,.4,0])}t.tie&&e.box(.05,.26,.02,t.tie,[0,.36,-.125]),e.box(.14,.11,.02,yx,[-.07,.3,-.125],[0,0,.3]),e.box(.08,.16,.02,yx,[.1,.12,-.125]);for(let t=0;t<3;t++)e.box(.12,.018,.02,0xd8ccb0,[.08,.38-t*.045,-.128]);e.box(.09,.07,.02,bx,[-.12,.05,-.122],[0,0,-.5]),e.capsule(.055,.06,t.skin,[0,.56,0]),n.torso=Tx(e.build())}{let e=new p0;e.sphere(.125,t.skin,[0,.02,0],[1,1.1,1.05],14),e.sphere(.095,t.skin,[0,-.05,-.03],[1.05,.85,1.1],12);for(let n of[-1,1])e.sphere(.033,bx,[n*.046,.03,-.1],[1.1,.9,.6],8),e.sphere(.028,t.skin,[n*.125,0,0],[.6,1,1],6);e.box(.075,.045,.03,2754054,[0,-.085,-.11]);for(let t of[-.022,0,.022])e.box(.012,.015,.012,0xd8d0b8,[t,-.066,-.122]);e.box(.07,.05,.02,yx,[.06,.08,-.105],[0,.4,.3]),e.sphere(.13,t.hair,[-.02,.07,.02],[.85,.55,.95],10),n.head=Tx(e.build())}{let e=new p0;e.sphere(.075,t.shirt,[0,0,0],[1,.9,1],10),e.capsule(.062,.18,t.bare?t.skin:t.shirt,[0,-.15,0]),n.upper=Tx(e.build())}{let e=new p0;e.capsule(.052,.17,t.skin,[0,-.11,0]),e.add(g0(.08,.1,.04,.015),t.skin,[0,-.27,0]);for(let t of[-.025,0,.025])e.capsule(.011,.05,6253384,[t,-.34,-.012],[.4,0,0]);e.box(.05,.04,.02,yx,[0,-.2,-.05]),n.fore=Tx(e.build())}return n}var e5=class{constructor(e=0){let t=(e%vx.length+vx.length)%vx.length;wx[t]||(wx[t]=Ex(t)),xx||=new pu({vertexColors:!0,roughness:.85,metalness:0}),Sx||(Sx=new rc({color:0xffc83a}),Cx=Tx(new tu(.017,8,6)));let n=wx[t],r=(e,t,n=0,r=0,i=0)=>{let a=new G(e,xx);return a.position.set(n,r,i),a.castShadow=!0,t.add(a),a};this.seed=Math.random()*10,this.limp=Math.random()<.4?Math.random()<.5?-1:1:0,this.root=new xi,this.body=new xi,this.root.add(this.body),this.hips=new xi,this.hips.position.y=.92,this.body.add(this.hips),r(n.hips,this.hips),this.legs=[];for(let e of[-1,1]){let t=new xi;t.position.set(e*.1,-.04,0),this.hips.add(t),r(n.thigh,t);let i=new xi;i.position.y=-.42,t.add(i),r(n.shin,i),this.legs.push({thigh:t,knee:i})}this.spine=new xi,this.spine.position.y=.98,this.body.add(this.spine),r(n.torso,this.spine),this.head=new xi,this.head.position.y=.7,this.spine.add(this.head),r(n.head,this.head);for(let e of[-1,1]){let t=new G(Cx,Sx);t.position.set(e*.046,.03,-.112),this.head.add(t)}this.arms=[];for(let e of[-1,1]){let t=new xi;t.position.set(e*.24,.45,0),this.spine.add(t),r(n.upper,t);let i=new xi;i.position.y=-.29,t.add(i),r(n.fore,i),this.arms.push({shoulder:t,elbow:i,side:e})}this.phase=Math.random()*6,this.recoil=0,this.deadT=0,this.t=0}setWeapon(){}muzzleWorld(e){return this.head.getWorldPosition(e)}update(e,t){if(this.t+=e,this.recoil=Math.max(0,this.recoil-e*2.8),t.dead){this.deadT=Math.min(1,this.deadT+e*2.4);let t=1-(1-this.deadT)**3;this.body.rotation.x=Math.PI/2*t*.98,this.body.position.y=t*.12,this.body.position.z=t*.5,this.arms[0].shoulder.rotation.set(.4,0,-t*1.3),this.arms[1].shoulder.rotation.set(.4,0,t*1.3);return}this.deadT=0,this.body.rotation.x=0,this.body.position.z=0;let n=t.speed>.2;this.phase+=e*(n?1.5+t.speed*1.6:.6);let r=n?Math.min(1.1,.35+t.speed/4):.08,i=Math.sin(this.phase)*r,a=t.speed>3.6;this.legs[0].thigh.rotation.x=i*.75,this.legs[1].thigh.rotation.x=-i*(this.limp?.45:.75),this.legs[0].knee.rotation.x=Math.max(0,-Math.sin(this.phase+.6))*r*1+.08,this.legs[1].knee.rotation.x=Math.max(0,Math.sin(this.phase+.6))*r*(this.limp?.3:1)+.08,this.body.position.y=Math.abs(Math.cos(this.phase))*.05*r,this.body.rotation.z=this.limp*Math.sin(this.phase)*.06,this.spine.rotation.x=-(a?.42:.2)+Math.sin(this.phase*2)*.03,this.spine.rotation.z=Math.sin(this.phase*.5)*.09,this.spine.rotation.y=Math.sin(this.phase)*.1*r,this.head.rotation.z=Math.sin(this.t*.8+this.seed)*.28,this.head.rotation.x=(a?.35:.15)+Math.sin(this.t*1.3+this.seed)*.08;let o=Math.sin(this.recoil*Math.PI);for(let e of this.arms){let t=e.side>0?o:Math.sin(Math.max(0,this.recoil-.15)*Math.PI),n=a?1+Math.sin(this.phase+(e.side>0?0:Math.PI))*.6:1.3+Math.sin(this.phase*.7+e.side)*.12;e.shoulder.rotation.set(n+t*.9-this.spine.rotation.x,e.side*.15,-e.side*(.12+t*.25)),e.elbow.rotation.set(.25-t*.2,0,0)}}dispose(){this.root.removeFromParent()}};function t5(e,t,n){let r=document.createElement(`canvas`);r.width=320,r.height=96;let i=r.getContext(`2d`);i.fillStyle=`rgba(8,8,10,.78)`,i.beginPath(),i.roundRect(6,6,308,84,14),i.fill(),i.strokeStyle=n,i.lineWidth=4,i.stroke(),i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=`#fff`,i.font=`bold 30px Segoe UI, sans-serif`,i.fillText(e,160,36),i.fillStyle=n,i.font=`bold 24px Segoe UI, sans-serif`,i.fillText(t,160,70);let a=new ml(r);a.colorSpace=yt;let o=new Cs(new ls({map:a,depthWrite:!1}));return o.scale.set(1.25,.375,1),o}function n5(e,t){let n=px(e,t),r=new xi,i=(e,t={})=>new pu({color:e,roughness:.55,metalness:.2,...t}),a=e=>new rc({color:e});if(e===`box`){let e=new p0;e.add(g0(1,.42,.6,.03),5913374,[0,.21,0]);for(let t of[-.42,0,.42])e.box(.06,.44,.62,0xc9a23a,[t,.21,0]);e.box(.18,.14,.03,0xc9a23a,[0,.3,-.31]),r.add(new G(e.build(),new pu({vertexColors:!0,roughness:.6,metalness:.3})));let t=new xi;t.position.set(0,.42,.3),r.add(t);let i=new p0;i.add(g0(1,.14,.6,.03),6964772,[0,.07,-.3]);for(let e of[-.42,0,.42])i.box(.06,.15,.62,0xc9a23a,[e,.07,-.3]);t.add(new G(i.build(),new pu({vertexColors:!0,roughness:.6,metalness:.3}))),r.userData.lid=t;for(let e of[-1,1]){let t=new G(new El(.16,.2),a(0x9fe8ff));t.position.set(e*.22,.24,-.305),t.rotation.y=Math.PI,r.add(t)}let o=new G(new xl(.28,.4,14,16,1,!0),new rc({color:0x9fe8ff,transparent:!0,opacity:.16,blending:2,depthWrite:!1,side:2}));o.position.y=7.4,r.add(o),r.userData.beam=o;let s=t5(`🎁 Boîte mystère`,`${n.cost} pts`,n.css);s.position.y=1.15,r.add(s)}else if(e.startsWith(`w:`)){let e=new p0;e.add(g0(1,.95,.12,.02),3877918,[0,1.05,.22]),e.box(1.04,.05,.16,2300175,[0,1.54,.22]),e.box(1.04,.05,.16,2300175,[0,.56,.22]),e.add(g0(1,.56,.6,.03),4864554,[0,.28,0]);for(let t of[-.3,.3])e.box(.05,.1,.08,7829367,[t,.98,.13]);r.add(new G(e.build(),new pu({vertexColors:!0,roughness:.8})));let t=C3(n.key,0);t.rotation.y=Math.PI/2,t.position.set(0,1.08,.1),t.scale.setScalar(1.25),r.add(t);let i=t5(n.name,`${n.cost} pts · munitions ${n.ammo}`,n.css);i.position.y=1.85,r.add(i)}else if(e===`forge`){let e=new p0;e.add(g0(1,1,.6,.05),2829617,[0,.5,0]),e.add(g0(.9,.12,.5,.03),4869461,[0,1.06,0]),e.add(g0(.5,.18,.22,.03),1842464,[0,1.21,0]),e.box(.7,.06,.3,1842464,[0,1.33,0]);for(let t of[-.46,.46])e.cyl(.05,.05,1.6,5593183,[t,.8,.25]);e.box(1,.1,.12,5593183,[0,1.6,.25]),r.add(new G(e.build(),new pu({vertexColors:!0,roughness:.45,metalness:.7})));let t=new G(new El(.7,.4),a(0xff5a12));t.position.set(0,.5,-.305),t.rotation.y=Math.PI,r.add(t),r.userData.fire=t;let i=t5(`⚒️ Forge`,`${n.cost} pts`,n.css);i.position.y=1.95,r.add(i)}else{let t=cx[e],o=new G(g0(.95,1.9,.58,.06),i(t.color));o.position.y=.95,r.add(o);let s=new G(new vl(.75,.55,.04),i(1118481,{roughness:.2}));s.position.set(0,.55,-.29),r.add(s);let c=new G(new El(.7,.62),a(new W(t.color).lerp(new W(0xffffff),.45)));c.position.set(0,1.35,-.296),c.rotation.y=Math.PI,r.add(c);for(let e=0;e<3;e++){let n=new G(new xl(.045,.045,.16,10),a(new W(t.color).lerp(new W(0xffffff),.2)));n.position.set(-.2+e*.2,.6,-.33),r.add(n)}let l=new G(new vl(.97,.12,.6),i(0xdddddd,{metalness:.6}));l.position.y=1.92,r.add(l);let u=t5(`${t.icon} ${t.name}`,`${n.cost} pts`,t.css);u.position.y=2.25,r.add(u),r.userData.screen=c}return r.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),r}function r5(e){let t=mx[e],n=new xi,r=new xi;n.add(r);let i=new Cs(new ls({map:bv(),color:t.color,transparent:!0,blending:2,depthWrite:!1}));i.scale.setScalar(1.5),i.position.y=.9,n.add(i);let a=new G(new xl(.28,.28,.06,24),new pu({color:t.color,emissive:t.color,emissiveIntensity:.6,metalness:.6,roughness:.3}));a.rotation.x=Math.PI/2,a.position.y=.9,r.add(a);let o=document.createElement(`canvas`);o.width=o.height=128;let s=o.getContext(`2d`);s.font=`84px Segoe UI Emoji, Apple Color Emoji, sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(t.icon,64,70);let c=new ml(o);c.colorSpace=yt;let l=new Cs(new ls({map:c,depthWrite:!1,depthTest:!1}));return l.scale.setScalar(.5),l.position.y=.9,l.renderOrder=5,n.add(l),n.userData.spin=r,n.userData.halo=i,n}var i5=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,a5={allies(){let e=[];for(let t of this.ents.values())t.isZ||e.push(t);return e},zSolo(){return this.allies().length<=1},zSpawnSpots(e){let t=this.map.spawns[0],n=[];for(let r=0;n.length<e&&r<400;r++){let e=.5+Math.sqrt(r)*.35,i=r*2.39996,a=t.x+Math.cos(i)*e,o=t.z+Math.sin(i)*e;this.map.nav.isFree(a,o)&&this.map.phys.lineOfSight(t.x,1,t.z,a,1,o)&&(n.some(e=>i5(e,{x:a,z:o})<.5625)||n.push({x:a,z:o}))}for(;n.length<e;)n.push({x:t.x+n.length*.05,z:t.z});return n},zInit(){this.zw={wave:0,toSpawn:0,spawnT:0,breakT:4,instaT:0,x2T:0,powN:0,seq:0,t:0,left:0},this.zStats={downs:0,revives:0,earned:0,bought:0},this.zMax=this.q.trees<200?14:this.q.post?24:20,this.myRevive=null,this.groanCd=0;for(let e of[...this.items.values()])this.scene.remove(e.mesh);this.items.clear();let e=T1((this.opts.seed^732782317)>>>0),t=this.map.items.filter(e=>e.kind===`crate`);for(let n=t.length-1;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}let n=this.map.house,r=[];dx.forEach((i,a)=>{let o=t[a];if(!o)for(let t=0;t<60&&!o;t++){let t=this.map.randomFreePoint(e);t.x<n.x0+1||t.x>n.x1-1||t.z<n.z0+1||t.z>n.z1-1||r.some(e=>i5(e,t)<12.25)||(o={x:t.x,z:t.z,rot:Math.floor(e()*4)*Math.PI/2})}o&&(r.push(o),this.addItem({id:9e4+a,kind:`zst`,st:i,x:o.x,z:o.z,rot:o.rot||0}))});for(let e of this.ents.values())e.pts=ix.startPts,e.perks=``,e.maxHp=100,e.down=!1,(e===this.me||this.isHost&&e.isBot)&&this.zGiveStart(e)},zGiveStart(e){let t=i3(`pistol`,0);e.inv.slots=[{key:`pistol`,rar:0,mag:t.mag,reserve:t.reserve*2},null],e.inv.cur=0,e.inv.nades.frag=2,e.inv.nadeSel=`frag`,this.syncWeaponVisual(e)},zUpdate(e){let t=this.zw;t.t+=e,t.instaT=Math.max(0,t.instaT-e),t.x2T=Math.max(0,t.x2T-e);let n=this.allies();for(let r of n)if(r.rv=r===this.me?this.myRevive:r.isBot?r.brain?.revive||null:r.rv,r.alive){if(r.down){let t=null;for(let e of n)if(e!==r&&e.alive&&!e.down&&e.rv===r.id&&i5(e,r)<4.41){t=e;break}t?(r.revT=(r.revT||0)+e*(_x(t,`souffle`)?2:1),r.revT>=ix.revive&&this.zRevive(r,t)):(r.revT=0,r.selfRev>0?(r.selfRev-=e)<=0&&this.zRevive(r,r):(r.bleedT-=e)<=0&&this.zBleedOut(r))}else t.t-(r.hurtAt||-99)>ix.regenDelay&&r.hp<r.maxHp&&(r.hp=Math.min(r.maxHp,r.hp+ix.regenRate*e))}for(let t of[...this.items.values()])if(t.kind===`zpow`){if(t.life=(t.life??25)-e,t.life<=0)this.removeItem(t.id),this.broadcast({t:`take`,id:t.id,by:``,d:{kind:`zexp`}});else for(let e of n)if(e.alive&&!e.down&&i5(e,t)<1.5625){this.zTakePow(e,t);break}}let r=0;for(let t of[...this.ents.values()])t.isZ&&(t.alive?r++:(t.goneT-=e)<=0&&(this.removeEntity(t.id),this.broadcast({t:`leave`,id:t.id})));if(t.breakT>0)(t.breakT-=e)<=0&&this.zStartWave(t.wave+1);else if(t.wave>0){if(t.toSpawn>0&&r<this.zMax)(t.spawnT-=e)<=0&&(t.spawnT=Math.max(.35,2.1-t.wave*.12)*(.6+Math.random()*.7),this.zSpawn()&&(t.toSpawn--,r++));else if(t.toSpawn<=0&&r===0){t.breakT=ix.breakTime;let e={t:`zwave`,w:t.wave,end:1};this.broadcast(e),this.zWaveMsg(e)}}t.left=t.toSpawn+r,n.length&&n.every(e=>!e.alive||e.down&&!(e.selfRev>0))&&(this.broadcast({t:`end`,winner:null,zw:t.wave}),this.endGame(null))},zStartWave(e){let t=this.zw,n=this.allies();t.wave=e,t.toSpawn=ox(e,n.length),t.spawnT=1.2,t.powN=0,t.hp=sx(e);for(let t of n)if(t.barrPts=0,t.alive?this.zGive(t,{kind:`nade`,nade:`frag`,n:1}):this.zRespawnAlly(t),t.isBot&&e>1&&e%2==1){let n=c3(),r=Math.min(3,Math.floor(e/4));m4[n.weapon].melee||this.zGive(t,{kind:`weapon`,weapon:n.weapon,rar:Math.max(r,n.rar)}),this.zGive(t,{kind:`zmax`})}let r={t:`zwave`,w:e};this.broadcast(r),this.zWaveMsg(r)},zRespawnAlly(e){let t=this.allies().find(t=>t!==e&&t.alive&&!t.down),n=t?null:this.map.spawns[0];if(t)for(let e=0;e<12&&!n;e++){let e=Math.random()*Math.PI*2,r=t.x+Math.cos(e)*1.2,i=t.z+Math.sin(e)*1.2;this.map.nav.isFree(r,i)&&this.map.phys.lineOfSight(t.x,1,t.z,r,1,i)&&(n={x:r,z:i})}n||=t||this.map.spawns[0];let r={t:`respawn`,id:e.id,x:+n.x.toFixed(2),z:+n.z.toFixed(2),w:[`pistol`,0]};this.broadcast(r),this.applyRespawn(r),e.perks=``,e.maxHp=100},zSpawn(){let e=this.map.house,t=this.allies().filter(e=>e.alive),n=null;for(let r=0;r<40&&!n;r++){let i=this.map.randomFreePoint();if(i.x>e.x0-.8&&i.x<e.x1+.8&&i.z>e.z0-.8&&i.z<e.z1+.8)continue;let a=Math.sqrt(Math.min(...t.map(e=>i5(e,i))));a<(r<25?10:6)||a>46||(n=i)}if(!n)return!1;let r=this.zw,i=`z`+r.seq++,a=this.addEntity({id:i,name:`Zombie`,color:5595199,isBot:!0,isZ:!0,variant:r.seq%4,x:n.x,z:n.z});return a.hp=a.maxHp=r.hp,a.zs=function(e){let t=E1((e-5)*.12,0,.7),n=E1((e-2)*.18,0,.92),r=Math.random();return r<t?4.3+Math.random()*.5:r<n?2.8+Math.random()*.5:1.2+Math.random()*.5}(r.wave),a.riseT=ix.rise,a.brain={target:null,scanT:0,atkT:.6,hitT:0,path:null,pathT:0,stuckT:0,lx:a.x,lz:a.z,idleT:0},!0},updateZombie(e,t){let n=e.brain;if(e.riseT>0){e.riseT-=t,e.speed=0;return}if(n.atkT-=t,n.scanT-=t,n.scanT<=0){n.scanT=.35+Math.random()*.2;let t=null,r=1/0;for(let n of this.ents.values()){if(n.isZ||!n.alive||n.down)continue;let i=i5(e,n);i<r&&(r=i,t=n)}if(n.target=t?.id||null,n.direct=t&&r<64&&!(n.noDirect>0)&&this.map.phys.lineOfSight(e.x,e.y+1.3,e.z,t.x,t.y+1.3,t.z),n.idleT=r>324?n.idleT+.45:0,n.idleT>40){n.idleT=0;let t=this.zSpawnPoint();t&&(e.x=e.tx=t.x,e.z=e.tz=t.z,n.path=null)}}let r=n.target?this.ents.get(n.target):null;if(n.hitT>0&&(n.hitT-=t)<=0&&r&&r.alive&&!r.down&&i5(e,r)<3.0625&&this.applyDamage(e.id,r.id,ix.claw,!1,`zclaw`),!r){e.speed=0;return}let i=this.map.doors.length?this.nearestDoor(e,1.3):null,a=!1;i&&!i.open&&(i.barr>0?(a=!0,n.atkT<=0&&(n.atkT=1,e.char.recoil=1,e.atkN=(e.atkN||0)+1,this.doorDamage(i.id,34))):performance.now()-(i.closedAt||0)>900&&this.hostDoor(e.id,i.id,`toggle`));let o=r.x-e.x,s=r.z-e.z,c=Math.hypot(o,s)||1,l=0,u=0;if(c<ix.clawRange&&Math.abs(r.y-e.y)<1.3)n.atkT<=0&&(n.atkT=ix.clawCd,n.hitT=.28,e.char.recoil=1,e.atkN=(e.atkN||0)+1,this.zSwipeFx(e));else if(n.direct)l=o/c,u=s/c;else if(n.pathT-=t,(!n.path||n.pathT<=0)&&(n.path=this.map.nav.findPath(e.x,e.z,r.x,r.z,8e3),n.pathT=1.1+Math.random()*.8),n.path&&n.path.length){let t=n.path[0],r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i);a<.45?n.path.shift():(l=r/a,u=i/a)}else l=o/c,u=s/c;a&&(l*=.15,u*=.15);for(let t of this.ents.values()){if(t===e||!t.isZ||!t.alive)continue;let n=e.x-t.x,r=e.z-t.z,i=n*n+r*r;if(i<.5&&i>1e-4){let e=(.5-i)*2.2/Math.sqrt(i);l+=n*e,u+=r*e}}let d=Math.hypot(l,u);d>1&&(l/=d,u/=d);let f=e.x,p=e.z;this.map.phys.move(e,l*e.zs*t,u*e.zs*t,t),e.speed=Math.hypot(e.x-f,e.z-p)/t;let m=c<3||!d?Math.atan2(-o,-s):Math.atan2(-l,-u);if(e.yaw=e0(e.yaw,m,Math.min(1,t*6)),n.stuckT+=t,n.noDirect=Math.max(0,(n.noDirect||0)-t),n.stuckT>1.2){if(Math.hypot(e.x-n.lx,e.z-n.lz)<.3&&d>.2&&!a){let t=this.map.windows.find(t=>!t.broken&&e.x>t.x0-1.1&&e.x<t.x1+1.1&&e.z>t.z0-1.1&&e.z<t.z1+1.1);t?(e.char.recoil=1,e.atkN=(e.atkN||0)+1,this.breakWindow(t.id,!1,new U(l,0,u))):(n.path=null,n.direct=!1,n.noDirect=4),e.onGround&&Math.random()<.6&&(e.vy=6.5)}n.stuckT=0,n.lx=e.x,n.lz=e.z}},zSpawnPoint(){let e=this.map.house,t=this.allies().filter(e=>e.alive&&!e.down);for(let n=0;n<30;n++){let n=this.map.randomFreePoint();if(n.x>e.x0-.8&&n.x<e.x1+.8&&n.z>e.z0-.8&&n.z<e.z1+.8)continue;let r=Math.sqrt(Math.min(...t.map(e=>i5(e,n))));if(r>10&&r<35)return n}return null},zApplyDamage(e,t,n,r,i){let a=this.ents.get(t),o=e?this.ents.get(e):null;if(!a||!a.alive||this.state!==`play`||a.down||o&&o!==a&&!!o.isZ==!!a.isZ||a.spawnProt>0&&o!==a)return;let s=this.zw;if(n=E1(n,0,5e3),a.isZ){if(o&&!o.alive&&!l3[i])return;let c=s.x2T>0?2:1;if(s.instaT>0&&o&&(n=a.hp+1),a.hp-=n,o&&!o.isZ&&this.zAddPts(o,ix.hitPts*c),a.hp>0)return;if(a.hp=0,a.alive=!1,a.goneT=4,o&&!o.isZ){o.kills++;let e=!i||m4[i]?.melee;this.zAddPts(o,(e?ix.meleePts:r?ix.headPts:ix.killPts)*c)}let l={t:`kill`,killer:e,victim:t,w:i,hs:+!!r};if(this.broadcast(l),this.onKill(l),s.powN<4&&Math.random()<.03){s.powN++;let e=this.nextItemId;this.spawnItem({kind:`zpow`,pow:gx(),x:a.x,z:a.z});let t=this.items.get(e);t&&(t.life=25)}return}if(o?.isZ&&(n*=ax[this.opts.diff]??1),i!==`zclaw`&&a.ar>0){let e=Math.min(a.ar,n);a.ar-=e,n-=e}a.hp-=n,a.hurtAt=s.t;let c={t:`dmg`,target:t,from:e,dmg:n,ax:o?.x,az:o?.z};t===this.myId?this.onHurt(c):this.mode===`host`&&!a.isBot&&this.net.send(t,c),i===`zclaw`&&this.zClawFx(a),a.hp<=0&&this.zDown(a)},zAddPts(e,t){e.pts=(e.pts||0)+t,e===this.me&&(this.zStats.earned+=t)},zDown(e){e.hp=0,e.down=!0,e.crouch=!0,e.bleedT=ix.bleed,e.revT=0,e.healT=0,e.selfRev=this.zSolo()&&_x(e,`souffle`)?5:0,e.perks=``,e.maxHp=100,e.isBot&&(e.brain.revive=null);let t={t:`zdown`,id:e.id,self:+(e.selfRev>0)};this.broadcast(t),this.zOnDown(t)},zRevive(e,t){e.down=!1,e.crouch=!1,e.hp=Math.max(50,e.hp),e.revT=0,e.selfRev=0,e.spawnProt=1.5,e.hurtAt=this.zw.t;let n={t:`zrev`,id:e.id,by:t.id};this.broadcast(n),this.zOnRev(n)},zBleedOut(e){e.down=!1,e.alive=!1,e.hp=0,e.crouch=!1;let t={t:`kill`,killer:e.id,victim:e.id,w:`bleed`};this.broadcast(t),this.onKill(t)},zGive(e,t){e===this.me||this.isHost&&e.isBot?this.applyTake(e.id,t):this.mode===`host`&&this.net.send(e.id,{t:`take`,id:-1,by:e.id,d:t})},zTell(e,t){e===this.me?this.hud.centerMsg(t,1600):this.mode===`host`&&!e.isBot&&this.net.send(e.id,{t:`zmsg`,text:t})},zHasWeapon(e,t){return e===this.me||e.isBot?e.inv.slots.some(e=>e&&e.key===t):(e.invKeys||[]).some(e=>(Array.isArray(e)?e[0]:e)===t)},zCurPap(e){return e===this.me||e.isBot?!!e.inv.slots[e.inv.cur]?.pap:!!e.wpap},zBuy(e,t){if(!e.alive||e.down||this.state!==`play`)return;let n=px(t.st,this.zSolo()),r=n.cost,i=null,a=null;if(t.st===`box`){let e=c3();i={kind:`weapon`,weapon:e.weapon,rar:e.rar}}else if(n.key)this.zHasWeapon(e,n.key)?(r=n.ammo,i={kind:`zammo`,key:n.key}):i={kind:`weapon`,weapon:n.key,rar:0};else if(t.st===`forge`){if(!e.weapon||m4[e.weapon]?.melee)return this.zTell(e,`Prends une arme à feu en main pour la forger`);if(this.zCurPap(e))return this.zTell(e,`Cette arme est déjà forgée ★`);i={kind:`zup`,key:e.weapon}}else if(n.perk){if(_x(e,n.perk))return this.zTell(e,`Tu as déjà ${n.name}`);if((e.perks||``).length/2>=ix.maxPerks)return this.zTell(e,`${ix.maxPerks} atouts au maximum`);a=n.perk}if((e.pts||0)<r)return this.zTell(e,`Pas assez de points : il en faut ${r}`);e.pts-=r,a&&(e.perks=(e.perks||``)+a.slice(0,2),a===`cuir`&&(e.maxHp=250,e.hp=Math.min(250,e.hp+150))),i&&this.zGive(e,i);let o={t:`zbuy`,st:t.st,id:t.id,by:e.id,c:r};this.broadcast(o),this.zOnBuy(o)},zTakePow(e,t){let n=this.zw,r=t.pow;this.removeItem(t.id),this.broadcast({t:`take`,id:t.id,by:e.id,d:{kind:`zpowtake`}});let i=this.allies();if(r===`insta`)n.instaT=mx.insta.dur;else if(r===`x2`)n.x2T=mx.x2.dur;else if(r===`ammo`)for(let e of i)(e===this.me||e.isBot)&&this.applyTake(e.id,{kind:`zmax`});else if(r===`nuke`){for(let e of[...this.ents.values()])e.isZ&&e.alive&&this.zApplyDamage(null,e.id,1e4,!1,`nuke`);for(let e of i)e.alive&&this.zAddPts(e,400)}else if(r===`carp`){for(let e of this.map.doors)!e.open&&e.barr<99&&this.sendDoor(e.id,!1,100,null);for(let e of i)e.alive&&this.zAddPts(e,200)}let a={t:`zpow`,p:r,by:e.id};this.broadcast(a),this.zOnPow(a)},zOnNet(e){switch(e.t){case`zwave`:return this.zWaveMsg(e),!0;case`zdown`:return this.zOnDown(e),!0;case`zrev`:return this.zOnRev(e),!0;case`zpow`:return this.zOnPow(e),!0;case`zbuy`:return this.zOnBuy(e),!0;case`zmsg`:return this.hud.centerMsg(String(e.text).slice(0,80),1600),!0}return!1},zWaveMsg(e){this.zw.wave=e.w,e.end?(this.hud.centerMsg(`Manche ${e.w} terminée ! Prochaine dans ${ix.breakTime} s`,3500),_b(`end`)):(this.hud.centerMsg(e.w===1?`MANCHE 1 · Ils arrivent… tenez bon ensemble !`:`MANCHE ${e.w}`,3500),_b(`start`),this.hud.zWavePulse?.())},zOnDown(e){let t=this.ents.get(e.id);t&&(t.down=!0,t.crouch=!0,this.hud.feed(`<span style="color:#ff6b6b">🩸 ${t.name} est à terre !</span>`),t===this.me&&(this.zStats.downs++,this.myRevive=null,this.hud.centerMsg(e.self?`À TERRE… Second souffle va te relever !`:this.zSolo()?`À TERRE !`:`À TERRE ! Un allié peut te réanimer (E)`,2600),hb.hurt()))},zOnRev(e){let t=this.ents.get(e.id),n=this.ents.get(e.by);t&&(t.down=!1,t.crouch=!1,this.hud.feed(e.id===e.by?`💙 ${t.name} se relève !`:`💙 ${n?.name||`?`} a réanimé ${t.name}`),t===this.me&&(this.hud.centerMsg(`Réanimé ! De retour au combat`,1500),hb.heal()),e.by===this.myId&&e.id!==e.by&&(this.zStats.revives++,this.myRevive=null,hb.heal()))},zOnPow(e){let t=mx[e.p];t&&(this.hud.centerMsg(`${t.icon} ${t.name}`,2200),_b(`pow`),e.p===`ammo`&&!this.isHost&&this.applyTake(this.myId,{kind:`zmax`}),e.p===`nuke`&&(this.hud.zFlash?.(),this.skipRender||ab(.8)))},zOnBuy(e){let t=this.items.get(e.id);if(t){let[n,r]=this.panAt(t.x,t.z);r<20&&e.by!==this.myId&&_b(`buy`,Math.max(0,1-r/20)*.6,n),t.st===`box`&&t.mesh.userData.lid&&(t.mesh.userData.openT=2.2)}if(e.by!==this.myId)return;this.zStats.bought++,_b(`buy`);let n=t?px(t.st,this.zSolo()):null;n?.perk?(this.hud.toast(`<b style="color:${n.css}">${n.icon} ${n.name}</b> : ${n.desc}`),hb.medkit()):t?.st===`box`&&this.hud.centerMsg(`🎁 La boîte s'ouvre…`,1e3)},zSwipeFx(e){if(this.skipRender)return;let[t,n]=this.panAt(e.x,e.z);n<18&&E6([`fx/swish`+(1+(e.atkN||0)%3),.75],.5*(1-n/18),t,n/30)},zClawFx(e){if(this.skipRender)return;let[t,n]=this.panAt(e.x,e.z);n<20&&E6([`fx/kflesh`,.85],(e===this.me?.8:.5)*(1-n/20),t,n/30)},zVisual(e,t){if(e.isZ){!this.isHost&&e.riseT>0&&(e.riseT-=t);let n=e.riseT>0?e.riseT/ix.rise*1.75:0;if(e.char.root.position.y=e.y-n,e.alive&&!this.skipRender&&(e.groanT=(e.groanT??Math.random()*4)-t,e.groanT<=0)){e.groanT=3+Math.random()*5;let[t,n]=this.panAt(e.x,e.z);n<24&&this.groanCd<=0&&(this.groanCd=.3,gb(.55*(1-n/24)**1.3,t,e.zs>3.5?1.35:.9+(e.variant||0)*.06,e.zs>3.5?.7:1.1))}}},zTick(e){this.groanCd=Math.max(0,(this.groanCd||0)-e);let t=performance.now()/1e3;for(let n of this.items.values()){let r=n.mesh.userData;if(n.kind===`zst`){if(r.lid){r.openT=Math.max(0,(r.openT||0)-e);let n=r.openT>0?-1.7:0;r.lid.rotation.x+=(n-r.lid.rotation.x)*Math.min(1,e*6),r.beam&&(r.beam.material.opacity=.12+Math.sin(t*2)*.04)}r.fire&&r.fire.material.color.setHSL(.05+Math.sin(t*7)*.015,1,.5+Math.sin(t*11)*.06)}else if(n.kind===`zpow`){let e=(performance.now()-(n.born||0))/1e3;n.mesh.visible=e<20||Math.sin(e*(e>23?30:16))>0,r.halo&&r.halo.scale.setScalar(1.4+Math.sin(t*4)*.15)}}},zBotGoal(e,t){let n=null,r=900;for(let t of this.ents.values()){if(t.isZ||t===e||!t.alive||!t.down)continue;let i=i5(t,e);i<r&&(r=i,n=t)}if(n)return r<1.5625?(t.revive=n.id,null):(t.revive=null,{x:n.x,z:n.z});t.revive=null;let i=null,a=1/0;for(let t of this.ents.values()){if(t.isZ||t.isBot||!t.alive||t.down)continue;let n=i5(t,e);n<a&&(a=n,i=t)}return i&&a>25?{x:i.x,z:i.z}:null},zStatLines(){let e=this.stats,t=this.zStats;return[[`Manche atteinte`,this.zw.wave],[`Zombies tués`,this.kills],[`Points gagnés`,t.earned],[`Tirs à la tête`,e.heads],[`Précision`,e.shots?Math.round(100*e.hits/e.shots)+` %`:`—`],[`À terre`,t.downs],[`Réanimations`,t.revives],[`Record`,localStorage.getItem(`mr_zbest`)?`manche `+localStorage.getItem(`mr_zbest`):`—`]]}},o5={facile:{react:.95,reactR:.6,aim:.24,aimMin:.1,aimGain:.035,dmg:.5,sight:24,nade:.3},normal:{react:.55,reactR:.5,aim:.16,aimMin:.05,aimGain:.06,dmg:.7,sight:32,nade:.6},difficile:{react:.28,reactR:.3,aim:.11,aimMin:.028,aimGain:.09,dmg:.9,sight:38,nade:.8}},s5=[4033535,0xff4d4d,3066993,0xf1c40f,0xb36bff],c5=[`Bleue`,`Rouge`,`Verte`,`Jaune`,`Violette`],l5={bas:{pixel:1,shadow:1024,post:!1,ao:!1,trees:120,grass:0},moyen:{pixel:1.5,shadow:2048,post:!1,ao:!1,trees:260,grass:1200},eleve:{pixel:2,shadow:4096,post:!0,ao:!0,trees:480,grass:2600}},u5=1/15,d5=.05,f5=1.55,p5=new W,m5=new U,h5=new U,g5=new U,_5=new U;function v5(e,t,n){let r=0,i=1/0;for(let[a,o,s,c]of[[e.x,t.x,n.x0,n.x1],[e.y,t.y,n.y0,n.y1],[e.z,t.z,n.z0,n.z1]]){if(Math.abs(o)<1e-9){if(a<s||a>c)return null;continue}let e=(s-a)/o,t=(c-a)/o;if(e>t&&([e,t]=[t,e]),r=Math.max(r,e),i=Math.min(i,t),r>i)return null}return r}var y5=class{constructor(e,t,n){this.renderer=e,this.hud=t,this.input=n,this.camera=new Cd(70,innerWidth/innerHeight,.05,1600),this.q=l5.moyen,this.running=!1,this.fx=[],this.nadeProj=[],this.smokes=[],this.nadeSeq=0}start(e){this.stop(),this.opts=e,this.mode=e.mode,this.isHost=e.mode!==`client`,this.net=e.net,this.myId=e.myId,this.botD=o5[e.diff]||o5.normal,this.gameMode=e.game||`br`,this.teamMode=this.gameMode===`teams`,this.dm=this.gameMode===`dm`,this.zm=this.gameMode===`zombies`,this.teamSize=E1(e.teamSize||2,2,3),this.dmLeft=300,this.rng=T1(e.seed^0x9e3779b9);let t=this.scene=new ra,n=this.q,r=new U().setFromSphericalCoords(1,Cn.degToRad(52),Cn.degToRad(35)),i=new o8;i.scale.setScalar(1400);let a=i.material.uniforms;a.turbidity.value=4,a.rayleigh.value=1.4,a.mieCoefficient.value=.004,a.mieDirectionalG.value=.8,a.sunPosition.value.copy(r),this.pmrem||=new gp(this.renderer);let o=new ra,s=new o8;s.scale.setScalar(100),Object.keys(a).forEach(e=>{s.material.uniforms[e]&&(s.material.uniforms[e].value=a[e].value)}),o.add(s),o.add(new G(new El(200,200).rotateX(-Math.PI/2).translate(0,-1,0),new rc({color:7237727}))),this.envRT?.dispose(),this.envRT=this.pmrem.fromScene(o,.02),t.environment=this.envRT.texture,t.environmentIntensity=.5,a.sunPosition.value=r.clone(),i.material.fragmentShader=i.material.fragmentShader.replace(`uniform float time;`,`uniform float time;
uniform float skyGain;`).replace(`gl_FragColor = vec4( texColor, 1.0 );`,`gl_FragColor = vec4( texColor * skyGain, 1.0 );`),a.skyGain={value:.32},i.frustumCulled=!1,i.renderOrder=-2,this.sky=i,t.add(i),t.fog=new na(0xc6d5e2,.0021);let c=this.hemi=new dd(0xd8e6ff,7035461,.75);t.add(c);let l=this.sun=new rf(0xfff0d8,2.3);this.map=C2(e.mapKey,e.seed,n);let u=this.map.bounds,d=Math.max(u.maxX-u.minX,u.maxZ-u.minZ)/2+6;l.position.copy(r).multiplyScalar(80),l.castShadow=!0,l.shadow.mapSize.set(n.shadow,n.shadow),Object.assign(l.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:1,far:200}),l.shadow.bias=-4e-4,l.shadow.normalBias=.035,l.shadow.radius=3,t.add(l),t.add(l.target),this.setupPost(),t.add(this.map.group),t.add(this.map.doorGroup),this.setupSkyNight(t,d),this.tod=[`jour`,`soir`,`nuit`,`cycle`].includes(e.tod)?e.tod:`jour`,this.dayT={jour:0,soir:.5,nuit:1,cycle:0}[this.tod],this.applyTime(this.dayT),this.flashLight=new ef(0xffb347,0,4,2),t.add(this.flashLight);let f=Math.hypot(u.maxX-u.minX,u.maxZ-u.minZ)/2+2,p=new rc({color:0xb14cff,transparent:!0,opacity:.18,side:2,depthWrite:!1});this.zoneMesh=new G(new xl(1,1,30,64,1,!0),p),this.zoneMesh.position.y=15,t.add(this.zoneMesh);let m={petite:.75,moyenne:1,grande:1.3}[e.mapKey]||1,h=this.map.randomFreePoint(this.rng),g=this.map.house,_={x:E1(h.x,g.x0+2,g.x1-2),z:E1(h.z,g.z0+2,g.z1-2)};this.zone={cx:0,cz:0,r:f,startR:f,final:_,phase:0,t:0,shrinking:!1,phases:[[45,30,.62],[30,30,.36],[25,25,.16],[20,25,.05]].map(([e,t,n])=>[e*m,t*m,n]),from:{cx:0,cz:0,r:f},to:null},this.items=new Map;for(let e of this.map.items)this.addItem(e);this.nextItemId=this.map.nextItemId,this.ents=new Map,this.playersList=e.players;let v=this.zm?this.zSpawnSpots(e.players.length):null;e.players.forEach((e,t)=>{if(v){this.addEntity({...e,x:v[t].x,z:v[t].z});return}if(this.teamMode){let n=Math.floor(t/this.teamSize),r=t%this.teamSize,i=this.map.spawns[n%this.map.spawns.length];this.addEntity({...e,team:n,x:i.x+(r-(this.teamSize-1)/2)*.8,z:i.z+r%2*.4});return}let n=this.map.spawns[t%this.map.spawns.length];this.addEntity({...e,x:n.x+(t>=this.map.spawns.length?.6:0),z:n.z})}),(this.dm||this.zm)&&(this.zone.r=this.zone.startR=this.zone.from.r=1e4,this.zone.phases=[]),this.me=this.ents.get(this.myId),this.me.yaw=Math.atan2(this.me.x,this.me.z),this.zm&&this.zInit(),this.spectate=null,this.vm&&(this.camera.remove(this.vm.root),this.vm.dispose()),this.vm=new Cb(this.me.color),this.camera.add(this.vm.root),this.camera.rotation.order=`YXZ`,t.add(this.camera),this.eyeH=f5,this.state=`countdown`,this.countdown=3.5,this.snapT=0,this.sendT=0,this.kills=0,this.lastHp=100,this.stats={dmg:0,shots:0,hits:0,heads:0,wDmg:{},t0:0,tEnd:0},this.shotN=0,this.lastHitShot=-1,this.recorded=!1,this.unlocked=[],this.camDist=2.6,this.shake=0,this.hud.reset(this),this.hud.buildMinimap(this.map),this.hud.tutoStart(this),this.running=!0,this.input.enabled=!0}setupPost(){if(this.composer?.dispose?.(),this.composer=null,!this.q.post)return;let e=this.renderer.getDrawingBufferSize(new H),t=new _r(e.x,e.y,{type:E,samples:4}),n=new h8(this.renderer,t);if(n.addPass(new g8(this.scene,this.camera)),this.q.ao){let t=new E8(this.scene,this.camera,e.x,e.y);t.updateGtaoMaterial({radius:.5,distanceExponent:1,thickness:1,scale:1}),t.blendIntensity=.85,n.addPass(t)}n.addPass(new tx(new H(e.x/2,e.y/2),.22,.35,3)),n.addPass(new rx),this.composer=n}resize(){this.composer&&(this.renderer.getDrawingBufferSize(new H),this.composer.setSize(innerWidth,innerHeight),this.composer.setPixelRatio?.(this.renderer.getPixelRatio()))}stop(){this.running=!1,this.input.enabled=!1,this.scene&&=(this.scene.traverse(e=>{e.geometry&&!e.geometry.userData?.shared&&e.geometry.dispose?.()}),null),this.fx=[],this.nadeProj=[],this.smokes=[],this.nadeSeq=0}addEntity(e){let t=e.isZ?new e5(e.variant||0):new d6(e.color,(e.id.length*.137+e.name.charCodeAt(1%e.name.length)*.0731)%1,e.hat??-1);this.scene.add(t.root);let n={id:e.id,name:String(e.name).replace(/[<>&"']/g,``),color:e.color,isBot:!!e.isBot,x:e.x,y:0,z:e.z,vy:0,yaw:Math.random()*Math.PI*2,pitch:0,team:e.team??null,isZ:!!e.isZ,variant:e.variant||0,hp:100,alive:!0,crouch:!1,onGround:!0,speed:0,moveAngle:0,weapon:null,kills:0,char:t,tx:e.x,ty:0,tz:e.z,tyaw:0,inv:{slots:[null,null],cur:0,reloadT:0,fireCd:0,nades:{frag:0,impact:0,smoke:0},nadeSel:`frag`,nadeCd:0}};if(e.id!==this.myId&&!e.isZ){let r=this.teamMode&&n.team===this.myTeam();n.tag=f6((r?`🤝 `:``)+e.name,this.teamMode?s5[n.team%s5.length]:e.color),r&&(n.tag.material.depthTest=!1,n.tag.renderOrder=10),t.root.add(n.tag)}return n.isBot&&(n.brain={path:null,pathT:0,target:null,seeT:0,reactT:0,strafe:1,strafeT:0,goal:null,stuckT:0,lx:n.x,lz:n.z,scanT:Math.random()*.3,aimErr:0,nadeCd:3+Math.random()*5,smokeCd:0}),this.ents.set(e.id,n),n}removeEntity(e){let t=this.ents.get(e);t&&(t.char.dispose(),this.ents.delete(e))}myTeam(){let e=this.playersList?.findIndex(e=>e.id===this.myId)??-1;return this.teamMode&&e>=0?Math.floor(e/this.teamSize):null}isFoe(e,t){return e!==t&&(this.zm?!!e.isZ!=!!t.isZ:!(this.teamMode&&e.team!=null&&e.team===t.team))}aliveCount(){let e=0;for(let t of this.ents.values())t.alive&&e++;return e}addItem(e){let t=e.kind===`zst`?n5(e.st,this.opts.players.length<=1):e.kind===`zpow`?r5(e.pow):n6(e);t.position.set(e.x,.02,e.z),(e.kind===`crate`||e.kind===`zst`)&&(t.position.y=0),e.kind===`zst`&&(t.rotation.y=e.rot||0),this.scene.add(t);let n={...e,mesh:t,born:performance.now()};e.kind===`crate`&&(n.ax=e.x+(e.fx||0)*.85,n.az=e.z+(e.fz||0)*.85),this.items.set(e.id,n)}removeItem(e){let t=this.items.get(e);if(t){if(this.items.delete(e),t.kind===`crate`){for(let e of t.mesh.userData.glow||[])e.visible=!1;(this.openCrates||=[]).push({mesh:t.mesh,t:0});let[e,n]=this.panAt(t.x,t.z);hb.crate(Math.max(0,1-n/25),e)}else this.scene.remove(t.mesh)}}spawnItem(e){let t={id:this.nextItemId++,...e};this.addItem(t),this.broadcast({t:`item`,it:{id:t.id,kind:t.kind,weapon:t.weapon,rar:t.rar,nade:t.nade,n:t.n,mag:t.mag,reserve:t.reserve,ap:t.ap,att:t.att,pow:t.pow,x:t.x,z:t.z}})}nearestItem(e,t=1.7){let n=null,r=t*t;for(let t of this.items.values()){if(t.pending)continue;let i=(t.x-e.x)**2+(t.z-e.z)**2;i<r&&(r=i,n=t)}return n}requestPickup(e,t){t.kind===`att`&&this.attSlot(e,t.att)<0?e===this.me&&performance.now()-(this.attWarnT||0)>1500&&(this.attWarnT=performance.now(),this.hud.toast(`<span style="color:#ffb3b3">${E4[t.att].name} : aucune de tes armes ne peut l'accueillir</span>`)):this.isHost?this.hostPickup(e.id,t.id):(t.pending=!0,setTimeout(()=>{t.pending=!1},800),this.net.send({t:`pick`,id:t.id}))}hostPickup(e,t){let n=this.ents.get(e),r=this.items.get(t);if(!n||!r||!n.alive||(r.x-n.x)**2+(r.z-n.z)**2>12.25)return;if(r.kind===`zst`)return this.zBuy(n,r);if(r.kind===`zpow`)return this.zTakePow(n,r);let i=i4[r.kind];if(i&&(i.over?(n.healT=i.over,n.healRate=i.hp/i.over):n.hp=Math.min(100,n.hp+i.hp)),r.kind===`armor`&&(n.ar=Math.max(n.ar||0,r.ap??r4[r.rar||0])),r.kind===`att`&&n.isBot&&this.attSlot(n,r.att)<0)return;let a={kind:r.kind,weapon:r.weapon,rar:r.rar,nade:r.nade,n:r.n,mag:r.mag,reserve:r.reserve,ap:r.ap,att:r.att};if(this.removeItem(t),this.broadcast({t:`take`,id:t,by:e,d:a}),r.kind===`crate`){let e=r.fx||0,t=r.fz||0,n=-t,i=e;for(let a=0;a<2;a++){let o=c3(),s=a?.38:-.38;this.spawnItem({kind:`weapon`,weapon:o.weapon,rar:o.rar,x:r.x+e*.78+n*s,z:r.z+t*.78+i*s})}Math.random()<.6&&this.spawnItem({kind:`nade`,nade:d3(),n:2,x:r.x+e*1.25,z:r.z+t*1.25}),Math.random()<.35&&this.spawnItem({kind:`armor`,rar:s3(),x:r.x+e*1.2+n*.7,z:r.z+t*1.2+i*.7}),Math.random()<.45&&this.spawnItem({kind:`att`,att:n3(),x:r.x+e*1.2-n*.7,z:r.z+t*1.2-i*.7})}this.applyTake(e,a)}applyTake(e,t){let n=this.ents.get(e);if(!n||!(e===this.myId||this.isHost&&n.isBot))return;let r=n.inv;if(t.kind===`weapon`){let e=t.rar||0,i=i3(t.weapon,e),a=t.att&&typeof t.att==`object`?{...t.att}:void 0,o={key:t.weapon,rar:e,mag:t.mag??i.mag,reserve:t.reserve??i.reserve,att:a},s=this.zm?r.slots.findIndex(e=>e&&e.key===t.weapon):-1;if(s<0&&(s=r.slots.findIndex(e=>!e)),s<0&&this.zm&&(s=n.isBot?a3(r.slots[0].key,r.slots[0].rar)<=a3(r.slots[1].key,r.slots[1].rar)?0:1:r.cur),s<0){s=r.cur,n.isBot&&(s=a3(r.slots[0].key,r.slots[0].rar)<=a3(r.slots[1].key,r.slots[1].rar)?0:1);let e=r.slots[s];this.dropWeapon(n,e)}if(r.slots[s]=o,r.cur=s,r.reloadT=0,r.fireCd=.25,n===this.me){let t=t4[e];hb.weapon(),e>=2&&hb.rare(e),this.hud.toast(`${i.name} <b style="color:${t.css}">${t.name}</b> ramassé`)}}else if(t.kind===`ammo`){for(let e of r.slots)e&&!m4[e.key].melee&&(e.reserve+=i3(e.key,e.rar,e.att).mag*2);n===this.me&&(hb.ammo(),this.hud.toast(`Munitions +`))}else if(i4[t.kind]){if(n===this.me){let e=i4[t.kind];t.kind===`bandage`?hb.bandage():hb.medkit(),this.hud.toast(e.over?`${e.name} : +${e.hp} PV en ${e.over} s`:`${e.name} : +${e.hp} PV`)}return}else if(t.kind===`armor`){if(n===this.me){let e=t4[t.rar||0];hb.armor(),this.hud.toast(`Gilet <b style="color:${e.css}">${e.name}</b> : ${t.ap??r4[t.rar||0]} d'armure`)}return}else if(t.kind===`nade`){let e=l3[t.nade];e&&(r.nades[t.nade]=Math.min(e.max,r.nades[t.nade]+(t.n||1)),r.nades[r.nadeSel]||(r.nadeSel=t.nade),n===this.me&&(hb.pickup(),this.hud.toast(`<b style="color:${e.css}">${e.name}</b> ×${t.n||1}`)));return}else if(t.kind===`crate`){n===this.me&&this.hud.toast(`Caisse ouverte : 2 armes !`);return}else if(t.kind===`zammo`||t.kind===`zmax`||t.kind===`zup`){let e=0,i=t.kind===`zup`?r.slots[r.cur]?.key===t.key?r.cur:r.slots.findIndex(e=>e&&e.key===t.key):-1;if(r.slots.forEach((n,r)=>{if(!n||m4[n.key].melee||t.kind===`zammo`&&n.key!==t.key)return;if(t.kind===`zup`){if(r!==i)return;n.rar=3,n.pap=1}let a=i3(n.key,n.rar,n.att);n.mag=a.mag,n.reserve=a.reserve*(n.pap?2:1),e++}),n===this.me&&e&&(t.kind===`zup`?(hb.rare(3),this.hud.toast(`⚒️ <b style="color:${t4[3].css}">${m4[t.key].name} ★</b> forgée : Mythique, +60 % de dégâts !`),this.hud.lastSlots=null):(hb.ammo(),this.hud.toast(t.kind===`zmax`?`🎒 Munitions au maximum !`:`Munitions rechargées`))),t.kind!==`zup`)return}else if(t.kind===`att`){let e=this.attSlot(n,t.att);if(e<0)return;let i=r.slots[e];if(i.att={...i.att||{},[t.att]:1},n===this.me){let e=E4[t.att];hb.weapon(),this.hud.toast(`<b style="color:${e.css}">${e.icon} ${e.name}</b> sur ${m4[i.key].name} : ${e.desc}`),this.hud.lastSlots=null}}this.syncWeaponVisual(n)}dropWeapon(e,t){if(!t)return;let n=this.rng()*Math.PI*2,r={kind:`weapon`,weapon:t.key,rar:t.rar||0,mag:t.mag,reserve:t.reserve,att:t.att,x:e.x+Math.cos(n)*.9,z:e.z+Math.sin(n)*.9};this.isHost?this.spawnItem(r):this.net.send({t:`drop`,d:r})}attSlot(e,t){let n=e.inv,r=[n.cur,1-n.cur];for(let e of r){let r=n.slots[e];if(r&&t3(r.key,t)&&!r.att?.[t])return e}return-1}curStats(e){let t=e.inv?.slots[e.inv.cur];return t?i3(t.key,t.rar,t.att):null}syncWeaponVisual(e){let t=e.inv.slots[e.inv.cur];e.weapon=t?t.key:null,e.wr=t&&t.rar||0,e.char.setWeapon(e.weapon,e.wr)}broadcast(e){this.mode===`host`&&this.net.broadcast(e)}onNet(e,t){if(this.running){if(this.isHost){let n=this.ents.get(e);if(!n)return;switch(t.t){case`st`:if(!n.alive)break;n.tx=t.x,n.ty=t.y,n.tz=t.z,n.tyaw=t.yaw,n.pitch=t.pitch,n.crouch=t.c,n.weapon=t.w,n.wr=t.wr||0,n.speed=t.s,n.moveAngle=t.ma,n.onGround=t.g,n.invKeys=t.inv,n.nadesR=t.nd,this.zm&&(n.rv=typeof t.rv==`string`?t.rv:null,n.wpap=!!t.wp,n.down&&(n.crouch=!0)),n.char.setWeapon(t.w,n.wr);break;case`hit`:this.applyDamage(e,t.target,t.dmg,t.head,t.w);break;case`fx`:this.showShotFx(e,t),this.broadcast({...t,from:e});break;case`glass`:this.breakWindow(t.i,!0,t.d?new U(...t.d):null),this.broadcast(t);break;case`nade`:t.by===e&&(this.spawnNadeProj(t,!1),this.broadcast(t));break;case`pick`:this.hostPickup(e,t.id);break;case`door`:this.hostDoor(e,t.id,t.a);break;case`ddmg`:this.doorDamage(t.id,+t.dmg||0);break;case`drop`:this.spawnItem(t.d);break;case`rl`:m4[t.k]&&(this.remoteReload(n,t.k,t.r),this.broadcast({t:`rl`,id:e,k:t.k,r:t.r}))}}else{if(this.zm&&this.zOnNet(t))return;switch(t.t){case`snap`:this.applySnap(t);break;case`fx`:t.from!==this.myId&&this.showShotFx(t.from,t);break;case`nade`:t.by!==this.myId&&this.spawnNadeProj(t,!1);break;case`glass`:this.breakWindow(t.i,!0,t.d?new U(...t.d):null);break;case`door`:this.setDoor(t.id,t.o,t.b,t.by);break;case`take`:this.removeItem(t.id),this.applyTake(t.by,t.d);break;case`item`:this.addItem(t.it);break;case`kill`:this.onKill(t);break;case`dmg`:t.target===this.myId&&this.onHurt(t);break;case`leave`:this.removeEntity(t.id);break;case`end`:this.zm&&t.zw&&(this.zw.wave=t.zw),this.endGame(t.winner,t.team??null);break;case`respawn`:this.applyRespawn(t);break;case`go`:this.state=`play`,this.countdown=0;break;case`rl`:t.id!==this.myId&&m4[t.k]&&this.remoteReload(this.ents.get(t.id),t.k,t.r)}}}}playerLeft(e){let t=this.ents.get(e);t&&(t.alive&&(t.alive=!1,this.hud.feed(`${t.name} a quitté la partie`)),this.removeEntity(e),this.broadcast({t:`leave`,id:e}))}applySnap(e){let t=this.zm?new Set:null;for(let n of e.e){let[e,r,i,a,o,s,c,l,u,d,f,p,m,h]=n,g=this.ents.get(e);if(!g&&this.zm&&n[18]>0&&l&&(g=this.addEntity({id:e,name:`Zombie`,color:5595199,isBot:!0,isZ:!0,variant:n[18]-1,x:r,z:a}),g.riseT=n[20]/100*1.3,g.yaw=g.tyaw=o),!g)continue;if(t&&(t.add(e),g.isZ?(m!==g.atkN&&g.atkN!==void 0&&(g.char.recoil=1,this.zSwipeFx(g)),g.atkN=m):(g.down=!!n[16],g.perks=n[19]||``,g.maxHp=g.perks.includes(`cu`)?250:100,g.revP=n[20]||0,g.bleedT=n[21]||0,g===this.me&&n[17]>(g.pts??n[17])&&(this.zStats.earned+=n[17]-g.pts),g.pts=n[17])),g.isZ||(g.kills=m),g.ar=n[15]||0,e===this.myId){this.zm&&(g.down&&!g.wasDown&&(g.crouch=!0,this.myRevive=null),!g.down&&g.wasDown&&(g.crouch=!1),g.wasDown=g.down),g.hp-.5,c>g.hp+1&&g.alive,g.hp=c,g.alive&&!l&&(g.alive=!1);continue}g.tx=r,g.ty=i,g.tz=a,g.tyaw=o,g.pitch=s,g.hp=c,g.alive=l,g.crouch=u,g.speed=f,g.moveAngle=p,g.onGround=h;let _=n[14]||0;(d!==g.weapon||_!==g.wr)&&(g.weapon=d,g.wr=_,g.char.setWeapon(d,_))}if(t){for(let e of[...this.ents.values()])e.isZ&&!t.has(e.id)&&this.removeEntity(e.id);e.zw&&Object.assign(this.zw,{wave:e.zw[0],left:e.zw[1],instaT:e.zw[2],x2T:e.zw[3],breakT:e.zw[4]})}let n=e.z;Object.assign(this.zone,{cx:n[0],cz:n[1],r:n[2],left:n[3],shrinking:!!n[4],phase:n[5]}),this.state===`countdown`&&e.st===`play`&&(this.state=`play`)}makeSnap(){let e=[];for(let t of this.ents.values()){let n=[t.id,+t.x.toFixed(2),+t.y.toFixed(2),+t.z.toFixed(2),+t.yaw.toFixed(3),+t.pitch.toFixed(3),Math.round(t.hp),t.alive,t.crouch,t.weapon,+t.speed.toFixed(1),+t.moveAngle.toFixed(2),t.isZ?t.atkN||0:t.kills,t.onGround,t.wr||0,Math.round(t.ar||0)];this.zm&&n.push(+!!t.down,Math.round(t.pts||0),t.isZ?(t.variant||0)+1:0,t.perks||``,t.isZ?Math.round(Math.max(0,t.riseT||0)/1.3*100):Math.round(100*(t.revT||0)/4),Math.ceil(t.selfRev>0?0:t.bleedT||0)),e.push(n)}let t=this.zone,n=this.zw;return{t:`snap`,e,z:[+t.cx.toFixed(2),+t.cz.toFixed(2),+t.r.toFixed(2),Math.ceil(t.left||0),+!!t.shrinking,t.phase],st:this.state,...n&&this.zm?{zw:[n.wave,n.left,Math.ceil(n.instaT),Math.ceil(n.x2T),Math.ceil(n.breakT)]}:{}}}applyDamage(e,t,n,r,i){if(this.zm)return this.zApplyDamage(e,t,n,r,i);let a=this.ents.get(t),o=this.ents.get(e);if(!a||!a.alive||this.state!==`play`||o&&!o.alive&&e!==t&&!l3[i]||this.teamMode&&o&&o!==a&&o.team===a.team&&i!==`zone`||a.spawnProt>0&&o!==a)return;if(n=E1(n,0,200),o&&o.isBot&&!a.isBot&&(n*=this.botD.dmg),i!==`zone`&&a.ar>0){let e=Math.min(a.ar,n);a.ar-=e,n-=e}a.hp-=n;let s={t:`dmg`,target:t,from:e,dmg:n,ax:o?.x,az:o?.z};if(t===this.myId?this.onHurt(s):this.mode===`host`&&!a.isBot&&this.net.send(t,s),a.isBot&&o&&e!==t&&(a.brain.target=e,a.brain.lastSeen={x:o.x,z:o.z},a.brain.reactT=Math.min(a.brain.reactT,.3)),a.hp<=0){a.hp=0,a.alive=!1,o&&o!==a&&o.kills++;let n=this.aliveCount()+1,s=e=>e?Object.fromEntries([...e].map(e=>[{s:`sil`,l:`scope`,m:`mag`}[e],1]).filter(([e])=>e)):void 0,c=a.isBot||a===this.me?a.inv.slots.filter(Boolean).map(e=>[e.key,e.rar||0,e.att]):(a.invKeys||[]).map(e=>Array.isArray(e)?[e[0],e[1]||0,s(e[2])]:[e,0]),l={t:`kill`,killer:e,victim:t,w:i,place:n,wr:o&&o.weapon===i&&o.wr||0,hs:+!!r};a.healT=0,a.ar>0&&this.spawnItem({kind:`armor`,rar:r4.findIndex(e=>e>=a.ar),ap:Math.round(a.ar),x:a.x+.6,z:a.z-.6}),a.ar=0,this.broadcast(l),this.onKill(l),c.forEach(([e,t,n],r)=>this.spawnItem({kind:`weapon`,weapon:e,rar:t,att:n,x:a.x+(r?.7:-.7),z:a.z+.3})),this.spawnItem({kind:`med`,x:a.x,z:a.z-.6});let u=a.isBot||a===this.me?u3.map(e=>a.inv.nades[e]):a.nadesR||[];if(u3.forEach((e,t)=>{u[t]>0&&this.spawnItem({kind:`nade`,nade:e,n:u[t],x:a.x+(t-1)*.55,z:a.z+.9})}),a.isBot||a===this.me){a.inv.slots=[null,null];for(let e of u3)a.inv.nades[e]=0}this.dm&&(a.respawnT=3),this.checkEnd()}}onHurt(e){if(e.dmg>0){if(hb.hurt(),this.hud.damage(e.ax===void 0?null:Math.atan2(e.ax-this.me.x,e.az-this.me.z),this.me.yaw),e.ax!==void 0&&e.from!==this.myId){let t=this.me,n=e.ax-t.x,r=e.az-t.z;Math.hypot(n,r)>1&&this.hud.sound(Math.atan2(n*Math.cos(t.yaw)-r*Math.sin(t.yaw),-n*Math.sin(t.yaw)-r*Math.cos(t.yaw)),`hurt`,1)}this.shake=Math.min(.4,this.shake+.12)}}onKill(e){let t=this.ents.get(e.killer),n=this.ents.get(e.victim);if(this.zm){if(n&&(n.alive=!1,n.hp=0,n.down=!1),n&&!this.skipRender){let[e,t]=this.panAt(n.x,n.z);t<30&&hb.fall((n.isZ?.6:1)*(1-t/30),e,t/40)}if(n?.isZ){e.killer===this.myId&&this.kills++;return}this.hud.feed(`<span style="color:#ff6b6b">💀 ${n?.name||`?`} a succombé</span>`),n===this.me&&(this.stats.tEnd=0,this.me.inv.slots=[null,null],this.syncWeaponVisual(this.me),this.spectate=null,this.myRevive=null,this.hud.centerMsg(`Tu as succombé… Tu reviendras à la prochaine manche si tes alliés tiennent bon`,4e3));return}let r=e.w?m4[e.w]?.name||l3[e.w]?.name||`poings`:`la zone`;if(n&&(n.alive=!1,n.hp=0),e.killer===e.victim||!t)this.hud.feed(`💀 ${n?.name||`?`} a été éliminé par ${e.w===`zone`?`la zone`:r}`);else{let i=m4[e.w]?t4[e.wr||0].css:l3[e.w]?l3[e.w].css:`#ddd`,a=e=>`<b style="color:#${new W(e.color).getHexString()}">${e.name}</b>`;this.hud.feed(`${a(t)} ${l3[e.w]?`💥`:m4[e.w]?.melee||!e.w?`🔪`:`🔫`} ${n?a(n):`?`} <small style="color:${i}">${r}</small>${e.hs?` <span title="Tir à la tête">🎯</span>`:``}`)}if(n&&!this.skipRender){let[e,t]=this.panAt(n.x,n.z);t<30&&hb.fall(1-t/30,e,t/40)}if(e.killer===this.myId&&e.victim!==this.myId&&(hb.kill(),this.kills++,this.hud.centerMsg(`Éliminé : ${n?.name}`,1500)),e.victim===this.myId){if(this.dm||(this.stats.tEnd||=performance.now()),this.me.inv.slots=[null,null],this.syncWeaponVisual(this.me),this.myPlace=e.place,this.killerName=t&&t!==n?t.name:`la zone`,this.spectate=t&&t!==n?t.id:null,this.dm){this.hud.centerMsg(`Éliminé ! Réapparition dans 3 s…`,2800);return}this.hud.centerMsg(`Tu es éliminé ! #${e.place}`,3e3),this.teamMode||this.recordRound(!1);let r=this.teamMode&&[...this.ents.values()].some(e=>e.alive&&e.team===this.me.team);setTimeout(()=>{this.running&&this.state===`play`&&this.hud.showDeath(this.myPlace,this.killerName,this.kills,this.mode,this.statLines(),r)},2600)}}checkEnd(){if(this.state!==`play`||this.ents.size<2||this.dm||this.zm)return;let e=[...this.ents.values()].filter(e=>e.alive);if(this.teamMode){if(new Set(e.map(e=>e.team)).size<=1){let t=e[0]?.id??null,n=e[0]?.team??null;this.broadcast({t:`end`,winner:t,team:n}),setTimeout(()=>this.endGame(t,n),50)}}else if(e.length<=1){let t=e[0]?.id??null;this.broadcast({t:`end`,winner:t}),setTimeout(()=>this.endGame(t),50)}}endGame(e,t=null){if(this.state===`end`)return;this.state=`end`;let n=this.ents.get(e),r=e===this.myId,i=null,a=null;if(this.teamMode){r=t!=null&&t===this.me.team;let e=t==null?`Personne`:`L'équipe `+c5[t%c5.length];i=r?`🏆 VICTOIRE D'ÉQUIPE !`:`Fin de la partie`,a=r?`Ton équipe est la dernière en vie !`:`${e} gagne la partie.`}else if(this.zm){r=!1;let e=this.zw.wave,t=+(localStorage.getItem(`mr_zbest`)||0);e>t&&localStorage.setItem(`mr_zbest`,e),i=`🧟 PARTIE TERMINÉE`,a=`${this.zSolo()?`Tu as`:`Vous avez`} tenu jusqu'à la manche ${e}.${e>t&&t?` Nouveau record !`:t?` Record : manche ${Math.max(t,e)}.`:``} Zombies tués : ${this.kills}.`,this.hud.centerMsg(`🧟 PARTIE TERMINÉE 🧟`,4e3)}else if(this.dm){let e=e=>e===this.me?Math.max(this.kills,e.kills||0):e.kills||0;for(let t of this.ents.values())t.kills=e(t);let t=[...this.ents.values()].sort((e,t)=>t.kills-e.kills);r=t[0]===this.me||t[0]&&t[0].kills===this.me.kills&&this.me.kills>0;let n=t.findIndex(e=>e===this.me)+1;i=r?`🏆 TU GAGNES LE MATCH À MORT !`:`Fin du match à mort`,a=`Vainqueur : ${t[0]?.name||`?`} (${t[0]?.kills||0} élim.). Ta place : #${n}. `+t.slice(0,5).map((e,t)=>`${t+1}. ${e.name} ${e.kills}`).join(` · `)}this.stats.tEnd||=performance.now(),this.recordRound(r),setTimeout(()=>{this.running&&(r&&hb.kill(),i?this.hud.showEnd(r,null,this.kills,this.mode,0,this.statLines(),i,a):r?this.hud.showEnd(!0,null,this.kills,this.mode,0,this.statLines()):this.hud.showEnd(!1,n?.name,this.kills,this.mode,this.myPlace,this.statLines()))},1200),r&&this.hud.centerMsg(this.teamMode?`🏆 VICTOIRE D'ÉQUIPE ! 🏆`:this.dm?`🏆 MEILLEUR SCORE ! 🏆`:`🏆 VICTOIRE ROYALE ! 🏆`,4e3)}hostRespawn(e){let t=null,n=-1;for(let r of this.map.spawns){let i=1e9;for(let t of this.ents.values())t.alive&&t!==e&&(i=Math.min(i,(t.x-r.x)**2+(t.z-r.z)**2));(i+=Math.random()*20)>n&&(n=i,t=r)}let r=c3(),i={t:`respawn`,id:e.id,x:t.x,z:t.z,w:[r.weapon,Math.min(r.rar,1)]};this.broadcast(i),this.applyRespawn(i)}applyRespawn(e){let t=this.ents.get(e.id);if(t){if(Object.assign(t,{alive:!0,hp:100,ar:0,healT:0,respawnT:0,spawnProt:1.5,x:e.x,z:e.z,y:0,tx:e.x,tz:e.z,ty:0,vy:0}),this.zm&&Object.assign(t,{down:!1,crouch:!1,perks:``,maxHp:100,revT:0,selfRev:0,wasDown:!1}),t.isBot&&Object.assign(t.brain,{target:null,path:null,goal:null,lastSeen:null,reactT:.5}),t===this.me||this.isHost&&t.isBot){let n=i3(e.w[0],e.w[1]);t.inv.slots=[{key:e.w[0],rar:e.w[1],mag:n.mag,reserve:n.reserve},null],t.inv.cur=0,t.inv.reloadT=0,t.inv.fireCd=.3,this.syncWeaponVisual(t)}t===this.me&&(this.spectate=null,this.hud.centerMsg(this.zm?`De retour ! Rejoins tes alliés`:`De retour au combat !`,1500))}}fire(e,t,n,r=0){let i=e.inv,a=i.slots[i.cur],o=a?i3(a.key,a.rar,a.att):h4;if(i.fireCd>0||i.reloadT>0)return!1;if(a&&a.mag<=0)return e===this.me&&hb.empty(),this.startReload(e),i.fireCd=.3,!1;let s=this.zm?(_x(e,`rafale`)?1.35:1)*(a?.pap?1.6:1):1;i.fireCd=o.rate*(this.zm&&_x(e,`rafale`)?.75:1),a&&a.mag--,e===this.me&&(this.shotN++,o.melee||this.stats.shots++),o.cycle&&a.mag>0&&(e.cycleT=Math.min(.32,o.rate*.3)),e.char.recoil=1;let c=e===this.me;c&&this.vm&&this.vm.fire();let l={x:e.x,y:e.y+(e.crouch?1:1.35),z:e.z};if(o.melee){let t=c?.75:this.volAt(e)*.8;E6(o.swing,t*(a?1:.6))||(a?sb(t):nb(`punch`,t));for(let t of this.ents.values()){if(t===e||!t.alive||!this.isFoe(e,t))continue;let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);if(i>o.range)continue;let l=-Math.sin(e.yaw),u=-Math.cos(e.yaw);if(!((n*l+r*u)/(i||1)<.5)){E6(o.hitSfx,c?.9:this.volAt(e))||nb(`punch`,this.volAt(e)),this.dealHit(e,t,o.dmg*s,!1,a?a.key:null);break}}return!0}let u=(e.crouch?.6:1)*(c&&this.input.aim?.5:1)*(e.speed>3?1.6:1),d=e.char.muzzleWorld(h5).clone(),f=null;for(let i=0;i<o.pellets;i++){let p=n.clone(),m=o.spread*u;p.x+=(Math.random()-.5)*2*m,p.y+=(Math.random()-.5)*2*m,p.z+=(Math.random()-.5)*2*m,p.normalize();let h=this.map.phys.raycast(t.x,t.y,t.z,p.x,p.y,p.z,o.range),g=h.dist,_=null,v=!1;for(let n of this.ents.values()){if(n===e||!n.alive||this.zm&&!this.isFoe(e,n))continue;let i=S0(t.x,t.y,t.z,p.x,p.y,p.z,n,g);i&&i.t>r&&i.t<g&&(g=i.t,_=n,v=i.head)}for(let e of this.map.windows){if(e.broken)continue;let n=v5(t,p,e);n!==null&&n<g&&this.breakWindow(e.id,!1,p)}let y={x:t.x+p.x*g,y:t.y+p.y*g,z:t.z+p.z*g};if(!this.map.phys.lineOfSight(l.x,l.y,l.z,y.x-p.x*.15,y.y-p.y*.15,y.z-p.z*.15)){let e=Math.hypot(y.x-l.x,y.y-l.y,y.z-l.z),t=(y.x-l.x)/e,n=(y.y-l.y)/e,r=(y.z-l.z)/e,i=this.map.phys.raycast(l.x,l.y,l.z,t,n,r,e);y.x=l.x+t*i.dist,y.y=l.y+n*i.dist,y.z=l.z+r*i.dist,_=null,h.box=i.box}if(!_&&h.box?.door!=null&&(e===this.me||this.isHost&&e.isBot)){let e=this.map.doors[h.box.door];e&&!e.open&&e.barr>0&&this.hitDoor(e.id,o.dmg*(o.pellets||1)/(o.pellets||1))}if(_){let t=g>o.range*.5?.75:1;this.dealHit(e,_,o.dmg*(v?2:1)*t*s,v,a.key)}if(!f||i<3){let t={t:`fx`,w:a.key,sup:+!!o.supAtt,s:[d.x,d.y,d.z].map(e=>+e.toFixed(2)),e:[y.x,y.y,y.z].map(e=>+e.toFixed(2)),h:+!!_,mt:_?`f`:this.bulletMat(h.box,y.x,y.z)};this.showShotFx(e.id,t,i>0,c&&this.vm?this.vm.muzzleWorld(new U):null),(i===0||o.pellets>1)&&(this.mode===`host`?this.net.broadcast({...t,from:e.id}):this.mode===`client`&&c&&this.net.send(t)),f=y}}return c&&(this.recoilKick=(this.recoilKick||0)+(o.pellets>1?.05:o.dmg>50?.08:.012),this.shake=Math.min(.3,this.shake+(o.pellets>1||o.dmg>50?.12:.03))),a.mag===0&&setTimeout(()=>this.startReload(e),200),!0}enemyUnderCrosshair(e,t){let n=this.camera.position,r=this.camera.getWorldDirection(h5),i=t.melee?t.range+.6:t.range,a=null,o=i;for(let t of this.ents.values()){if(t===e||!t.alive||!this.isFoe(e,t))continue;let i=S0(n.x,n.y,n.z,r.x,r.y,r.z,t,o);i&&i.t<o&&(o=i.t,a=t)}return!a||this.smokeBlocks(n.x,n.z,a.x,a.z)||this.map.phys.raycast(n.x,n.y,n.z,r.x,r.y,r.z,o).dist<o-.05?null:a}breakWindow(e,t,n){let r=this.map.windows[e];if(!r||r.broken)return;r.broken=!0,r.box.solid=!1;let i=this.map.glassMesh.geometry.attributes.position;for(let e=r.vStart;e<r.vStart+r.vCount;e++)i.setXYZ(e,0,-50,0);i.needsUpdate=!0;let a=(r.x0+r.x1)/2,o=(r.y0+r.y1)/2,s=(r.z0+r.z1)/2,c=r.x1-r.x0>r.z1-r.z0,l=c?r.x1-r.x0:r.z1-r.z0,u=n?n.clone().setY(0).normalize():new U,d=this.q.post?26:16;for(let e=0;e<d;e++){let e=.08+Math.random()*.2,t=new To;t.setAttribute(`position`,new po([0,0,0,e,e*(Math.random()-.3),0,e*(Math.random()-.5),e,0],3)),t.computeVertexNormals();let n=new G(t,new pu({color:0xe6f4ff,emissive:5929616,roughness:.05,metalness:.5,transparent:!0,opacity:.85,side:2,depthWrite:!1})),i=(Math.random()-.5)*l,d=(Math.random()-.5)*(r.y1-r.y0);n.position.set(c?a+i:a,o+d,c?s:s+i),n.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),this.scene.add(n);let f=Math.random()<.5?-1:1,p=new U(c?(Math.random()-.5)*1.5:f*Math.random()*1.2,Math.random()*1.5,c?f*Math.random()*1.2:(Math.random()-.5)*1.5).addScaledVector(u,2+Math.random()*2.5);this.fx.push({obj:n,t:0,life:2.2+Math.random(),kind:`shard`,vel:p,spin:new U(Math.random()*10,Math.random()*10,Math.random()*10)})}this.glassTeethMat||=new pu({color:0xbfe0f5,roughness:.05,metalness:.8,transparent:!0,opacity:.35,side:2,depthWrite:!1});let f=[],p=(e,t)=>c?[r.x0+e,r.y0+t,s]:[a,r.y0+t,r.z0+.02+e],m=r.y1-r.y0;for(let e=0;e<7;e++){let t=e%4,n=Math.random()*(t<2?l:m),r=.15+Math.random()*.25,i=.12+Math.random()*.3;t===0?f.push(...p(n,0),...p(Math.min(l,n+r),0),...p(n+r*.4,i)):t===1?f.push(...p(n,m),...p(Math.min(l,n+r),m),...p(n+r*.6,m-i)):t===2?f.push(...p(0,n),...p(0,Math.min(m,n+r)),...p(i,n+r*.5)):f.push(...p(l,n),...p(l,Math.min(m,n+r)),...p(l-i,n+r*.5))}let h=new To;if(h.setAttribute(`position`,new po(f,3)),h.computeVertexNormals(),this.scene.add(new G(h,this.glassTeethMat)),hb.glass(E1(1-Math.hypot(a-this.camera.position.x,s-this.camera.position.z)/50,.05,1)),!t&&this.net){let t={t:`glass`,i:e,d:n?[+n.x.toFixed(2),+n.y.toFixed(2),+n.z.toFixed(2)]:null};this.mode===`host`?this.broadcast(t):this.mode===`client`&&this.net.send(t)}}dealHit(e,t,n,r,i){if(this.isFoe(e,t)||e===t){if(e===this.me&&t!==this.me){let e=this.stats;e.dmg+=Math.min(n,t.hp+(t.ar||0)),i&&(e.wDmg[i]=(e.wDmg[i]||0)+n),m4[i]&&!m4[i].melee&&this.lastHitShot!==this.shotN&&(this.lastHitShot=this.shotN,e.hits++),r&&e.heads++}e===this.me&&(this.hud.hitmarker(r),r?hb.head():hb.hit()),this.bloodFx(t,r),this.isHost?this.applyDamage(e.id,t.id,n,r,i):e===this.me&&this.net.send({t:`hit`,target:t.id,dmg:n,head:r,w:i})}}startReload(e){let t=e.inv,n=t.slots[t.cur];if(!n||t.reloadT>0)return;let r=i3(n.key,n.rar,n.att);n.mag>=r.mag||n.reserve<=0||(t.reloadT=t.reloadDur=r.reload*(this.zm&&_x(e,`vif`)?.5:1),e.cycleT=0,this.mode===`host`?this.net.broadcast({t:`rl`,id:e.id,k:n.key,r:n.rar||0}):this.mode===`client`&&e===this.me&&this.net.send({t:`rl`,k:n.key,r:n.rar||0}))}remoteReload(e,t,n){if(!e||e===this.me||this.isHost&&e.isBot)return;let r=i3(t,n);e.rrl=r.reloadSeq?{seq:r.reloadSeq,dur:r.reload,t:0}:null,r.reloadSeq||this.gearSound(e,[`reload/magin`,1])}tickRemoteReload(e,t){let n=e.rrl;if(!n)return;if(!e.alive){e.rrl=null;return}let r=n.t/n.dur;n.t+=t;let i=Math.min(1,n.t/n.dur);for(let[t,a]of n.seq)t>r&&t<=i&&this.gearSound(e,a);i>=1&&(e.rrl=null)}bulletMat(e,t,n){if(!e)return 0;if(e===`ground`){let e=this.surfaceAt(t,n);return e===`grass`||e===`carpet`?`d`:e===`wood`?`w`:`c`}return e.mat?e.mat:e.maxY-e.minY>=2.3?`c`:`w`}panAt(e,t){let n=this.camera.position,r=e-n.x,i=t-n.z,a=Math.hypot(r,i),o=this.me?.alive?this.me.yaw:this.specYaw??this.me?.yaw??0;return[a>.5?(r*Math.cos(o)-i*Math.sin(o))/a*.75:0,a]}recordRound(e){if(this.recorded)return;this.recorded=!0;let t=this.stats,n=((t.tEnd||performance.now())-(t.t0||performance.now()))/1e3,r=e8({win:e,kills:this.kills,dmg:t.dmg,sec:n});this.unlocked=r.newly.map(e=>e.name)}statLines(){if(this.zm)return this.zStatLines();let e=this.stats,t=Object.entries(e.wDmg).sort((e,t)=>t[1]-e[1])[0],n=Math.max(0,Math.round(((e.tEnd||performance.now())-(e.t0||performance.now()))/1e3)),r=t?m4[t[0]]?.name||l3[t[0]]?.name||t[0]:`—`;return[[`Éliminations`,this.kills],[`Dégâts infligés`,Math.round(e.dmg)],[`Précision`,e.shots?Math.round(100*e.hits/e.shots)+` %`:`—`],[`Tirs à la tête`,e.heads],[`Temps de survie`,`${Math.floor(n/60)} min ${String(n%60).padStart(2,`0`)}`],[`Arme préférée`,r],...this.unlocked.length?[[`🎁 Débloqué`,this.unlocked.join(`, `)]]:[]]}tickReload(e,t){let n=e.inv;if(e.cycleT>0&&(e.cycleT-=t)<=0){let t=n.slots[n.cur],r=t&&m4[t.key];r?.cycle&&n.reloadT<=0&&this.gearSound(e,r.cycle)}if(n.reloadT<=0)return;let r=n.slots[n.cur],i=r&&i3(r.key,r.rar,r.att),a=n.reloadT;if(n.reloadT-=t,i?.reloadSeq){let t=n.reloadDur||i.reload,r=1-a/t,o=1-Math.max(0,n.reloadT)/t;for(let[t,n]of i.reloadSeq)t>r&&t<=o&&this.gearSound(e,n)}if(n.reloadT<=0){if(n.reloadT=0,r){let e=Math.min(i.mag-r.mag,r.reserve);r.mag+=e,r.reserve-=e}n.reloadDur=0}}gearSound(e,t){if(this.skipRender)return;if(e===this.me){E6(t,.55)||hb.reload();return}let n=this.camera.position,r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i);if(a>25)return;let o=this.me.alive?this.me.yaw:this.specYaw??this.me.yaw;E6(t,.45*(1-a/25)**1.5,a>.5?(r*Math.cos(o)-i*Math.sin(o))/a*.75:0,a/40)}volAt(e){return E1(1-Math.hypot(e.x-this.camera.position.x,e.z-this.camera.position.z)/60,0,1)}showShotFx(e,t,n,r=null){let i=this.ents.get(e);if(i&&i!==this.me&&(i.char.recoil=1),!n){let e=m4[t.w],n=e?.quiet||!!t.sup,r=n?e?.sfx?.[0]===`supp22`||t.sup?.6:.35:1,a=i?this.volAt(i):.5,o=0,s=0;if(i&&i!==this.me){let e=this.camera.position,t=i.x-e.x,n=i.z-e.z,r=Math.hypot(t,n),c=this.me.alive?this.me.yaw:this.specYaw??this.me.yaw;o=r>.5?(t*Math.cos(c)-n*Math.sin(c))/r*.75:0,s=Math.min(1,r/60),a=Math.max(a,.12*(1-r/120))}i&&i!==this.me&&this.soundDir(i,`shot`,e?.quiet||t.sup?18:70),eb(e?.sfx,a*r*(i===this.me?.8:1),o,n,s)||nb(e?.sound||`pistol`,a*r),e?.cycle&&i&&i!==this.me&&!(this.isHost&&i.isBot)&&setTimeout(()=>this.running&&this.gearSound(i,e.cycle),Math.min(320,e.rate*300))}if(!this.skipRender&&(t.h||t.mt)){let[e,r]=this.panAt(t.e[0],t.e[2]);r<40&&mb(t.h?`f`:t.mt,(1-r/40)**1.3*(n?.6:1),e,r/50)}let a=r||new U(...t.s),o=new U(...t.e),s=r?a.clone().lerp(o,Math.min(.5,1.4/Math.max(.01,a.distanceTo(o)))):a,c=s.distanceTo(o),l=new xl(.012,.012,c,4,1,!0);l.translate(0,c/2,0),l.rotateX(Math.PI/2);let u=new G(l,new rc({color:0xffe9a8,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));u.position.copy(s),u.lookAt(o),this.scene.add(u),this.fx.push({obj:u,t:0,life:.08,kind:`fade`});let d=new Cs(new ls({map:bv(),color:0xffc070,transparent:!0,blending:2,depthWrite:!1})),f=r&&this.vm?.weapon?.userData.muzzle;if(f){let e=f.getWorldScale(new U).x||1;d.scale.setScalar((.07+Math.random()*.03)/e),d.material.opacity=.75,d.renderOrder=10,f.add(d)}else d.position.copy(a),d.scale.setScalar(.5+Math.random()*.25),this.scene.add(d);if(this.fx.push({obj:d,t:0,life:r?.04:.06,kind:`fade`}),!r&&!n&&(this.flashLight.position.copy(a),this.flashLight.intensity=1.6,this.flashT=.05),!t.h){let e=new Cs(new ls({map:bv(),color:0xcfc4b0,transparent:!0,depthWrite:!1}));e.position.copy(o).addScaledVector(o.clone().sub(a).normalize(),-.12),e.scale.setScalar(.25),this.scene.add(e),this.fx.push({obj:e,t:0,life:.35,kind:`puff`})}}bloodFx(e,t){let n=new Cs(new ls({map:bv(),color:0xc81010,transparent:!0,depthWrite:!1}));n.position.set(e.x,e.y+(t?1.62:1.1),e.z),n.scale.setScalar(t?.5:.4),this.scene.add(n),this.fx.push({obj:n,t:0,life:.3,kind:`puff`})}cycleNade(e){let t=e.inv,n=u3.indexOf(t.nadeSel);for(let e=1;e<=u3.length;e++){let r=u3[(n+e)%u3.length];if(t.nades[r]>0){t.nadeSel=r;return}}}playerThrow(e){let t=e.inv;if(t.nadeCd>0)return;t.nades[t.nadeSel]||this.cycleNade(e);let n=t.nadeSel;if(!t.nades[n]){e===this.me&&this.hud.toast(`Pas de grenade`);return}let r=this.camera.getWorldDirection(new U),i=this.camera.position,a=.5,o=this.map.phys.raycast(i.x,i.y,i.z,r.x,r.y,r.z,a+.15);o.dist<a+.15&&(a=Math.max(0,o.dist-.15));let s=i.clone().addScaledVector(r,a);s.y-=.1;let c=r.clone().multiplyScalar(15.5);c.y+=3.2,this.throwNade(e,n,s,c),this.vm&&(this.vm.swapT=.9)}botThrow(e,t,n,r){let i=new U(e.x,e.y+f5,e.z),a=n-e.x,o=r-e.z,s=Math.hypot(a,o)||1,c=.55+s/17,l=new U(a/c,(-1.45+9*c*c)/c,o/c),u=i.clone().add(new U(a/s*.45,0,o/s*.45));this.map.phys.lineOfSight(i.x,i.y,i.z,u.x,u.y,u.z)&&(e.yaw=Math.atan2(-a,-o),this.throwNade(e,t,u,l))}throwNade(e,t,n,r){let i=e.inv;if(!i.nades[t])return;i.nades[t]--,i.nadeCd=.8;let a={t:`nade`,by:e.id,id:e.id+`:`+this.nadeSeq++,k:t,p:[n.x,n.y,n.z].map(e=>+e.toFixed(3)),v:[r.x,r.y,r.z].map(e=>+e.toFixed(3))};this.spawnNadeProj(a,!0),this.isHost?this.broadcast(a):this.net.send(a);let o=e===this.me?.6:this.volAt(e)*.6;e===this.me&&E6(v4.pin,.45),E6(v4.throw,o)||sb(o)}spawnNadeProj(e,t){if(!l3[e.k])return;let n=m3(e.k);n.position.set(...e.p),this.skipRender||this.scene.add(n),this.nadeProj.push({id:e.id,k:e.k,by:e.by,owner:t,pos:new U(...e.p),vel:new U(...e.v),t:0,mesh:n,spin:new U(Math.random()*12,Math.random()*12,0)})}updateNades(e){let t=this.map.phys;for(let n=this.nadeProj.length-1;n>=0;n--){let r=this.nadeProj[n],i=l3[r.k];r.t+=e;let a=r.t>=i.fuse,o=Math.max(1,Math.ceil(r.vel.length()*e/.25)),s=e/o;for(let e=0;e<o&&!a;e++){r.vel.y-=18*s;let e=r.vel.length();if(e<1e-4)continue;let n=e*s,o=r.vel.x/e,c=r.vel.y/e,l=r.vel.z/e;if(r.owner)for(let e of this.map.windows){if(e.broken)continue;let t=v5(r.pos,g5.set(o,c,l),e);t!==null&&t<=n+.08&&this.breakWindow(e.id,!1,g5.clone())}let u=t.raycast(r.pos.x,r.pos.y,r.pos.z,o||1e-6,c||1e-6,l||1e-6,n+.07);if(u.dist<n+.07){if(i.impact&&r.t>.04){r.pos.addScaledVector(r.vel,Math.max(0,u.dist-.08)/e),a=!0;break}r.pos.addScaledVector(r.vel,Math.max(0,u.dist-.08)/e);let t=_5.set(0,1,0);if(u.box&&u.box!==`ground`){let e=u.box,n=r.pos,i=[[Math.abs(n.x-e.minX),-1,0,0],[Math.abs(n.x-e.maxX),1,0,0],[Math.abs(n.y-e.minY),0,-1,0],[Math.abs(n.y-e.maxY),0,1,0],[Math.abs(n.z-e.minZ),0,0,-1],[Math.abs(n.z-e.maxZ),0,0,1]];i.sort((e,t)=>e[0]-t[0]),t.set(i[0][1],i[0][2],i[0][3])}let n=r.vel.dot(t);if(r.vel.addScaledVector(t,-1.4*n).multiplyScalar(.62),t.y>.5&&Math.abs(r.vel.y)<1.2&&(r.vel.y=0,r.vel.x*=.9,r.vel.z*=.9,r.pos.y=Math.max(r.pos.y,(u.box===`ground`?0:u.box.maxY)+.07)),Math.abs(n)>2&&!this.skipRender&&r.t>.1){let e=Math.min(1,Math.abs(n)/9)*.55*this.volAtP(r.pos);E6(v4.bounce,e)||nb(`punch`,e)}r.spin.multiplyScalar(.6)}else r.pos.addScaledVector(r.vel,s);if(r.pos.y<.07&&(r.pos.y=.07,r.vel.y<0&&(r.vel.y=0),r.vel.x*=.92,r.vel.z*=.92,i.impact&&r.t>.04&&(a=!0)),i.impact&&r.t>.15){for(let e of this.ents.values())if(!(!e.alive||e.id===r.by&&r.t<.5)&&Math.hypot(e.x-r.pos.x,e.z-r.pos.z)<.45&&r.pos.y>e.y&&r.pos.y<e.y+1.8){a=!0;break}}}r.mesh.position.copy(r.pos),r.mesh.rotation.x+=r.spin.x*e,r.mesh.rotation.y+=r.spin.y*e,a&&(this.scene.remove(r.mesh),this.nadeProj.splice(n,1),this.explodeNade(r))}for(let t=this.smokes.length-1;t>=0;t--){let n=this.smokes[t];n.t+=e,n.t>n.life&&this.smokes.splice(t,1)}}volAtP(e){return E1(1-Math.hypot(e.x-this.camera.position.x,e.z-this.camera.position.z)/70,0,1)}smokeBlocks(e,t,n,r){for(let i of this.smokes){if(i.t<.8||i.t>i.life-1.5)continue;let a=n-e,o=r-t,s=a*a+o*o||1,c=E1(((i.x-e)*a+(i.z-t)*o)/s,0,1),l=e+a*c-i.x,u=t+o*c-i.z;if(l*l+u*u<i.r*i.r*.8)return!0}return!1}explodeNade(e){let t=l3[e.k],n=e.pos.clone();if(t.smoke){if(this.smokes.push({x:n.x,z:n.z,r:t.radius,t:0,life:15}),!this.skipRender){E6(v4.metal,.4*this.volAtP(n));{let e=Math.hypot(n.x-this.camera.position.x,n.z-this.camera.position.z),t=this.me.alive?this.me.yaw:this.specYaw??this.me.yaw,r=e>1?((n.x-this.camera.position.x)*Math.cos(t)-(n.z-this.camera.position.z)*Math.sin(t))/e*.6:0;E6(v4.smoke,.75*this.volAtP(n),r,Math.min(1,e/70))||ob(this.volAtP(n),3)}for(let e=0;e<22;e++){let e=new Cs(new ls({map:wv(),color:new W(0xd8dde2).multiplyScalar(.85+Math.random()*.15),transparent:!0,opacity:0,depthWrite:!1})),r=Math.random()*Math.PI*2,i=Math.sqrt(Math.random())*t.radius*.75;e.userData.to=new U(n.x+Math.cos(r)*i,.6+Math.random()*2.2,n.z+Math.sin(r)*i),e.userData.size=3.2+Math.random()*2.2,e.userData.rot=(Math.random()-.5)*.4,e.position.copy(n),e.scale.setScalar(.5),this.scene.add(e),this.fx.push({obj:e,t:0,life:15+Math.random()*1.5,kind:`smoke`,from:n.clone()})}}return}if(!this.skipRender){{let e=n.distanceTo(this.camera.position),r=E1(1-e/110,.08,1),i=this.me.alive?this.me.yaw:this.specYaw??this.me.yaw,a=n.x-this.camera.position.x,o=n.z-this.camera.position.z,s=Math.hypot(a,o),c=s>1?(a*Math.cos(i)-o*Math.sin(i))/s*.6:0;E6(t.impact?v4.impact:v4.frag,r,c,Math.min(1,e/90))||ab(E1(1-e/80,.05,1))}let e=new Cs(new ls({map:bv(),color:0xffa040,transparent:!0,blending:2,depthWrite:!1}));e.position.copy(n).setY(n.y+.4),e.scale.setScalar(1),this.scene.add(e),this.fx.push({obj:e,t:0,life:.45,kind:`boom`,size:t.radius*1.1});let r=new Cs(new ls({map:bv(),color:0xfff1c0,transparent:!0,blending:2,depthWrite:!1}));r.position.copy(e.position),this.scene.add(r),this.fx.push({obj:r,t:0,life:.2,kind:`boom`,size:t.radius*.6});for(let e=0;e<10;e++){let e=new Cs(new ls({map:wv(),color:5591114,transparent:!0,opacity:0,depthWrite:!1})),r=Math.random()*Math.PI*2,i=Math.random()*t.radius*.4;e.userData.to=new U(n.x+Math.cos(r)*i,.4+Math.random()*2,n.z+Math.sin(r)*i),e.userData.size=1.6+Math.random()*1.6,e.userData.rot=Math.random()-.5,e.position.copy(n),e.scale.setScalar(.4),this.scene.add(e),this.fx.push({obj:e,t:0,life:2.2+Math.random(),kind:`smoke`,from:n.clone(),fast:!0})}for(let e=0;e<14;e++){let t=new G(new vl(.05,.05,.05),new rc({color:e%2?0xffb347:3814960,transparent:!0}));t.position.copy(n).setY(n.y+.2),this.scene.add(t);let r=new U((Math.random()-.5)*14,3+Math.random()*8,(Math.random()-.5)*14);this.fx.push({obj:t,t:0,life:1.2,kind:`shard`,vel:r,spin:new U(Math.random()*10,Math.random()*10,0)})}this.flashLight.position.copy(n).setY(n.y+1),this.flashLight.intensity=60,this.flashT=.15;let i=Math.hypot(this.me.x-n.x,this.me.z-n.z);this.me.alive&&i<20&&(this.shake=Math.max(this.shake||0,1.6*(1-i/20)))}if(!e.owner)return;let r=this.ents.get(e.by);if(r){for(let i of this.ents.values()){if(!i.alive)continue;let a=Math.hypot(i.x-n.x,i.y+.9-n.y,i.z-n.z);if(a>t.radius||!(this.map.phys.lineOfSight(n.x,n.y+.25,n.z,i.x,i.y+1,i.z)||this.map.phys.lineOfSight(n.x,n.y+.25,n.z,i.x,i.y+1.6,i.z)))continue;let o=t.dmg*(1-a/t.radius)**.7*(i===r?.6:1);o>3&&this.dealHit(r,i,o,!1,e.k)}for(let e of this.map.windows){if(e.broken)continue;let r=(e.x0+e.x1)/2,i=(e.y0+e.y1)/2,a=(e.z0+e.z1)/2;Math.hypot(r-n.x,i-n.y,a-n.z)<t.radius*.9&&this.breakWindow(e.id,!1,new U(r-n.x,0,a-n.z).normalize())}if(t.dmg>0)for(let e of this.map.doors)!e.open&&e.barr>0&&Math.hypot(e.x-n.x,e.z-n.z)<t.radius&&this.hitDoor(e.id,t.dmg*2)}}nearestDoor(e,t=1.7){let n=null,r=t*t;for(let t of this.map.doors){let i=(t.x-e.x)**2+(t.z-e.z)**2;i<r&&(r=i,n=t)}return n}requestDoor(e,t,n){n===`toggle`&&t.barr>0?e===this.me&&this.hud.centerMsg(`Porte barricadée : casse les planches pour passer`,1400):n===`barr`&&t.barr>=(this.zm?99:.001)||(n===`barr`&&t.open?e===this.me&&this.hud.centerMsg(`Ferme la porte (E) avant de la barricader`,1400):performance.now()-(t.reqT||0)<350||(t.reqT=performance.now(),this.isHost?this.hostDoor(e.id,t.id,n):this.net.send({t:`door`,id:t.id,a:n})))}hostDoor(e,t,n){let r=this.ents.get(e),i=this.map.doors[t];if(!(!r||!i||!r.alive||(i.x-r.x)**2+(i.z-r.z)**2>2.6*2.6)){if(n===`toggle`){if(i.barr>0||i.open&&[...this.ents.values()].some(e=>e.alive&&Math.abs(i.axis===`x`?e.z-i.c:e.x-i.c)<.42&&(i.axis===`x`?e.x:e.z)>i.a-.1&&(i.axis===`x`?e.x:e.z)<i.b+.1))return;this.sendDoor(i.id,!i.open,0,e)}else if(n===`barr`){if(i.open||i.barr>=(this.zm?99:.001))return;if(this.zm){let e=Math.min((3-Math.ceil(i.barr/34))*10,300-(r.barrPts||0));e>0&&(r.barrPts=(r.barrPts||0)+e,this.zAddPts(r,e))}this.sendDoor(i.id,!1,100,e)}}}sendDoor(e,t,n,r){let i={t:`door`,id:e,o:t,b:Math.round(n),by:r};this.broadcast(i),this.setDoor(e,t,n,r)}hitDoor(e,t){this.isHost?this.doorDamage(e,t):this.net.send({t:`ddmg`,id:e,dmg:Math.round(t)})}doorDamage(e,t){let n=this.map.doors[e];if(!n||n.open||n.barr<=0||!(t>0))return;let r=Math.max(0,n.barr-Math.min(t,120));Math.ceil(r/34)!==Math.ceil(n.barr/34)||r<=0?this.sendDoor(e,!1,r,null):n.barr=r}setDoor(e,t,n,r){let i=this.map.doors[e];if(!i)return;let a=i.open,o=Math.ceil(i.barr/34);i.open=!!t,i.barr=Math.max(0,n||0),a&&!i.open&&(i.closedAt=performance.now()),i.openBox.solid=i.openBox.bullet=i.open,i.closedBox.solid=i.closedBox.bullet=!i.open;let[s,c]=this.panAt(i.x,i.z),l=Math.max(0,1-c/22);a!==i.open&&l>0&&mb(`w`,l*(i.open?.35:.6),s,c/30);let u=Math.ceil(i.barr/34);u!==o&&(u>o?(l>0&&(hb.crate(l*.8,s),setTimeout(()=>this.running&&mb(`w`,l*.6,s,c/30),180)),r===this.myId&&this.hud.toast(`Porte barricadée 🪵`)):l>0&&(mb(`w`,l,s,c/30),hb.crate(l*.5,s)),this.buildPlanks(i,u))}buildPlanks(e,t){if(e.plankG&&=(this.map.doorGroup.remove(e.plankG),null),t<=0)return;let n=new xi;this.plankMat||=new pu({color:0x9a6a3c,roughness:.85}),this.nailMat||=new pu({color:5593696,metalness:.8,roughness:.4});let r=e.b-e.a+.35,i=[.55,1.25,1.85],a=[.22,-.18,.12];for(let o=0;o<t;o++)for(let t of[-1,1]){let s=new G(new vl(r,.18,.04),this.plankMat);s.castShadow=!0;let c=t*.1;e.axis===`x`?(s.position.set((e.a+e.b)/2,i[o],e.c+c),s.rotation.z=a[o]):(s.position.set(e.c+c,i[o],(e.a+e.b)/2),s.rotation.y=Math.PI/2,s.rotation.x=a[o]),n.add(s)}e.plankG=n,this.map.doorGroup.add(n)}updateDoors(e){for(let t of this.map.doors){let n=t.open?t.openAng:0;if(t.ang===n)continue;let r=Math.min(1,e*9);t.ang+=(n-t.ang)*r,Math.abs(n-t.ang)<.01&&(t.ang=n),t.pivot.rotation.y=t.ang}}surfaceAt(e,t){let n=this.map.house;return e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1?this.map.rooms.find(n=>e>=n.x0&&e<=n.x1&&t>=n.z0&&t<=n.z1)?.step||`wood`:e>n.x0-1.6&&e<n.x1+1.6&&t>n.z0-1.6&&t<n.z1+1.6?`concrete`:`grass`}footsteps(e,t){if(this.skipRender)return;let n=e===this.me;if(e.alive&&e.onGround&&e.wasAir&&this.stepSound(e,1.6),e.wasAir=!e.onGround,!e.alive||!e.onGround||e.speed<.8){e.stepAcc=.55;return}let r=.9+e.speed*.15;e.stepAcc=(e.stepAcc??.55)+e.speed*t/r,e.stepAcc>=1&&(--e.stepAcc,this.stepSound(e,e.crouch?.35:e.speed>5?1.25:1),n&&(this.lastStep=performance.now()))}stepSound(e,t){let n=this.surfaceAt(e.x,e.z);if(e===this.me){db(n,.32*t,0);return}let r=this.camera.position,i=e.x-r.x,a=e.z-r.z,o=Math.hypot(i,a);if(o>28)return;let s=this.me.alive?this.me.yaw:this.specYaw??this.me.yaw,c=Math.cos(s),l=-Math.sin(s),u=o>.5?(i*c+a*l)/o*.8:0;db(n,.42*t*(1-o/28)**1.6,u),o<16&&!e.crouch&&this.soundDir(e,`step`,16)}soundDir(e,t,n){let r=this.me;if(!r?.alive||this.skipRender||!this.isFoe(r,e))return;let i=e.x-r.x,a=e.z-r.z,o=Math.hypot(i,a);if(o>n||o<1.2)return;let s=performance.now();if(t===`step`&&s-(e.sndT||0)<450)return;e.sndT=s;let c=Math.cos(r.yaw),l=-Math.sin(r.yaw),u=-Math.sin(r.yaw),d=-Math.cos(r.yaw);this.hud.sound(Math.atan2(i*c+a*l,i*u+a*d),t,1-o/n)}updateFx(e){for(let t=this.fx.length-1;t>=0;t--){let n=this.fx[t];n.t+=e;let r=n.t/n.life;if(r>=1)n.obj.parent&&n.obj.parent.remove(n.obj),n.obj.geometry?.dispose?.(),n.obj.material?.dispose?.(),this.fx.splice(t,1);else if(n.kind===`shard`)n.vel.y-=14*e,n.obj.position.addScaledVector(n.vel,e),n.obj.position.y<.06&&(n.obj.position.y=.06,n.vel.multiplyScalar(.35),n.vel.y=Math.abs(n.vel.y)*.3,n.spin.multiplyScalar(.3)),n.obj.rotation.x+=n.spin.x*e,n.obj.rotation.y+=n.spin.y*e,n.obj.rotation.z+=n.spin.z*e,n.obj.material.opacity=r>.7?(1-r)/.3*.85:.85;else if(n.kind===`boom`)n.obj.scale.setScalar(n.size*(.3+.7*Math.sqrt(r))),n.obj.material.opacity=1-r;else if(n.kind===`smoke`){let t=n.obj.userData,r=1-(1-Math.min(1,n.t/(n.fast?.6:2.2)))**3;n.obj.position.lerpVectors(n.from,t.to,r),n.obj.position.y+=n.t*(n.fast?.5:.04),n.obj.scale.setScalar(.4+t.size*r),n.obj.material.rotation+=t.rot*e;let i=Math.min(1,n.t/.4),a=Math.min(1,(n.life-n.t)/(n.fast?1.5:3));n.obj.material.opacity=(n.fast?.55:.92)*i*a}else n.obj.material.opacity=(1-r)*(n.kind===`puff`?.8:1),n.kind===`puff`&&n.obj.scale.multiplyScalar(1+e*3)}this.flashT>0&&(this.flashT-=e,this.flashT<=0&&(this.flashLight.intensity=0))}setupSkyNight(e,t){let n=new Float32Array(2700);for(let e=0;e<900;e++){let t=Math.random(),r=Math.random()*.9+.1,i=t*Math.PI*2,a=r,o=Math.sqrt(1-a*a);n.set([Math.cos(i)*o*900,a*900,Math.sin(i)*o*900],e*3)}let r=new To;r.setAttribute(`position`,new lo(n,3)),this.stars=new dl(r,new ol({color:0xffffff,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.stars.renderOrder=-1,this.stars.frustumCulled=!1,e.add(this.stars),this.moonDir=new U().setFromSphericalCoords(1,Cn.degToRad(48),Cn.degToRad(-140)),this.moon=new Cs(new ls({map:bv(),color:0xdfe8ff,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.moon.scale.setScalar(38),this.moon.position.copy(this.moonDir).multiplyScalar(850),e.add(this.moon),this.torch&&this.camera.remove(this.torch,this.torch.target),this.torch=new Td(0xfff1d6,0,30,.5,.55,1.6),this.torch.position.set(.15,-.1,0),this.torch.target.position.set(0,-.6,-6),this.camera.add(this.torch,this.torch.target),this.span=t}applyTime(e){if(!this.sun)return;let t=(t,n,r)=>e<.5?t+(n-t)*e*2:n+(r-n)*(e-.5)*2,n=(t,n,r,i)=>e<.5?i.setHex(t).lerp(p5.setHex(n),e*2):i.setHex(n).lerp(p5.setHex(r),(e-.5)*2),r=Cn.smoothstep(e,.6,1),i=e<=.5?38-33*e*2:5-17*Math.min(1,(e-.5)/.3),a=m5.setFromSphericalCoords(1,Cn.degToRad(90-i),Cn.degToRad(35));this.sky.material.uniforms.sunPosition.value.copy(a),this.sky.material.uniforms.skyGain.value=t(.32,.34,.6),e>.62&&a.copy(this.moonDir),this.sun.position.copy(a).multiplyScalar(80),n(0xfff0d8,0xff7a3c,0xa9bfff,this.sun.color),this.sun.intensity=e>.62?.45*r:t(2.3,1.8,.5)*(1-Cn.smoothstep(e,.5,.62)),n(0xd8e6ff,0xff9f6e,5926041,this.hemi.color),n(7035461,6045748,2762288,this.hemi.groundColor),this.hemi.intensity=t(.75,.55,.42),n(0xc6d5e2,0xe39468,791846,this.scene.fog.color),this.scene.environmentIntensity=t(.5,.28,.07),this.stars.material.opacity=r,this.moon.material.opacity=r*.95,this.torch.intensity=r*14,this.isNight=r>.5}update(e){if(!this.running)return;e=Math.min(e,.05);let t=this.input;this.state===`countdown`&&(this.countdown-=e,this.hud.centerMsg(this.countdown>.5?`La partie commence dans ${Math.ceil(this.countdown-.5)}…`:`GO !`,600),this.isHost&&this.countdown<=0&&(this.state=`play`,this.broadcast({t:`go`}))),this.tod===`cycle`&&this.state===`play`&&this.dayT<1&&(this.dayT=Math.min(1,this.dayT+e/300),this.applyTime(this.dayT));let n=this.me,r=t.readLook();if(n.alive){let t=this.curStats(n),i=(this.input.aim&&t?.scope?t.zoom:this.input.aim?.7:1)*(this.input.aim?this.input.sensAim:1);n.yaw-=r.dx*i,n.pitch=E1(n.pitch-r.dy*i,-1.25,1.2),this.recoilKick&&=(n.pitch=Math.min(1.2,n.pitch+this.recoilKick),0),this.updateLocal(n,e)}else this.specYaw=(this.specYaw??n.yaw)-r.dx,this.specPitch=E1((this.specPitch??-.3)-r.dy,-1.2,.6),(t.consume(`swap`)||t.consume(`jump`)||t.consume(`slot1`))&&this.nextSpectate(1),(t.consume(`reload`)||t.consume(`slot0`))&&this.nextSpectate(-1);this.state===`play`&&!this.stats.t0&&(this.stats.t0=performance.now());for(let t of this.ents.values())t.spawnProt>0&&(t.spawnProt-=e);if(this.isHost){if(this.state===`play`){for(let t of[...this.ents.values()])t.isBot&&t.alive&&this.updateBot(t,e);if(this.updateZone(e),this.zm&&this.state===`play`&&this.zUpdate(e),this.dm){for(let t of this.ents.values())!t.alive&&t.respawnT>0&&(t.respawnT-=e)<=0&&this.hostRespawn(t);if(this.dmLeft-=e,this.dmLeft<=0){let e=[...this.ents.values()].sort((e,t)=>t.kills-e.kills)[0];this.broadcast({t:`end`,winner:e?.id??null}),this.endGame(e?.id??null)}}}for(let t of this.ents.values())t.isBot||t===n||(t.x+=(t.tx-t.x)*Math.min(1,e*15),t.y+=(t.ty-t.y)*Math.min(1,e*15),t.z+=(t.tz-t.z)*Math.min(1,e*15),t.yaw=e0(t.yaw,t.tyaw,Math.min(1,e*15)));this.mode===`host`&&(this.snapT-=e,this.snapT<=0&&(this.snapT=u5,this.net.broadcast(this.makeSnap())))}else{for(let t of this.ents.values())t!==n&&(t.x+=(t.tx-t.x)*Math.min(1,e*12),t.y+=(t.ty-t.y)*Math.min(1,e*12),t.z+=(t.tz-t.z)*Math.min(1,e*12),t.yaw=e0(t.yaw,t.tyaw,Math.min(1,e*12)));this.sendT-=e,this.sendT<=0&&n.alive&&(this.sendT=d5,this.net.send({t:`st`,x:+n.x.toFixed(2),y:+n.y.toFixed(2),z:+n.z.toFixed(2),yaw:+n.yaw.toFixed(3),pitch:+n.pitch.toFixed(3),c:n.crouch,w:n.weapon,s:+n.speed.toFixed(1),ma:+n.moveAngle.toFixed(2),g:n.onGround,wr:n.wr||0,nd:u3.map(e=>n.inv.nades[e]),inv:n.inv.slots.filter(Boolean).map(e=>[e.key,e.rar||0,e.att?(e.att.sil?`s`:``)+(e.att.scope?`l`:``)+(e.att.mag?`m`:``):``]),...this.zm?{rv:this.myRevive,wp:+!!n.inv.slots[n.inv.cur]?.pap}:{}}))}this.zm&&this.zTick(e);for(let t of this.ents.values())t.char.root.position.set(t.x,t.y,t.z),t.char.root.rotation.y=t.yaw,this.zm&&this.zVisual(t,e),this.footsteps(t,e),this.tickRemoteReload(t,e),t.char.update(e,{speed:t.speed,pitch:t.pitch,crouch:t.crouch,onGround:t.onGround,dead:!t.alive,moveAngle:t.moveAngle,fists:!t.weapon}),t.tag&&(t.tag.visible=t.alive),t===n&&(t.char.root.visible=!n.alive);if(this.vm){let t=n.inv,r=t.slots[t.cur];this.vm.setWeapon(n.weapon,n.wr||0);let i=this.input.aim&&this.curStats(n)?.scope&&this.vm.ads>.85;this.vm.update(e,{aim:this.input.aim,speed:n.speed,onGround:n.onGround,crouch:n.crouch,sprint:this.input.sprint,reload:t.reloadT>0&&r?1-t.reloadT/(t.reloadDur||i3(r.key,r.rar,r.att).reload):-1,yaw:n.yaw,pitch:n.pitch,visible:n.alive&&!i})}let i=performance.now()/1e3;Cy.value=i;for(let e of this.items.values()){let t=e.mesh.userData.spin;t&&(t.rotation.y=i*1.5,t.position.y=Math.sin(i*2+e.id)*.05);let n=e.mesh.userData.glow;n&&(n[0].material.opacity=.35+Math.sin(i*3+e.id)*.15,n[1].material.opacity=.07+Math.sin(i*3+e.id)*.03)}if(this.openCrates)for(let t=this.openCrates.length-1;t>=0;t--){let n=this.openCrates[t];n.t=Math.min(1,n.t+e*2.2);let r=1-(1-n.t)**3;n.mesh.userData.lid.rotation.x=1.95*r-Math.sin(n.t*Math.PI)*.12,n.t>=1&&this.openCrates.splice(t,1)}let a=this.zone;this.zoneMesh.position.x=a.cx,this.zoneMesh.position.z=a.cz,this.zoneMesh.scale.set(a.r,1,a.r),this.zoneMesh.material.opacity=.14+Math.sin(i*3)*.04,this.updateNades(e),this.updateFx(e),this.updateDoors(e),this.updateCamera(e),this.hud.update(this,e),this.skipRender||(this.composer?this.composer.render(e):this.renderer.render(this.scene,this.camera))}updateLocal(e,t){let n=this.input,r=e.inv;r.fireCd=Math.max(0,r.fireCd-t);let i=this.state===`play`;n.consume(`crouch`)&&!e.down&&(e.crouch=!e.crouch),e.down&&(e.crouch=!0),n.consume(`swap`)&&this.swapWeapon(e,1-r.cur),n.consume(`slot0`)&&this.swapWeapon(e,0),n.consume(`slot1`)&&this.swapWeapon(e,1),n.consume(`reload`)&&this.startReload(e),this.tickReload(e,t);let a=n.move.x,o=n.move.y;(!i||this.myRevive)&&(o=a=0);let s=Math.hypot(a,o),c=e.crouch?2.4:n.aim?3.2:n.sprint&&o>.3&&!n.fire?6.6:5;this.zm&&(e.down?c=.6:_x(e,`sprint`)&&(c*=1.18));let l=-Math.sin(e.yaw),u=-Math.cos(e.yaw),d=Math.cos(e.yaw),f=-Math.sin(e.yaw),p=(l*o+d*a)*c,m=(u*o+f*a)*c;n.consume(`jump`)&&e.onGround&&i&&!e.down&&(e.vy=7.2,e.onGround=!1,e.crouch&&=!1);let h=e.x,g=e.z;this.map.phys.move(e,p*t,m*t,t),e.speed=Math.hypot(e.x-h,e.z-g)/t,e.moveAngle=s>.1?Math.atan2(a,o):0;let _=r.slots[r.cur],v=_?i3(_.key,_.rar,_.att):h4;this.autoLock=n.autoFire&&i&&e.alive?this.enemyUnderCrosshair(e,v):null;let y=!!this.autoLock&&r.reloadT<=0;if((n.fire||y)&&i){let t=r.slots[r.cur];if((t?i3(t.key,t.rar,t.att):h4).auto||!this.fireLatch||y){let t=new U;this.camera.getWorldDirection(t);let n=this.camera.position.distanceTo(m5.set(e.x,e.y+f5,e.z));this.fire(e,this.camera.position,t,n*.8)}this.fireLatch=n.fire}else this.fireLatch=!1;if(n.consume(`nadeSel`)&&this.cycleNade(e),n.consume(`nade`)&&i&&this.playerThrow(e),r.nadeCd=Math.max(0,r.nadeCd-t),this.zm){let t=null;if(!e.down)for(let n of this.ents.values())n!==e&&!n.isZ&&n.alive&&n.down&&(n.x-e.x)**2+(n.z-e.z)**2<1.6*1.6&&(t=n);if(this.nearDown=t,this.myRevive){let t=this.ents.get(this.myRevive);(!t||!t.down||!t.alive||e.down||(t.x-e.x)**2+(t.z-e.z)**2>4.41||n.fire)&&(this.myRevive=null)}t&&i&&n.consume(`pick`)&&(this.myRevive=this.myRevive===t.id?null:t.id);let r=null,a=3.61;if(!e.down&&!t)for(let t of this.items.values()){if(t.kind!==`zst`)continue;let n=(t.x-e.x)**2+(t.z-e.z)**2;n<a&&(a=n,r=t)}this.nearItem=r,r&&i&&n.consume(`pick`)&&this.requestPickup(e,r);let o=i&&!e.down&&!t?this.nearestDoor(e):null;this.nearDoor=r?null:o,n.consume(`pick`)&&this.nearDoor&&this.requestDoor(e,this.nearDoor,`toggle`),n.consume(`barr`)&&o&&this.requestDoor(e,o,`barr`);return}let b=this.nearestItem(e);if(this.nearItem=b,b&&i){let t=r.slots.some(e=>!e);((b.kind===`crate`&&(t||r.slots.every(e=>!e||m4[e.key].type===`pistol`))||b.kind===`weapon`&&t&&!r.slots.some(e=>e&&e.key===b.weapon)||b.kind===`nade`&&r.nades[b.nade]<l3[b.nade].max||b.kind===`ammo`&&r.slots.some(e=>e&&!m4[e.key].melee)||i4[b.kind]&&e.hp<100||b.kind===`armor`&&(b.ap??r4[b.rar||0])>(e.ar||0)||b.kind===`att`&&this.attSlot(e,b.att)>=0)&&(b.x-e.x)**2+(b.z-e.z)**2<(b.kind===`crate`?1.5625:1.1)||n.consume(`pick`))&&this.requestPickup(e,b)}let x=i?this.nearestDoor(e):null;this.nearDoor=b?null:x,n.consume(`pick`)&&this.nearDoor&&this.requestDoor(e,this.nearDoor,`toggle`),n.consume(`barr`)&&x&&this.requestDoor(e,x,`barr`)}swapWeapon(e,t){t!==e.inv.cur&&(e.inv.cur=t,e.inv.reloadT=0,e.cycleT=0,e.inv.fireCd=Math.max(e.inv.fireCd,.25),this.syncWeaponVisual(e))}nextSpectate(e=1){let t=[...this.ents.values()].filter(e=>e.alive&&e!==this.me&&!e.isZ);if(this.teamMode){let e=t.filter(e=>e.team===this.me.team);e.length&&(t=e)}if(!t.length)return;let n=t.findIndex(e=>e.id===this.spectate);this.spectate=t[((n<0?e>0?-1:0:n)+e+t.length)%t.length].id}updateCamera(e){let t=this.me,n=t,r=t.yaw,i=t.pitch;if(!t.alive){let e=this.ents.get(this.spectate);e&&e.alive?n=e:this.state===`play`&&this.nextSpectate(),r=this.specYaw??t.yaw,i=this.specPitch??-.3}let a=this.curStats(t),o=this.input.aim&&t.alive&&!!a?.scope,s=this.input.aim&&t.alive,c=o?a.fov:s?55:72;if(this.camera.fov+=(c-this.camera.fov)*Math.min(1,e*14),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),t.alive){this.eyeH+=((t.down?.72:t.crouch?1.12:f5)-this.eyeH)*Math.min(1,e*12),this.camera.position.set(t.x,t.y+this.eyeH,t.z),this.camera.rotation.set(i,r,0,`YXZ`),this.shake>0&&(this.camera.rotation.x+=(Math.random()-.5)*this.shake*.05,this.camera.rotation.y+=(Math.random()-.5)*this.shake*.05,this.shake=Math.max(0,this.shake-e*1.5));return}let l=m5.set(n.x,n.y+(n.crouch?1.15:f5),n.z),u=o?0:s?1.5:t.alive?2.6:4,d=o?0:.55,f=Math.cos(i),p=Math.sin(i),m=new U(Math.sin(r)*f,-p,Math.cos(r)*f),h=new U(Math.cos(r),0,-Math.sin(r)),g=l.clone().addScaledVector(h,d);o&&(g.y+=.05);let _=u;if(_>0){let e=this.map.phys.raycast(l.x,l.y,l.z,h.x||1e-6,1e-6,h.z||1e-6,d+.2);e.dist<d+.2&&g.copy(l).addScaledVector(h,Math.max(0,e.dist-.25));let t=this.map.phys.raycast(g.x,g.y,g.z,m.x||1e-6,m.y||1e-6,m.z||1e-6,u+.3);_=Math.max(.3,Math.min(u,t.dist-.3))}this.camDist+=(_-this.camDist)*Math.min(1,e*(_<this.camDist?30:6)),this.camera.position.copy(g).addScaledVector(m,this.camDist);let v=this.camera.position.clone().addScaledVector(m,-10);this.camera.lookAt(v),this.shake>0&&(this.camera.rotation.x+=(Math.random()-.5)*this.shake*.08,this.camera.rotation.y+=(Math.random()-.5)*this.shake*.08,this.shake=Math.max(0,this.shake-e*1.5))}updateZone(e){let t=this.zone;if(this.dm){this.healTick(e),t.left=Math.max(0,this.dmLeft),t.shrinking=!1;return}if(this.zm){this.healTick(e),t.left=0,t.shrinking=!1;return}let n=t.phases[t.phase];if(t.t+=e,n){let[e,r,i]=n;if(!t.to){let e=t.startR*i,n=(t.phase+1)/t.phases.length;t.to={cx:t.from.cx+(t.final.x-t.from.cx)*n,cz:t.from.cz+(t.final.z-t.from.cz)*n,r:e}}if(t.t<e)t.shrinking=!1,t.left=e-t.t;else if(t.t<e+r){t.shrinking=!0,t.left=e+r-t.t;let n=(t.t-e)/r;t.cx=t.from.cx+(t.to.cx-t.from.cx)*n,t.cz=t.from.cz+(t.to.cz-t.from.cz)*n,t.r=t.from.r+(t.to.r-t.from.r)*n}else t.cx=t.to.cx,t.cz=t.to.cz,t.r=t.to.r,t.from={...t.to},t.to=null,t.phase++,t.t=0}else t.shrinking=!1,t.left=0;this.healTick(e),this.zoneDamage(e)}healTick(e){for(let t of this.ents.values()){if(!(t.healT>0))continue;if(!t.alive){t.healT=0;continue}let n=Math.min(e,t.healT);t.healT-=n,t.hp=Math.min(100,t.hp+t.healRate*n)}}zoneDamage(e){let t=this.zone,n=[2,4,7,10,15][Math.min(4,t.phase)];if(this.zoneTick=(this.zoneTick||0)-e,this.zoneTick<=0){this.zoneTick=.5;for(let e of this.ents.values())e.alive&&Math.hypot(e.x-t.cx,e.z-t.cz)>t.r&&this.applyDamage(e.id,e.id,n*.5,!1,`zone`)}}updateBot(e,t){if(e.isZ)return this.updateZombie(e,t);if(e.down){e.speed=0,e.crouch=!0;return}let n=e.brain,r=e.inv;r.fireCd=Math.max(0,r.fireCd-t);let i=this.map.doors.length?this.nearestDoor(e,1.25):null;i&&!i.open&&(i.barr>0?(e.barrT=(e.barrT||0)-t,e.barrT<=0&&(e.barrT=.7,e.char.recoil=1,this.doorDamage(i.id,18))):performance.now()-(i.closedAt||0)>1500&&this.hostDoor(e.id,i.id,`toggle`)),this.tickReload(e,t);let a=r.slots[r.cur],o=!!a;if(o&&a.mag===0&&a.reserve===0){let t=r.slots[1-r.cur];t&&(t.mag>0||t.reserve>0)&&this.swapWeapon(e,1-r.cur)}if(n.scanT-=t,n.scanT<=0){n.scanT=.25;let t=null,r=this.botD.sight;for(let i of this.ents.values()){if(i===e||!i.alive||!this.isFoe(e,i))continue;let a=Math.hypot(i.x-e.x,i.z-e.z);if(a>=r)continue;let o=Math.abs(t0(e.yaw,Math.atan2(-(i.x-e.x),-(i.z-e.z))));a>5&&o>1.4&&n.target!==i.id||this.map.phys.lineOfSight(e.x,e.y+f5,e.z,i.x,i.y+1.2,i.z)&&(this.smokeBlocks(e.x,e.z,i.x,i.z)||(t=i,r=a))}t?(n.target!==t.id&&(n.reactT=this.botD.react+Math.random()*this.botD.reactR,n.aimErr=this.botD.aim),n.target=t.id,n.seeT=0):(n.seeT+=.25,n.seeT>2.5&&(n.target=null))}let s=n.target?this.ents.get(n.target):null,c=s&&s.alive&&n.seeT===0;s&&!s.alive&&(n.target=null);let l=this.zone,u=Math.hypot(e.x-l.cx,e.z-l.cz),d=this.zm?this.zBotGoal(e,n):null,f=null,p=0,m=!o||a.mag===0&&a.reserve===0;if(u>l.r-2||l.to&&Math.hypot(e.x-l.to.cx,e.z-l.to.cz)>l.to.r-1&&l.left<12){let e=l.to&&l.left<12?l.to:l;d={x:e.cx,z:e.cz}}if(c){let i=Math.hypot(s.x-e.x,s.z-e.z);if(f=s,n.reactT-=t,m)i<1.7&&n.reactT<=0?this.fire(e,null,null):!d&&i<6&&!this.zm&&(d={x:s.x,z:s.z});else{let o=i3(a.key,a.rar,a.att),c=o.melee?1:o.pellets>1?4:o.scope?18:9;if(!d&&i>c*1.6&&!this.zm&&(d={x:s.x,z:s.z}),this.zm&&i<3.2&&!n.revive&&(d={x:e.x-(s.x-e.x)/i*3,z:e.z-(s.z-e.z)/i*3}),n.strafeT-=t,n.strafeT<=0&&(n.strafeT=.6+Math.random()*1.2,n.strafe=Math.random()<.5?-1:1,Math.random()<.15&&(e.crouch=!e.crouch)),p=n.strafe,n.nadeCd-=t,n.nadeCd<=0&&n.reactT<=0&&i>6&&i<22){n.nadeCd=7+Math.random()*9;let t=r.nades.frag?`frag`:r.nades.impact?`impact`:null;t&&Math.random()<this.botD.nade&&this.botThrow(e,t,s.x+(Math.random()-.5)*1.5,s.z+(Math.random()-.5)*1.5)}if(n.smokeCd-=t,e.hp<40&&r.nades.smoke&&n.smokeCd<=0&&(n.smokeCd=12,this.botThrow(e,`smoke`,e.x+(s.x-e.x)*.25,e.z+(s.z-e.z)*.25)),n.reactT<=0){if(a.mag===0)this.startReload(e);else{let a=new U(e.x,e.y+(e.crouch?1.15:f5),e.z),c=s.y+(s.crouch?.8:1.15),l=new U(s.x-a.x,c-a.y,s.z-a.z).normalize(),u=Math.abs(t0(e.yaw,Math.atan2(-l.x,-l.z)));n.aimErr=Math.max(this.botD.aimMin,n.aimErr-t*this.botD.aimGain);let d=n.aimErr+(i>20?.01:0);if(l.x+=(Math.random()-.5)*2*d,l.y+=(Math.random()-.5)*d,l.z+=(Math.random()-.5)*2*d,l.normalize(),u<.25&&i<o.range){let t=o.auto?0:Math.random()*.25;(!n.burstT||n.burstT<=0)&&(this.fire(e,a,l,.4)&&t&&(r.fireCd+=t),o.auto&&Math.random()<.08&&(n.burstT=.3+Math.random()*.4))}}}n.burstT>0&&(n.burstT-=t)}}else s&&n.lastSeen&&!this.zm&&(d||=n.lastSeen);if(c&&(n.lastSeen={x:s.x,z:s.z}),!d&&!this.zm){let t=null,n=m?40:14;for(let i of this.items.values()){let s=r.slots.some(e=>!e)?0:Math.min(...r.slots.map(e=>a3(e.key,e.rar)));if(!(i.kind===`crate`&&(m||r.slots.some(e=>!e)||s<a3(`rifle`,1))||i.kind===`weapon`&&(m||r.slots.some(e=>!e)&&!r.slots.some(e=>e&&e.key===i.weapon&&(e.rar||0)>=(i.rar||0))||a3(i.weapon,i.rar||0)>s*1.25)||i4[i.kind]&&e.hp<(i.kind===`bandage`?85:70)||i.kind===`armor`&&(i.ap??r4[i.rar||0])>(e.ar||0)||i.kind===`ammo`&&o&&!m4[a.key].melee&&a.reserve<i3(a.key,a.rar,a.att).mag||i.kind===`nade`&&r.nades[i.nade]<2||i.kind===`att`&&this.attSlot(e,i.att)>=0))continue;let c=Math.hypot((i.ax??i.x)-e.x,(i.az??i.z)-e.z);c<n&&Math.hypot(i.x-l.cx,i.z-l.cz)<l.r&&(n=c,t=i)}if(t){d={x:t.ax??t.x,z:t.az??t.z,item:t.id};let r=Math.hypot(t.x-e.x,t.z-e.z);(n<1||t.kind===`crate`&&r<1.6)&&this.hostPickup(e.id,t.id)}}if(!d&&!this.zm){if(!n.goal||Math.hypot(n.goal.x-e.x,n.goal.z-e.z)<1.5||n.goalT<=0){for(let e=0;e<10;e++){let e=this.map.randomFreePoint();if(Math.hypot(e.x-l.cx,e.z-l.cz)<l.r*.8){n.goal=e;break}}n.goalT=12}n.goalT-=t,d=n.goal}let h=0,g=0;if(d){n.pathT-=t;let r=Math.round(d.x)+`,`+Math.round(d.z);if((!n.path||n.pathT<=0||n.pathKey!==r)&&(n.path=this.map.nav.findPath(e.x,e.z,d.x,d.z,2e4),n.pathT=1.2+Math.random()*.5,n.pathKey=r),n.path&&n.path.length){let t=n.path[0],r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i);a<.45?n.path.shift():(h=r/a,g=i/a)}else{let t=d.x-e.x,r=d.z-e.z,i=Math.hypot(t,r)||1;(!n.path||d.item&&i>.3)&&(h=t/i,g=r/i)}}if(f){let n=Math.atan2(-(f.x-e.x),-(f.z-e.z));e.yaw=e0(e.yaw,n,Math.min(1,t*7));let r=e.y+f5,i=f.y+1.15,a=Math.atan2(i-r,Math.hypot(f.x-e.x,f.z-e.z));if(e.pitch+=(a-e.pitch)*Math.min(1,t*6),p){let t=Math.cos(e.yaw),n=-Math.sin(e.yaw);h=h*.6+t*p*.7,g=g*.6+n*p*.7}}else(h||g)&&(e.yaw=e0(e.yaw,Math.atan2(-h,-g),Math.min(1,t*8)),e.pitch*=.9,e.crouch&&Math.random()<.02&&(e.crouch=!1));let _=Math.hypot(h,g);_>1&&(h/=_,g/=_);let v=e.crouch?2.3:c?3.6:4.8,y=e.x,b=e.z;this.map.phys.move(e,h*v*t,g*v*t,t),e.speed=Math.hypot(e.x-y,e.z-b)/t,e.moveAngle=_>.1?t0(e.yaw,Math.atan2(-h,-g))*-1:0,n.stuckT+=t,n.stuckT>1.5&&(Math.hypot(e.x-n.lx,e.z-n.lz)<.4&&_>.1&&(n.path=null,n.goal=null,e.onGround&&Math.random()<.5&&(e.vy=6.5)),n.stuckT=0,n.lx=e.x,n.lz=e.z)}};Object.assign(y5.prototype,a5);var X=e=>document.getElementById(e),b5=class{constructor(){this.el=X(`hud`),this.t=0,this.mm=X(`minimap`),this.mctx=this.mm.getContext(`2d`);let e=e=>t=>{t.preventDefault(),t.stopPropagation(),this.game?.nextSpectate(e)};X(`specPrev`).addEventListener(`pointerdown`,e(-1)),X(`specNext`).addEventListener(`pointerdown`,e(1))}reset(e){this.el.classList.remove(`hidden`),X(`feed`).innerHTML=``,X(`center-msg`).textContent=``,X(`scope`).classList.remove(`on`),this.el.classList.remove(`scoped`),this.lastSlots=``;let t=!!e?.zm;X(`zHud`).classList.toggle(`hidden`,!t),document.body.classList.toggle(`zmode`,t),X(`aliveCount`).parentElement.style.display=t?`none`:``,X(`zPts`).innerHTML=``,this.zRows=null,this.zLastPts=null,this.zSig=``}zWavePulse(){let e=X(`zWave`);e.classList.remove(`pulse`),e.offsetWidth,e.classList.add(`pulse`)}zFlash(){let e=X(`zFlash`);e.style.transition=`none`,e.style.opacity=`0.9`,requestAnimationFrame(()=>{e.style.transition=`opacity 1.4s`,e.style.opacity=`0`})}zUpdate(e){let t=e.me,n=e.zw,r=X(`zWave`),i=n.wave>0?String(n.wave):``;r.textContent!==i&&(r.textContent=i),r.classList.toggle(`brk`,n.breakT>0);let a=[...e.ents.values()].filter(e=>!e.isZ).sort((e,n)=>(n===t)-(e===t)||(n.pts||0)-(e.pts||0)),o=X(`zPts`),s=a.map(e=>e.id).join();if(s!==this.zSig){this.zSig=s,o.innerHTML=``,this.zRows={};for(let e of a){let n=document.createElement(`div`);n.style.borderLeftColor=`#`+(e.color>>>0).toString(16).padStart(6,`0`),n.innerHTML=`<span></span><b></b>`,n.firstChild.textContent=e===t?`Toi`:e.name,o.appendChild(n),this.zRows[e.id]=n}}for(let e of a){let n=this.zRows[e.id];if(!n)continue;n.className=(e===t?`me `:``)+(e.alive?e.down?`down`:``:`dead`);let r=Math.round(e.pts||0);if(n.lastChild.textContent!==String(r)&&(n.lastChild.textContent=r),e===t){if(this.zLastPts!=null&&r>this.zLastPts){let e=document.createElement(`span`);e.className=`pop`,e.textContent=`+`+(r-this.zLastPts),n.appendChild(e),setTimeout(()=>e.remove(),1e3)}this.zLastPts=r}}let c=t.perks||``;c!==this.zPerkSig&&(this.zPerkSig=c,X(`zPerks`).innerHTML=lx.filter(e=>_x(t,e)).map(e=>`<i title="${cx[e].name}" style="border-color:${cx[e].css}">${cx[e].icon}</i>`).join(``));let l=[];n.instaT>0&&l.push(`<span style="color:#ff6b6b">${mx.insta.icon} ${Math.ceil(n.instaT)}</span>`),n.x2T>0&&l.push(`<span style="color:#ffd34d">×2 ${Math.ceil(n.x2T)}</span>`);let u=l.join(``);u!==this.zPowSig&&(this.zPowSig=u,X(`zPow`).innerHTML=u),X(`zDown`).classList.toggle(`hidden`,!(t.alive&&t.down)),t.alive&&t.down&&(X(`zDownT`).textContent=t.revP>0?`Un allié te réanime…`:e.zSolo()?`Second souffle te relève…`:`Tu succombes dans ${Math.ceil(t.bleedT||0)} s · un allié peut te réanimer`);let d=e.myRevive?e.ents.get(e.myRevive):t.down&&t.revP>0?t:null;if(X(`zRev`).classList.toggle(`hidden`,!d),d){X(`zRevName`).textContent=d===t?`Réanimation…`:`Réanimation de ${d.name}…`;let n=e.isHost?100*(d.revT||0)/4:d.revP||0;X(`zRevBar`).style.width=Math.min(100,n)+`%`}}hide(){this.el.classList.add(`hidden`)}buildMinimap(e){let t=e.bounds,n=t.maxX-t.minX,r=t.maxZ-t.minZ,i=300/Math.max(n,r),a=document.createElement(`canvas`);a.width=300,a.height=300;let o=a.getContext(`2d`),s=(300-n*i)/2,c=(300-r*i)/2;o.fillStyle=`#2f5a25`,o.fillRect(s,c,n*i,r*i);let l=e.house;o.fillStyle=`#8a7a63`,o.fillRect(s+(l.x0-t.minX)*i,c+(l.z0-t.minZ)*i,(l.x1-l.x0)*i,(l.z1-l.z0)*i),o.fillStyle=`#e8e2d0`;for(let n of e.wallsForMinimap)o.fillRect(s+(n.minX-t.minX)*i,c+(n.minZ-t.minZ)*i,Math.max(1,(n.maxX-n.minX)*i),Math.max(1,(n.maxZ-n.minZ)*i));this.mmBase=a,this.mmTf={s:i,ox:s,oz:c,minX:t.minX,minZ:t.minZ,size:300}}w2m(e,t){let n=this.mmTf;return[(n.ox+(e-n.minX)*n.s)/n.size*this.mm.width,(n.oz+(t-n.minZ)*n.s)/n.size*this.mm.height]}update(e,t){this.t-=t;let n=e.me,r=e.input.aim&&n.alive&&!!e.curStats(n)?.scope;if(X(`scope`).classList.toggle(`on`,r),X(`autoTag`).classList.toggle(`on`,e.input.autoFire&&n.alive),X(`crosshair`).classList.toggle(`locked`,!!e.autoLock),this.el.classList.toggle(`scoped`,r),this.t>0)return;this.t=.1;let i=Math.max(0,Math.round(n.hp)),a=n.maxHp||100;X(`hpBar`).style.width=Math.min(100,100*i/a)+`%`,X(`hpBar`).classList.toggle(`low`,i<.35*a),X(`hpText`).textContent=n.down?`À TERRE`:n.alive?i+` PV`:e.zm?`Mort`:`Éliminé`;let o=n.alive?Math.max(0,Math.round(n.ar||0)):0;X(`arWrap`).classList.toggle(`on`,o>0),X(`arBar`).style.width=o+`%`,X(`arText`).textContent=o+` armure`;let s=n.inv,c=s.slots.map(e=>e?e.key+JSON.stringify(e.att||``):``).join()+s.cur;if(c!==this.lastSlots){this.lastSlots=c;for(let e=0;e<2;e++){let t=s.slots[e],n=X(`slot`+e);n.textContent=t?m4[t.key].name+(t.att?` `+e3.filter(e=>t.att[e]).map(e=>E4[e].icon).join(``):``):`Vide`,n.style.color=t?t4[t.rar||0].css:`#888`,n.style.boxShadow=t?`inset 0 -4px 0 `+t4[t.rar||0].css:``,n.classList.toggle(`on`,e===s.cur)}}let l=s.slots[s.cur],u=l&&m4[l.key].melee;X(`ammoMag`).textContent=l?u?`∞`:s.reloadT>0?`…`:l.mag:`👊`,X(`ammoRes`).textContent=l&&!u?`/ `+l.reserve:``;let d=s.nadeSel,f=l3[d],p=s.nades[d],m=u3.reduce((e,t)=>e+s.nades[t],0),h=d+p+`:`+m;if(h!==this.lastNade){this.lastNade=h;let e=X(`nadeBox`);e.classList.toggle(`empty`,m===0),e.style.borderBottomColor=f.css,X(`nadeIcon`).style.color=f.css,X(`nadeCount`).textContent=p,X(`nadeName`).textContent=f.name,X(`tNadeN`).textContent=p,X(`tNade`).classList.toggle(`empty`,p===0),X(`tNade`).style.background=p?`color-mix(in srgb, ${f.css} 55%, transparent)`:``}if(!e.zm){if(e.teamMode){let t=new Set([...e.ents.values()].filter(e=>e.alive).map(e=>e.team)),r=[...e.ents.values()].filter(e=>e.alive&&e.team===n.team).length;X(`aliveCount`).textContent=`${e.aliveCount()} · ${t.size} équipes · toi+${Math.max(0,r-+!!n.alive)}`}else X(`aliveCount`).textContent=e.aliveCount()}X(`killCount`).textContent=e.kills,this.game=e;let g=!n.alive&&e.state===`play`&&e.ents.get(e.spectate);X(`specBar`).classList.toggle(`hidden`,!g),g&&(X(`specName`).textContent=g.name+(e.teamMode&&g.team===n.team?` 🤝`:``));let _=e.zone,v=Math.hypot(n.x-_.cx,n.z-_.cz)>_.r,y=X(`zoneInfo`),b=Math.ceil(_.left||0);if(e.zm){let t=e.zw;y.textContent=e.state===`countdown`||!t.wave?`⏳ Préparez-vous…`:t.breakT>0?`☕ Manche ${t.wave+1} dans ${Math.ceil(t.breakT)} s`:`🧟 ${t.left} zombie${t.left>1?`s`:``} restant${t.left>1?`s`:``}`,y.classList.remove(`danger`),this.zUpdate(e)}else if(e.dm){let t=[...e.ents.values()].reduce((e,t)=>(t.kills||0)>(e?.kills||0)?t:e,null);y.textContent=e.state===`countdown`?`⏳ Préparation`:`⏱ ${Math.floor(b/60)}:${String(b%60).padStart(2,`0`)}${t&&t.kills?` · 👑 `+t.name+` `+t.kills:``}`,y.classList.remove(`danger`)}else y.textContent=e.state===`countdown`?`⏳ Préparation`:v&&n.alive?`☠ HORS DE LA ZONE !`:_.shrinking?`🟣 La zone rétrécit ${b}s`:b>0?`🟣 Zone dans ${b}s`:`🟣 Zone finale`;e.zm||y.classList.toggle(`danger`,v&&n.alive);let x=e.nearItem,S=X(`pickupHint`),C=X(`tPick`);if(e.zm&&e.nearDown&&n.alive){let t=e.nearDown,n=e.myRevive===t.id;S.style.display=e.input.touch?`none`:`block`,S.textContent=n?`Réanimation de ${t.name}… reste près de lui (E pour arrêter)`:`[E] Réanimer ${t.name}`,C.textContent=n?`RÉANIMATION…`:`RÉANIMER `+t.name.toUpperCase(),C.classList.add(`show`)}else if(x&&n.alive&&x.kind===`zst`){let t=px(x.st,e.zSolo()),r=t.key&&n.inv.slots.some(e=>e&&e.key===t.key),i=t.perk&&_x(n,t.perk),a=r?t.ammo:t.cost,o=n.pts||0,s=r?`Munitions ${t.name}`:`${t.icon} ${t.name}${t.desc?` (`+t.desc+`)`:``}`;S.style.display=e.input.touch?`none`:`block`,S.innerHTML=i?`${t.icon} ${t.name} : déjà acheté ✓`:`[E] ${s} — <b style="color:${o>=a?`#9fe3a6`:`#ff8080`}">${a} pts</b>`,C.textContent=i?`DÉJÀ ACHETÉ`:`ACHETER ${a}`,C.classList.add(`show`)}else if(x&&n.alive){let t=x.kind===`crate`,n=t?`Caisse d'armes`:x.kind===`att`?`${E4[x.att].icon} ${E4[x.att].name} (${E4[x.att].desc})`:x.kind===`weapon`?`${m4[x.weapon].name} (${t4[x.rar||0].name})${x.att?` `+e3.filter(e=>x.att[e]).map(e=>E4[e].icon).join(``):``}`:i4[x.kind]?i4[x.kind].name:x.kind===`armor`?`Gilet pare-balles (${t4[x.rar||0].name}, ${x.ap??r4[x.rar||0]})`:`Munitions`;S.style.display=e.input.touch?`none`:`block`,S.textContent=t?`[E] Ouvrir : ${n}`:`[E] Ramasser : ${n}`,C.textContent=(t?`OUVRIR `:`RAMASSER `)+n.toUpperCase(),C.classList.add(`show`)}else if(e.nearDoor&&n.alive){let t=e.nearDoor;S.style.display=e.input.touch?`none`:`block`,S.textContent=e.zm&&t.barr>0&&t.barr<99?`Barricade abîmée 🪵 : [V] Reclouer les planches (+10 pts / planche)`:t.barr>0?`Porte barricadée 🪵 (${Math.ceil(t.barr)} PV) : ${e.zm?`les zombies doivent arracher les planches`:`tire ou frappe dessus pour la casser`}`:t.open?`[E] Fermer la porte`:`[E] Ouvrir la porte · [V] Barricader 🪵${e.zm?` (+points)`:``}`,C.textContent=t.barr>0?`BARRICADÉE 🪵`:t.open?`FERMER LA PORTE`:`OUVRIR LA PORTE`,C.classList.add(`show`)}else S.style.display=`none`,C.classList.remove(`show`);X(`tBarr`).classList.toggle(`show`,!(!e.nearDoor||!n.alive||n.down||e.nearDoor.open||e.nearDoor.barr>=(e.zm?99:.001))),this.drawMinimap(e),this.tutoTick(e,t)}tutoStart(e){this.tutoI=localStorage.getItem(`mr_tuto`)||e.zm?-1:0,this.tutoT=0,X(`tuto`).classList.toggle(`hidden`,this.tutoI<0),X(`tutoSkip`).onpointerdown=e=>{e.preventDefault(),e.stopPropagation(),this.tutoEnd()},this.tutoI===0&&(this.tutoX=e.me.x,this.tutoZ=e.me.z,this.tutoShots=e.stats.shots)}tutoEnd(){this.tutoI=-1,localStorage.setItem(`mr_tuto`,`1`),X(`tuto`).classList.add(`hidden`)}tutoTick(e,t){if(!(this.tutoI>=0))return;let n=e.me,r=e.input.touch;if(!n.alive&&e.state===`play`)return this.tutoEnd();let i=[{t:r?`🕹️ Déplace-toi avec le joystick à gauche, regarde en glissant le doigt à droite.`:`🕹️ Déplace-toi avec ZQSD (ou WASD / flèches), regarde avec la souris. Espace = sauter, C = s'accroupir.`,ok:()=>e.state===`play`&&Math.hypot(n.x-this.tutoX,n.z-this.tutoZ)>4},{t:r?`📦 Trouve une arme : ouvre une caisse jaune (carrés jaunes sur la minicarte) avec le bouton OUVRIR.`:`📦 Trouve une arme : ouvre une caisse jaune (carrés jaunes sur la minicarte) avec E.`,ok:()=>n.inv?.slots?.some(e=>e&&!m4[e.key]?.melee)},{t:r?`🎯 Vise avec VISER, tire avec TIR. RECHARGER quand le chargeur est vide.`:`🎯 Clic droit pour viser, clic gauche pour tirer, R pour recharger. Molette ou 1/2 pour changer d'arme.`,ok:()=>e.stats.shots>this.tutoShots},{t:`❤️ Ramasse soins (rouge/blanc) et gilets pare-balles (bleu). `+(r?`💣 pour lancer une grenade.`:`G pour lancer une grenade, B pour en changer.`),dur:9},{t:`🟣 Reste dans la zone violette : dehors, tu perds de la vie. Bonne chance ! 👑`,dur:7}],a=i[this.tutoI];if(!a)return this.tutoEnd();if(X(`tutoText`).textContent=a.t,X(`tutoN`).textContent=`${this.tutoI+1}/${i.length}`,this.tutoT+=t,(a.ok?a.ok()&&this.tutoT>1.5:this.tutoT>a.dur)&&(this.tutoI++,this.tutoT=0,this.tutoShots=e.stats.shots,this.tutoI<i.length)){let e=X(`tuto`);e.classList.remove(`pop`),e.offsetWidth,e.classList.add(`pop`)}}drawMinimap(e){let t=this.mctx,n=this.mm.width,r=this.mm.height;if(t.clearRect(0,0,n,r),!this.mmBase)return;t.drawImage(this.mmBase,0,0,n,r);let i=e.zone,[a,o]=this.w2m(i.cx,i.cz),s=i.r*this.mmTf.s/this.mmTf.size*n;if(t.save(),t.beginPath(),t.rect(0,0,n,r),t.arc(a,o,Math.max(0,s),0,Math.PI*2,!0),t.fillStyle=`rgba(150,40,220,.35)`,t.fill(`evenodd`),t.beginPath(),t.arc(a,o,Math.max(0,s),0,Math.PI*2),t.strokeStyle=`#d58bff`,t.lineWidth=1.5,t.stroke(),i.to){let[e,r]=this.w2m(i.to.cx,i.to.cz);t.beginPath(),t.arc(e,r,i.to.r*this.mmTf.s/this.mmTf.size*n,0,Math.PI*2),t.strokeStyle=`rgba(255,255,255,.7)`,t.setLineDash([3,3]),t.stroke(),t.setLineDash([])}t.restore(),t.fillStyle=`#ffc23a`,t.strokeStyle=`#3a2a00`,t.lineWidth=1;for(let n of e.items.values()){if(n.kind!==`crate`)continue;let[e,r]=this.w2m(n.x,n.z);t.fillRect(e-2.5,r-2.5,5,5),t.strokeRect(e-2.5,r-2.5,5,5)}let c=e.me;if(e.zm){for(let n of e.items.values()){if(n.kind!==`zst`)continue;let[e,r]=this.w2m(n.x,n.z);t.fillStyle=px(n.st).css,t.fillRect(e-2.5,r-2.5,5,5),t.strokeStyle=`#000`,t.strokeRect(e-2.5,r-2.5,5,5)}let n=(performance.now()/300|0)%2;for(let r of e.ents.values()){if(r===c||!r.alive||r.isZ&&((r.x-c.x)**2+(r.z-c.z)**2>784||r.riseT>.6))continue;let[e,i]=this.w2m(r.x,r.z);t.beginPath(),t.arc(e,i,r.isZ?2.2:3.5,0,Math.PI*2),t.fillStyle=r.isZ?`#ff3b3b`:r.down?n?`#ff6b6b`:`#fff`:`#4dc3ff`,t.fill(),r.isZ||(t.strokeStyle=`#000`,t.stroke())}}if(e.teamMode)for(let n of e.ents.values()){if(n===c||!n.alive||n.team!==c.team)continue;let[e,r]=this.w2m(n.x,n.z);t.beginPath(),t.arc(e,r,3.5,0,Math.PI*2),t.fillStyle=`#4dc3ff`,t.fill(),t.strokeStyle=`#000`,t.stroke()}let[l,u]=this.w2m(c.x,c.z);t.save(),t.translate(l,u),t.rotate(-c.yaw),t.beginPath(),t.moveTo(0,-7),t.lineTo(5,5),t.lineTo(0,2),t.lineTo(-5,5),t.closePath(),t.fillStyle=c.alive?`#ffd34d`:`#777`,t.fill(),t.strokeStyle=`#000`,t.lineWidth=1,t.stroke(),t.restore()}feed(e){let t=document.createElement(`div`);t.innerHTML=e;let n=X(`feed`);for(n.prepend(t);n.children.length>5;)n.lastChild.remove();setTimeout(()=>t.remove(),5200)}toast(e){this.feed(`<span style="color:#9fe3a6">${e}</span>`)}centerMsg(e,t=1500){let n=X(`center-msg`);n.textContent=e,clearTimeout(this.cmT),this.cmT=setTimeout(()=>{n.textContent=``},t)}hitmarker(e){let t=X(`hitmarker`);t.classList.toggle(`head`,!!e),t.classList.add(`show`),clearTimeout(this.hmT),this.hmT=setTimeout(()=>t.classList.remove(`show`),90)}sound(e,t,n){let r=X(`sndRing`),i=this.sndPool?.find(e=>!e._busy);this.sndPool||=[],i?this.sndPool.splice(this.sndPool.indexOf(i),1):(i=this.sndPool.length>=10?this.sndPool.shift():document.createElement(`i`),r.appendChild(i)),this.sndPool.push(i),i._busy=!0,i.className=t,i.style.transition=`none`,i.style.transform=`rotate(${e}rad)`,i.style.opacity=String(.35+.65*Math.max(0,Math.min(1,n))),clearTimeout(i._t),requestAnimationFrame(()=>{i.style.transition=``,i.style.opacity=`0`}),i._t=setTimeout(()=>{i._busy=!1},t===`step`?600:1e3)}damage(){let e=X(`damageFlash`);e.style.transition=`none`,e.style.opacity=`0.8`,requestAnimationFrame(()=>{e.style.transition=`opacity .5s`,e.style.opacity=`0`})}showDeath(e,t,n,r,i,a=!1){this.onEndScreen?.({title:a?`Éliminé`:`Éliminé · #${e}`,text:`Éliminé par ${t}. ${a?`Ton équipe se bat encore : regarde-la !`:`Tu regardes la suite de la partie.`}`,stats:i,canResume:!0,mode:r})}showEnd(e,t,n,r,i,a,o=null,s=null){this.onEndScreen?.({title:o||(e?`🏆 VICTOIRE ROYALE !`:`Fin de la partie`),text:s||(e?`Tu es le dernier survivant !`:`Vainqueur : ${t||`personne`}.${i?` Ta place : #`+i+`.`:``}`),stats:a||[[`Éliminations`,n]],canResume:!1,mode:r})}},x5=class{constructor(e){this.canvas=e,this.keys=new Set,this.move={x:0,y:0},this.look={dx:0,dy:0},this.fire=!1,this.aim=!1,this.pressed=new Set,this.sens=1,this.sensTouch=1,this.sensAim=1,this.enabled=!1,this.touch=!1,this.autoFire=localStorage.getItem(`mr_auto`)===`1`,this.onAutoChange=null,this._bindKeyboard()}setAuto(e){this.autoFire=e,localStorage.setItem(`mr_auto`,e?`1`:`0`),document.getElementById(`tAuto`)?.classList.toggle(`on`,e),this.onAutoChange?.(e)}consume(e){let t=this.pressed.has(e);return this.pressed.delete(e),t}readLook(){let e={...this.look};return this.look.dx=0,this.look.dy=0,e}_bindKeyboard(){let e={Space:`jump`,KeyR:`reload`,KeyE:`pick`,KeyF:`pick`,KeyQ:`swap`,Digit1:`slot0`,Digit2:`slot1`,KeyC:`crouch`,ControlLeft:`crouch`,KeyG:`nade`,KeyB:`nadeSel`,KeyV:`barr`};addEventListener(`keydown`,t=>{this.enabled&&t.target.tagName!==`INPUT`&&(t.code===`Tab`&&t.preventDefault(),this.keys.add(t.code),e[t.code]&&!t.repeat&&this.pressed.add(e[t.code]),t.code===`KeyT`&&!t.repeat&&this.setAuto(!this.autoFire),this._kbMove())}),addEventListener(`keyup`,e=>{this.keys.delete(e.code),this._kbMove()}),document.getElementById(`nadeBox`)?.addEventListener(`click`,()=>this.pressed.add(`nadeSel`)),addEventListener(`blur`,()=>{this.keys.clear(),this.fire=!1,this._kbMove()}),this.canvas.addEventListener(`mousedown`,e=>{this.enabled&&!this.touch&&(document.pointerLockElement===this.canvas?(e.button===0&&(this.fire=!0),e.button===2&&(this.aim=!0)):this.canvas.requestPointerLock?.())}),addEventListener(`mouseup`,e=>{e.button===0&&(this.fire=!1),e.button===2&&(this.aim=!1)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,e=>{this.enabled&&document.pointerLockElement===this.canvas&&(this.look.dx+=e.movementX*.0022*this.sens,this.look.dy+=e.movementY*.0022*this.sens)}),addEventListener(`wheel`,e=>{this.enabled&&this.pressed.add(`swap`)},{passive:!0})}_kbMove(){if(this.touch&&this.joyActive)return;let e=this.keys;this.move.x=(e.has(`KeyD`)||e.has(`ArrowRight`)?1:0)-(e.has(`KeyA`)||e.has(`ArrowLeft`)?1:0),this.move.y=(e.has(`KeyW`)||e.has(`ArrowUp`)?1:0)-(e.has(`KeyS`)||e.has(`ArrowDown`)?1:0),this.sprint=e.has(`ShiftLeft`)||e.has(`ShiftRight`);let t=Math.hypot(this.move.x,this.move.y);t>1&&(this.move.x/=t,this.move.y/=t)}setupTouch(){this.touch=!0,document.body.classList.add(`touch`),document.getElementById(`touch`).classList.remove(`hidden`);let e=document.getElementById(`joyZone`),t=document.getElementById(`joyBase`),n=document.getElementById(`joyKnob`),r=null,i=0,a=0,o=()=>{t.style.left=``,t.style.top=``,t.style.bottom=``};e.addEventListener(`touchstart`,e=>{if(e.preventDefault(),r!==null)return;let n=e.changedTouches[0];r=n.identifier,i=n.clientX,a=n.clientY,t.style.left=i-65+`px`,t.style.top=a-65+`px`,t.style.bottom=`auto`,this.joyActive=!0},{passive:!1});let s=e=>{for(let t of e.changedTouches)if(t.identifier===r){let e=t.clientX-i,r=t.clientY-a,o=Math.hypot(e,r);o>55&&(e*=55/o,r*=55/o),n.style.transform=`translate(${e}px, ${r}px)`,this.move.x=e/55,this.move.y=-r/55,this.sprint=o>52.25}},c=e=>{for(let t of e.changedTouches)t.identifier===r&&(r=null,this.joyActive=!1,n.style.transform=``,this.move.x=0,this.move.y=0,this.sprint=!1,o())};e.addEventListener(`touchmove`,s,{passive:!1}),e.addEventListener(`touchend`,c),e.addEventListener(`touchcancel`,c);let l=new Map,u=(e,t)=>{for(let n of e.changedTouches)l.set(n.identifier,{x:n.clientX,y:n.clientY,el:t})},d=e=>{for(let t of e.changedTouches){let e=l.get(t.identifier);e&&(this.look.dx+=(t.clientX-e.x)*.0055*this.sensTouch,this.look.dy+=(t.clientY-e.y)*.0055*this.sensTouch,e.x=t.clientX,e.y=t.clientY)}},f=e=>{for(let t of e.changedTouches)l.delete(t.identifier)};this.canvas.addEventListener(`touchstart`,e=>{e.preventDefault(),u(e)},{passive:!1}),addEventListener(`touchmove`,e=>{d(e)},{passive:!1}),addEventListener(`touchend`,f),addEventListener(`touchcancel`,f);let p=(e,t,n,r)=>{let i=document.getElementById(e);i.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),i.classList.add(`held`),t(),r&&u(e,i)},{passive:!1});let a=e=>{i.classList.remove(`held`),n&&n(),f(e)};i.addEventListener(`touchend`,a),i.addEventListener(`touchcancel`,a)},m=0;p(`tFire`,()=>{m++,this.fire=!0},()=>{m=Math.max(0,m-1),this.fire=m>0},!0),p(`tFire2`,()=>{m++,this.fire=!0},()=>{m=Math.max(0,m-1),this.fire=m>0},!1),p(`tReload`,()=>this.pressed.add(`reload`)),p(`tJump`,()=>this.pressed.add(`jump`),null,!0),p(`tSwap`,()=>this.pressed.add(`swap`)),p(`tPick`,()=>this.pressed.add(`pick`)),p(`tBarr`,()=>this.pressed.add(`barr`)),p(`tCrouch`,()=>this.pressed.add(`crouch`)),p(`tAim`,()=>{this.aimToggle=!this.aimToggle,this.aim=this.aimToggle}),p(`tAuto`,()=>this.setAuto(!this.autoFire)),p(`tNade`,()=>this.pressed.add(`nade`)),p(`tNadeSel`,()=>this.pressed.add(`nadeSel`)),document.getElementById(`tAuto`).classList.toggle(`on`,this.autoFire)}reset(){this.fire=!1,this.aim=!1,this.aimToggle=!1,this.move.x=this.move.y=0,this.look.dx=this.look.dy=0,this.pressed.clear(),this.keys.clear()}},S5=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return C5(e).buffer}};function C5(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e){let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);n.set(e,r),r+=t.byteLength}return n}function w5(e){return new E5(e).unpack()}function T5(e){let t=new e7,n=t.pack(e);return n instanceof Promise?n.then(()=>t.getBuffer()):t.getBuffer()}var E5=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8(),t;if(e<128)return e;if((e^224)<32)return(e^224)-32;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:case 213:case 214:case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,r=``,i,a;for(;n<e;)(i=t[n])<160?(a=i,n++):(i^192)<32?(a=(i&31)<<6|t[n+1]&63,n+=2):(i^224)<16?(a=(i&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(a=(i&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(a);return this.index+=e,r}unpack_array(e){let t=Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let e=this.unpack();t[e]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,i=(e&0xfffff|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*i}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw Error(`BinaryPackFailure: read index out of range`)}},e7=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e==`string`)this.pack_string(e);else if(typeof e==`number`)Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e==`boolean`)e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e==`object`){if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let t=this.pack_array(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if(`BYTES_PER_ELEMENT`in e){let t=e;this.pack_bin(new Uint8Array(t.buffer,t.byteOffset,t.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else if(e instanceof Blob)return e.arrayBuffer().then(e=>{this.pack_bin(new Uint8Array(e)),this._bufferBuilder.flush()});else if(t==Object||t.toString().startsWith(`class`)){let t=this.pack_object(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else throw Error(`Type "${t.toString()}" not yet supported`)}}else throw Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=0xffffffff)this._bufferBuilder.append(219),this.pack_uint32(t);else throw Error(`Invalid length`);this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=0xffffffff)this._bufferBuilder.append(217),this.pack_uint32(n);else throw Error(`Invalid length`);this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=0xffffffff)this._bufferBuilder.append(221),this.pack_uint32(t);else throw Error(`Invalid length`);let n=r=>{if(r<t){let t=this.pack(e[r]);return t instanceof Promise?t.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=0xffffffff)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-0x80000000&&e<=0x7fffffff)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-0x8000000000000000&&e<=0x8000000000000000)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=0x10000000000000000)this._bufferBuilder.append(207),this.pack_uint64(e);else throw Error(`Invalid integer`)}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,i=Math.floor(r*2**52),a=2**32,o=t<<31|n+1023<<20|i/a&0xfffff,s=i%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(s)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=0xffffffff)this._bufferBuilder.append(223),this.pack_uint32(n);else throw Error(`Invalid length`);let r=n=>{if(n<t.length){let i=t[n];if(e.hasOwnProperty(i)){this.pack(i);let t=this.pack(e[i]);if(t instanceof Promise)return t.then(()=>r(n+1))}return r(n+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e|0;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/2**32,n=e%2**32;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&0xff000000)>>>24),this._bufferBuilder.append((n&0xff0000)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&0xff0000)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/2**32),n=e%2**32;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&0xff000000)>>>24),this._bufferBuilder.append((n&0xff0000)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new S5,this._textEncoder=new TextEncoder}},t7=!0,n7=!0;function r7(e,t,n){let r=e.match(t);return r&&r.length>=n&&parseFloat(r[n],10)}function i7(e,t,n){if(!e.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,`addEventListener`).writable){s7(`Unable to polyfill events`);return}let r=e.RTCPeerConnection.prototype,i=r.addEventListener;r.addEventListener=function(e,r){if(e!==t)return i.apply(this,arguments);let a=e=>{let t=n(e);t&&(r.handleEvent?r.handleEvent(t):r(t))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(r,a),i.apply(this,[e,a])};let a=r.removeEventListener;r.removeEventListener=function(e,n){if(e!==t||!this._eventMap||!this._eventMap[t]||!this._eventMap[t].has(n))return a.apply(this,arguments);let r=this._eventMap[t].get(n);return this._eventMap[t].delete(n),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[e,r])},Object.defineProperty(r,`on`+t,{get(){return this[`_on`+t]},set(e){this[`_on`+t]&&(this.removeEventListener(t,this[`_on`+t]),delete this[`_on`+t]),e&&this.addEventListener(t,this[`_on`+t]=e)},enumerable:!0,configurable:!0})}function a7(e){return typeof e==`boolean`?(t7=e,e?`adapter.js logging disabled`:`adapter.js logging enabled`):Error(`Argument type: `+typeof e+`. Please use a boolean.`)}function o7(e){return typeof e==`boolean`?(n7=!e,`adapter.js deprecation warnings `+(e?`disabled`:`enabled`)):Error(`Argument type: `+typeof e+`. Please use a boolean.`)}function s7(){if(typeof window==`object`){if(t7)return;typeof console<`u`&&typeof console.log==`function`&&console.log.apply(console,arguments)}}function c7(e,t){n7&&console.warn(e+` is deprecated, please use `+t+` instead.`)}function l7(e){let t={browser:null,version:null};if(e===void 0||!e.navigator||!e.navigator.userAgent)return t.browser=`Not a browser.`,t;let{navigator:n}=e;if(n.userAgentData&&n.userAgentData.brands){let e=n.userAgentData.brands.find(e=>e.brand===`Chromium`);if(e){let t=parseInt(e.version,10);if(t>=90)return{browser:`chrome`,version:t}}}if(n.mozGetUserMedia)t.browser=`firefox`,t.version=parseInt(r7(n.userAgent,/Firefox\/(\d+)\./,1));else if(n.webkitGetUserMedia||e.isSecureContext===!1&&e.webkitRTCPeerConnection)t.browser=`chrome`,t.version=parseInt(r7(n.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(e.RTCPeerConnection&&n.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser=`safari`,t.version=parseInt(r7(n.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=e.RTCRtpTransceiver&&`currentDirection`in e.RTCRtpTransceiver.prototype,t._safariVersion=r7(n.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser=`Not a supported browser.`,t;return t}function u7(e){return Object.prototype.toString.call(e)===`[object Object]`}function d7(e){return u7(e)?Object.keys(e).reduce(function(t,n){let r=u7(e[n]),i=r?d7(e[n]):e[n],a=r&&!Object.keys(i).length;return i===void 0||a?t:Object.assign(t,{[n]:i})},{}):e}function f7(e,t,n){t&&!n.has(t.id)&&(n.set(t.id,t),Object.keys(t).forEach(r=>{r.endsWith(`Id`)?f7(e,e.get(t[r]),n):r.endsWith(`Ids`)&&t[r].forEach(t=>{f7(e,e.get(t),n)})}))}function p7(e,t,n){let r=n?`outbound-rtp`:`inbound-rtp`,i=new Map;if(t===null)return i;let a=[];return e.forEach(e=>{e.type===`track`&&e.trackIdentifier===t.id&&a.push(e)}),a.forEach(t=>{e.forEach(n=>{n.type===r&&n.trackId===t.id&&f7(e,n,i)})}),i}var m7=s7;function h7(e,t){if(t.version>=64)return;let n=e&&e.navigator;if(!n.mediaDevices)return;let r=function(e){if(typeof e!=`object`||e.mandatory||e.optional)return e;let t={};return Object.keys(e).forEach(n=>{if(n===`require`||n===`advanced`||n===`mediaSource`)return;let r=typeof e[n]==`object`?e[n]:{ideal:e[n]};r.exact!==void 0&&typeof r.exact==`number`&&(r.min=r.max=r.exact);let i=function(e,t){return e?e+t.charAt(0).toUpperCase()+t.slice(1):t===`deviceId`?`sourceId`:t};if(r.ideal!==void 0){t.optional=t.optional||[];let e={};typeof r.ideal==`number`?(e[i(`min`,n)]=r.ideal,t.optional.push(e),e={},e[i(`max`,n)]=r.ideal,t.optional.push(e)):(e[i(``,n)]=r.ideal,t.optional.push(e))}r.exact!==void 0&&typeof r.exact!=`number`?(t.mandatory=t.mandatory||{},t.mandatory[i(``,n)]=r.exact):[`min`,`max`].forEach(e=>{r[e]!==void 0&&(t.mandatory=t.mandatory||{},t.mandatory[i(e,n)]=r[e])})}),e.advanced&&(t.optional=(t.optional||[]).concat(e.advanced)),t},i=function(e,i){if(t.version>=61)return i(e);if((e=JSON.parse(JSON.stringify(e)))&&typeof e.audio==`object`){let t=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])};e=JSON.parse(JSON.stringify(e)),t(e.audio,`autoGainControl`,`googAutoGainControl`),t(e.audio,`noiseSuppression`,`googNoiseSuppression`),e.audio=r(e.audio)}if(e&&typeof e.video==`object`){let a=e.video.facingMode;a&&=typeof a==`object`?a:{ideal:a};let o=t.version<66;if(a&&(a.exact===`user`||a.exact===`environment`||a.ideal===`user`||a.ideal===`environment`)&&!(n.mediaDevices.getSupportedConstraints&&n.mediaDevices.getSupportedConstraints().facingMode&&!o)){delete e.video.facingMode;let t;if(a.exact===`environment`||a.ideal===`environment`?t=[`back`,`rear`]:(a.exact===`user`||a.ideal===`user`)&&(t=[`front`]),t)return n.mediaDevices.enumerateDevices().then(n=>{n=n.filter(e=>e.kind===`videoinput`);let o=n.find(e=>t.some(t=>e.label.toLowerCase().includes(t)));return!o&&n.length&&t.includes(`back`)&&(o=n[n.length-1]),o&&(e.video.deviceId=a.exact?{exact:o.deviceId}:{ideal:o.deviceId}),e.video=r(e.video),m7(`chrome: `+JSON.stringify(e)),i(e)})}e.video=r(e.video)}return m7(`chrome: `+JSON.stringify(e)),i(e)},a=function(e){return t.version>=64?e:{name:{PermissionDeniedError:`NotAllowedError`,PermissionDismissedError:`NotAllowedError`,InvalidStateError:`NotAllowedError`,DevicesNotFoundError:`NotFoundError`,ConstraintNotSatisfiedError:`OverconstrainedError`,TrackStartError:`NotReadableError`,MediaDeviceFailedDueToShutdown:`NotAllowedError`,MediaDeviceKillSwitchOn:`NotAllowedError`,TabCaptureError:`AbortError`,ScreenCaptureError:`AbortError`,DeviceCaptureError:`AbortError`}[e.name]||e.name,message:e.message,constraint:e.constraint||e.constraintName,toString(){return this.name+(this.message&&`: `)+this.message}}};if(n.getUserMedia=function(e,t,r){i(e,e=>{n.webkitGetUserMedia(e,t,e=>{r&&r(a(e))})})}.bind(n),n.mediaDevices.getUserMedia){let e=n.mediaDevices.getUserMedia.bind(n.mediaDevices);n.mediaDevices.getUserMedia=function(t){return i(t,t=>e(t).then(e=>{if(t.audio&&!e.getAudioTracks().length||t.video&&!e.getVideoTracks().length)throw e.getTracks().forEach(e=>{e.stop()}),new DOMException(``,`NotFoundError`);return e},e=>Promise.reject(a(e))))}}}var g7=s({fixNegotiationNeeded:()=>w7,shimAddTrackRemoveTrack:()=>S7,shimAddTrackRemoveTrackWithNative:()=>x7,shimGetSendersWithDtmf:()=>y7,shimGetUserMedia:()=>h7,shimMediaStream:()=>_7,shimOnTrack:()=>v7,shimPeerConnection:()=>C7,shimSenderReceiverGetStats:()=>b7});function _7(e){e.MediaStream=e.MediaStream||e.webkitMediaStream}function v7(e,t){if(!(t.version>102)){if(typeof e==`object`&&e.RTCPeerConnection&&!(`ontrack`in e.RTCPeerConnection.prototype)){Object.defineProperty(e.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(e){this._ontrack&&this.removeEventListener(`track`,this._ontrack),this.addEventListener(`track`,this._ontrack=e)},enumerable:!0,configurable:!0});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=t=>{t.stream.addEventListener(`addtrack`,n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.track.id):{track:n.track};let i=new Event(`track`);i.track=n.track,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)}),t.stream.getTracks().forEach(n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.id):{track:n};let i=new Event(`track`);i.track=n,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)})},this.addEventListener(`addstream`,this._ontrackpoly)),t.apply(this,arguments)}}else i7(e,`track`,e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}}function y7(e){if(typeof e==`object`&&e.RTCPeerConnection&&!(`getSenders`in e.RTCPeerConnection.prototype)&&`createDTMFSender`in e.RTCPeerConnection.prototype){let t=function(e,t){return{track:t,get dtmf(){return this._dtmf===void 0&&(this._dtmf=t.kind===`audio`?e.createDTMFSender(t):null),this._dtmf},_pc:e}};if(!e.RTCPeerConnection.prototype.getSenders){e.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let n=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,r){let i=n.apply(this,arguments);return i||(i=t(this,e),this._senders.push(i)),i};let r=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){r.apply(this,arguments);let t=this._senders.indexOf(e);t!==-1&&this._senders.splice(t,1)}}let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._senders=this._senders||[],n.apply(this,[e]),e.getTracks().forEach(e=>{this._senders.push(t(this,e))})};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){this._senders=this._senders||[],r.apply(this,[e]),e.getTracks().forEach(e=>{let t=this._senders.find(t=>t.track===e);t&&this._senders.splice(this._senders.indexOf(t),1)})}}else if(typeof e==`object`&&e.RTCPeerConnection&&`getSenders`in e.RTCPeerConnection.prototype&&`createDTMFSender`in e.RTCPeerConnection.prototype&&e.RTCRtpSender&&!(`dtmf`in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e},Object.defineProperty(e.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this._dtmf=this.track.kind===`audio`?this._pc.createDTMFSender(this.track):null),this._dtmf}})}}function b7(e,t){if(t.version>=67||!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender&&e.RTCRtpReceiver))return;if(!(`getStats`in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>p7(t,e.track,!0))}}if(!(`getStats`in e.RTCRtpReceiver.prototype)){let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),i7(e,`track`,e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>p7(t,e.track,!1))}}if(!(`getStats`in e.RTCRtpSender.prototype&&`getStats`in e.RTCRtpReceiver.prototype))return;let n=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof e.MediaStreamTrack){let e=arguments[0],t,n,r;return this.getSenders().forEach(n=>{n.track===e&&(t?r=!0:t=n)}),this.getReceivers().forEach(t=>(t.track===e&&(n?r=!0:n=t),t.track===e)),r||t&&n?Promise.reject(new DOMException(`There are more than one sender or receiver for the track.`,`InvalidAccessError`)):t?t.getStats():n?n.getStats():Promise.reject(new DOMException(`There is no sender or receiver for the track.`,`InvalidAccessError`))}return n.apply(this,arguments)}}function x7(e){e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(e=>this._shimmedLocalStreams[e][0])};let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,n){if(!n)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let r=t.apply(this,arguments);return this._shimmedLocalStreams[n.id]?this._shimmedLocalStreams[n.id].indexOf(r)===-1&&this._shimmedLocalStreams[n.id].push(r):this._shimmedLocalStreams[n.id]=[n,r],r};let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._shimmedLocalStreams=this._shimmedLocalStreams||{},e.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException(`Track already exists.`,`InvalidAccessError`)});let t=this.getSenders();n.apply(this,arguments);let r=this.getSenders().filter(e=>t.indexOf(e)===-1);this._shimmedLocalStreams[e.id]=[e].concat(r)};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[e.id],r.apply(this,arguments)};let i=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},e&&Object.keys(this._shimmedLocalStreams).forEach(t=>{let n=this._shimmedLocalStreams[t].indexOf(e);n!==-1&&this._shimmedLocalStreams[t].splice(n,1),this._shimmedLocalStreams[t].length===1&&delete this._shimmedLocalStreams[t]}),i.apply(this,arguments)}}function S7(e,t){if(!e.RTCPeerConnection)return;if(e.RTCPeerConnection.prototype.addTrack&&t.version>=65)return x7(e);let n=e.RTCPeerConnection.prototype.getLocalStreams;e.RTCPeerConnection.prototype.getLocalStreams=function(){let e=n.apply(this);return this._reverseStreams=this._reverseStreams||{},e.map(e=>this._reverseStreams[e.id])};let r=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(t){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},t.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException(`Track already exists.`,`InvalidAccessError`)}),!this._reverseStreams[t.id]){let n=new e.MediaStream(t.getTracks());this._streams[t.id]=n,this._reverseStreams[n.id]=t,t=n}r.apply(this,[t])};let i=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[e.id]||e]),delete this._reverseStreams[this._streams[e.id]?this._streams[e.id].id:e.id],delete this._streams[e.id]},e.RTCPeerConnection.prototype.addTrack=function(t,n){if(this.signalingState===`closed`)throw new DOMException(`The RTCPeerConnection's signalingState is 'closed'.`,`InvalidStateError`);let r=[].slice.call(arguments,1);if(r.length!==1||!r[0].getTracks().find(e=>e===t))throw new DOMException(`The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.`,`NotSupportedError`);if(this.getSenders().find(e=>e.track===t))throw new DOMException(`Track already exists.`,`InvalidAccessError`);this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let i=this._streams[n.id];if(i)i.addTrack(t),Promise.resolve().then(()=>{this.dispatchEvent(new Event(`negotiationneeded`))});else{let r=new e.MediaStream([t]);this._streams[n.id]=r,this._reverseStreams[r.id]=n,this.addStream(r)}return this.getSenders().find(e=>e.track===t)};function a(e,t){let n=t.sdp;return Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(new RegExp(i.id,`g`),r.id)}),new RTCSessionDescription({type:t.type,sdp:n})}function o(e,t){let n=t.sdp;return Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(new RegExp(r.id,`g`),i.id)}),new RTCSessionDescription({type:t.type,sdp:n})}[`createOffer`,`createAnswer`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){let e=arguments;return arguments.length&&typeof arguments[0]==`function`?n.apply(this,[t=>{let n=a(this,t);e[0].apply(null,[n])},t=>{e[1]&&e[1].apply(null,t)},arguments[2]]):n.apply(this,arguments).then(e=>a(this,e))}};e.RTCPeerConnection.prototype[t]=r[t]});let s=e.RTCPeerConnection.prototype.setLocalDescription;e.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type||(arguments[0]=o(this,arguments[0])),s.apply(this,arguments)};let c=Object.getOwnPropertyDescriptor(e.RTCPeerConnection.prototype,`localDescription`);Object.defineProperty(e.RTCPeerConnection.prototype,"localDescription",{get(){let e=c.get.apply(this);return e.type===``?e:a(this,e)}}),e.RTCPeerConnection.prototype.removeTrack=function(e){if(this.signalingState===`closed`)throw new DOMException(`The RTCPeerConnection's signalingState is 'closed'.`,`InvalidStateError`);if(!e._pc)throw new DOMException(`Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.`,`TypeError`);if(e._pc!==this)throw new DOMException(`Sender was not created by this connection.`,`InvalidAccessError`);this._streams=this._streams||{};let t;Object.keys(this._streams).forEach(n=>{this._streams[n].getTracks().find(t=>e.track===t)&&(t=this._streams[n])}),t&&(t.getTracks().length===1?this.removeStream(this._reverseStreams[t.id]):t.removeTrack(e.track),this.dispatchEvent(new Event(`negotiationneeded`)))}}function C7(e,t){!e.RTCPeerConnection&&e.webkitRTCPeerConnection&&(e.RTCPeerConnection=e.webkitRTCPeerConnection),e.RTCPeerConnection&&t.version<53&&[`setLocalDescription`,`setRemoteDescription`,`addIceCandidate`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t===`addIceCandidate`?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};e.RTCPeerConnection.prototype[t]=r[t]})}function w7(e,t){t.version>102||i7(e,`negotiationneeded`,e=>{let n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics===`plan-b`)&&n.signalingState!==`stable`))return e})}function T7(e,t){let n=e&&e.navigator;if(!n.mediaDevices)return;let r=e&&e.MediaStreamTrack;if(n.getUserMedia=function(e,t,r){c7(`navigator.getUserMedia`,`navigator.mediaDevices.getUserMedia`),n.mediaDevices.getUserMedia(e).then(t,r)},!(t.version>55&&`autoGainControl`in n.mediaDevices.getSupportedConstraints())){let e=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])},t=n.mediaDevices.getUserMedia.bind(n.mediaDevices);if(n.mediaDevices.getUserMedia=function(n){return typeof n==`object`&&typeof n.audio==`object`&&(n=JSON.parse(JSON.stringify(n)),e(n.audio,`autoGainControl`,`mozAutoGainControl`),e(n.audio,`noiseSuppression`,`mozNoiseSuppression`)),t(n)},r&&r.prototype.getSettings){let t=r.prototype.getSettings;r.prototype.getSettings=function(){let n=t.apply(this,arguments);return e(n,`mozAutoGainControl`,`autoGainControl`),e(n,`mozNoiseSuppression`,`noiseSuppression`),n}}if(r&&r.prototype.applyConstraints){let t=r.prototype.applyConstraints;r.prototype.applyConstraints=function(n){return this.kind===`audio`&&typeof n==`object`&&(n=JSON.parse(JSON.stringify(n)),e(n,`autoGainControl`,`mozAutoGainControl`),e(n,`noiseSuppression`,`mozNoiseSuppression`)),t.apply(this,[n])}}}}function E7(e,t){e.navigator.mediaDevices&&(e.navigator.mediaDevices&&`getDisplayMedia`in e.navigator.mediaDevices||(e.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let e=new DOMException(`getDisplayMedia without video constraints is undefined`);return e.name=`NotFoundError`,e.code=8,Promise.reject(e)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,e.navigator.mediaDevices.getUserMedia(n)}))}var e9=s({shimAddTransceiver:()=>c9,shimCreateAnswer:()=>d9,shimCreateOffer:()=>u9,shimGetDisplayMedia:()=>E7,shimGetParameters:()=>l9,shimGetStats:()=>r9,shimGetUserMedia:()=>T7,shimOnTrack:()=>t9,shimPeerConnection:()=>n9,shimRTCDataChannel:()=>s9,shimReceiverGetStats:()=>a9,shimRemoveStream:()=>o9,shimSenderGetStats:()=>i9});function t9(e){typeof e==`object`&&e.RTCTrackEvent&&`receiver`in e.RTCTrackEvent.prototype&&!(`transceiver`in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function n9(e,t){typeof e==`object`&&(e.RTCPeerConnection||e.mozRTCPeerConnection)&&(!e.RTCPeerConnection&&e.mozRTCPeerConnection&&(e.RTCPeerConnection=e.mozRTCPeerConnection),t.version<53&&[`setLocalDescription`,`setRemoteDescription`,`addIceCandidate`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t===`addIceCandidate`?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};e.RTCPeerConnection.prototype[t]=r[t]}))}function r9(e,t){if(typeof e!=`object`||!(e.RTCPeerConnection||e.mozRTCPeerConnection)||t.version>=151)return;let n={inboundrtp:`inbound-rtp`,outboundrtp:`outbound-rtp`,candidatepair:`candidate-pair`,localcandidate:`local-candidate`,remotecandidate:`remote-candidate`},r=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){let[e,i,a]=arguments;return this.signalingState===`closed`?Promise.resolve(new Map):r.apply(this,[e||null]).then(e=>{if(t.version<53&&!i)try{e.forEach(e=>{e.type=n[e.type]||e.type})}catch(t){if(t.name!==`TypeError`)throw t;e.forEach((t,r)=>{e.set(r,Object.assign({},t,{type:n[t.type]||t.type}))})}return e}).then(i,a)}}function i9(e){if(!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&`getStats`in e.RTCRtpSender.prototype)return;let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function a9(e){if(!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&`getStats`in e.RTCRtpReceiver.prototype)return;let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),i7(e,`track`,e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function o9(e){!e.RTCPeerConnection||`removeStream`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){c7(`removeStream`,`removeTrack`),this.getSenders().forEach(t=>{t.track&&e.getTracks().includes(t.track)&&this.removeTrack(t)})})}function s9(e){e.DataChannel&&!e.RTCDataChannel&&(e.RTCDataChannel=e.DataChannel)}function c9(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.addTransceiver;n&&(e.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let e=arguments[1]&&arguments[1].sendEncodings;e===void 0&&(e=[]),e=[...e];let t=e.length>0;t&&e.forEach(e=>{if(`rid`in e&&!/^[a-z0-9]{0,16}$/i.test(e.rid))throw TypeError(`Invalid RID value provided.`);if(`scaleResolutionDownBy`in e&&!(parseFloat(e.scaleResolutionDownBy)>=1))throw RangeError(`scale_resolution_down_by must be >= 1.0`);if(`maxFramerate`in e&&!(parseFloat(e.maxFramerate)>=0))throw RangeError(`max_framerate must be >= 0.0`)});let r=n.apply(this,arguments);if(t){let{sender:t}=r,n=t.getParameters();(!(`encodings`in n)||n.encodings.length===1&&Object.keys(n.encodings[0]).length===0)&&(n.encodings=e,t.sendEncodings=e,this.setParametersPromises.push(t.setParameters(n).then(()=>{delete t.sendEncodings}).catch(()=>{delete t.sendEncodings})))}return r})}function l9(e,t){if(!(typeof e==`object`&&e.RTCRtpSender)||t.version>=110)return;let n=e.RTCRtpSender.prototype.getParameters;n&&(e.RTCRtpSender.prototype.getParameters=function(){let e=n.apply(this,arguments);return`encodings`in e||(e.encodings=[].concat(this.sendEncodings||[{}])),e})}function u9(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>n.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):n.apply(this,arguments)}}function d9(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.createAnswer;e.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>n.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):n.apply(this,arguments)}}var f9=s({shimAudioContext:()=>x9,shimCallbacksAPI:()=>h9,shimConstraints:()=>_9,shimCreateOfferLegacy:()=>b9,shimGetUserMedia:()=>g9,shimLocalStreamsAPI:()=>p9,shimRTCIceServerUrls:()=>v9,shimRemoteStreamsAPI:()=>m9,shimTrackEventTransceiver:()=>y9});function p9(e){if(typeof e==`object`&&e.RTCPeerConnection){if(`getLocalStreams`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||=[],this._localStreams}),!(`addStream`in e.RTCPeerConnection.prototype)){let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addStream=function(e){this._localStreams||=[],this._localStreams.includes(e)||this._localStreams.push(e),e.getAudioTracks().forEach(n=>t.call(this,n,e)),e.getVideoTracks().forEach(n=>t.call(this,n,e))},e.RTCPeerConnection.prototype.addTrack=function(e,...n){return n&&n.forEach(e=>{this._localStreams?this._localStreams.includes(e)||this._localStreams.push(e):this._localStreams=[e]}),t.apply(this,arguments)}}`removeStream`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||=[];let t=this._localStreams.indexOf(e);if(t===-1)return;this._localStreams.splice(t,1);let n=e.getTracks();this.getSenders().forEach(e=>{n.includes(e.track)&&this.removeTrack(e)})})}}function m9(e){if(typeof e==`object`&&e.RTCPeerConnection&&(`getRemoteStreams`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!(`onaddstream`in e.RTCPeerConnection.prototype))){Object.defineProperty(e.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener(`addstream`,this._onaddstream),this.removeEventListener(`track`,this._onaddstreampoly)),this.addEventListener(`addstream`,this._onaddstream=e),this.addEventListener(`track`,this._onaddstreampoly=e=>{e.streams.forEach(e=>{if(this._remoteStreams||=[],this._remoteStreams.includes(e))return;this._remoteStreams.push(e);let t=new Event(`addstream`);t.stream=e,this.dispatchEvent(t)})})}});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){let e=this;return this._onaddstreampoly||this.addEventListener(`track`,this._onaddstreampoly=function(t){t.streams.forEach(t=>{if(e._remoteStreams||=[],e._remoteStreams.indexOf(t)>=0)return;e._remoteStreams.push(t);let n=new Event(`addstream`);n.stream=t,e.dispatchEvent(n)})}),t.apply(e,arguments)}}}function h9(e){if(typeof e!=`object`||!e.RTCPeerConnection)return;let t=e.RTCPeerConnection.prototype,n=t.createOffer,r=t.createAnswer,i=t.setLocalDescription,a=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(e,t){let r=arguments.length>=2?arguments[2]:arguments[0],i=n.apply(this,[r]);return t?(i.then(e,t),Promise.resolve()):i},t.createAnswer=function(e,t){let n=arguments.length>=2?arguments[2]:arguments[0],i=r.apply(this,[n]);return t?(i.then(e,t),Promise.resolve()):i};let s=function(e,t,n){let r=i.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r};t.setLocalDescription=s,s=function(e,t,n){let r=a.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.setRemoteDescription=s,s=function(e,t,n){let r=o.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.addIceCandidate=s}function g9(e){let t=e&&e.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=e=>n(_9(e))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(e,n,r){t.mediaDevices.getUserMedia(e).then(n,r)}.bind(t))}function _9(e){return e&&e.video!==void 0?Object.assign({},e,{video:d7(e.video)}):e}function v9(e){if(!e.RTCPeerConnection)return;let t=e.RTCPeerConnection;e.RTCPeerConnection=function(e,n){if(e&&e.iceServers){let t=[];for(let n=0;n<e.iceServers.length;n++){let r=e.iceServers[n];r.urls===void 0&&r.url?(c7(`RTCIceServer.url`,`RTCIceServer.urls`),r=JSON.parse(JSON.stringify(r)),r.urls=r.url,delete r.url,t.push(r)):t.push(e.iceServers[n])}e.iceServers=t}return new t(e,n)},e.RTCPeerConnection.prototype=t.prototype,`generateCertificate`in t&&Object.defineProperty(e.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function y9(e){typeof e==`object`&&e.RTCTrackEvent&&`receiver`in e.RTCTrackEvent.prototype&&!(`transceiver`in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function b9(e){let t=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(e){if(e){e.offerToReceiveAudio!==void 0&&(e.offerToReceiveAudio=!!e.offerToReceiveAudio);let t=this.getTransceivers().find(e=>e.receiver.track.kind===`audio`);e.offerToReceiveAudio===!1&&t?t.direction===`sendrecv`?t.setDirection?t.setDirection(`sendonly`):t.direction=`sendonly`:t.direction===`recvonly`&&(t.setDirection?t.setDirection(`inactive`):t.direction=`inactive`):e.offerToReceiveAudio===!0&&!t&&this.addTransceiver(`audio`,{direction:`recvonly`}),e.offerToReceiveVideo!==void 0&&(e.offerToReceiveVideo=!!e.offerToReceiveVideo);let n=this.getTransceivers().find(e=>e.receiver.track.kind===`video`);e.offerToReceiveVideo===!1&&n?n.direction===`sendrecv`?n.setDirection?n.setDirection(`sendonly`):n.direction=`sendonly`:n.direction===`recvonly`&&(n.setDirection?n.setDirection(`inactive`):n.direction=`inactive`):e.offerToReceiveVideo===!0&&!n&&this.addTransceiver(`video`,{direction:`recvonly`})}return t.apply(this,arguments)}}function x9(e){typeof e!=`object`||e.AudioContext||(e.AudioContext=e.webkitAudioContext)}var S9=o(((e,t)=>{var n={};n.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},n.localCName=n.generateIdentifier(),n.splitLines=function(e){return e.trim().split(`
`).map(e=>e.trim())},n.splitSections=function(e){return e.split(`
m=`).map((e,t)=>(t>0?`m=`+e:e).trim()+`\r
`)},n.getDescription=function(e){let t=n.splitSections(e);return t&&t[0]},n.getMediaSections=function(e){let t=n.splitSections(e);return t.shift(),t},n.matchPrefix=function(e,t){return n.splitLines(e).filter(e=>e.indexOf(t)===0)},n.parseCandidate=function(e){let t;t=e.indexOf(`a=candidate:`)===0?e.substring(12).split(` `):e.substring(10).split(` `);let n={foundation:t[0],component:{1:`rtp`,2:`rtcp`}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let e=8;e<t.length;e+=2)switch(t[e]){case`raddr`:n.relatedAddress=t[e+1];break;case`rport`:n.relatedPort=parseInt(t[e+1],10);break;case`tcptype`:n.tcpType=t[e+1];break;case`ufrag`:n.ufrag=t[e+1],n.usernameFragment=t[e+1];break;default:n[t[e]]===void 0&&(n[t[e]]=t[e+1])}return n},n.writeCandidate=function(e){let t=[];t.push(e.foundation);let n=e.component;n===`rtp`?t.push(1):n===`rtcp`?t.push(2):t.push(n),t.push(e.protocol.toUpperCase()),t.push(e.priority),t.push(e.address||e.ip),t.push(e.port);let r=e.type;return t.push(`typ`),t.push(r),r!==`host`&&e.relatedAddress&&e.relatedPort!==void 0&&(t.push(`raddr`),t.push(e.relatedAddress),t.push(`rport`),t.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()===`tcp`&&(t.push(`tcptype`),t.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(t.push(`ufrag`),t.push(e.usernameFragment||e.ufrag)),`candidate:`+t.join(` `)},n.parseIceOptions=function(e){return e.substring(14).split(` `)},n.parseRtpMap=function(e){let t=e.substring(9).split(` `),n={payloadType:parseInt(t.shift(),10)};return t=t[0].split(`/`),n.name=t[0],n.clockRate=parseInt(t[1],10),n.channels=t.length===3?parseInt(t[2],10):1,n.numChannels=n.channels,n},n.writeRtpMap=function(e){let t=e.payloadType;e.preferredPayloadType!==void 0&&(t=e.preferredPayloadType);let n=e.channels||e.numChannels||1;return`a=rtpmap:`+t+` `+e.name+`/`+e.clockRate+(n===1?``:`/`+n)+`\r
`},n.parseExtmap=function(e){let t=e.substring(9).split(` `);return{id:parseInt(t[0],10),direction:t[0].indexOf(`/`)>0?t[0].split(`/`)[1]:`sendrecv`,uri:t[1],attributes:t.slice(2).join(` `)}},n.writeExtmap=function(e){return`a=extmap:`+(e.id||e.preferredId)+(e.direction&&e.direction!==`sendrecv`?`/`+e.direction:``)+` `+e.uri+(e.attributes?` `+e.attributes:``)+`\r
`},n.parseFmtp=function(e){let t={},n=e.substring(e.indexOf(` `)+1).split(`;`);for(let e=0;e<n.length;e++){let[r,...i]=n[e].trim().split(`=`);t[r.trim()]=i.length?i.join(`=`):void 0}return t},n.writeFmtp=function(e){let t=``,n=e.payloadType;if(e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){let r=[];Object.keys(e.parameters).forEach(t=>{e.parameters[t]===void 0?r.push(t):r.push(t+`=`+e.parameters[t])}),t+=`a=fmtp:`+n+` `+r.join(`;`)+`\r
`}return t},n.parseRtcpFb=function(e){let t=e.substring(e.indexOf(` `)+1).split(` `);return{type:t.shift(),parameter:t.join(` `)}},n.writeRtcpFb=function(e){let t=``,n=e.payloadType;return e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(e=>{t+=`a=rtcp-fb:`+n+` `+e.type+(e.parameter&&e.parameter.length?` `+e.parameter:``)+`\r
`}),t},n.parseSsrcMedia=function(e){let t=e.indexOf(` `),n={ssrc:parseInt(e.substring(7,t),10)},r=e.indexOf(`:`,t);return r>-1?(n.attribute=e.substring(t+1,r),n.value=e.substring(r+1)):n.attribute=e.substring(t+1),n},n.parseSsrcGroup=function(e){let t=e.substring(13).split(` `);return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}},n.getMid=function(e){let t=n.matchPrefix(e,`a=mid:`)[0];if(t)return t.substring(6)},n.parseFingerprint=function(e){let t=e.substring(14).split(` `);return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}},n.getDtlsParameters=function(e,t){return{role:`auto`,fingerprints:n.matchPrefix(e+t,`a=fingerprint:`).map(n.parseFingerprint)}},n.writeDtlsParameters=function(e,t){let n=`a=setup:`+t+`\r
`;return e.fingerprints.forEach(e=>{n+=`a=fingerprint:`+e.algorithm+` `+e.value+`\r
`}),n},n.parseCryptoLine=function(e){let t=e.substring(9).split(` `);return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}},n.writeCryptoLine=function(e){return`a=crypto:`+e.tag+` `+e.cryptoSuite+` `+(typeof e.keyParams==`object`?n.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?` `+e.sessionParams.join(` `):``)+`\r
`},n.parseCryptoKeyParams=function(e){if(e.indexOf(`inline:`)!==0)return null;let t=e.substring(7).split(`|`);return{keyMethod:`inline`,keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(`:`)[0]:void 0,mkiLength:t[2]?t[2].split(`:`)[1]:void 0}},n.writeCryptoKeyParams=function(e){return e.keyMethod+`:`+e.keySalt+(e.lifeTime?`|`+e.lifeTime:``)+(e.mkiValue&&e.mkiLength?`|`+e.mkiValue+`:`+e.mkiLength:``)},n.getCryptoParameters=function(e,t){return n.matchPrefix(e+t,`a=crypto:`).map(n.parseCryptoLine)},n.getIceParameters=function(e,t){let r=n.matchPrefix(e+t,`a=ice-ufrag:`)[0],i=n.matchPrefix(e+t,`a=ice-pwd:`)[0];return r&&i?{usernameFragment:r.substring(12),password:i.substring(10)}:null},n.writeIceParameters=function(e){let t=`a=ice-ufrag:`+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(t+=`a=ice-lite\r
`),t},n.parseRtpParameters=function(e){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=n.splitLines(e)[0].split(` `);t.profile=r[2];for(let i=3;i<r.length;i++){let a=r[i],o=n.matchPrefix(e,`a=rtpmap:`+a+` `)[0];if(o){let r=n.parseRtpMap(o),i=n.matchPrefix(e,`a=fmtp:`+a+` `);switch(r.parameters=i.length?n.parseFmtp(i[0]):{},r.rtcpFeedback=n.matchPrefix(e,`a=rtcp-fb:`+a+` `).map(n.parseRtcpFb),t.codecs.push(r),r.name.toUpperCase()){case`RED`:case`ULPFEC`:t.fecMechanisms.push(r.name.toUpperCase())}}}n.matchPrefix(e,`a=extmap:`).forEach(e=>{t.headerExtensions.push(n.parseExtmap(e))});let i=n.matchPrefix(e,`a=rtcp-fb:* `).map(n.parseRtcpFb);return t.codecs.forEach(e=>{i.forEach(t=>{e.rtcpFeedback.find(e=>e.type===t.type&&e.parameter===t.parameter)||e.rtcpFeedback.push(t)})}),t},n.writeRtpDescription=function(e,t){let r=``;r+=`m=`+e+` `,r+=t.codecs.length>0?`9`:`0`,r+=` `+(t.profile||`UDP/TLS/RTP/SAVPF`)+` `,r+=t.codecs.map(e=>e.preferredPayloadType===void 0?e.payloadType:e.preferredPayloadType).join(` `)+`\r
`,r+=`c=IN IP4 0.0.0.0\r
`,r+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(e=>{r+=n.writeRtpMap(e),r+=n.writeFmtp(e),r+=n.writeRtcpFb(e)});let i=0;return t.codecs.forEach(e=>{e.maxptime>i&&(i=e.maxptime)}),i>0&&(r+=`a=maxptime:`+i+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(e=>{r+=n.writeExtmap(e)}),r},n.parseRtpEncodingParameters=function(e){let t=[],r=n.parseRtpParameters(e),i=r.fecMechanisms.indexOf(`RED`)!==-1,a=r.fecMechanisms.indexOf(`ULPFEC`)!==-1,o=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`cname`),s=o.length>0&&o[0].ssrc,c,l=n.matchPrefix(e,`a=ssrc-group:FID`).map(e=>e.substring(17).split(` `).map(e=>parseInt(e,10)));l.length>0&&l[0].length>1&&l[0][0]===s&&(c=l[0][1]),r.codecs.forEach(e=>{if(e.name.toUpperCase()===`RTX`&&e.parameters.apt){let n={ssrc:s,codecPayloadType:parseInt(e.parameters.apt,10)};s&&c&&(n.rtx={ssrc:c}),t.push(n),i&&(n=JSON.parse(JSON.stringify(n)),n.fec={ssrc:s,mechanism:a?`red+ulpfec`:`red`},t.push(n))}}),t.length===0&&s&&t.push({ssrc:s});let u=n.matchPrefix(e,`b=`);return u.length&&(u=u[0].indexOf(`b=TIAS:`)===0?parseInt(u[0].substring(7),10):u[0].indexOf(`b=AS:`)===0?parseInt(u[0].substring(5),10)*1e3*.95-16e3:void 0,t.forEach(e=>{e.maxBitrate=u})),t},n.parseRtcpParameters=function(e){let t={},r=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`cname`)[0];r&&(t.cname=r.value,t.ssrc=r.ssrc);let i=n.matchPrefix(e,`a=rtcp-rsize`);return t.reducedSize=i.length>0,t.compound=i.length===0,t.mux=n.matchPrefix(e,`a=rtcp-mux`).length>0,t},n.writeRtcpParameters=function(e){let t=``;return e.reducedSize&&(t+=`a=rtcp-rsize\r
`),e.mux&&(t+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(t+=`a=ssrc:`+e.ssrc+` cname:`+e.cname+`\r
`),t},n.parseMsid=function(e){let t,r=n.matchPrefix(e,`a=msid:`);if(r.length===1)return t=r[0].substring(7).split(` `),{stream:t[0],track:t[1]};let i=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`msid`);if(i.length>0)return t=i[0].value.split(` `),{stream:t[0],track:t[1]}},n.parseSctpDescription=function(e){let t=n.parseMLine(e),r=n.matchPrefix(e,`a=max-message-size:`),i;r.length>0&&(i=parseInt(r[0].substring(19),10)),isNaN(i)&&(i=65536);let a=n.matchPrefix(e,`a=sctp-port:`);if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:t.fmt,maxMessageSize:i};let o=n.matchPrefix(e,`a=sctpmap:`);if(o.length>0){let e=o[0].substring(10).split(` `);return{port:parseInt(e[0],10),protocol:e[1],maxMessageSize:i}}},n.writeSctpDescription=function(e,t){let n=[];return n=e.protocol===`DTLS/SCTP`?[`m=`+e.kind+` 9 `+e.protocol+` `+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,`a=sctpmap:`+t.port+` `+t.protocol+` 65535\r
`]:[`m=`+e.kind+` 9 `+e.protocol+` `+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,`a=sctp-port:`+t.port+`\r
`],t.maxMessageSize!==void 0&&n.push(`a=max-message-size:`+t.maxMessageSize+`\r
`),n.join(``)},n.generateSessionId=function(){return Math.random().toString().substr(2,22)},n.writeSessionBoilerplate=function(e,t,r){let i,a=t===void 0?2:t;return i=e||n.generateSessionId(),`v=0\r
o=`+(r||`thisisadapterortc`)+` `+i+` `+a+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},n.getDirection=function(e,t){let r=n.splitLines(e);for(let e=0;e<r.length;e++)switch(r[e]){case`a=sendrecv`:case`a=sendonly`:case`a=recvonly`:case`a=inactive`:return r[e].substring(2)}return t?n.getDirection(t):`sendrecv`},n.getKind=function(e){return n.splitLines(e)[0].split(` `)[0].substring(2)},n.isRejected=function(e){return e.split(` `,2)[1]===`0`},n.parseMLine=function(e){let t=n.splitLines(e)[0].substring(2).split(` `);return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(` `)}},n.parseOLine=function(e){let t=n.matchPrefix(e,`o=`)[0].substring(2).split(` `);return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}},n.isValidSDP=function(e){if(typeof e!=`string`||e.length===0)return!1;let t=n.splitLines(e);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!==`=`)return!1;return!0},typeof t==`object`&&(t.exports=n)})),C9=s({removeExtmapAllowMixed:()=>rS,shimAddIceCandidateNullOrEmpty:()=>iS,shimConnectionState:()=>nS,shimMaxMessageSize:()=>eS,shimParameterlessSetLocalDescription:()=>aS,shimRTCIceCandidate:()=>T9,shimRTCIceCandidateRelayProtocol:()=>E9,shimSendThrowTypeError:()=>tS}),w9=l(S9());function T9(e){if(!e.RTCIceCandidate||e.RTCIceCandidate&&`foundation`in e.RTCIceCandidate.prototype)return;let t=e.RTCIceCandidate;e.RTCIceCandidate=function(e){if(typeof e==`object`&&e.candidate&&e.candidate.indexOf(`a=`)===0&&(e=JSON.parse(JSON.stringify(e)),e.candidate=e.candidate.substring(2)),e.candidate&&e.candidate.length){let n=new t(e),r=w9.default.parseCandidate(e.candidate);for(let e in r)e in n||Object.defineProperty(n,e,{value:r[e]});return n.toJSON=function(){return{candidate:n.candidate,sdpMid:n.sdpMid,sdpMLineIndex:n.sdpMLineIndex,usernameFragment:n.usernameFragment}},n}return new t(e)},e.RTCIceCandidate.prototype=t.prototype,i7(e,`icecandidate`,t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new e.RTCIceCandidate(t.candidate),writable:`false`}),t))}function E9(e){!e.RTCIceCandidate||e.RTCIceCandidate&&`relayProtocol`in e.RTCIceCandidate.prototype||i7(e,`icecandidate`,e=>{if(e.candidate){let t=w9.default.parseCandidate(e.candidate.candidate);t.type===`relay`&&(e.candidate.relayProtocol={0:`tls`,1:`tcp`,2:`udp`}[t.priority>>24])}return e})}function eS(e,t){if(!e.RTCPeerConnection||t.browser===`chrome`&&t.version>102||t.browser===`firefox`&&t.version>=113)return;`sctp`in e.RTCPeerConnection.prototype||Object.defineProperty(e.RTCPeerConnection.prototype,"sctp",{get(){return this._sctp===void 0?null:this._sctp}});let n=function(e){if(!e||!e.sdp)return!1;let t=w9.default.splitSections(e.sdp);return t.shift(),t.some(e=>{let t=w9.default.parseMLine(e);return t&&t.kind===`application`&&t.protocol.indexOf(`SCTP`)!==-1})},r=function(e){let t=e.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(t===null||t.length<2)return-1;let n=parseInt(t[1],10);return n===n?n:-1},i=function(e){let n=65536;return t.browser===`firefox`&&(n=t.version<57?e===-1?16384:0x7ffffff5:t.version<60?t.version===57?65535:65536:0x7ffffff5),n},a=function(e,n){let r=65536;t.browser===`firefox`&&t.version===57&&(r=65535);let i=w9.default.matchPrefix(e.sdp,`a=max-message-size:`);return i.length>0?r=parseInt(i[0].substring(19),10):t.browser===`firefox`&&n!==-1&&(r=0x7ffffff5),r},o=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser===`chrome`&&t.version>=76){let{sdpSemantics:e}=this.getConfiguration();e===`plan-b`&&Object.defineProperty(this,"sctp",{get(){return this._sctp===void 0?null:this._sctp},enumerable:!0,configurable:!0})}if(n(arguments[0])){let e=r(arguments[0]),t=i(e),n=a(arguments[0],e),o;o=t===0&&n===0?1/0:t===0||n===0?Math.max(t,n):Math.min(t,n);let s={};Object.defineProperty(s,"maxMessageSize",{get(){return o}}),this._sctp=s}return o.apply(this,arguments)}}function tS(e,t){if(!(e.RTCPeerConnection&&`createDataChannel`in e.RTCPeerConnection.prototype)||t.browser===`chrome`&&t.version>=149||t.browser===`firefox`&&t.version>60)return;function n(e,t){let n=e.send;e.send=function(){let r=arguments[0],i=r.length||r.size||r.byteLength;if(e.readyState===`open`&&t.sctp&&i>t.sctp.maxMessageSize)throw TypeError(`Message too large (can send a maximum of `+t.sctp.maxMessageSize+` bytes)`);return n.apply(e,arguments)}}let r=e.RTCPeerConnection.prototype.createDataChannel;e.RTCPeerConnection.prototype.createDataChannel=function(){let e=r.apply(this,arguments);return n(e,this),e},i7(e,`datachannel`,e=>(n(e.channel,e.target),e))}function nS(e){if(!e.RTCPeerConnection||`connectionState`in e.RTCPeerConnection.prototype)return;let t=e.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:`connected`,checking:`connecting`}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener(`connectionstatechange`,this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener(`connectionstatechange`,this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),[`setLocalDescription`,`setRemoteDescription`].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=e=>{let t=e.target;if(t._lastConnectionState!==t.connectionState){t._lastConnectionState=t.connectionState;let n=new Event(`connectionstatechange`,e);t.dispatchEvent(n)}return e},this.addEventListener(`iceconnectionstatechange`,this._connectionstatechangepoly)),n.apply(this,arguments)}})}function rS(e,t){if(!e.RTCPeerConnection||t.browser===`chrome`&&t.version>=71||t.browser===`safari`&&t._safariVersion>=13.1)return;let n=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(t){if(t&&t.sdp&&t.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let n=t.sdp.split(`
`).filter(e=>e.trim()!==`a=extmap-allow-mixed`).join(`
`);e.RTCSessionDescription&&t instanceof e.RTCSessionDescription?arguments[0]=new e.RTCSessionDescription({type:t.type,sdp:n}):t.sdp=n}return n.apply(this,arguments)}}function iS(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.addIceCandidate;n&&n.length!==0&&(e.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser===`chrome`&&t.version<78||t.browser===`firefox`&&t.version<68||t.browser===`safari`)&&arguments[0]&&arguments[0].candidate===``?Promise.resolve():n.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function aS(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.setLocalDescription;n&&n.length!==0&&(e.RTCPeerConnection.prototype.setLocalDescription=function(){let e=arguments[0]||{};if(typeof e!=`object`||e.type&&e.sdp)return n.apply(this,arguments);if(!(e={type:e.type,sdp:e.sdp}).type)switch(this.signalingState){case`stable`:case`have-local-offer`:case`have-remote-pranswer`:e.type=`offer`;break;default:e.type=`answer`}return e.sdp||e.type!==`offer`&&e.type!==`answer`?n.apply(this,[e]):(e.type===`offer`?this.createOffer:this.createAnswer).apply(this).then(e=>n.apply(this,[e]))})}var oS=function({window:e}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let n=s7,r=l7(e),i={browserDetails:r,commonShim:C9,extractVersion:r7,disableLog:a7,disableWarnings:o7,sdp:w9};switch(r.browser){case`chrome`:if(!g7||!C7||!t.shimChrome)return n(`Chrome shim is not included in this adapter release.`),i;if(r.version===null)return n(`Chrome shim can not determine version, not shimming.`),i;n(`adapter.js shimming chrome.`),i.browserShim=g7,iS(e,r),aS(e,r),h7(e,r),_7(e,r),C7(e,r),v7(e,r),S7(e,r),y7(e,r),b7(e,r),w7(e,r),T9(e,r),E9(e,r),nS(e,r),eS(e,r),tS(e,r),rS(e,r);break;case`firefox`:if(!e9||!n9||!t.shimFirefox)return n(`Firefox shim is not included in this adapter release.`),i;n(`adapter.js shimming firefox.`),i.browserShim=e9,iS(e,r),aS(e,r),T7(e,r),n9(e,r),r9(e,r),t9(e,r),o9(e,r),i9(e,r),a9(e,r),s9(e,r),c9(e,r),l9(e,r),u9(e,r),d9(e,r),T9(e,r),nS(e,r),eS(e,r),tS(e,r);break;case`safari`:if(!f9||!t.shimSafari)return n(`Safari shim is not included in this adapter release.`),i;n(`adapter.js shimming safari.`),i.browserShim=f9,iS(e,r),aS(e,r),v9(e,r),b9(e,r),h9(e,r),p9(e,r),m9(e,r),y9(e,r),g9(e,r),x9(e,r),T9(e,r),E9(e,r),eS(e,r),tS(e,r),rS(e,r);break;default:n(`Unsupported browser!`)}return i}({window:typeof window>`u`?void 0:window});function sS(e,t,n,r){Object.defineProperty(e,t,{get:n,set:r,enumerable:!0,configurable:!0})}var cS=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU),i=0,a=0;for(;a<n;){let o=Math.min(n,a+this.chunkedMTU),s=e.slice(a,o),c={__peerData:this._dataCount,n:i,data:s,total:r};t.push(c),a=o,i++}return this._dataCount++,t}}};function lS(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.byteLength;return n}var uS=oS.default||oS,dS=new class{isWebRTCSupported(){return typeof RTCPeerConnection<`u`}isBrowserSupported(){let e=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(e)?e===`chrome`?t>=this.minChromeVersion:e===`firefox`?t>=this.minFirefoxVersion:e===`safari`&&!this.isIOS&&t>=this.minSafariVersion:!1}getBrowser(){return uS.browserDetails.browser}getVersion(){return uS.browserDetails.version||0}isUnifiedPlanSupported(){let e=this.getBrowser(),t=uS.browserDetails.version||0;if(e===`chrome`&&t<this.minChromeVersion)return!1;if(e===`firefox`&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!(`currentDirection`in RTCRtpTransceiver.prototype))return!1;let n,r=!1;try{(n=new RTCPeerConnection).addTransceiver(`audio`),r=!0}catch{}finally{n&&n.close()}return r}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<`u`&&[`iPad`,`iPhone`,`iPod`].includes(navigator.platform),this.supportedBrowsers=[`firefox`,`chrome`,`safari`],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},fS=e=>!e||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(e),pS=()=>Math.random().toString(36).slice(2),mS={iceServers:[{urls:`stun:stun.l.google.com:19302`},{urls:[`turn:eu-0.turn.peerjs.com:3478`,`turn:us-0.turn.peerjs.com:3478`],username:`peerjs`,credential:`peerjsp`}],sdpSemantics:`unified-plan`},hS=new class extends cS{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(e){e.target&&t(e.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol===`https:`}constructor(...e){super(...e),this.CLOUD_HOST=`0.peerjs.com`,this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=mS,this.browser=dS.getBrowser(),this.browserVersion=dS.getVersion(),this.pack=T5,this.unpack=w5,this.supports=function(){let e={browser:dS.isBrowserSupported(),webRTC:dS.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1},t;if(!e.webRTC)return e;try{t=new RTCPeerConnection(mS),e.audioVideo=!0;let n;try{n=t.createDataChannel(`_PEERJSTEST`,{ordered:!0}),e.data=!0,e.reliable=!!n.ordered;try{n.binaryType=`blob`,e.binaryBlob=!dS.isIOS}catch{}}catch{}finally{n&&n.close()}}catch{}finally{t&&t.close()}return e}(),this.validateId=fS,this.randomToken=pS}},gS=`PeerJS: `,Z=new class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[gS,...t];for(let e in n)n[e]instanceof Error&&(n[e]=`(`+n[e].name+`) `+n[e].message);e>=3?console.log(...n):e>=2?console.warn(`WARNING`,...n):e>=1&&console.error(`ERROR`,...n)}constructor(){this._logLevel=0}},_S={},vS=Object.prototype.hasOwnProperty,yS=`~`;function bS(){}Object.create&&(bS.prototype=Object.create(null),new bS().__proto__||(yS=!1));function xS(e,t,n){this.fn=e,this.context=t,this.once=n||!1}function SS(e,t,n,r,i){if(typeof n!=`function`)throw TypeError(`The listener must be a function`);var a=new xS(n,r||e,i),o=yS?yS+t:t;return e._events[o]?e._events[o].fn?e._events[o]=[e._events[o],a]:e._events[o].push(a):(e._events[o]=a,e._eventsCount++),e}function CS(e,t){--e._eventsCount===0?e._events=new bS:delete e._events[t]}function wS(){this._events=new bS,this._eventsCount=0}wS.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)vS.call(t,n)&&e.push(yS?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e},wS.prototype.listeners=function(e){var t=yS?yS+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,i=n.length,a=Array(i);r<i;r++)a[r]=n[r].fn;return a},wS.prototype.listenerCount=function(e){var t=yS?yS+e:e,n=this._events[t];return n?n.fn?1:n.length:0},wS.prototype.emit=function(e,t,n,r,i,a){var o=yS?yS+e:e;if(!this._events[o])return!1;var s=this._events[o],c=arguments.length,l,u;if(s.fn){switch(s.once&&this.removeListener(e,s.fn,void 0,!0),c){case 1:return s.fn.call(s.context),!0;case 2:return s.fn.call(s.context,t),!0;case 3:return s.fn.call(s.context,t,n),!0;case 4:return s.fn.call(s.context,t,n,r),!0;case 5:return s.fn.call(s.context,t,n,r,i),!0;case 6:return s.fn.call(s.context,t,n,r,i,a),!0}for(u=1,l=Array(c-1);u<c;u++)l[u-1]=arguments[u];s.fn.apply(s.context,l)}else{var d=s.length,f;for(u=0;u<d;u++)switch(s[u].once&&this.removeListener(e,s[u].fn,void 0,!0),c){case 1:s[u].fn.call(s[u].context);break;case 2:s[u].fn.call(s[u].context,t);break;case 3:s[u].fn.call(s[u].context,t,n);break;case 4:s[u].fn.call(s[u].context,t,n,r);break;default:if(!l)for(f=1,l=Array(c-1);f<c;f++)l[f-1]=arguments[f];s[u].fn.apply(s[u].context,l)}}return!0},wS.prototype.on=function(e,t,n){return SS(this,e,t,n,!1)},wS.prototype.once=function(e,t,n){return SS(this,e,t,n,!0)},wS.prototype.removeListener=function(e,t,n,r){var i=yS?yS+e:e;if(!this._events[i])return this;if(!t)return CS(this,i),this;var a=this._events[i];if(a.fn)a.fn!==t||r&&!a.once||n&&a.context!==n||CS(this,i);else{for(var o=0,s=[],c=a.length;o<c;o++)(a[o].fn!==t||r&&!a[o].once||n&&a[o].context!==n)&&s.push(a[o]);s.length?this._events[i]=s.length===1?s[0]:s:CS(this,i)}return this},wS.prototype.removeAllListeners=function(e){var t;return e?(t=yS?yS+e:e,this._events[t]&&CS(this,t)):(this._events=new bS,this._eventsCount=0),this},wS.prototype.off=wS.prototype.removeListener,wS.prototype.addListener=wS.prototype.on,wS.prefixed=yS,wS.EventEmitter=wS,_S=wS;var TS={};sS(TS,`ConnectionType`,()=>ES),sS(TS,`PeerErrorType`,()=>eC),sS(TS,`BaseConnectionErrorType`,()=>tC),sS(TS,`DataConnectionErrorType`,()=>nC),sS(TS,`SerializationType`,()=>rC),sS(TS,`SocketEventType`,()=>iC),sS(TS,`ServerMessageType`,()=>aC);var ES=function(e){return e.Data=`data`,e.Media=`media`,e}({}),eC=function(e){return e.BrowserIncompatible=`browser-incompatible`,e.Disconnected=`disconnected`,e.InvalidID=`invalid-id`,e.InvalidKey=`invalid-key`,e.Network=`network`,e.PeerUnavailable=`peer-unavailable`,e.SslUnavailable=`ssl-unavailable`,e.ServerError=`server-error`,e.SocketError=`socket-error`,e.SocketClosed=`socket-closed`,e.UnavailableID=`unavailable-id`,e.WebRTC=`webrtc`,e}({}),tC=function(e){return e.NegotiationFailed=`negotiation-failed`,e.ConnectionClosed=`connection-closed`,e}({}),nC=function(e){return e.NotOpenYet=`not-open-yet`,e.MessageToBig=`message-too-big`,e}({}),rC=function(e){return e.Binary=`binary`,e.BinaryUTF8=`binary-utf8`,e.JSON=`json`,e.None=`raw`,e}({}),iC=function(e){return e.Message=`message`,e.Disconnected=`disconnected`,e.Error=`error`,e.Close=`close`,e}({}),aC=function(e){return e.Heartbeat=`HEARTBEAT`,e.Candidate=`CANDIDATE`,e.Offer=`OFFER`,e.Answer=`ANSWER`,e.Open=`OPEN`,e.Error=`ERROR`,e.IdTaken=`ID-TAKEN`,e.InvalidKey=`INVALID-KEY`,e.Leave=`LEAVE`,e.Expire=`EXPIRE`,e}({}),oC=`1.5.5`,sC=class extends _S.EventEmitter{constructor(e,t,n,r,i,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?`wss://`:`ws://`;this._baseUrl=o+t+`:`+n+r+`peerjs?key=`+i}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;!this._socket&&this._disconnected&&(this._socket=new WebSocket(n+`&version=1.5.5`),this._disconnected=!1,this._socket.onmessage=e=>{let t;try{t=JSON.parse(e.data),Z.log(`Server message received:`,t)}catch{Z.log(`Invalid server message`,e.data);return}this.emit(iC.Message,t)},this._socket.onclose=e=>{this._disconnected||(Z.log(`Socket closed.`,e),this._cleanup(),this._disconnected=!0,this.emit(iC.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Z.log(`Socket open`),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Z.log(`Cannot send heartbeat, because socket closed`);return}let e=JSON.stringify({type:aC.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(iC.Error,`Invalid message`);return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||=(this._cleanup(),!0)}_cleanup(){this._socket&&=(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),void 0),clearTimeout(this._wsPingTimer)}},cC=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===ES.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,r={ordered:!!e.reliable},i=t.createDataChannel(n.label,r);n._initializeDataChannel(i),this._makeOffer()}else this.handleSDP(`OFFER`,e.sdp)}_startPeerConnection(){Z.log(`Creating RTCPeerConnection.`);let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,i=this.connection.provider;Z.log(`Listening for ICE candidates.`),e.onicecandidate=e=>{e.candidate&&e.candidate.candidate&&(Z.log(`Received ICE candidates for ${t}:`,e.candidate),i.socket.send({type:aC.Candidate,payload:{candidate:e.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case`failed`:Z.log(`iceConnectionState is failed, closing connections to `+t),this.connection.emitError(tC.NegotiationFailed,`Negotiation of connection to `+t+` failed.`),this.connection.close();break;case`closed`:Z.log(`iceConnectionState is closed, closing connections to `+t),this.connection.emitError(tC.ConnectionClosed,`Connection to `+t+` closed.`),this.connection.close();break;case`disconnected`:Z.log(`iceConnectionState changed to disconnected on the connection with `+t);break;case`completed`:e.onicecandidate=()=>{}}this.connection.emit(`iceStateChanged`,e.iceConnectionState)},Z.log(`Listening for data channel`),e.ondatachannel=e=>{Z.log(`Received data channel`);let r=e.channel;i.getConnection(t,n)._initializeDataChannel(r)},Z.log(`Listening for remote stream`),e.ontrack=e=>{Z.log(`Received remote stream`);let r=e.streams[0],a=i.getConnection(t,n);if(a.type===ES.Media){let e=a;this._addStreamToMediaConnection(r,e)}}}cleanup(){Z.log(`Cleaning up PeerConnection to `+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!==`closed`,n=!1,r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!==`closed`),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Z.log(`Created offer.`),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==`function`&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Z.log(`Set localDescription:`,n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ES.Data){let e=this.connection;r={...r,label:e.label,reliable:e.reliable,serialization:e.serialization}}t.socket.send({type:aC.Offer,payload:r,dst:this.connection.peer})}catch(e){e!=`OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer`&&(t.emitError(eC.WebRTC,e),Z.log(`Failed to setLocalDescription, `,e))}}catch(e){t.emitError(eC.WebRTC,e),Z.log(`Failed to createOffer, `,e)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Z.log(`Created answer.`),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==`function`&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Z.log(`Set localDescription:`,n,`for:${this.connection.peer}`),t.socket.send({type:aC.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(e){t.emitError(eC.WebRTC,e),Z.log(`Failed to setLocalDescription, `,e)}}catch(e){t.emitError(eC.WebRTC,e),Z.log(`Failed to create answer, `,e)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,r=this.connection.provider;Z.log(`Setting remote description`,t);let i=this;try{await n.setRemoteDescription(t),Z.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e===`OFFER`&&await i._makeAnswer()}catch(e){r.emitError(eC.WebRTC,e),Z.log(`Failed to setRemoteDescription, `,e)}}async handleCandidate(e){Z.log(`handleCandidate:`,e);try{await this.connection.peerConnection.addIceCandidate(e),Z.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(eC.WebRTC,e),Z.log(`Failed to handleCandidate, `,e)}}_addTracksToConnection(e,t){if(Z.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Z.error(`Your browser does't support RTCPeerConnection#addTrack. Ignored.`);e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Z.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},lC=class extends _S.EventEmitter{emitError(e,t){Z.error(`Error:`,t),this.emit(`error`,new uC(`${e}`,t))}},uC=class extends Error{constructor(e,t){typeof t==`string`?super(t):(super(),Object.assign(this,t)),this.type=e}},dC=class extends lC{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},fC=class e extends dC{static#e=this.ID_PREFIX=`mc_`;get type(){return ES.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,n,r){super(t,n,r),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||e.ID_PREFIX+hS.randomToken(),this._negotiator=new cC(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Z.log(`DC#${this.connectionId} dc connection success`),this.emit(`willCloseOnRemote`)},this.dataChannel.onclose=()=>{Z.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Z.log(`Receiving stream`,e),this._remoteStream=e,super.emit(`stream`,e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case aC.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case aC.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Z.warn(`Unrecognized message type:${t} from peer:${this.peer}`)}}answer(e,t={}){if(this._localStream){Z.warn(`Local stream already exists on this MediaConnection. Are you answering a call twice?`);return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let e of n)this.handleMessage(e);this._open=!0}close(){this._negotiator&&=(this._negotiator.cleanup(),null),this._localStream=null,this._remoteStream=null,this.provider&&=(this.provider._removeConnection(this),null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit(`close`))}},pC=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?`https`:`http`,{host:n,port:r,path:i,key:a}=this._options,o=new URL(`${t}://${n}:${r}${i}${a}/${e}`);return o.searchParams.set(`ts`,`${Date.now()}${Math.random()}`),o.searchParams.set(`version`,oC),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest(`id`);if(e.status!==200)throw Error(`Error. Status:${e.status}`);return e.text()}catch(e){Z.error(`Error retrieving ID`,e);let t=``;throw this._options.path===`/`&&this._options.host!==hS.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),Error(`Could not get an ID from the server.`+t)}}async listAllPeers(){try{let e=await this._buildRequest(`peers`);if(e.status!==200){if(e.status===401){let e=``;throw e=this._options.host===hS.CLOUD_HOST?`It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.`:"You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",Error(`It doesn't look like you have permission to list peers IDs. `+e)}throw Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Z.error(`Error retrieving list peers`,e),Error(`Could not get list peers from the server.`+e)}}},mC=class e extends dC{static#e=this.ID_PREFIX=`dc_`;static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ES.Data}constructor(t,n,r){super(t,n,r),this.connectionId=this.options.connectionId||e.ID_PREFIX+pS(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new cC(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Z.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit(`open`)},this.dataChannel.onmessage=e=>{Z.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Z.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){e?.flush?this.send({__peerData:{type:`close`}}):(this._negotiator&&=(this._negotiator.cleanup(),null),this.provider&&=(this.provider._removeConnection(this),null),this.dataChannel&&=(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,null),this.open&&(this._open=!1,super.emit(`close`)))}send(e,t=!1){if(!this.open)this.emitError(nC.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");else return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case aC.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case aC.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Z.warn(`Unrecognized message type:`,e.type,`from peer:`,this.peer)}}},hC=class extends mC{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType=`arraybuffer`,this.dataChannel.addEventListener(`message`,e=>this._handleDataMessage(e))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>mC.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(e){return Z.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){e?.flush?this.send({__peerData:{type:`close`}}):(this._buffer=[],this._bufferSize=0,super.close())}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},gC=class extends hC{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new cS,this.serialization=rC.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=w5(e),n=t.__peerData;if(n){if(n.type===`close`){this.close();return}this._handleChunk(t)}else this.emit(`data`,t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let e=lS(n.data);this._handleDataMessage({data:e})}}_send(e,t){let n=T5(e);if(n instanceof Promise)return this._send_blob(n);!t&&n.byteLength>this.chunker.chunkedMTU?this._sendChunks(n):this._bufferedSend(n)}async _send_blob(e){let t=await e;t.byteLength>this.chunker.chunkedMTU?this._sendChunks(t):this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Z.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let e of t)this.send(e,!0)}},_C=class extends hC{_handleDataMessage({data:e}){super.emit(`data`,e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=rC.None}},vC=class extends hC{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;n&&n.type===`close`?this.close():this.emit(`data`,t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));n.byteLength>=hS.chunkedMTU?this.emitError(nC.MessageToBig,`Message too big for JSON channel`):this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=rC.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}},yC=class e extends lC{static#e=this.DEFAULT_KEY=`peerjs`;get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,n){super(),this._serializers={raw:_C,json:vC,binary:gC,"binary-utf8":gC,default:gC},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let r;t&&t.constructor==Object?n=t:t&&(r=t.toString()),n={debug:0,host:hS.CLOUD_HOST,port:hS.CLOUD_PORT,path:`/`,key:e.DEFAULT_KEY,token:hS.randomToken(),config:hS.defaultConfig,referrerPolicy:`strict-origin-when-cross-origin`,serializers:{},...n},this._options=n,this._serializers={...this._serializers,...this.options.serializers},this._options.host===`/`&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!==`/`&&(this._options.path=`/`+this._options.path),this._options.path[this._options.path.length-1]!==`/`&&(this._options.path+=`/`)),this._options.secure===void 0&&this._options.host!==hS.CLOUD_HOST?this._options.secure=hS.isSecure():this._options.host==hS.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Z.setLogFunction(this._options.logFunction),Z.logLevel=this._options.debug||0,this._api=new pC(n),this._socket=this._createServerConnection(),!hS.supports.audioVideo&&!hS.supports.data?this._delayedAbort(eC.BrowserIncompatible,`The current browser does not support WebRTC`):r&&!hS.validateId(r)?this._delayedAbort(eC.InvalidID,`ID "${r}" is invalid`):r?this._initialize(r):this._api.retrieveId().then(e=>this._initialize(e)).catch(e=>this._abort(eC.ServerError,e))}_createServerConnection(){let e=new sC(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(iC.Message,e=>{this._handleMessage(e)}),e.on(iC.Error,e=>{this._abort(eC.SocketError,e)}),e.on(iC.Disconnected,()=>{this.disconnected||(this.emitError(eC.Network,`Lost connection to server.`),this.disconnect())}),e.on(iC.Close,()=>{this.disconnected||this._abort(eC.SocketClosed,`Underlying socket is already closed.`)}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,r=e.src;switch(t){case aC.Open:this._lastServerId=this.id,this._open=!0,this.emit(`open`,this.id);break;case aC.Error:this._abort(eC.ServerError,n.msg);break;case aC.IdTaken:this._abort(eC.UnavailableID,`ID "${this.id}" is taken`);break;case aC.InvalidKey:this._abort(eC.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case aC.Leave:Z.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case aC.Expire:this.emitError(eC.PeerUnavailable,`Could not connect to peer ${r}`);break;case aC.Offer:{let e=n.connectionId,t=this.getConnection(r,e);if(t&&(t.close(),Z.warn(`Offer received for existing Connection ID:${e}`)),n.type===ES.Media){let i=new fC(r,this,{connectionId:e,_payload:n,metadata:n.metadata});t=i,this._addConnection(r,t),this.emit(`call`,i)}else if(n.type===ES.Data){let i=new this._serializers[n.serialization](r,this,{connectionId:e,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});t=i,this._addConnection(r,t),this.emit(`connection`,i)}else{Z.warn(`Received malformed connection type:${n.type}`);return}let i=this._getMessages(e);for(let e of i)t.handleMessage(e);break}default:{if(!n){Z.warn(`You received a malformed message from ${r} of type ${t}`);return}let i=n.connectionId,a=this.getConnection(r,i);a&&a.peerConnection?a.handleMessage(e):i?this._storeMessage(i,e):Z.warn(`You received an unrecognized message:`,e)}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:`default`,...t},this.disconnected){Z.warn(`You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available.`),this.emitError(eC.Disconnected,`Cannot connect to new Peer after disconnecting from server.`);return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Z.warn(`You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect.`),this.emitError(eC.Disconnected,`Cannot connect to new Peer after disconnecting from server.`);return}if(!t){Z.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new fC(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Z.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let e of n)if(e.connectionId===t)return e;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Z.error(`Aborting!`),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Z.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit(`close`))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let e of t)e.close()}disconnect(){if(this.disconnected)return;let e=this.id;Z.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit(`disconnected`,e)}reconnect(){if(this.disconnected&&!this.destroyed)Z.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else if(this.destroyed)throw Error(`This peer cannot reconnect to the server. It has already been destroyed.`);else if(!this.disconnected&&!this.open)Z.error(`In a hurry? We're still trying to make the initial connection!`);else throw Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}listAllPeers(e=e=>{}){this._api.listAllPeers().then(t=>e(t)).catch(e=>this._abort(eC.ServerError,e))}},bC=[`wss://broker.emqx.io:8084/mqtt`,`wss://broker.hivemq.com:8884/mqtt`,`wss://test.mosquitto.org:8081/mqtt`],xC=new TextEncoder,SC=new TextDecoder;function CC(e){let t=xC.encode(e);return[t.length>>8,t.length&255,...t]}function wC(e){let t=[];do{let n=e%128;(e=Math.floor(e/128))>0&&(n|=128),t.push(n)}while(e>0);return t}function TC(e,t){let n=t instanceof Uint8Array?t:Uint8Array.from(t),r=[e,...wC(n.length)],i=new Uint8Array(r.length+n.length);return i.set(r),i.set(n,r.length),i}var EC=class{constructor(e){this.url=e,this.subs=new Set,this.onMessage=()=>{},this.onClose=()=>{},this.open=!1,this.buf=new Uint8Array,this.pid=1}connect(e=7e3){return new Promise((t,n)=>{let r;try{r=new WebSocket(this.url,`mqtt`)}catch(e){n(e);return}this.ws=r,r.binaryType=`arraybuffer`;let i=setTimeout(()=>{n(Error(`délai`));try{r.close()}catch{}},e);this.connOk=()=>{clearTimeout(i),this.open=!0,t(this)},r.onopen=()=>{let e=`mr`+Math.random().toString(36).slice(2,12);r.send(TC(16,[...CC(`MQTT`),4,2,0,30,...CC(e)]))},r.onmessage=e=>this.feed(new Uint8Array(e.data)),r.onerror=()=>{clearTimeout(i),n(Error(`erreur`))},r.onclose=()=>{clearTimeout(i);let e=this.open;this.open=!1,clearInterval(this.pingIv),e&&!this.closed&&this.onClose()},this.pingIv=setInterval(()=>{this.open&&this.ws.send(Uint8Array.of(192,0))},2e4)})}feed(e){let t=new Uint8Array(this.buf.length+e.length);t.set(this.buf),t.set(e,this.buf.length);let n=0;for(;!(t.length-n<2);){let e=0,r=1,i=n+1,a;do{if(i>=t.length){e=-1;break}a=t[i++],e+=(a&127)*r,r*=128}while(a&128);if(e<0||i+e>t.length)break;this.handle(t[n],t.subarray(i,i+e)),n=i+e}this.buf=t.slice(n)}handle(e,t){let n=e>>4;if(n===2)t[1]===0?this.connOk?.():this.ws.close();else if(n===3){let n=t[0]<<8|t[1],r=SC.decode(t.subarray(2,2+n)),i=e>>1&3,a=t.subarray(2+n+(i?2:0));try{this.onMessage(r,SC.decode(a))}catch(e){console.error(e)}}}subscribe(e){this.subs.add(e);let t=this.pid++&65535||1;this.ws.send(TC(130,[t>>8,t&255,...CC(e),0]))}publish(e,t){if(!this.open)return;let n=CC(e),r=xC.encode(t),i=new Uint8Array(n.length+r.length);i.set(n),i.set(r,n.length),this.ws.send(TC(48,i))}close(){this.closed=!0,this.open=!1,clearInterval(this.pingIv);try{this.ws.send(Uint8Array.of(224,0)),this.ws.close()}catch{}}};async function ew(e=window.__RELAYS||bC){return(await Promise.allSettled(e.map(e=>new EC(e).connect()))).filter(e=>e.status===`fulfilled`).map(e=>e.value)}var tw=`maisonroyale-v1-`,nw=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`;function rw(){let e=``;for(let t=0;t<5;t++)e+=nw[Math.floor(Math.random()*32)];return e}var iw={debug:0,pingInterval:4e3,config:{iceServers:[{urls:[`stun:stun.l.google.com:19302`,`stun:stun1.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]},{urls:[`turn:eu-0.turn.peerjs.com:3478`,`turn:us-0.turn.peerjs.com:3478`],username:`peerjs`,credential:`peerjsp`},{urls:[`turn:openrelay.metered.ca:80`,`turn:openrelay.metered.ca:443`,`turn:openrelay.metered.ca:443?transport=tcp`],username:`openrelayproject`,credential:`openrelayproject`}]},...window.__PEER_OPTS||{}};function aw(e){let t=0;e.on(`disconnected`,()=>{e.destroyed||t>20||(t++,setTimeout(()=>{if(!e.destroyed&&e.disconnected)try{e.reconnect()}catch{}},800*Math.min(t,5)))}),e.on(`open`,()=>{t=0}),document.addEventListener(`visibilitychange`,()=>{if(document.visibilityState===`visible`&&!e.destroyed&&e.disconnected)try{e.reconnect()}catch{}})}var ow=e=>`maisonroyale-v1/`+e,sw=()=>window.__FORCE_RELAY||localStorage.getItem(`mr_relay`)===`1`,cw=class{constructor(e,t,n){this.host=e,this.peer=`r:`+t,this.cid=t,this.mq=n,this.open=!0,this.last=performance.now(),this.relay=!0}send(e){this.open&&this.mq.open&&this.mq.publish(ow(this.host.code)+`/c/`+this.cid,JSON.stringify({d:e}))}ctl(e){this.mq.open&&this.mq.publish(ow(this.host.code)+`/c/`+this.cid,JSON.stringify(e))}close(){this.ctl({bye:1}),this.open=!1}},lw=class{constructor(){this.conns=new Map,this.onMessage=()=>{},this.onJoin=()=>{},this.onLeave=()=>{},this.relays=[]}canJoin(){return!(this.conns.size>=9||this.locked)}fullReason(){return this.locked?`La partie a déjà commencé.`:`La partie est complète (10 joueurs).`}start(e){this.code=e;let t=this.startRelays();return new Promise((t,n)=>{this.peer=new yC(tw+e,iw);let r=setTimeout(()=>n(Error(`Délai dépassé : vérifie ta connexion Internet.`)),12e3);aw(this.peer),this.peer.on(`open`,()=>{clearTimeout(r),this.started=!0,t(e)}),this.peer.on(`error`,e=>{clearTimeout(r),this.started||n(e)}),this.peer.on(`connection`,e=>{e.on(`open`,()=>{this.canJoin()?(this.conns.set(e.peer,e),this.onJoin(e.peer)):(e.send({t:`full`,reason:this.fullReason()}),setTimeout(()=>e.close(),300))}),e.on(`data`,t=>this.onMessage(e.peer,t));let t=()=>{this.conns.get(e.peer)===e&&(this.conns.delete(e.peer),this.onLeave(e.peer))};e.on(`close`,t),e.on(`error`,t)})}).catch(async n=>{if(n.type===`unavailable-id`)throw this.close(),n;if(await t>0)return e;throw n})}async startRelays(){let e=await ew();if(this.closed)return e.forEach(e=>e.close()),0;this.relays=e;for(let t of e)t.subscribe(ow(this.code)+`/h`),t.onMessage=(e,n)=>this.onRelay(t,n),t.onClose=()=>this.reconnectRelay(t);return clearInterval(this.beatIv),this.beatIv=setInterval(()=>{let e=performance.now();for(let[t,n]of this.conns)n.relay&&(e-n.last>12e3?(this.conns.delete(t),n.open=!1,this.onLeave(t)):n.ctl({b:1}))},2e3),e.length}reconnectRelay(e){this.closed||setTimeout(async()=>{if(!this.closed)try{await e.connect(),e.subscribe(ow(this.code)+`/h`)}catch{this.reconnectRelay(e)}},1500)}onRelay(e,t){let n;try{n=JSON.parse(t)}catch{return}let r=String(n.f||``).slice(0,24);if(!r)return;let i=`r:`+r,a=this.conns.get(i);if(n.j){if(!a&&!this.canJoin()){e.publish(ow(this.code)+`/c/`+r,JSON.stringify({d:{t:`full`,reason:this.fullReason()}}));return}a||(a=new cw(this,r,e),this.conns.set(i,a),this.onJoin(i)),e.publish(ow(this.code)+`/c/`+r,JSON.stringify({ok:1}))}else a&&(a.mq=e,a.last=performance.now(),n.q?(this.conns.delete(i),a.open=!1,this.onLeave(i)):n.d&&this.onMessage(i,n.d))}send(e,t){let n=this.conns.get(e);n&&n.open&&n.send(t)}broadcast(e,t){let n=new Set;for(let[r,i]of this.conns)r!==t&&i.open&&(i.relay?n.add(i.mq):i.send(e));if(n.size){let r=JSON.stringify(t?{d:e,x:t}:{d:e});for(let e of n)e.publish(ow(this.code)+`/all`,r)}}close(){this.closed=!0,clearInterval(this.beatIv);for(let e of this.conns.values())e.relay&&e.close();try{this.peer?.destroy()}catch{}setTimeout(()=>this.relays.forEach(e=>e.close()),200),this.conns.clear()}},uw=class{constructor(){this.onMessage=()=>{},this.onClose=()=>{},this.via=null}connect(e){return e=e.toUpperCase(),this.code=e,new Promise((t,n)=>{let r=!1,i=null,a=sw(),o=!1,s=!1,c=e=>{if(!r){if(r=!0,clearTimeout(d),clearTimeout(f),this.via=e,e===`direct`)this.dropRelays();else{try{this.peer?.destroy()}catch{}this.useRelay(i)}t()}},l=e=>{r||(r=!0,clearTimeout(d),clearTimeout(f),this.close(),n(Error(e)))},u=()=>{r||(i&&a?c(`relais`):a&&o&&l(s?`Aucune partie avec ce code. Vérifie le code, et que l'hôte a toujours le salon ouvert (le jeu au premier plan).`:`Connexion impossible. Vérifiez tous les deux votre connexion Internet, puis réessayez.`))},d=setTimeout(()=>l(`Impossible de rejoindre : vérifie le code, et que l'hôte garde le jeu ouvert à l'écran.`),25e3),f=setTimeout(()=>{a=!0,u()},7e3);this.cid=Math.random().toString(36).slice(2,12),ew().then(t=>{if(r)t.forEach(e=>e.close());else if(this.relayList=t,!t.length)o=!0,u();else{for(let n of t){n.subscribe(ow(e)+`/c/`+this.cid),n.onMessage=(e,t)=>{let a;try{a=JSON.parse(t)}catch{return}this.relay||(a.ok?i||(i=n,u()):a.d?.t===`full`&&!r&&this.onMessage(a.d))};let t=()=>n.publish(ow(e)+`/h`,JSON.stringify({f:this.cid,j:1}));t(),setTimeout(t,1200),setTimeout(t,3e3)}setTimeout(()=>{i||(o=!0,u())},9e3)}}),sw()||(this.peer=new yC(iw),aw(this.peer),this.peer.on(`error`,e=>{r||(e.type===`peer-unavailable`&&(s=!0),a=!0,u())}),this.peer.on(`open`,()=>{this.conn||r||(this.conn=this.peer.connect(tw+e,{reliable:!0,serialization:`json`}),this.conn.on(`iceStateChanged`,e=>{e!==`failed`&&e!==`disconnected`||r||(a=!0,u())}),this.conn.on(`open`,()=>{if(r)try{this.conn.close()}catch{}else this.id=this.peer.id,c(`direct`)}),this.conn.on(`data`,e=>{this.via===`direct`&&this.onMessage(e)}),this.conn.on(`close`,()=>{this.via===`direct`&&this.onClose()}),this.conn.on(`error`,()=>{this.via===`direct`&&this.onClose()}))}))})}dropRelays(){for(let e of this.relayList||[])e.open&&e.publish(ow(this.code)+`/h`,JSON.stringify({f:this.cid,q:1})),setTimeout(()=>e.close(),200);this.relayList=[]}useRelay(e){this.relay=e,this.id=`r:`+this.cid;for(let t of this.relayList||[])t!==e&&t.close();let t=ow(this.code)+`/c/`+this.cid;e.subscribe(ow(this.code)+`/all`),this.lastHost=performance.now(),e.onMessage=(e,t)=>{let n;try{n=JSON.parse(t)}catch{return}this.lastHost=performance.now(),n.x&&n.x===this.id||(n.bye?this.lost():n.d&&this.onMessage(n.d))},e.onClose=()=>{setTimeout(async()=>{if(!this.closed)try{await e.connect(),e.subscribe(t),e.subscribe(ow(this.code)+`/all`),this.ctl({b:1})}catch{}},1e3)},this.beatIv=setInterval(()=>{performance.now()-this.lastHost>15e3?this.lost():this.ctl({b:1})},2e3)}lost(){this.closed||(clearInterval(this.beatIv),this.onClose())}ctl(e){this.relay?.open&&this.relay.publish(ow(this.code)+`/h`,JSON.stringify({f:this.cid,...e}))}send(e){this.via===`relais`?this.ctl({d:e}):this.conn&&this.conn.open&&this.conn.send(e)}close(){if(!this.closed){if(this.closed=!0,clearInterval(this.beatIv),this.relay){this.ctl({q:1});let e=this.relay;setTimeout(()=>e.close(),200)}this.dropRelays();try{this.peer?.destroy()}catch{}}}},dw={menu:{src:`music/menu.mp3`,base:.45},combat:{src:`music/combat.mp3`,base:.28}},fw={},pw=null,mw={master:1,music:.6},hw=!1,gw=!1,_w=0;function vw(e){if(!fw[e]){let t=new Audio(dw[e].src);t.loop=!0,t.preload=`none`,t.volume=0,t._lvl=0,fw[e]=t}return fw[e]}function yw(){let e=!1;for(let t of Object.keys(dw)){let n=pw===t&&!gw&&mw.music>0&&mw.master>0;if(!n&&!fw[t])continue;let r=vw(t),i=+!!n;r._lvl+=Math.sign(i-r._lvl)*Math.min(Math.abs(i-r._lvl),.1),r.volume=Math.max(0,Math.min(1,r._lvl*dw[t].base*mw.music*mw.master)),n&&r.paused&&hw&&r.play().catch(()=>{}),!n&&r._lvl<=0&&!r.paused&&r.pause(),r._lvl!==i&&(e=!0)}e||(clearInterval(_w),_w=0)}var bw=()=>{_w||=setInterval(yw,150),yw()};function xw(e){e!==pw&&(pw=e,bw())}function Sw(e){Object.assign(mw,e),bw()}var Cw=()=>{hw=!0,bw(),removeEventListener(`pointerdown`,Cw),removeEventListener(`keydown`,Cw)};addEventListener(`pointerdown`,Cw),addEventListener(`keydown`,Cw),document.addEventListener(`visibilitychange`,()=>{gw=document.hidden,bw()});var ww=`modulepreload`,Tw=function(e,t){return new URL(e,t).href},Ew={},eT={},tT=function(e){return e.pathname.endsWith(`.css`)},nT=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},rT=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=Tw(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=tT(i);return nT(Ew,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?eT[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ww,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete eT[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(eT[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};S6=[...new Set([...w4,...w6])],Y&&T6();var Q=e=>document.getElementById(e),iT=Q(`game`),aT=`ontouchstart`in window||navigator.maxTouchPoints>0,oT=new w1({canvas:iT,antialias:!aT,powerPreference:`high-performance`});oT.shadowMap.enabled=!0,oT.shadowMap.type=1,oT.toneMapping=4,oT.toneMappingExposure=1,function(e){w0=e}(Math.min(8,oT.capabilities.getMaxAnisotropy())),oT.outputColorSpace=yt;var sT=new x5(iT);aT&&sT.setupTouch();var cT=new b5,lT=new y5(oT,cT,sT),uT=localStorage.getItem(`mr_quality`);l5[uT]||(uT=aT?`moyen`:`eleve`);function dT(){lT.q=l5[uT],oT.setPixelRatio(Math.min(devicePixelRatio,lT.q.pixel)),oT.setSize(innerWidth,innerHeight),localStorage.setItem(`mr_quality`,uT),document.querySelectorAll(`#qualSeg button`).forEach(e=>e.classList.toggle(`on`,e.dataset.v===uT))}dT(),document.querySelectorAll(`#qualSeg button`).forEach(e=>e.onclick=()=>{uT=e.dataset.v,dT()});var $={name:localStorage.getItem(`mr_name`)||``,map:localStorage.getItem(`mr_map`)||`moyenne`,bots:localStorage.getItem(`mr_bots`)!==`0`,botCount:+(localStorage.getItem(`mr_botCount`)||5),diff:localStorage.getItem(`mr_diff`)||`normal`,mode:localStorage.getItem(`mr_mode`)||`br`,teamSize:+(localStorage.getItem(`mr_teamSize`)||2),tod:localStorage.getItem(`mr_tod`)||`cycle`};g2[$.map]||($.map=`moyenne`),Q(`name`).value=$.name;var fT=[[`volMaster`,`mr_volMaster`,100,e=>e+` %`,e=>{v6({master:e/100}),Sw({master:e/100})}],[`volMusic`,`mr_volMusic`,60,e=>e+` %`,e=>Sw({music:e/100})],[`volGuns`,`mr_volGuns`,100,e=>e+` %`,e=>v6({guns:e/100})],[`volSteps`,`mr_volSteps`,100,e=>e+` %`,e=>v6({steps:e/100})],[`sens`,`mr_sens`,1,e=>`×`+e.toFixed(1),e=>{sT.sens=e}],[`sensTouch`,`mr_sensTouch`,1,e=>`×`+e.toFixed(1),e=>{sT.sensTouch=e}],[`sensAim`,`mr_sensAim`,1,e=>`×`+e.toFixed(1),e=>{sT.sensAim=e}]];for(let[e,t,n,r,i]of fT){let a=localStorage.getItem(t),o=a===null||isNaN(+a)?n:+a;Q(e).value=o,Q(e+`V`).textContent=r(o),i(o),Q(e).oninput=n=>{let a=+n.target.value;Q(e+`V`).textContent=r(a),i(a),localStorage.setItem(t,a)}}setInterval(()=>{if(!lT.running)return xw(`menu`);let e=lT.zone;xw(lT.state===`play`&&e&&(lT.zm?lT.zw?.wave>0&&!(lT.zw.breakT>0):lT.dm?e.left>0&&e.left<60:e.shrinking||lT.aliveCount()<=3)?`combat`:null)},500);var pT=`menu`,mT=e=>{pT=e,_T(`settings`)};Q(`btnSettings`).onclick=()=>mT(`menu`),Q(`btnSettings2`).onclick=()=>mT(`pause`),Q(`btnSettingsBack`).onclick=()=>_T(pT),Q(`btnTuto`).onclick=()=>{localStorage.removeItem(`mr_tuto`),Q(`btnTuto`).textContent=`✅ Le tutoriel sera rejoué à la prochaine partie`};function hT(){document.querySelectorAll(`#mapSeg button`).forEach(e=>e.classList.toggle(`on`,e.dataset.v===$.map)),document.querySelectorAll(`#diffSeg button`).forEach(e=>e.classList.toggle(`on`,e.dataset.v===$.diff)),document.querySelectorAll(`#todSeg button`).forEach(e=>e.classList.toggle(`on`,e.dataset.v===$.tod)),localStorage.setItem(`mr_tod`,$.tod),document.querySelectorAll(`#modeSeg button`).forEach(e=>e.classList.toggle(`on`,e.dataset.v===$.mode)),document.querySelectorAll(`#teamSeg button`).forEach(e=>e.classList.toggle(`on`,+e.dataset.v===$.teamSize)),Q(`teamSeg`).classList.toggle(`hidden`,$.mode!==`teams`),Q(`zombieInfo`).classList.toggle(`hidden`,$.mode!==`zombies`),Q(`diffField`).classList.toggle(`off`,!$.bots),localStorage.setItem(`mr_diff`,$.diff),localStorage.setItem(`mr_mode`,$.mode),localStorage.setItem(`mr_teamSize`,$.teamSize),Q(`botsOn`).checked=$.bots,Q(`botCount`).textContent=$.botCount,Q(`botStep`).classList.toggle(`off`,!$.bots),localStorage.setItem(`mr_map`,$.map),localStorage.setItem(`mr_bots`,$.bots?`1`:`0`),localStorage.setItem(`mr_botCount`,$.botCount),vT.kind===`host`&&wT()}document.querySelectorAll(`#mapSeg button`).forEach(e=>e.onclick=()=>{$.map=e.dataset.v,hT()}),document.querySelectorAll(`#diffSeg button`).forEach(e=>e.onclick=()=>{$.diff=e.dataset.v,hT()}),document.querySelectorAll(`#todSeg button`).forEach(e=>e.onclick=()=>{$.tod=e.dataset.v,hT()}),document.querySelectorAll(`#modeSeg button`).forEach(e=>e.onclick=()=>{$.mode=e.dataset.v,hT()}),document.querySelectorAll(`#teamSeg button`).forEach(e=>e.onclick=()=>{$.teamSize=+e.dataset.v,hT()}),Q(`botsOn`).onchange=e=>{$.bots=e.target.checked,hT()},document.querySelectorAll(`#botStep button`).forEach(e=>e.onclick=()=>{$.botCount=Math.max(1,Math.min(9,$.botCount+ +e.dataset.d)),hT()}),Q(`name`).oninput=e=>{$.name=e.target.value.trim(),localStorage.setItem(`mr_name`,$.name)},Q(`controlsHelp`).innerHTML=aT?`Joystick à gauche pour bouger · glisse à droite pour viser · boutons TIR, RECHARGER, SAUT, VISER, ARME · TIR AUTO : tire tout seul quand le viseur est sur un ennemi · 💣 : lancer une grenade · ⇄ : changer de grenade · près d'une porte : OUVRIR / BARRICADER`:`ZQSD / WASD : bouger · Souris : viser · Clic : tirer · Clic droit : viser<br>T : tir automatique · G : grenade · B : changer de grenade · R : recharger · Espace : sauter · E : ramasser / ouvrir une porte · V : barricader · C : s'accroupir · 1/2 ou molette : arme · Maj : courir · Échap : pause`;function gT(){return($.name||`Joueur`).slice(0,14)}function _T(e){e===`menu`&&pE();for(let t of[`menu`,`join`,`lobby`,`pause`,`settings`,`custom`])Q(t).classList.toggle(`hidden`,t!==e)}document.querySelectorAll(`[data-back]`).forEach(e=>e.onclick=()=>{bT(),_T(`menu`)});var vT={kind:`none`},yT=[];function bT(){vT.obj&&vT.obj.close(),vT={kind:`none`},yT=[]}function xT(e,t){let n=T1(t),r=e.map((e,t)=>({...e,color:e.color>=0?e.color:n0[t%n0.length],hat:e.hat??-1,isBot:!1}));if($.bots){let e=Math.min($.botCount,10-r.length);for(let t=0;t<e;t++){let e=r.length;r.push({id:`bot`+t,name:i0(t,n),color:n0[e%n0.length],isBot:!0})}}return r}var ST=()=>({game:$.mode,teamSize:$.teamSize,diff:$.diff,tod:$.tod});function CT(e){b6(),_T(null),Q(`menu`).classList.add(`hidden`),lT.start(e),aT||iT.requestPointerLock?.(),iE()}Q(`btnSolo`).onclick=()=>{bT();let e=Math.random()*1e9|0,t=xT([{id:`me`,name:gT(),...i8()}],e);CT({mode:`solo`,mapKey:$.map,seed:e,players:t,myId:`me`,...ST()})},Q(`btnHost`).onclick=async()=>{bT(),_T(`lobby`),Q(`lobbyCode`).textContent=`…`,Q(`lobbyInfo`).textContent=`Création de la partie…`,Q(`btnStart`).disabled=!0;let e=new lw;vT={kind:`host`,obj:e},yT=[{id:`host`,name:gT(),...i8()}],e.onJoin=()=>{},e.onLeave=e=>{yT=yT.filter(t=>t.id!==e),lT.running&&lT.playerLeft(e),wT()},e.onMessage=(e,t)=>{t.t===`hello`?(yT.some(t=>t.id===e)||yT.push({id:e,name:String(t.name||`Joueur`).slice(0,14),color:n8.some(e=>e.c===t.color)?t.color:-1,hat:r8.some(e=>e.id===t.hat)?t.hat:-1}),wT()):lT.onNet(e,t)};try{let t;for(let n=0;n<3;n++)try{t=await e.start(rw());break}catch(e){if(e.type!==`unavailable-id`||n===2)throw e}Q(`lobbyCode`).textContent=t,Q(`btnStart`).disabled=!1,wT()}catch(e){Q(`lobbyInfo`).textContent=`Erreur : `+(e.message||e.type||e)+` (le mode JOUER avec les bots fonctionne hors-ligne)`}};function wT(){if(vT.kind!==`host`)return;let e={t:`lobby`,players:yT,map:$.map,mode:$.mode,teamSize:$.teamSize,diff:$.diff,bots:$.bots?Math.min($.botCount,10-yT.length):0};vT.obj.broadcast(e),ET(e,!0)}var TT=null;function ET(e,t){let n=Q(`lobbyList`);n.innerHTML=``,e.players.forEach((e,t)=>{let r=document.createElement(`li`);r.innerHTML=`<i style="background:#${(e.color>=0?e.color:n0[t%10]).toString(16).padStart(6,`0`)}"></i>${function(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}(e.name)}${t===0?` 👑`:``}`,n.appendChild(r)});let r=g2[e.map]?.label||e.map,i={br:`Battle royale`,teams:`Équipes de ${e.teamSize||2}`,dm:`Match à mort`,zombies:`🧟 Zombies (tous ensemble)`}[e.mode||`br`];Q(`lobbyInfo`).textContent=`${e.players.length}/10 joueurs · ${i} · ${r} · ${e.bots?e.bots+` bots (`+(e.diff||`normal`)+`)`:`sans bots`}`+(t?` (change la carte et les bots dans le menu avant de créer)`:` · En attente de l'hôte…`+(TT===`relais`?` (connexion par relais)`:``)),Q(`btnStart`).classList.toggle(`hidden`,!t)}Q(`btnStart`).onclick=()=>eE();function eE(){if(vT.kind!==`host`)return;let e=Math.random()*1e9|0,t=xT(yT,e);vT.obj.locked=!0;let n=ST();for(let r of yT)r.id!==`host`&&vT.obj.send(r.id,{t:`start`,seed:e,map:$.map,players:t,you:r.id,ro:n});CT({mode:`host`,mapKey:$.map,seed:e,players:t,myId:`host`,net:vT.obj,...n})}Q(`btnCopy`).onclick=async()=>{let e=location.origin+location.pathname+`?code=`+Q(`lobbyCode`).textContent;try{await navigator.clipboard.writeText(e),Q(`btnCopy`).textContent=`Lien copié ✓`}catch{prompt(`Copie ce lien :`,e)}setTimeout(()=>{Q(`btnCopy`).textContent=`Copier le lien`},2e3)},Q(`btnJoin`).onclick=()=>{bT(),_T(`join`),Q(`joinStatus`).textContent=``},Q(`btnJoinGo`).onclick=async()=>{let e=Q(`joinCode`).value.trim().toUpperCase();if(e.length<4){Q(`joinStatus`).textContent=`Entre le code donné par ton ami.`;return}Q(`joinStatus`).textContent=`Connexion…`,bT();let t=new uw;vT={kind:`client`,obj:t},t.onMessage=n=>{n.t===`lobby`?(_T(`lobby`),Q(`lobbyCode`).textContent=e,ET(n,!1)):n.t===`full`?(Q(`joinStatus`).textContent=n.reason,_T(`join`)):n.t===`start`?($.lastMap=n.map,CT({mode:`client`,mapKey:n.map,seed:n.seed,players:n.players,myId:n.you,net:t,...n.ro||{}})):lT.onNet(`host`,n)},t.onClose=()=>{vT.obj===t&&(lT.stop(),cT.hide(),bT(),_T(`join`),Q(`joinStatus`).textContent=`La connexion avec l'hôte a été perdue.`,document.exitPointerLock?.())};try{await t.connect(e),t.send({t:`hello`,name:gT(),...i8()}),Q(`joinStatus`).textContent=`Connecté ! En attente…`,TT=t.via}catch(e){Q(`joinStatus`).textContent=e.message||`Connexion impossible.`,bT()}};var tE=new URLSearchParams(location.search).get(`code`);tE&&(_T(`join`),Q(`joinCode`).value=tE.toUpperCase());var nE=!1;function rE(e){nE=!e&&lT.mode===`solo`,_T(`pause`),Q(`pauseTitle`).textContent=e?.title||`Pause`,Q(`pauseText`).textContent=e?.text||``;let t=Q(`pauseStats`);t.innerHTML=``;for(let[n,r]of e?.stats||[]){let e=document.createElement(`dt`),i=document.createElement(`dd`);e.textContent=n,i.textContent=r,t.append(e,i)}Q(`btnResume`).classList.toggle(`hidden`,e?!e.canResume:!1),Q(`btnResume`).textContent=e?.canResume?`Regarder la partie`:`Reprendre`;let n=lT.mode;Q(`btnRestart`).classList.toggle(`hidden`,n===`client`),Q(`btnRestart`).textContent=n===`host`?`Nouvelle partie (tout le monde)`:`Rejouer`,document.exitPointerLock?.(),sT.reset()}cT.onEndScreen=e=>rE(e),Q(`btnPause`).onclick=()=>rE(),Q(`btnResume`).onclick=()=>{nE=!1,Q(`pause`).classList.add(`hidden`),aT||iT.requestPointerLock?.()},Q(`btnRestart`).onclick=()=>{nE=!1,Q(`pause`).classList.add(`hidden`),lT.mode===`host`?eE():Q(`btnSolo`).onclick()},Q(`btnQuit`).onclick=()=>{nE=!1,lT.stop(),cT.hide(),bT(),_T(`menu`)},document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&lT.running&&Q(`pause`).classList.contains(`hidden`)&&!aT&&rE()}),addEventListener(`keydown`,e=>{e.code===`Escape`&&lT.running&&aT&&rE()});function iE(){let e=aT&&innerHeight>innerWidth&&lT.running;Q(`rotate`).classList.toggle(`hidden`,!e)}addEventListener(`resize`,()=>{oT.setSize(innerWidth,innerHeight),lT.resize(),iE()}),Q(`rotate`).onclick=()=>{document.documentElement.requestFullscreen?.().catch(()=>{}),screen.orientation?.lock?.(`landscape`).catch(()=>{})};var aE=performance.now();function oE(e){requestAnimationFrame(oE);let t=(e-aE)/1e3;aE=e,lT.running&&!nE?lT.update(t):lT.running||fE(t)}requestAnimationFrame(oE);var sE=null,cE=null,lE=0,uE=null;function dE(){if(!sE||!uE)return;let e=sE.children.find(e=>e.userData.mine),t=e?e.position.clone():new U(0,0,-.6);e&&(sE.remove(e),e.userData.ch.dispose?.());let n=i8(),r=new uE(n.color>=0?n.color:4033535,.41,n.hat);r.setWeapon(`shotgun`),r.root.position.copy(t),r.root.userData.ch=r,r.root.userData.mine=!0,sE.add(r.root)}function fE(e){if(!sE){sE=new ra,sE.background=new W(1316383),cE=new Cd(50,innerWidth/innerHeight,.1,100),sE.add(new dd(0xffffff,3355460,1.5));let e=new rf(0xffc890,2.5);e.position.set(3,5,4),sE.add(e),rT(async()=>{let{Character:e}=await Promise.resolve().then(()=>r6);return{Character:e}},void 0,import.meta.url).then(({Character:e})=>{let t=[0xff6b35,4033535,3066993],n=[`rifle`,`shotgun`,`sniper`];uE=e,t.forEach((t,r)=>{let i=i8(),a=r===1?new e(i.color>=0?i.color:t,r*.31+.1,i.hat):new e(t,r*.31+.1);a.setWeapon(n[r]),a.root.position.set((r-1)*1.4,0,-r%2*.6),a.root.rotation.y=(1-r)*.4,sE.add(a.root),a.root.userData.ch=a,r===1&&(a.root.userData.mine=!0)})});let t=new G(new bl(6,48),new pu({color:2764613}));t.rotation.x=-Math.PI/2,sE.add(t)}lE+=e,cE.aspect=innerWidth/innerHeight,cE.updateProjectionMatrix(),cE.position.set(Math.sin(lE*.2)*5,1.8,Math.cos(lE*.2)*5),cE.lookAt(0,1.1,0),sE.traverse(t=>{t.userData.ch&&t.userData.ch.update(e,{speed:0,pitch:Math.sin(lE+t.position.x)*.15,onGround:!0})}),oT.render(sE,cE)}function pE(){let e=Eb();Q(`profileBox`).innerHTML=e.games?`<span>🏆 <b>${e.wins}</b> victoire${e.wins>1?`s`:``}</span><span>💀 <b>${e.kills}</b> élim.</span><span>🎮 <b>${e.games}</b> partie${e.games>1?`s`:``}</span><span>⭐ record <b>${e.best}</b></span>`:``}function mE(){let e=Eb().wins,t=i8();Q(`customInfo`).textContent=`${e} victoire${e>1?`s`:``} : gagne des parties pour débloquer d'autres couleurs et couvre-chefs.`;let n=Q(`colorGrid`);n.innerHTML=``;let r=document.createElement(`button`);r.className=`sw auto`+(t.color<0?` on`:``),r.textContent=`Auto`,r.title=`Couleur attribuée automatiquement`,r.onclick=()=>{a8({...i8(),color:-1}),mE(),dE()},n.appendChild(r);for(let r of n8){let i=document.createElement(`button`),a=r.wins>e;i.className=`sw`+(r.c===t.color?` on`:``)+(a?` locked`:``),i.style.background=`#`+r.c.toString(16).padStart(6,`0`),i.title=a?`${r.name} : ${r.wins} victoire${r.wins>1?`s`:``}`:r.name,a&&(i.innerHTML=`<small>🔒${r.wins}</small>`),i.onclick=()=>{a||(a8({...i8(),color:r.c}),mE(),dE())},n.appendChild(i)}let i=Q(`hatGrid`);i.innerHTML=``;for(let n of r8){let r=document.createElement(`button`),a=n.wins>e;r.className=(n.id===t.hat?`on`:``)+(a?` locked`:``),r.textContent=a?`🔒 ${n.name} (${n.wins} vict.)`:n.name,r.onclick=()=>{a||(a8({...i8(),hat:n.id}),mE(),dE())},i.appendChild(r)}}Q(`btnCustom`).onclick=()=>{mE(),_T(`custom`)},Q(`btnCustomBack`).onclick=()=>_T(`menu`),hT(),pE(),window.__game=lT,`serviceWorker`in navigator&&location.protocol===`https:`&&window.addEventListener(`load`,()=>navigator.serviceWorker.register(`./sw.js`).catch(()=>{}));var hE=null;window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),hE=e,Q(`btnInstall`).classList.remove(`hidden`)}),window.addEventListener(`appinstalled`,()=>{Q(`btnInstall`).classList.add(`hidden`)}),Q(`btnInstall`).onclick=async()=>{hE&&(hE.prompt(),await hE.userChoice.catch(()=>{}),hE=null,Q(`btnInstall`).classList.add(`hidden`))};