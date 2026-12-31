var wl=Object.defineProperty;var Al=(i,t,e)=>t in i?wl(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var N=(i,t,e)=>Al(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Wn={process:{name:"Process CMY",cyan:[0,.72,.94],magenta:[.94,.04,.56],yellow:[1,.89,0]},risograph:{name:"Risograph",cyan:[0,.65,.92],magenta:[1,.14,.58],yellow:[1,.84,.04]},vivid:{name:"Neon Print",cyan:[0,.82,1],magenta:[1,0,.64],yellow:[1,.95,0]},pastel:{name:"Translucent Film",cyan:[.24,.8,.96],magenta:[.96,.34,.68],yellow:[1,.91,.28]}},la={prism:{name:"Prism CMY",near:[.22,.84,.98],mid:[.84,.36,.86],far:[1,.82,.24]},glacial:{name:"Glacial Acrylic",near:[.42,.86,.98],mid:[.2,.62,.92],far:[.64,.82,.98]},dichroic:{name:"Warm Dichroic",near:[.96,.42,.72],mid:[1,.74,.28],far:[.36,.84,.96]},smoked:{name:"Smoked Glass",near:[.58,.62,.68],mid:[.42,.46,.54],far:[.72,.75,.8]},cyan:{name:"Optical Cyan",near:[.35,.88,.98],mid:[.06,.74,.95],far:[.48,.92,.98]}},On={chase:{label:"Audiosurf Chase",height:2.75,pitchDeg:-10,fov:62,offsetX:0,yawDeg:0},low:{label:"Board Skim",height:1.25,pitchDeg:-6,fov:68,offsetX:0,yawDeg:0},high:{label:"Overview",height:5.5,pitchDeg:-30,fov:55,offsetX:0,yawDeg:0},iso:{label:"3/4 Isometric",height:4.8,pitchDeg:-24,fov:48,offsetX:5.8,yawDeg:22},crossSection:{label:"5:1 Cross-Section",height:0,pitchDeg:0,fov:56,offsetX:0,yawDeg:0}},Bs={trackWidth:10,trackHeight:2,layers:6,gridStep:.5,chunkLength:24,scrollSpeed:18,paused:!1,turnIntensity:1,hillIntensity:.85,twistIntensity:1,cameraRollFollow:.45,wireDensity:1.05,wireWidth:.062,turnFrequency:.24,viaProbability:.14,inkOpacity:.92,animSpeed:1,animMode:"mixed",dotDensity:.52,dotScale:1,shellEnabled:!0,shellGradient:"prism",shellDensity:.26,shellEdge:.45,wispOpacity:.42,wispWaveSpeed:1,wispBillowAmp:1,wispStrandAmp:1,crossGridOpacity:.34,obstacleDensity:1,palette:"process",farFadeStart:58,farFadeEnd:138,nearFadeEnd:4.5,cameraPreset:"chase",cameraHeight:On.chase.height,cameraPitch:On.chase.pitchDeg,cameraFov:On.chase.fov,cameraOffsetX:On.chase.offsetX,cameraYaw:On.chase.yawDeg,seed:1337},ko="circuit-track:config:v1",Rl=new Set(["mixed","pulses","drawInOut","continuous"]);function Cl(){const i={...Bs};try{const t=window.localStorage.getItem(ko);if(!t)return i;const e=JSON.parse(t);if(!e||typeof e!="object")return i;const n=i;for(const s of Object.keys(Bs)){if(!(s in e))continue;const r=e[s],a=Bs[s];if(typeof a=="number")typeof r=="number"&&Number.isFinite(r)&&(n[s]=r);else if(typeof a=="boolean")typeof r=="boolean"&&(n[s]=r);else if(typeof a=="string"&&typeof r=="string"){if(s==="palette"&&!(r in Wn)||s==="shellGradient"&&!(r in la)||s==="cameraPreset"&&!(r in On)||s==="animMode"&&!Rl.has(r))continue;n[s]=r}}}catch{}return i}function Pl(i){try{const t={...i};delete t.paused,window.localStorage.setItem(ko,JSON.stringify(t))}catch{}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ca="174",Dl=0,Pa=1,Ll=2,Ho=1,Ul=2,ln=3,bn=0,De=1,Ee=2,En=0,gi=1,Da=2,La=3,un=4,Il=5,Bn=100,Fl=101,Nl=102,Ol=103,Bl=104,zl=200,kl=201,Hl=202,Gl=203,xr=204,Mr=205,Vl=206,Wl=207,Xl=208,Yl=209,ql=210,Kl=211,jl=212,Zl=213,$l=214,Sr=0,yr=1,Er=2,xi=3,Tr=4,br=5,wr=6,Ar=7,Go=0,Jl=1,Ql=2,Tn=0,tc=1,ec=2,nc=3,ic=4,sc=5,rc=6,ac=7,Vo=300,Mi=301,Si=302,Rr=303,Cr=304,Is=306,Pr=1e3,kn=1001,Dr=1002,Ce=1003,oc=1004,Zi=1005,Je=1006,zs=1007,Hn=1008,dn=1009,Wo=1010,Xo=1011,Vi=1012,ha=1013,Gn=1014,Qe=1015,Xi=1016,ua=1017,da=1018,yi=1020,Yo=35902,qo=1021,Ko=1022,je=1023,jo=1024,Zo=1025,_i=1026,Ei=1027,fa=1028,pa=1029,$o=1030,ma=1031,ga=1033,ys=33776,Es=33777,Ts=33778,bs=33779,Lr=35840,Ur=35841,Ir=35842,Fr=35843,Nr=36196,Or=37492,Br=37496,zr=37808,kr=37809,Hr=37810,Gr=37811,Vr=37812,Wr=37813,Xr=37814,Yr=37815,qr=37816,Kr=37817,jr=37818,Zr=37819,$r=37820,Jr=37821,ws=36492,Qr=36494,ta=36495,Jo=36283,ea=36284,na=36285,ia=36286,lc=3200,cc=3201,hc=0,uc=1,yn="",ye="srgb",Ti="srgb-linear",Rs="linear",ne="srgb",jn=7680,Ua=519,dc=512,fc=513,pc=514,Qo=515,mc=516,gc=517,_c=518,vc=519,Ia=35044,_a=35048,Fa="300 es",cn=2e3,Cs=2001;class wi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Na=1234567;const Hi=Math.PI/180,Wi=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Me[i&255]+Me[i>>8&255]+Me[i>>16&255]+Me[i>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function va(i,t){return(i%t+t)%t}function xc(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mc(i,t,e){return i!==t?(e-i)/(t-i):0}function Gi(i,t,e){return(1-e)*i+e*t}function Sc(i,t,e,n){return Gi(i,t,1-Math.exp(-e*n))}function yc(i,t=1){return t-Math.abs(va(i,t*2)-t)}function Ec(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bc(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wc(i,t){return i+Math.random()*(t-i)}function Ac(i){return i*(.5-Math.random())}function Rc(i){i!==void 0&&(Na=i);let t=Na+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cc(i){return i*Hi}function Pc(i){return i*Wi}function Dc(i){return(i&i-1)===0&&i!==0}function Lc(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ic(i,t,e,n,s){const r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),c=r((t+n)/2),h=a((t+n)/2),p=r((t-n)/2),f=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(l*h,o*p,o*f,l*c);break;case"YZY":i.set(o*f,l*h,o*p,l*c);break;case"ZXZ":i.set(o*p,o*f,l*h,l*c);break;case"XZX":i.set(l*h,o*_,o*m,l*c);break;case"YXY":i.set(o*m,l*h,o*_,l*c);break;case"ZYZ":i.set(o*_,o*m,l*h,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const kt={DEG2RAD:Hi,RAD2DEG:Wi,generateUUID:Ai,clamp:Yt,euclideanModulo:va,mapLinear:xc,inverseLerp:Mc,lerp:Gi,damp:Sc,pingpong:yc,smoothstep:Ec,smootherstep:Tc,randInt:bc,randFloat:wc,randFloatSpread:Ac,seededRandom:Rc,degToRad:Cc,radToDeg:Pc,isPowerOfTwo:Dc,ceilPowerOfTwo:Lc,floorPowerOfTwo:Uc,setQuaternionFromProperEuler:Ic,normalize:Ae,denormalize:fi};class ie{constructor(t=0,e=0){ie.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,n,s,r,a,l,o,c){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],p=n[7],f=n[2],m=n[5],_=n[8],g=s[0],u=s[3],d=s[6],T=s[1],x=s[4],S=s[7],R=s[2],b=s[5],A=s[8];return r[0]=a*g+l*T+o*R,r[3]=a*u+l*x+o*b,r[6]=a*d+l*S+o*A,r[1]=c*g+h*T+p*R,r[4]=c*u+h*x+p*b,r[7]=c*d+h*S+p*A,r[2]=f*g+m*T+_*R,r[5]=f*u+m*x+_*b,r[8]=f*d+m*S+_*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],p=h*a-l*c,f=l*o-h*r,m=c*r-a*o,_=e*p+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=p*g,t[1]=(s*c-h*n)*g,t[2]=(l*n-s*a)*g,t[3]=f*g,t[4]=(h*e-s*o)*g,t[5]=(s*r-l*e)*g,t[6]=m*g,t[7]=(n*o-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){const o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(ks.makeScale(t,e)),this}rotate(t){return this.premultiply(ks.makeRotation(-t)),this}translate(t,e){return this.premultiply(ks.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ks=new Gt;function tl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fc(){const i=Ps("canvas");return i.style.display="block",i}const Oa={};function In(i){i in Oa||(Oa[i]=!0,console.warn(i))}function Nc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Oc(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bc(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ba=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),za=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zc(){const i={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=hn(s.r),s.g=hn(s.g),s.b=hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?Rs:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ti]:{primaries:t,whitePoint:n,transfer:Rs,toXYZ:Ba,fromXYZ:za,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Ba,fromXYZ:za,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),i}const $t=zc();function hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zn;class kc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zn===void 0&&(Zn=Ps("canvas")),Zn.width=t.width,Zn.height=t.height;const n=Zn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zn}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ps("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hn(e[n]/255)*255):e[n]=hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hc=0;class xa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Hs(s[a].image)):r.push(Hs(s[a]))}else r=Hs(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Hs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gc=0;class Te extends wi{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=kn,s=kn,r=Je,a=Hn,l=je,o=dn,c=Te.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=Ai(),this.name="",this.source=new xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Dr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Dr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=Vo;Te.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,s=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const o=t.elements,c=o[0],h=o[4],p=o[8],f=o[1],m=o[5],_=o[9],g=o[2],u=o[6],d=o[10];if(Math.abs(h-f)<.01&&Math.abs(p-g)<.01&&Math.abs(_-u)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+g)<.1&&Math.abs(_+u)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,S=(m+1)/2,R=(d+1)/2,b=(h+f)/4,A=(p+g)/4,D=(_+u)/4;return x>S&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=A/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=D/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=D/r),this.set(n,s,r,e),this}let T=Math.sqrt((u-_)*(u-_)+(p-g)*(p-g)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(u-_)/T,this.y=(p-g)/T,this.z=(f-h)/T,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vc extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Te(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new xa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends Vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class el extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wc extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ne{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3];const f=r[a+0],m=r[a+1],_=r[a+2],g=r[a+3];if(l===0){t[e+0]=o,t[e+1]=c,t[e+2]=h,t[e+3]=p;return}if(l===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=g;return}if(p!==g||o!==f||c!==m||h!==_){let u=1-l;const d=o*f+c*m+h*_+p*g,T=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const R=Math.sqrt(x),b=Math.atan2(R,d*T);u=Math.sin(u*b)/R,l=Math.sin(l*b)/R}const S=l*T;if(o=o*u+f*S,c=c*u+m*S,h=h*u+_*S,p=p*u+g*S,u===1-l){const R=1/Math.sqrt(o*o+c*c+h*h+p*p);o*=R,c*=R,h*=R,p*=R}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){const l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],p=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return t[e]=l*_+h*p+o*m-c*f,t[e+1]=o*_+h*f+c*p-l*m,t[e+2]=c*_+h*m+l*f-o*p,t[e+3]=h*_-l*p-o*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),p=l(r/2),f=o(n/2),m=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=f*h*p+c*m*_,this._y=c*m*p-f*h*_,this._z=c*h*_+f*m*p,this._w=c*h*p-f*m*_;break;case"YXZ":this._x=f*h*p+c*m*_,this._y=c*m*p-f*h*_,this._z=c*h*_-f*m*p,this._w=c*h*p+f*m*_;break;case"ZXY":this._x=f*h*p-c*m*_,this._y=c*m*p+f*h*_,this._z=c*h*_+f*m*p,this._w=c*h*p-f*m*_;break;case"ZYX":this._x=f*h*p-c*m*_,this._y=c*m*p+f*h*_,this._z=c*h*_-f*m*p,this._w=c*h*p+f*m*_;break;case"YZX":this._x=f*h*p+c*m*_,this._y=c*m*p+f*h*_,this._z=c*h*_-f*m*p,this._w=c*h*p-f*m*_;break;case"XZY":this._x=f*h*p-c*m*_,this._y=c*m*p-f*h*_,this._z=c*h*_+f*m*p,this._w=c*h*p+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],p=e[10],f=n+l+p;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-o)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>l&&n>p){const m=2*Math.sqrt(1+n-l-p);this._w=(h-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(l>p){const m=2*Math.sqrt(1+l-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+h)/m}else{const m=2*Math.sqrt(1+p-n-l);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(o+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let l=a*t._w+n*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const o=1-l*l;if(o<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(o),h=Math.atan2(c,l),p=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*p+this._w*f,this._x=n*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ka.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ka.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+o*c+a*p-l*h,this.y=n+o*h+l*c-r*p,this.z=s+o*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gs.copy(this).projectOnVector(t),this.sub(Gs)}reflect(t){return this.sub(Gs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gs=new O,ka=new Ne;class Xn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Xe):Xe.fromBufferAttribute(r,a),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$i.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$i.copy(n.boundingBox)),$i.applyMatrix4(t.matrixWorld),this.union($i)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Li),Ji.subVectors(this.max,Li),$n.subVectors(t.a,Li),Jn.subVectors(t.b,Li),Qn.subVectors(t.c,Li),fn.subVectors(Jn,$n),pn.subVectors(Qn,Jn),Rn.subVectors($n,Qn);let e=[0,-fn.z,fn.y,0,-pn.z,pn.y,0,-Rn.z,Rn.y,fn.z,0,-fn.x,pn.z,0,-pn.x,Rn.z,0,-Rn.x,-fn.y,fn.x,0,-pn.y,pn.x,0,-Rn.y,Rn.x,0];return!Vs(e,$n,Jn,Qn,Ji)||(e=[1,0,0,0,1,0,0,0,1],!Vs(e,$n,Jn,Qn,Ji))?!1:(Qi.crossVectors(fn,pn),e=[Qi.x,Qi.y,Qi.z],Vs(e,$n,Jn,Qn,Ji))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const nn=[new O,new O,new O,new O,new O,new O,new O,new O],Xe=new O,$i=new Xn,$n=new O,Jn=new O,Qn=new O,fn=new O,pn=new O,Rn=new O,Li=new O,Ji=new O,Qi=new O,Cn=new O;function Vs(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cn.fromArray(i,r);const l=s.x*Math.abs(Cn.x)+s.y*Math.abs(Cn.y)+s.z*Math.abs(Cn.z),o=t.dot(Cn),c=e.dot(Cn),h=n.dot(Cn);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}const Xc=new Xn,Ui=new O,Ws=new O;class Ri{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xc.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ui.subVectors(t,this.center);const e=Ui.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ui,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ws.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ui.copy(t.center).add(Ws)),this.expandByPoint(Ui.copy(t.center).sub(Ws))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const sn=new O,Xs=new O,ts=new O,mn=new O,Ys=new O,es=new O,qs=new O;class nl{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xs.copy(t).add(e).multiplyScalar(.5),ts.copy(e).sub(t).normalize(),mn.copy(this.origin).sub(Xs);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ts),l=mn.dot(this.direction),o=-mn.dot(ts),c=mn.lengthSq(),h=Math.abs(1-a*a);let p,f,m,_;if(h>0)if(p=a*o-l,f=a*l-o,_=r*h,p>=0)if(f>=-_)if(f<=_){const g=1/h;p*=g,f*=g,m=p*(p+a*f+2*l)+f*(a*p+f+2*o)+c}else f=r,p=Math.max(0,-(a*f+l)),m=-p*p+f*(f+2*o)+c;else f=-r,p=Math.max(0,-(a*f+l)),m=-p*p+f*(f+2*o)+c;else f<=-_?(p=Math.max(0,-(-a*r+l)),f=p>0?-r:Math.min(Math.max(-r,-o),r),m=-p*p+f*(f+2*o)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-o),r),m=f*(f+2*o)+c):(p=Math.max(0,-(a*r+l)),f=p>0?r:Math.min(Math.max(-r,-o),r),m=-p*p+f*(f+2*o)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+l)),m=-p*p+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Xs).addScaledVector(ts,f),m}intersectSphere(t,e){sn.subVectors(t.center,this.origin);const n=sn.dot(this.direction),s=sn.dot(sn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-f.z)*p,o=(t.max.z-f.z)*p):(l=(t.max.z-f.z)*p,o=(t.min.z-f.z)*p),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,n,s,r){Ys.subVectors(e,t),es.subVectors(n,t),qs.crossVectors(Ys,es);let a=this.direction.dot(qs),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;mn.subVectors(this.origin,t);const o=l*this.direction.dot(es.crossVectors(mn,es));if(o<0)return null;const c=l*this.direction.dot(Ys.cross(mn));if(c<0||o+c>a)return null;const h=-l*mn.dot(qs);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,s,r,a,l,o,c,h,p,f,m,_,g,u){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,p,f,m,_,g,u)}set(t,e,n,s,r,a,l,o,c,h,p,f,m,_,g,u){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=o,d[2]=c,d[6]=h,d[10]=p,d[14]=f,d[3]=m,d[7]=_,d[11]=g,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ti.setFromMatrixColumn(t,0).length(),r=1/ti.setFromMatrixColumn(t,1).length(),a=1/ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){const f=a*h,m=a*p,_=l*h,g=l*p;e[0]=o*h,e[4]=-o*p,e[8]=c,e[1]=m+_*c,e[5]=f-g*c,e[9]=-l*o,e[2]=g-f*c,e[6]=_+m*c,e[10]=a*o}else if(t.order==="YXZ"){const f=o*h,m=o*p,_=c*h,g=c*p;e[0]=f+g*l,e[4]=_*l-m,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-l,e[2]=m*l-_,e[6]=g+f*l,e[10]=a*o}else if(t.order==="ZXY"){const f=o*h,m=o*p,_=c*h,g=c*p;e[0]=f-g*l,e[4]=-a*p,e[8]=_+m*l,e[1]=m+_*l,e[5]=a*h,e[9]=g-f*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){const f=a*h,m=a*p,_=l*h,g=l*p;e[0]=o*h,e[4]=_*c-m,e[8]=f*c+g,e[1]=o*p,e[5]=g*c+f,e[9]=m*c-_,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){const f=a*o,m=a*c,_=l*o,g=l*c;e[0]=o*h,e[4]=g-f*p,e[8]=_*p+m,e[1]=p,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=m*p+_,e[10]=f-g*p}else if(t.order==="XZY"){const f=a*o,m=a*c,_=l*o,g=l*c;e[0]=o*h,e[4]=-p,e[8]=c*h,e[1]=f*p+g,e[5]=a*h,e[9]=m*p-_,e[2]=_*p-m,e[6]=l*h,e[10]=g*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yc,t,qc)}lookAt(t,e,n){const s=this.elements;return Ie.subVectors(t,e),Ie.lengthSq()===0&&(Ie.z=1),Ie.normalize(),gn.crossVectors(n,Ie),gn.lengthSq()===0&&(Math.abs(n.z)===1?Ie.x+=1e-4:Ie.z+=1e-4,Ie.normalize(),gn.crossVectors(n,Ie)),gn.normalize(),ns.crossVectors(Ie,gn),s[0]=gn.x,s[4]=ns.x,s[8]=Ie.x,s[1]=gn.y,s[5]=ns.y,s[9]=Ie.y,s[2]=gn.z,s[6]=ns.z,s[10]=Ie.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],p=n[5],f=n[9],m=n[13],_=n[2],g=n[6],u=n[10],d=n[14],T=n[3],x=n[7],S=n[11],R=n[15],b=s[0],A=s[4],D=s[8],E=s[12],M=s[1],P=s[5],B=s[9],z=s[13],q=s[2],Z=s[6],Y=s[10],tt=s[14],W=s[3],ot=s[7],ht=s[11],xt=s[15];return r[0]=a*b+l*M+o*q+c*W,r[4]=a*A+l*P+o*Z+c*ot,r[8]=a*D+l*B+o*Y+c*ht,r[12]=a*E+l*z+o*tt+c*xt,r[1]=h*b+p*M+f*q+m*W,r[5]=h*A+p*P+f*Z+m*ot,r[9]=h*D+p*B+f*Y+m*ht,r[13]=h*E+p*z+f*tt+m*xt,r[2]=_*b+g*M+u*q+d*W,r[6]=_*A+g*P+u*Z+d*ot,r[10]=_*D+g*B+u*Y+d*ht,r[14]=_*E+g*z+u*tt+d*xt,r[3]=T*b+x*M+S*q+R*W,r[7]=T*A+x*P+S*Z+R*ot,r[11]=T*D+x*B+S*Y+R*ht,r[15]=T*E+x*z+S*tt+R*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],p=t[6],f=t[10],m=t[14],_=t[3],g=t[7],u=t[11],d=t[15];return _*(+r*o*p-s*c*p-r*l*f+n*c*f+s*l*m-n*o*m)+g*(+e*o*m-e*c*f+r*a*f-s*a*m+s*c*h-r*o*h)+u*(+e*c*p-e*l*m-r*a*p+n*a*m+r*l*h-n*c*h)+d*(-s*l*h-e*o*p+e*l*f+s*a*p-n*a*f+n*o*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],p=t[9],f=t[10],m=t[11],_=t[12],g=t[13],u=t[14],d=t[15],T=p*u*c-g*f*c+g*o*m-l*u*m-p*o*d+l*f*d,x=_*f*c-h*u*c-_*o*m+a*u*m+h*o*d-a*f*d,S=h*g*c-_*p*c+_*l*m-a*g*m-h*l*d+a*p*d,R=_*p*o-h*g*o-_*l*f+a*g*f+h*l*u-a*p*u,b=e*T+n*x+s*S+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=T*A,t[1]=(g*f*r-p*u*r-g*s*m+n*u*m+p*s*d-n*f*d)*A,t[2]=(l*u*r-g*o*r+g*s*c-n*u*c-l*s*d+n*o*d)*A,t[3]=(p*o*r-l*f*r-p*s*c+n*f*c+l*s*m-n*o*m)*A,t[4]=x*A,t[5]=(h*u*r-_*f*r+_*s*m-e*u*m-h*s*d+e*f*d)*A,t[6]=(_*o*r-a*u*r-_*s*c+e*u*c+a*s*d-e*o*d)*A,t[7]=(a*f*r-h*o*r+h*s*c-e*f*c-a*s*m+e*o*m)*A,t[8]=S*A,t[9]=(_*p*r-h*g*r-_*n*m+e*g*m+h*n*d-e*p*d)*A,t[10]=(a*g*r-_*l*r+_*n*c-e*g*c-a*n*d+e*l*d)*A,t[11]=(h*l*r-a*p*r-h*n*c+e*p*c+a*n*m-e*l*m)*A,t[12]=R*A,t[13]=(h*g*s-_*p*s+_*n*f-e*g*f-h*n*u+e*p*u)*A,t[14]=(_*l*s-a*g*s-_*n*o+e*g*o+a*n*u-e*l*u)*A,t[15]=(a*p*s-h*l*s+h*n*o-e*p*o-a*n*f+e*l*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,p=l+l,f=r*c,m=r*h,_=r*p,g=a*h,u=a*p,d=l*p,T=o*c,x=o*h,S=o*p,R=n.x,b=n.y,A=n.z;return s[0]=(1-(g+d))*R,s[1]=(m+S)*R,s[2]=(_-x)*R,s[3]=0,s[4]=(m-S)*b,s[5]=(1-(f+d))*b,s[6]=(u+T)*b,s[7]=0,s[8]=(_+x)*A,s[9]=(u-T)*A,s[10]=(1-(f+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ti.set(s[0],s[1],s[2]).length();const a=ti.set(s[4],s[5],s[6]).length(),l=ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ye.copy(this);const c=1/r,h=1/a,p=1/l;return Ye.elements[0]*=c,Ye.elements[1]*=c,Ye.elements[2]*=c,Ye.elements[4]*=h,Ye.elements[5]*=h,Ye.elements[6]*=h,Ye.elements[8]*=p,Ye.elements[9]*=p,Ye.elements[10]*=p,e.setFromRotationMatrix(Ye),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,a,l=cn){const o=this.elements,c=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(l===cn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Cs)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=p,o[12]=0,o[1]=0,o[5]=h,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=_,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=cn){const o=this.elements,c=1/(e-t),h=1/(n-s),p=1/(a-r),f=(e+t)*c,m=(n+s)*h;let _,g;if(l===cn)_=(a+r)*p,g=-2*p;else if(l===Cs)_=r*p,g=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*h,o[9]=0,o[13]=-m,o[2]=0,o[6]=0,o[10]=g,o[14]=-_,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ti=new O,Ye=new te,Yc=new O(0,0,0),qc=new O(1,1,1),gn=new O,ns=new O,Ie=new O,Ha=new te,Ga=new Ne;class Oe{constructor(t=0,e=0,n=0,s=Oe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],p=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ha.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ha,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ga.setFromEuler(this),this.setFromQuaternion(Ga,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oe.DEFAULT_ORDER="XYZ";class il{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kc=0;const Va=new O,ei=new Ne,rn=new te,is=new O,Ii=new O,jc=new O,Zc=new Ne,Wa=new O(1,0,0),Xa=new O(0,1,0),Ya=new O(0,0,1),qa={type:"added"},$c={type:"removed"},ni={type:"childadded",child:null},Ks={type:"childremoved",child:null};class Le extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new O,e=new Oe,n=new Ne,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Gt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.multiply(ei),this}rotateOnWorldAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.premultiply(ei),this}rotateX(t){return this.rotateOnAxis(Wa,t)}rotateY(t){return this.rotateOnAxis(Xa,t)}rotateZ(t){return this.rotateOnAxis(Ya,t)}translateOnAxis(t,e){return Va.copy(t).applyQuaternion(this.quaternion),this.position.add(Va.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wa,t)}translateY(t){return this.translateOnAxis(Xa,t)}translateZ(t){return this.translateOnAxis(Ya,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?is.copy(t):is.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Ii,is,this.up):rn.lookAt(is,Ii,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),ei.setFromRotationMatrix(rn),this.quaternion.premultiply(ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qa),ni.child=t,this.dispatchEvent(ni),ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($c),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qa),ni.child=t,this.dispatchEvent(ni),ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,t,jc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,Zc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){const p=o[c];r(t.shapes,p)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){const l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){const o=[];for(const c in l){const h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Le.DEFAULT_UP=new O(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qe=new O,an=new O,js=new O,on=new O,ii=new O,si=new O,Ka=new O,Zs=new O,$s=new O,Js=new O,Qs=new ce,tr=new ce,er=new ce;class Ke{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qe.subVectors(t,e),s.cross(qe);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qe.subVectors(s,e),an.subVectors(n,e),js.subVectors(t,e);const a=qe.dot(qe),l=qe.dot(an),o=qe.dot(js),c=an.dot(an),h=an.dot(js),p=a*c-l*l;if(p===0)return r.set(0,0,0),null;const f=1/p,m=(c*o-l*h)*f,_=(a*h-l*o)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,on)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,on.x),o.addScaledVector(a,on.y),o.addScaledVector(l,on.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qs.setScalar(0),tr.setScalar(0),er.setScalar(0),Qs.fromBufferAttribute(t,e),tr.fromBufferAttribute(t,n),er.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qs,r.x),a.addScaledVector(tr,r.y),a.addScaledVector(er,r.z),a}static isFrontFacing(t,e,n,s){return qe.subVectors(n,e),an.subVectors(t,e),qe.cross(an).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),an.subVectors(this.a,this.b),qe.cross(an).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ke.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,l;ii.subVectors(s,n),si.subVectors(r,n),Zs.subVectors(t,n);const o=ii.dot(Zs),c=si.dot(Zs);if(o<=0&&c<=0)return e.copy(n);$s.subVectors(t,s);const h=ii.dot($s),p=si.dot($s);if(h>=0&&p<=h)return e.copy(s);const f=o*p-h*c;if(f<=0&&o>=0&&h<=0)return a=o/(o-h),e.copy(n).addScaledVector(ii,a);Js.subVectors(t,r);const m=ii.dot(Js),_=si.dot(Js);if(_>=0&&m<=_)return e.copy(r);const g=m*c-o*_;if(g<=0&&c>=0&&_<=0)return l=c/(c-_),e.copy(n).addScaledVector(si,l);const u=h*_-m*p;if(u<=0&&p-h>=0&&m-_>=0)return Ka.subVectors(r,s),l=(p-h)/(p-h+(m-_)),e.copy(s).addScaledVector(Ka,l);const d=1/(u+g+f);return a=g*d,l=f*d,e.copy(n).addScaledVector(ii,a).addScaledVector(si,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},ss={h:0,s:0,l:0};function nr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=va(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=nr(a,r,t+1/3),this.g=nr(a,r,t),this.b=nr(a,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const n=sl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return $t.fromWorkingColorSpace(Se.copy(this),t),Math.round(Yt(Se.r*255,0,255))*65536+Math.round(Yt(Se.g*255,0,255))*256+Math.round(Yt(Se.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Se.copy(this),e);const n=Se.r,s=Se.g,r=Se.b,a=Math.max(n,s,r),l=Math.min(n,s,r);let o,c;const h=(l+a)/2;if(l===a)o=0,c=0;else{const p=a-l;switch(c=h<=.5?p/(a+l):p/(2-a-l),a){case n:o=(s-r)/p+(s<r?6:0);break;case s:o=(r-n)/p+2;break;case r:o=(n-s)/p+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=ye){$t.fromWorkingColorSpace(Se.copy(this),t);const e=Se.r,n=Se.g,s=Se.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(ss);const n=Gi(_n.h,ss.h,e),s=Gi(_n.s,ss.s,e),r=Gi(_n.l,ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Se=new Ft;Ft.NAMES=sl;let Jc=0;class Yi extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=gi,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xr,this.blendDst=Mr,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ua,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xr&&(n.blendSrc=this.blendSrc),this.blendDst!==Mr&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ua&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const l in r){const o=r[l];delete o.metadata,a.push(o)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ze extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const de=new O,rs=new ie;let Qc=0;class _e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=Qe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyMatrix3(t),this.setXY(e,rs.x,rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ia&&(t.usage=this.usage),t}}class rl extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class al extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let th=0;const ke=new te,ir=new Le,ri=new O,Fe=new Xn,Fi=new Xn,me=new O;class be extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tl(t)?al:rl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ke.makeRotationFromQuaternion(t),this.applyMatrix4(ke),this}rotateX(t){return ke.makeRotationX(t),this.applyMatrix4(ke),this}rotateY(t){return ke.makeRotationY(t),this.applyMatrix4(ke),this}rotateZ(t){return ke.makeRotationZ(t),this.applyMatrix4(ke),this}translate(t,e,n){return ke.makeTranslation(t,e,n),this.applyMatrix4(ke),this}scale(t,e,n){return ke.makeScale(t,e,n),this.applyMatrix4(ke),this}lookAt(t){return ir.lookAt(t),ir.updateMatrix(),this.applyMatrix4(ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ri).negate(),this.translate(ri.x,ri.y,ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Fe.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Fe.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const l=e[r];Fi.setFromBufferAttribute(l),this.morphTargetsRelative?(me.addVectors(Fe.min,Fi.min),Fe.expandByPoint(me),me.addVectors(Fe.max,Fi.max),Fe.expandByPoint(me)):(Fe.expandByPoint(Fi.min),Fe.expandByPoint(Fi.max))}Fe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(me));if(e)for(let r=0,a=e.length;r<a;r++){const l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)me.fromBufferAttribute(l,c),o&&(ri.fromBufferAttribute(t,c),me.add(ri)),s=Math.max(s,n.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),l=[],o=[];for(let D=0;D<n.count;D++)l[D]=new O,o[D]=new O;const c=new O,h=new O,p=new O,f=new ie,m=new ie,_=new ie,g=new O,u=new O;function d(D,E,M){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,E),p.fromBufferAttribute(n,M),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,M),h.sub(c),p.sub(c),m.sub(f),_.sub(f);const P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(p,-m.y).multiplyScalar(P),u.copy(p).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(P),l[D].add(g),l[E].add(g),l[M].add(g),o[D].add(u),o[E].add(u),o[M].add(u))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,E=T.length;D<E;++D){const M=T[D],P=M.start,B=M.count;for(let z=P,q=P+B;z<q;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new O,S=new O,R=new O,b=new O;function A(D){R.fromBufferAttribute(s,D),b.copy(R);const E=l[D];x.copy(E),x.sub(R.multiplyScalar(R.dot(E))).normalize(),S.crossVectors(b,E);const P=S.dot(o[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,P)}for(let D=0,E=T.length;D<E;++D){const M=T[D],P=M.start,B=M.count;for(let z=P,q=P+B;z<q;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new O,r=new O,a=new O,l=new O,o=new O,c=new O,h=new O,p=new O;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),g=t.getX(f+1),u=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,u),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,u),l.add(h),o.add(h),c.add(h),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(l,o){const c=l.array,h=l.itemSize,p=l.normalized,f=new c.constructor(o.length*h);let m=0,_=0;for(let g=0,u=o.length;g<u;g++){l.isInterleavedBufferAttribute?m=o[g]*l.data.stride+l.offset:m=o[g]*h;for(let d=0;d<h;d++)f[_++]=c[m++]}return new _e(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const l in s){const o=s[l],c=t(o,n);e.setAttribute(l,c)}const r=this.morphAttributes;for(const l in r){const o=[],c=r[l];for(let h=0,p=c.length;h<p;h++){const f=c[h],m=t(f,n);o.push(m)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,o=a.length;l<o;l++){const c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const o in n){const c=n[o];t.data.attributes[o]=c.toJSON(t.data)}const s={};let r=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],h=[];for(let p=0,f=c.length;p<f;p++){const m=c[p];h.push(m.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],p=r[c];for(let f=0,m=p.length;f<m;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ja=new te,Pn=new nl,as=new Ri,Za=new O,os=new O,ls=new O,cs=new O,sr=new O,hs=new O,$a=new O,us=new O;class he extends Le{constructor(t=new be,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){hs.set(0,0,0);for(let o=0,c=r.length;o<c;o++){const h=l[o],p=r[o];h!==0&&(sr.fromBufferAttribute(p,t),a?hs.addScaledVector(sr,h):hs.addScaledVector(sr.sub(e),h))}e.add(hs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(r),Pn.copy(t.ray).recast(t.near),!(as.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(as,Za)===null||Pn.origin.distanceToSquared(Za)>(t.far-t.near)**2))&&(ja.copy(r).invert(),Pn.copy(t.ray).applyMatrix4(ja),!(n.boundingBox!==null&&Pn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const u=f[_],d=a[u.materialIndex],T=Math.max(u.start,m.start),x=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let S=T,R=x;S<R;S+=3){const b=l.getX(S),A=l.getX(S+1),D=l.getX(S+2);s=ds(this,d,t,n,c,h,p,b,A,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let u=_,d=g;u<d;u+=3){const T=l.getX(u),x=l.getX(u+1),S=l.getX(u+2);s=ds(this,a,t,n,c,h,p,T,x,S),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const u=f[_],d=a[u.materialIndex],T=Math.max(u.start,m.start),x=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let S=T,R=x;S<R;S+=3){const b=S,A=S+1,D=S+2;s=ds(this,d,t,n,c,h,p,b,A,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let u=_,d=g;u<d;u+=3){const T=u,x=u+1,S=u+2;s=ds(this,a,t,n,c,h,p,T,x,S),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}}function eh(i,t,e,n,s,r,a,l){let o;if(t.side===De?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===bn,l),o===null)return null;us.copy(l),us.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(us);return c<e.near||c>e.far?null:{distance:c,point:us.clone(),object:i}}function ds(i,t,e,n,s,r,a,l,o,c){i.getVertexPosition(l,os),i.getVertexPosition(o,ls),i.getVertexPosition(c,cs);const h=eh(i,t,e,n,os,ls,cs,$a);if(h){const p=new O;Ke.getBarycoord($a,os,ls,cs,p),s&&(h.uv=Ke.getInterpolatedAttribute(s,l,o,c,p,new ie)),r&&(h.uv1=Ke.getInterpolatedAttribute(r,l,o,c,p,new ie)),a&&(h.normal=Ke.getInterpolatedAttribute(a,l,o,c,p,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:l,b:o,c,normal:new O,materialIndex:0};Ke.getNormal(os,ls,cs,f.normal),h.face=f,h.barycoord=p}return h}class Yn extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],c=[],h=[],p=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(p,2));function _(g,u,d,T,x,S,R,b,A,D,E){const M=S/A,P=R/D,B=S/2,z=R/2,q=b/2,Z=A+1,Y=D+1;let tt=0,W=0;const ot=new O;for(let ht=0;ht<Y;ht++){const xt=ht*P-z;for(let Dt=0;Dt<Z;Dt++){const zt=Dt*M-B;ot[g]=zt*T,ot[u]=xt*x,ot[d]=q,c.push(ot.x,ot.y,ot.z),ot[g]=0,ot[u]=0,ot[d]=b>0?1:-1,h.push(ot.x,ot.y,ot.z),p.push(Dt/A),p.push(1-ht/D),tt+=1}}for(let ht=0;ht<D;ht++)for(let xt=0;xt<A;xt++){const Dt=f+xt+Z*ht,zt=f+xt+Z*(ht+1),L=f+(xt+1)+Z*(ht+1),X=f+(xt+1)+Z*ht;o.push(Dt,zt,X),o.push(zt,L,X),W+=6}l.addGroup(m,W,E),m+=W,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Re(i){const t={};for(let e=0;e<i.length;e++){const n=bi(i[e]);for(const s in n)t[s]=n[s]}return t}function nh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ol(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const ih={clone:bi,merge:Re};var sh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sh,this.fragmentShader=rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bi(t.uniforms),this.uniformsGroups=nh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ll extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vn=new O,Ja=new ie,Qa=new ie;class He extends ll{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(Hi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vn.x,vn.y).multiplyScalar(-t/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vn.x,vn.y).multiplyScalar(-t/vn.z)}getViewSize(t,e){return this.getViewBounds(t,Ja,Qa),e.subVectors(Qa,Ja)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}const l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ai=-90,oi=1;class ah extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new He(ai,oi,t,e);s.layers=this.layers,this.add(s);const r=new He(ai,oi,t,e);r.layers=this.layers,this.add(r);const a=new He(ai,oi,t,e);a.layers=this.layers,this.add(a);const l=new He(ai,oi,t,e);l.layers=this.layers,this.add(l);const o=new He(ai,oi,t,e);o.layers=this.layers,this.add(o);const c=new He(ai,oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(const c of e)this.remove(c);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,o,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,l),t.setRenderTarget(n,3,s),t.render(e,o),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(p,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class cl extends Te{constructor(t,e,n,s,r,a,l,o,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Mi,super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class oh extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:En});r.uniforms.tEquirect.value=e;const a=new he(s,r),l=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Je),new ah(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class tn extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lh={type:"move"};class rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const u=e.getJointPose(g,n),d=this._getHandJoint(c,g);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(lh)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ch extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oe,this.environmentIntensity=1,this.environmentRotation=new Oe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class hh extends Te{constructor(t=null,e=1,n=1,s,r,a,l,o,c=Ce,h=Ce,p,f){super(null,a,l,o,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class to extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const li=new te,eo=new te,fs=[],no=new Xn,uh=new te,Ni=new he,Oi=new Ri;class dh extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new to(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,li),no.copy(t.boundingBox).applyMatrix4(li),this.boundingBox.union(no)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,li),Oi.copy(t.boundingSphere).applyMatrix4(li),this.boundingSphere.union(Oi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ni.geometry=this.geometry,Ni.material=this.material,Ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oi.copy(this.boundingSphere),Oi.applyMatrix4(n),t.ray.intersectsSphere(Oi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,li),eo.multiplyMatrices(n,li),Ni.matrixWorld=eo,Ni.raycast(t,fs);for(let a=0,l=fs.length;a<l;a++){const o=fs[a];o.instanceId=r,o.object=this,e.push(o)}fs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new to(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(s*this.count),s,this.count,fa,Qe));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;r[o]=l,r.set(n,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ar=new O,fh=new O,ph=new Gt;class Fn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ar.subVectors(n,e).cross(fh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ar),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ph.getNormalMatrix(t),s=this.coplanarPoint(ar).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Dn=new Ri,ps=new O;class hl{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn){const n=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],o=s[3],c=s[4],h=s[5],p=s[6],f=s[7],m=s[8],_=s[9],g=s[10],u=s[11],d=s[12],T=s[13],x=s[14],S=s[15];if(n[0].setComponents(o-r,f-c,u-m,S-d).normalize(),n[1].setComponents(o+r,f+c,u+m,S+d).normalize(),n[2].setComponents(o+a,f+h,u+_,S+T).normalize(),n[3].setComponents(o-a,f-h,u-_,S-T).normalize(),n[4].setComponents(o-l,f-p,u-g,S-x).normalize(),e===cn)n[5].setComponents(o+l,f+p,u+g,S+x).normalize();else if(e===Cs)n[5].setComponents(l,p,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dn)}intersectsSprite(t){return Dn.center.set(0,0,0),Dn.radius=.7071067811865476,Dn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ps.x=s.normal.x>0?t.max.x:t.min.x,ps.y=s.normal.y>0?t.max.y:t.min.y,ps.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ps)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sa extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ds=new O,Ls=new O,io=new te,Bi=new nl,ms=new Ri,or=new O,so=new O;class ul extends Le{constructor(t=new be,e=new sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ds.fromBufferAttribute(e,s-1),Ls.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ds.distanceTo(Ls);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(s),ms.radius+=r,t.ray.intersectsSphere(ms)===!1)return;io.copy(s).invert(),Bi.copy(t.ray).applyMatrix4(io);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let g=m,u=_-1;g<u;g+=c){const d=h.getX(g),T=h.getX(g+1),x=gs(this,t,Bi,o,d,T,g);x&&e.push(x)}if(this.isLineLoop){const g=h.getX(_-1),u=h.getX(m),d=gs(this,t,Bi,o,g,u,_-1);d&&e.push(d)}}else{const m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let g=m,u=_-1;g<u;g+=c){const d=gs(this,t,Bi,o,g,g+1,g);d&&e.push(d)}if(this.isLineLoop){const g=gs(this,t,Bi,o,_-1,m,_-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function gs(i,t,e,n,s,r,a){const l=i.geometry.attributes.position;if(Ds.fromBufferAttribute(l,s),Ls.fromBufferAttribute(l,r),e.distanceSqToSegment(Ds,Ls,or,so)>n)return;or.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(or);if(!(c<t.near||c>t.far))return{distance:c,point:so.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ro=new O,ao=new O;class mh extends ul{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ro.fromBufferAttribute(e,s),ao.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ro.distanceTo(ao);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ma extends Te{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dl extends Te{constructor(t,e,n,s,r,a,l,o,c,h=_i){if(h!==_i&&h!==Ei)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_i&&(n=Gn),n===void 0&&h===Ei&&(n=yi),super(null,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=l!==void 0?l:Ce,this.minFilter=o!==void 0?o:Ce,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qn extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,p=t/l,f=e/o,m=[],_=[],g=[],u=[];for(let d=0;d<h;d++){const T=d*f-a;for(let x=0;x<c;x++){const S=x*p-r;_.push(S,-T,0),g.push(0,0,1),u.push(x/l),u.push(1-d/o)}}for(let d=0;d<o;d++)for(let T=0;T<l;T++){const x=T+c*d,S=T+c*(d+1),R=T+1+c*(d+1),b=T+1+c*d;m.push(x,S,b),m.push(S,R,b)}this.setIndex(m),this.setAttribute("position",new Xt(_,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.widthSegments,t.heightSegments)}}class gh extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _h extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vh extends ll{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xh extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function oo(i,t,e,n){const s=Mh(n);switch(e){case qo:return i*t;case jo:return i*t;case Zo:return i*t*2;case fa:return i*t/s.components*s.byteLength;case pa:return i*t/s.components*s.byteLength;case $o:return i*t*2/s.components*s.byteLength;case ma:return i*t*2/s.components*s.byteLength;case Ko:return i*t*3/s.components*s.byteLength;case je:return i*t*4/s.components*s.byteLength;case ga:return i*t*4/s.components*s.byteLength;case ys:case Es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ts:case bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ur:case Fr:return Math.max(i,16)*Math.max(t,8)/4;case Lr:case Ir:return Math.max(i,8)*Math.max(t,8)/2;case Nr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $r:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ws:case Qr:case ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jo:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*8;case na:case ia:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mh(i){switch(i){case dn:case Wo:return{byteLength:1,components:1};case Vi:case Xo:case Xi:return{byteLength:2,components:1};case ua:case da:return{byteLength:2,components:4};case Gn:case ha:case Qe:return{byteLength:4,components:1};case Yo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ca}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ca);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sh(i){const t=new WeakMap;function e(l,o){const c=l.array,h=l.usage,p=c.byteLength,f=i.createBuffer();i.bindBuffer(o,f),i.bufferData(o,c,h),l.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,o,c){const h=o.array,p=o.updateRanges;if(i.bindBuffer(c,l),p.length===0)i.bufferSubData(c,0,h);else{p.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<p.length;m++){const _=p[f],g=p[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,p[f]=g)}p.length=f+1;for(let m=0,_=p.length;m<_;m++){const g=p[m];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const o=t.get(l);o&&(i.deleteBuffer(o.buffer),t.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=t.get(l);if(c===void 0)t.set(l,e(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eh=`#ifdef USE_ALPHAHASH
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
#endif`,Th=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ah=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rh=`#ifdef USE_AOMAP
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
#endif`,Ch=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ph=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Dh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ih=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fh=`#ifdef USE_IRIDESCENCE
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
#endif`,Nh=`#ifdef USE_BUMPMAP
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xh=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Yh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,eu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,su=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ou=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cu=`#ifdef USE_GRADIENTMAP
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
}`,hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fu=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,pu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,mu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_u=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Mu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Su=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Eu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Au=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ru=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Du=`#if defined( USE_POINTS_UV )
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
#endif`,Lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ou=`#ifdef USE_MORPHTARGETS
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
#endif`,Bu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ku=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wu=`#ifdef USE_NORMALMAP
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
#endif`,Xu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ku=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ju=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$u=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ju=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,td=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,id=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ad=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,od=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ld=`#ifdef USE_SKINNING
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
#endif`,cd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hd=`#ifdef USE_SKINNING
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
#endif`,ud=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,md=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gd=`#ifdef USE_TRANSMISSION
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
#endif`,_d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yd=`uniform sampler2D t2D;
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
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Td=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ad=`#include <common>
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
}`,Rd=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cd=`#define DISTANCE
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
}`,Pd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ld=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`uniform float scale;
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
}`,Id=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Nd=`uniform vec3 diffuse;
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
}`,Od=`#define LAMBERT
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
}`,Bd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zd=`#define MATCAP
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
}`,kd=`#define MATCAP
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
}`,Hd=`#define NORMAL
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
}`,Gd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vd=`#define PHONG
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
}`,Wd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xd=`#define STANDARD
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
}`,Yd=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,qd=`#define TOON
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
}`,Kd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jd=`uniform float size;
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
}`,Zd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,Jd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qd=`uniform float rotation;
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
}`,tf=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:yh,alphahash_pars_fragment:Eh,alphamap_fragment:Th,alphamap_pars_fragment:bh,alphatest_fragment:wh,alphatest_pars_fragment:Ah,aomap_fragment:Rh,aomap_pars_fragment:Ch,batching_pars_vertex:Ph,batching_vertex:Dh,begin_vertex:Lh,beginnormal_vertex:Uh,bsdfs:Ih,iridescence_fragment:Fh,bumpmap_pars_fragment:Nh,clipping_planes_fragment:Oh,clipping_planes_pars_fragment:Bh,clipping_planes_pars_vertex:zh,clipping_planes_vertex:kh,color_fragment:Hh,color_pars_fragment:Gh,color_pars_vertex:Vh,color_vertex:Wh,common:Xh,cube_uv_reflection_fragment:Yh,defaultnormal_vertex:qh,displacementmap_pars_vertex:Kh,displacementmap_vertex:jh,emissivemap_fragment:Zh,emissivemap_pars_fragment:$h,colorspace_fragment:Jh,colorspace_pars_fragment:Qh,envmap_fragment:tu,envmap_common_pars_fragment:eu,envmap_pars_fragment:nu,envmap_pars_vertex:iu,envmap_physical_pars_fragment:pu,envmap_vertex:su,fog_vertex:ru,fog_pars_vertex:au,fog_fragment:ou,fog_pars_fragment:lu,gradientmap_pars_fragment:cu,lightmap_pars_fragment:hu,lights_lambert_fragment:uu,lights_lambert_pars_fragment:du,lights_pars_begin:fu,lights_toon_fragment:mu,lights_toon_pars_fragment:gu,lights_phong_fragment:_u,lights_phong_pars_fragment:vu,lights_physical_fragment:xu,lights_physical_pars_fragment:Mu,lights_fragment_begin:Su,lights_fragment_maps:yu,lights_fragment_end:Eu,logdepthbuf_fragment:Tu,logdepthbuf_pars_fragment:bu,logdepthbuf_pars_vertex:wu,logdepthbuf_vertex:Au,map_fragment:Ru,map_pars_fragment:Cu,map_particle_fragment:Pu,map_particle_pars_fragment:Du,metalnessmap_fragment:Lu,metalnessmap_pars_fragment:Uu,morphinstance_vertex:Iu,morphcolor_vertex:Fu,morphnormal_vertex:Nu,morphtarget_pars_vertex:Ou,morphtarget_vertex:Bu,normal_fragment_begin:zu,normal_fragment_maps:ku,normal_pars_fragment:Hu,normal_pars_vertex:Gu,normal_vertex:Vu,normalmap_pars_fragment:Wu,clearcoat_normal_fragment_begin:Xu,clearcoat_normal_fragment_maps:Yu,clearcoat_pars_fragment:qu,iridescence_pars_fragment:Ku,opaque_fragment:ju,packing:Zu,premultiplied_alpha_fragment:$u,project_vertex:Ju,dithering_fragment:Qu,dithering_pars_fragment:td,roughnessmap_fragment:ed,roughnessmap_pars_fragment:nd,shadowmap_pars_fragment:id,shadowmap_pars_vertex:sd,shadowmap_vertex:rd,shadowmask_pars_fragment:ad,skinbase_vertex:od,skinning_pars_vertex:ld,skinning_vertex:cd,skinnormal_vertex:hd,specularmap_fragment:ud,specularmap_pars_fragment:dd,tonemapping_fragment:fd,tonemapping_pars_fragment:pd,transmission_fragment:md,transmission_pars_fragment:gd,uv_pars_fragment:_d,uv_pars_vertex:vd,uv_vertex:xd,worldpos_vertex:Md,background_vert:Sd,background_frag:yd,backgroundCube_vert:Ed,backgroundCube_frag:Td,cube_vert:bd,cube_frag:wd,depth_vert:Ad,depth_frag:Rd,distanceRGBA_vert:Cd,distanceRGBA_frag:Pd,equirect_vert:Dd,equirect_frag:Ld,linedashed_vert:Ud,linedashed_frag:Id,meshbasic_vert:Fd,meshbasic_frag:Nd,meshlambert_vert:Od,meshlambert_frag:Bd,meshmatcap_vert:zd,meshmatcap_frag:kd,meshnormal_vert:Hd,meshnormal_frag:Gd,meshphong_vert:Vd,meshphong_frag:Wd,meshphysical_vert:Xd,meshphysical_frag:Yd,meshtoon_vert:qd,meshtoon_frag:Kd,points_vert:jd,points_frag:Zd,shadow_vert:$d,shadow_frag:Jd,sprite_vert:Qd,sprite_frag:tf},ut={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},$e={basic:{uniforms:Re([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Re([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Re([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Re([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Re([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Re([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Re([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Re([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Re([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Re([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Re([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Re([ut.common,ut.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Re([ut.lights,ut.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};$e.physical={uniforms:Re([$e.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const _s={r:0,b:0,g:0},Ln=new Oe,ef=new te;function nf(i,t,e,n,s,r,a){const l=new Ft(0);let o=r===!0?0:1,c,h,p=null,f=0,m=null;function _(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?e:t).get(S)),S}function g(x){let S=!1;const R=_(x);R===null?d(l,o):R&&R.isColor&&(d(R,1),S=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(x,S){const R=_(S);R&&(R.isCubeTexture||R.mapping===Is)?(h===void 0&&(h=new he(new Yn(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:bi($e.backgroundCube.uniforms),vertexShader:$e.backgroundCube.vertexShader,fragmentShader:$e.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ln.copy(S.backgroundRotation),Ln.x*=-1,Ln.y*=-1,Ln.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ln.y*=-1,Ln.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ef.makeRotationFromEuler(Ln)),h.material.toneMapped=$t.getTransfer(R.colorSpace)!==ne,(p!==R||f!==R.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=R,f=R.version,m=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new he(new qn(2,2),new ve({name:"BackgroundMaterial",uniforms:bi($e.background.uniforms),vertexShader:$e.background.vertexShader,fragmentShader:$e.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=$t.getTransfer(R.colorSpace)!==ne,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(p!==R||f!==R.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,p=R,f=R.version,m=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,S){x.getRGB(_s,ol(i)),n.buffers.color.setClear(_s.r,_s.g,_s.b,S,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(x,S=1){l.set(x),o=S,d(l,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,d(l,o)},render:g,addToRenderList:u,dispose:T}}function sf(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function l(M,P,B,z,q){let Z=!1;const Y=p(z,B,P);r!==Y&&(r=Y,c(r.object)),Z=m(M,z,B,q),Z&&_(M,z,B,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(M,P,B,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function o(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function p(M,P,B){const z=B.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let Z=q[P.id];Z===void 0&&(Z={},q[P.id]=Z);let Y=Z[z];return Y===void 0&&(Y=f(o()),Z[z]=Y),Y}function f(M){const P=[],B=[],z=[];for(let q=0;q<e;q++)P[q]=0,B[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:z,object:M,attributes:{},index:null}}function m(M,P,B,z){const q=r.attributes,Z=P.attributes;let Y=0;const tt=B.getAttributes();for(const W in tt)if(tt[W].location>=0){const ht=q[W];let xt=Z[W];if(xt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),ht===void 0||ht.attribute!==xt||xt&&ht.data!==xt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==z}function _(M,P,B,z){const q={},Z=P.attributes;let Y=0;const tt=B.getAttributes();for(const W in tt)if(tt[W].location>=0){let ht=Z[W];ht===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));const xt={};xt.attribute=ht,ht&&ht.data&&(xt.data=ht.data),q[W]=xt,Y++}r.attributes=q,r.attributesNum=Y,r.index=z}function g(){const M=r.newAttributes;for(let P=0,B=M.length;P<B;P++)M[P]=0}function u(M){d(M,0)}function d(M,P){const B=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;B[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),q[M]!==P&&(i.vertexAttribDivisor(M,P),q[M]=P)}function T(){const M=r.newAttributes,P=r.enabledAttributes;for(let B=0,z=P.length;B<z;B++)P[B]!==M[B]&&(i.disableVertexAttribArray(B),P[B]=0)}function x(M,P,B,z,q,Z,Y){Y===!0?i.vertexAttribIPointer(M,P,B,q,Z):i.vertexAttribPointer(M,P,B,z,q,Z)}function S(M,P,B,z){g();const q=z.attributes,Z=B.getAttributes(),Y=P.defaultAttributeValues;for(const tt in Z){const W=Z[tt];if(W.location>=0){let ot=q[tt];if(ot===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){const ht=ot.normalized,xt=ot.itemSize,Dt=t.get(ot);if(Dt===void 0)continue;const zt=Dt.buffer,L=Dt.type,X=Dt.bytesPerElement,j=L===i.INT||L===i.UNSIGNED_INT||ot.gpuType===ha;if(ot.isInterleavedBufferAttribute){const H=ot.data,$=H.stride,ct=ot.offset;if(H.isInstancedInterleavedBuffer){for(let it=0;it<W.locationSize;it++)d(W.location+it,H.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let it=0;it<W.locationSize;it++)u(W.location+it);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let it=0;it<W.locationSize;it++)x(W.location+it,xt/W.locationSize,L,ht,$*X,(ct+xt/W.locationSize*it)*X,j)}else{if(ot.isInstancedBufferAttribute){for(let H=0;H<W.locationSize;H++)d(W.location+H,ot.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let H=0;H<W.locationSize;H++)u(W.location+H);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let H=0;H<W.locationSize;H++)x(W.location+H,xt/W.locationSize,L,ht,xt*X,xt/W.locationSize*H*X,j)}}else if(Y!==void 0){const ht=Y[tt];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}T()}function R(){D();for(const M in n){const P=n[M];for(const B in P){const z=P[B];for(const q in z)h(z[q].object),delete z[q];delete P[B]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const B in P){const z=P[B];for(const q in z)h(z[q].object),delete z[q];delete P[B]}delete n[M.id]}function A(M){for(const P in n){const B=n[P];if(B[M.id]===void 0)continue;const z=B[M.id];for(const q in z)h(z[q].object),delete z[q];delete B[M.id]}}function D(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:u,disableUnusedAttributes:T}}function rf(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,p){p!==0&&(i.drawArraysInstanced(n,c,h,p),e.update(h,n,p))}function l(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let m=0;for(let _=0;_<p;_++)m+=h[_];e.update(m,n,1)}function o(c,h,p,f){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,p);let _=0;for(let g=0;g<p;g++)_+=h[g]*f[g];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=o}function af(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==je&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){const D=A===Xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qe&&!D)}function o(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=o(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:T,maxVaryings:x,maxFragmentUniforms:S,vertexTextures:R,maxSamples:b}}function of(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Fn,l=new Gt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,m){const _=p.clippingPlanes,g=p.clipIntersection,u=p.clipShadows,d=i.get(p);if(!s||_===null||_.length===0||r&&!u)r?h(null):c();else{const T=r?0:n,x=T*4;let S=d.clippingState||null;o.value=S,S=h(_,f,x,m);for(let R=0;R!==x;++R)S[R]=e[R];d.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,m,_){const g=p!==null?p.length:0;let u=null;if(g!==0){if(u=o.value,_!==!0||u===null){const d=m+g*4,T=f.matrixWorldInverse;l.getNormalMatrix(T),(u===null||u.length<d)&&(u=new Float32Array(d));for(let x=0,S=m;x!==g;++x,S+=4)a.copy(p[x]).applyMatrix4(T,l),a.normal.toArray(u,S),u[S+3]=a.constant}o.value=u,o.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,u}}function lf(i){let t=new WeakMap;function e(a,l){return l===Rr?a.mapping=Mi:l===Cr&&(a.mapping=Si),a}function n(a){if(a&&a.isTexture){const l=a.mapping;if(l===Rr||l===Cr)if(t.has(a)){const o=t.get(a).texture;return e(o,a.mapping)}else{const o=a.image;if(o&&o.height>0){const c=new oh(o.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const l=a.target;l.removeEventListener("dispose",s);const o=t.get(l);o!==void 0&&(t.delete(l),o.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const pi=4,lo=[.125,.215,.35,.446,.526,.582],zn=20,lr=new vh,co=new Ft;let cr=null,hr=0,ur=0,dr=!1;const Nn=(1+Math.sqrt(5))/2,ci=1/Nn,ho=[new O(-Nn,ci,0),new O(Nn,ci,0),new O(-ci,0,Nn),new O(ci,0,Nn),new O(0,Nn,-ci),new O(0,Nn,ci),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],cf=new O;class uo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:l=cf}=r;cr=this._renderer.getRenderTarget(),hr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o,l),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=po(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cr,hr,ur),this._renderer.xr.enabled=dr,t.scissorTest=!1,vs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mi||t.mapping===Si?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cr=this._renderer.getRenderTarget(),hr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Xi,format:je,colorSpace:Ti,depthBuffer:!1},s=fo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fo(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hf(r)),this._blurMaterial=uf(r,t,e)}return s}_compileMaterial(t){const e=new he(this._lodPlanes[0],t);this._renderer.compile(e,lr)}_sceneToCubeUV(t,e,n,s,r){const o=new He(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,f=p.autoClear,m=p.toneMapping;p.getClearColor(co),p.toneMapping=Tn,p.autoClear=!1;const _=new Ze({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new he(new Yn,_);let u=!1;const d=t.background;d?d.isColor&&(_.color.copy(d),t.background=null,u=!0):(_.color.copy(co),u=!0);for(let T=0;T<6;T++){const x=T%3;x===0?(o.up.set(0,c[T],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x+h[T],r.y,r.z)):x===1?(o.up.set(0,0,c[T]),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y+h[T],r.z)):(o.up.set(0,c[T],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y,r.z+h[T]));const S=this._cubeSize;vs(s,x*S,T>2?S:0,S,S),p.setRenderTarget(s),u&&p.render(g,o),p.render(t,o)}g.geometry.dispose(),g.material.dispose(),p.toneMapping=m,p.autoClear=f,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Mi||t.mapping===Si;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=po());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;const o=this._cubeSize;vs(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,lr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=ho[(s-r-1)%ho.length];this._blur(t,r-1,r,a,l)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,l){const o=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,p=new he(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*zn-1),g=r/_,u=isFinite(r)?1+Math.floor(h*g):zn;u>zn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${zn}`);const d=[];let T=0;for(let A=0;A<zn;++A){const D=A/g,E=Math.exp(-D*D/2);d.push(E),A===0?T+=E:A<u&&(T+=2*E)}for(let A=0;A<d.length;A++)d[A]=d[A]/T;f.envMap.value=t.texture,f.samples.value=u,f.weights.value=d,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:x}=this;f.dTheta.value=_,f.mipInt.value=x-n;const S=this._sizeLods[s],R=3*S*(s>x-pi?s-x+pi:0),b=4*(this._cubeSize-S);vs(e,R,b,3*S,2*S),o.setRenderTarget(e),o.render(p,lr)}}function hf(i){const t=[],e=[],n=[];let s=i;const r=i-pi+1+lo.length;for(let a=0;a<r;a++){const l=Math.pow(2,s);e.push(l);let o=1/l;a>i-pi?o=lo[a-i+pi-1]:a===0&&(o=0),n.push(o);const c=1/(l-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],m=6,_=6,g=3,u=2,d=1,T=new Float32Array(g*_*m),x=new Float32Array(u*_*m),S=new Float32Array(d*_*m);for(let b=0;b<m;b++){const A=b%3*2/3-1,D=b>2?0:-1,E=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];T.set(E,g*_*b),x.set(f,u*_*b);const M=[b,b,b,b,b,b];S.set(M,d*_*b)}const R=new be;R.setAttribute("position",new _e(T,g)),R.setAttribute("uv",new _e(x,u)),R.setAttribute("faceIndex",new _e(S,d)),t.push(R),s>pi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fo(i,t,e){const n=new Vn(i,t,e);return n.texture.mapping=Is,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function uf(i,t,e){const n=new Float32Array(zn),s=new O(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function po(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function mo(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Sa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function df(i){let t=new WeakMap,e=null;function n(l){if(l&&l.isTexture){const o=l.mapping,c=o===Rr||o===Cr,h=o===Mi||o===Si;if(c||h){let p=t.get(l);const f=p!==void 0?p.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return e===null&&(e=new uo(i)),p=c?e.fromEquirectangular(l,p):e.fromCubemap(l,p),p.texture.pmremVersion=l.pmremVersion,t.set(l,p),p.texture;if(p!==void 0)return p.texture;{const m=l.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new uo(i)),p=c?e.fromEquirectangular(l):e.fromCubemap(l),p.texture.pmremVersion=l.pmremVersion,t.set(l,p),l.addEventListener("dispose",r),p.texture):null}}}return l}function s(l){let o=0;const c=6;for(let h=0;h<c;h++)l[h]!==void 0&&o++;return o===c}function r(l){const o=l.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ff(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&In("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pf(i,t,e,n){const s={},r=new WeakMap;function a(p){const f=p.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(p,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function o(p){const f=p.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(p){const f=[],m=p.index,_=p.attributes.position;let g=0;if(m!==null){const T=m.array;g=m.version;for(let x=0,S=T.length;x<S;x+=3){const R=T[x+0],b=T[x+1],A=T[x+2];f.push(R,b,b,A,A,R)}}else if(_!==void 0){const T=_.array;g=_.version;for(let x=0,S=T.length/3-1;x<S;x+=3){const R=x+0,b=x+1,A=x+2;f.push(R,b,b,A,A,R)}}else return;const u=new(tl(f)?al:rl)(f,1);u.version=g;const d=r.get(p);d&&t.remove(d),r.set(p,u)}function h(p){const f=r.get(p);if(f){const m=p.index;m!==null&&f.version<m.version&&c(p)}else c(p);return r.get(p)}return{get:l,update:o,getWireframeAttribute:h}}function mf(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*a,_),e.update(m,n,_))}function h(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let u=0;for(let d=0;d<_;d++)u+=m[d];e.update(u,n,1)}function p(f,m,_,g){if(_===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<f.length;d++)c(f[d]/a,m[d],g[d]);else{u.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,g,0,_);let d=0;for(let T=0;T<_;T++)d+=m[T]*g[T];e.update(d,n,1)}}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function gf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _f(i,t,e){const n=new WeakMap,s=new ce;function r(a,l,o){const c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=h!==void 0?h.length:0;let f=n.get(l);if(f===void 0||f.count!==p){let M=function(){D.dispose(),n.delete(l),l.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const _=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,u=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],T=l.morphAttributes.normal||[],x=l.morphAttributes.color||[];let S=0;_===!0&&(S=1),g===!0&&(S=2),u===!0&&(S=3);let R=l.attributes.position.count*S,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*b*4*p),D=new el(A,R,b,p);D.type=Qe,D.needsUpdate=!0;const E=S*4;for(let P=0;P<p;P++){const B=d[P],z=T[P],q=x[P],Z=R*b*4*P;for(let Y=0;Y<B.count;Y++){const tt=Y*E;_===!0&&(s.fromBufferAttribute(B,Y),A[Z+tt+0]=s.x,A[Z+tt+1]=s.y,A[Z+tt+2]=s.z,A[Z+tt+3]=0),g===!0&&(s.fromBufferAttribute(z,Y),A[Z+tt+4]=s.x,A[Z+tt+5]=s.y,A[Z+tt+6]=s.z,A[Z+tt+7]=0),u===!0&&(s.fromBufferAttribute(q,Y),A[Z+tt+8]=s.x,A[Z+tt+9]=s.y,A[Z+tt+10]=s.z,A[Z+tt+11]=q.itemSize===4?s.w:1)}}f={count:p,texture:D,size:new ie(R,b)},n.set(l,f),l.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let u=0;u<c.length;u++)_+=c[u];const g=l.morphTargetsRelative?1:1-_;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vf(i,t,e,n){let s=new WeakMap;function r(o){const c=n.render.frame,h=o.geometry,p=t.get(o,h);if(s.get(p)!==c&&(t.update(p),s.set(p,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),s.get(o)!==c&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){const f=o.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return p}function a(){s=new WeakMap}function l(o){const c=o.target;c.removeEventListener("dispose",l),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const pl=new Te,go=new dl(1,1),ml=new el,gl=new Wc,_l=new cl,_o=[],vo=[],xo=new Float32Array(16),Mo=new Float32Array(9),So=new Float32Array(4);function Ci(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_o[s];if(r===void 0&&(r=new Float32Array(s),_o[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fs(i,t){let e=vo[t];e===void 0&&(e=new Int32Array(t),vo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2fv(this.addr,t),pe(e,t)}}function Sf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fe(e,t))return;i.uniform3fv(this.addr,t),pe(e,t)}}function yf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4fv(this.addr,t),pe(e,t)}}function Ef(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;So.set(n),i.uniformMatrix2fv(this.addr,!1,So),pe(e,n)}}function Tf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Mo.set(n),i.uniformMatrix3fv(this.addr,!1,Mo),pe(e,n)}}function bf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;xo.set(n),i.uniformMatrix4fv(this.addr,!1,xo),pe(e,n)}}function wf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Af(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2iv(this.addr,t),pe(e,t)}}function Rf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3iv(this.addr,t),pe(e,t)}}function Cf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4iv(this.addr,t),pe(e,t)}}function Pf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Df(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2uiv(this.addr,t),pe(e,t)}}function Lf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3uiv(this.addr,t),pe(e,t)}}function Uf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4uiv(this.addr,t),pe(e,t)}}function If(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(go.compareFunction=Qo,r=go):r=pl,e.setTexture2D(t||r,s)}function Ff(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gl,s)}function Nf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_l,s)}function Of(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ml,s)}function Bf(i){switch(i){case 5126:return xf;case 35664:return Mf;case 35665:return Sf;case 35666:return yf;case 35674:return Ef;case 35675:return Tf;case 35676:return bf;case 5124:case 35670:return wf;case 35667:case 35671:return Af;case 35668:case 35672:return Rf;case 35669:case 35673:return Cf;case 5125:return Pf;case 36294:return Df;case 36295:return Lf;case 36296:return Uf;case 35678:case 36198:case 36298:case 36306:case 35682:return If;case 35679:case 36299:case 36307:return Ff;case 35680:case 36300:case 36308:case 36293:return Nf;case 36289:case 36303:case 36311:case 36292:return Of}}function zf(i,t){i.uniform1fv(this.addr,t)}function kf(i,t){const e=Ci(t,this.size,2);i.uniform2fv(this.addr,e)}function Hf(i,t){const e=Ci(t,this.size,3);i.uniform3fv(this.addr,e)}function Gf(i,t){const e=Ci(t,this.size,4);i.uniform4fv(this.addr,e)}function Vf(i,t){const e=Ci(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wf(i,t){const e=Ci(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xf(i,t){const e=Ci(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yf(i,t){i.uniform1iv(this.addr,t)}function qf(i,t){i.uniform2iv(this.addr,t)}function Kf(i,t){i.uniform3iv(this.addr,t)}function jf(i,t){i.uniform4iv(this.addr,t)}function Zf(i,t){i.uniform1uiv(this.addr,t)}function $f(i,t){i.uniform2uiv(this.addr,t)}function Jf(i,t){i.uniform3uiv(this.addr,t)}function Qf(i,t){i.uniform4uiv(this.addr,t)}function tp(i,t,e){const n=this.cache,s=t.length,r=Fs(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||pl,r[a])}function ep(i,t,e){const n=this.cache,s=t.length,r=Fs(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gl,r[a])}function np(i,t,e){const n=this.cache,s=t.length,r=Fs(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_l,r[a])}function ip(i,t,e){const n=this.cache,s=t.length,r=Fs(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ml,r[a])}function sp(i){switch(i){case 5126:return zf;case 35664:return kf;case 35665:return Hf;case 35666:return Gf;case 35674:return Vf;case 35675:return Wf;case 35676:return Xf;case 5124:case 35670:return Yf;case 35667:case 35671:return qf;case 35668:case 35672:return Kf;case 35669:case 35673:return jf;case 5125:return Zf;case 36294:return $f;case 36295:return Jf;case 36296:return Qf;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return ep;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return ip}}class rp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bf(e.type)}}class ap{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sp(e.type)}}class op{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(t,e[l.id],n)}}}const fr=/(\w+)(\])?(\[|\.)?/g;function yo(i,t){i.seq.push(t),i.map[t.id]=t}function lp(i,t,e){const n=i.name,s=n.length;for(fr.lastIndex=0;;){const r=fr.exec(n),a=fr.lastIndex;let l=r[1];const o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){yo(e,c===void 0?new rp(l,i,t):new ap(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new op(l),yo(e,p)),e=p}}}class As{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);lp(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Eo(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cp=37297;let hp=0;function up(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}const To=new Gt;function dp(i){$t._getMatrix(To,$t.workingColorSpace,i);const t=`mat3( ${To.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Rs:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bo(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+up(i.getShaderSource(t),a)}else return s}function fp(i,t){const e=dp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pp(i,t){let e;switch(t){case tc:e="Linear";break;case ec:e="Reinhard";break;case nc:e="Cineon";break;case ic:e="ACESFilmic";break;case rc:e="AgX";break;case ac:e="Neutral";break;case sc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xs=new O;function mp(){$t.getLuminanceCoefficients(xs);const i=xs.x.toFixed(4),t=xs.y.toFixed(4),e=xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ki).join(`
`)}function _p(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function ki(i){return i!==""}function wo(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ao(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ra(i){return i.replace(xp,Sp)}const Mp=new Map;function Sp(i,t){let e=Wt[t];if(e===void 0){const n=Mp.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ra(e)}const yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ro(i){return i.replace(yp,Ep)}function Ep(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Co(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ho?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ln&&(t="SHADOWMAP_TYPE_VSM"),t}function bp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mi:case Si:t="ENVMAP_TYPE_CUBE";break;case Is:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Si:t="ENVMAP_MODE_REFRACTION";break}return t}function Ap(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Go:t="ENVMAP_BLENDING_MULTIPLY";break;case Jl:t="ENVMAP_BLENDING_MIX";break;case Ql:t="ENVMAP_BLENDING_ADD";break}return t}function Rp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cp(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,l=e.fragmentShader;const o=Tp(e),c=bp(e),h=wp(e),p=Ap(e),f=Rp(e),m=gp(e),_=_p(r),g=s.createProgram();let u,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ki).join(`
`),u.length>0&&(u+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ki).join(`
`),d.length>0&&(d+=`
`)):(u=[Co(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),d=[Co(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Tn?pp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,fp("linearToOutputTexel",e.outputColorSpace),mp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ki).join(`
`)),a=ra(a),a=wo(a,e),a=Ao(a,e),l=ra(l),l=wo(l,e),l=Ao(l,e),a=Ro(a),l=Ro(l),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,d=["#define varying in",e.glslVersion===Fa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=T+u+a,S=T+d+l,R=Eo(s,s.VERTEX_SHADER,x),b=Eo(s,s.FRAGMENT_SHADER,S);s.attachShader(g,R),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(g).trim(),z=s.getShaderInfoLog(R).trim(),q=s.getShaderInfoLog(b).trim();let Z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,R,b);else{const tt=bo(s,R,"vertex"),W=bo(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+tt+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||q==="")&&(Y=!1);Y&&(P.diagnostics={runnable:Z,programLog:B,vertexShader:{log:z,prefix:u},fragmentShader:{log:q,prefix:d}})}s.deleteShader(R),s.deleteShader(b),D=new As(s,g),E=vp(s,g)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,cp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hp++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=b,this}let Pp=0;class Dp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lp(t),e.set(t,n)),n}}class Lp{constructor(t){this.id=Pp++,this.code=t,this.usedTimes=0}}function Up(i,t,e,n,s,r,a){const l=new il,o=new Dp,c=new Set,h=[],p=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function u(E,M,P,B,z){const q=B.fog,Z=z.geometry,Y=E.isMeshStandardMaterial?B.environment:null,tt=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),W=tt&&tt.mapping===Is?tt.image.height:null,ot=_[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=ht!==void 0?ht.length:0;let Dt=0;Z.morphAttributes.position!==void 0&&(Dt=1),Z.morphAttributes.normal!==void 0&&(Dt=2),Z.morphAttributes.color!==void 0&&(Dt=3);let zt,L,X,j;if(ot){const ee=$e[ot];zt=ee.vertexShader,L=ee.fragmentShader}else zt=E.vertexShader,L=E.fragmentShader,o.update(E),X=o.getVertexShaderID(E),j=o.getFragmentShaderID(E);const H=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),ct=z.isInstancedMesh===!0,it=z.isBatchedMesh===!0,wt=!!E.map,At=!!E.matcap,Rt=!!tt,C=!!E.aoMap,Lt=!!E.lightMap,lt=!!E.bumpMap,pt=!!E.normalMap,st=!!E.displacementMap,It=!!E.emissiveMap,vt=!!E.metalnessMap,w=!!E.roughnessMap,v=E.anisotropy>0,k=E.clearcoat>0,Q=E.dispersion>0,nt=E.iridescence>0,J=E.sheen>0,bt=E.transmission>0,mt=v&&!!E.anisotropyMap,St=k&&!!E.clearcoatMap,Kt=k&&!!E.clearcoatNormalMap,at=k&&!!E.clearcoatRoughnessMap,yt=nt&&!!E.iridescenceMap,Ut=nt&&!!E.iridescenceThicknessMap,Nt=J&&!!E.sheenColorMap,Et=J&&!!E.sheenRoughnessMap,qt=!!E.specularMap,Vt=!!E.specularColorMap,se=!!E.specularIntensityMap,U=bt&&!!E.transmissionMap,dt=bt&&!!E.thicknessMap,K=!!E.gradientMap,et=!!E.alphaMap,_t=E.alphaTest>0,gt=!!E.alphaHash,Ht=!!E.extensions;let oe=Tn;E.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(oe=i.toneMapping);const xe={shaderID:ot,shaderType:E.type,shaderName:E.name,vertexShader:zt,fragmentShader:L,defines:E.defines,customVertexShaderID:X,customFragmentShaderID:j,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:it,batchingColor:it&&z._colorsTexture!==null,instancing:ct,instancingColor:ct&&z.instanceColor!==null,instancingMorph:ct&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ti,alphaToCoverage:!!E.alphaToCoverage,map:wt,matcap:At,envMap:Rt,envMapMode:Rt&&tt.mapping,envMapCubeUVHeight:W,aoMap:C,lightMap:Lt,bumpMap:lt,normalMap:pt,displacementMap:f&&st,emissiveMap:It,normalMapObjectSpace:pt&&E.normalMapType===uc,normalMapTangentSpace:pt&&E.normalMapType===hc,metalnessMap:vt,roughnessMap:w,anisotropy:v,anisotropyMap:mt,clearcoat:k,clearcoatMap:St,clearcoatNormalMap:Kt,clearcoatRoughnessMap:at,dispersion:Q,iridescence:nt,iridescenceMap:yt,iridescenceThicknessMap:Ut,sheen:J,sheenColorMap:Nt,sheenRoughnessMap:Et,specularMap:qt,specularColorMap:Vt,specularIntensityMap:se,transmission:bt,transmissionMap:U,thicknessMap:dt,gradientMap:K,opaque:E.transparent===!1&&E.blending===gi&&E.alphaToCoverage===!1,alphaMap:et,alphaTest:_t,alphaHash:gt,combine:E.combine,mapUv:wt&&g(E.map.channel),aoMapUv:C&&g(E.aoMap.channel),lightMapUv:Lt&&g(E.lightMap.channel),bumpMapUv:lt&&g(E.bumpMap.channel),normalMapUv:pt&&g(E.normalMap.channel),displacementMapUv:st&&g(E.displacementMap.channel),emissiveMapUv:It&&g(E.emissiveMap.channel),metalnessMapUv:vt&&g(E.metalnessMap.channel),roughnessMapUv:w&&g(E.roughnessMap.channel),anisotropyMapUv:mt&&g(E.anisotropyMap.channel),clearcoatMapUv:St&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Et&&g(E.sheenRoughnessMap.channel),specularMapUv:qt&&g(E.specularMap.channel),specularColorMapUv:Vt&&g(E.specularColorMap.channel),specularIntensityMapUv:se&&g(E.specularIntensityMap.channel),transmissionMapUv:U&&g(E.transmissionMap.channel),thicknessMapUv:dt&&g(E.thicknessMap.channel),alphaMapUv:et&&g(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(pt||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(wt||et),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:$,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:wt&&E.map.isVideoTexture===!0&&$t.getTransfer(E.map.colorSpace)===ne,decodeVideoTextureEmissive:It&&E.emissiveMap.isVideoTexture===!0&&$t.getTransfer(E.emissiveMap.colorSpace)===ne,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ee,flipSided:E.side===De,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ht&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&E.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function d(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(T(M,E),x(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function T(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function x(E,M){l.disableAll(),M.supportsVertexTextures&&l.enable(0),M.instancing&&l.enable(1),M.instancingColor&&l.enable(2),M.instancingMorph&&l.enable(3),M.matcap&&l.enable(4),M.envMap&&l.enable(5),M.normalMapObjectSpace&&l.enable(6),M.normalMapTangentSpace&&l.enable(7),M.clearcoat&&l.enable(8),M.iridescence&&l.enable(9),M.alphaTest&&l.enable(10),M.vertexColors&&l.enable(11),M.vertexAlphas&&l.enable(12),M.vertexUv1s&&l.enable(13),M.vertexUv2s&&l.enable(14),M.vertexUv3s&&l.enable(15),M.vertexTangents&&l.enable(16),M.anisotropy&&l.enable(17),M.alphaHash&&l.enable(18),M.batching&&l.enable(19),M.dispersion&&l.enable(20),M.batchingColor&&l.enable(21),E.push(l.mask),l.disableAll(),M.fog&&l.enable(0),M.useFog&&l.enable(1),M.flatShading&&l.enable(2),M.logarithmicDepthBuffer&&l.enable(3),M.reverseDepthBuffer&&l.enable(4),M.skinning&&l.enable(5),M.morphTargets&&l.enable(6),M.morphNormals&&l.enable(7),M.morphColors&&l.enable(8),M.premultipliedAlpha&&l.enable(9),M.shadowMapEnabled&&l.enable(10),M.doubleSided&&l.enable(11),M.flipSided&&l.enable(12),M.useDepthPacking&&l.enable(13),M.dithering&&l.enable(14),M.transmission&&l.enable(15),M.sheen&&l.enable(16),M.opaque&&l.enable(17),M.pointsUvs&&l.enable(18),M.decodeVideoTexture&&l.enable(19),M.decodeVideoTextureEmissive&&l.enable(20),M.alphaToCoverage&&l.enable(21),E.push(l.mask)}function S(E){const M=_[E.type];let P;if(M){const B=$e[M];P=ih.clone(B.uniforms)}else P=E.uniforms;return P}function R(E,M){let P;for(let B=0,z=h.length;B<z;B++){const q=h[B];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new Cp(i,M,E,r),h.push(P)),P}function b(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function A(E){o.remove(E)}function D(){o.dispose()}return{getParameters:u,getProgramCacheKey:d,getUniforms:S,acquireProgram:R,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:D}}function Ip(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Po(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Do(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p,f,m,_,g,u){let d=i[t];return d===void 0?(d={id:p.id,object:p,geometry:f,material:m,groupOrder:_,renderOrder:p.renderOrder,z:g,group:u},i[t]=d):(d.id=p.id,d.object=p,d.geometry=f,d.material=m,d.groupOrder=_,d.renderOrder=p.renderOrder,d.z=g,d.group=u),t++,d}function l(p,f,m,_,g,u){const d=a(p,f,m,_,g,u);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function o(p,f,m,_,g,u){const d=a(p,f,m,_,g,u);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(p,f){e.length>1&&e.sort(p||Fp),n.length>1&&n.sort(f||Po),s.length>1&&s.sort(f||Po)}function h(){for(let p=t,f=i.length;p<f;p++){const m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:o,finish:h,sort:c}}function Np(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Do,i.set(n,[a])):s>=r.length?(a=new Do,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Op(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ft};break;case"SpotLight":e={position:new O,direction:new O,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Bp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zp=0;function kp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hp(i){const t=new Op,e=Bp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const s=new O,r=new te,a=new te;function l(c){let h=0,p=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,_=0,g=0,u=0,d=0,T=0,x=0,S=0,R=0,b=0,A=0;c.sort(kp);for(let E=0,M=c.length;E<M;E++){const P=c[E],B=P.color,z=P.intensity,q=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*z,p+=B.g*z,f+=B.b*z;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],z);A++}else if(P.isDirectionalLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const tt=P.shadow,W=e.get(P);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=Y,m++}else if(P.isSpotLight){const Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(B).multiplyScalar(z),Y.distance=q,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[g]=Y;const tt=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,tt.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[g]=tt.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=Z,S++}g++}else if(P.isRectAreaLight){const Y=t.get(P);Y.color.copy(B).multiplyScalar(z),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[u]=Y,u++}else if(P.isPointLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const tt=P.shadow,W=e.get(P);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,W.shadowCameraNear=tt.camera.near,W.shadowCameraFar=tt.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=P.shadow.matrix,x++}n.point[_]=Y,_++}else if(P.isHemisphereLight){const Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(z),Y.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[d]=Y,d++}}u>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==m||D.pointLength!==_||D.spotLength!==g||D.rectAreaLength!==u||D.hemiLength!==d||D.numDirectionalShadows!==T||D.numPointShadows!==x||D.numSpotShadows!==S||D.numSpotMaps!==R||D.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=u,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=S+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,D.directionalLength=m,D.pointLength=_,D.spotLength=g,D.rectAreaLength=u,D.hemiLength=d,D.numDirectionalShadows=T,D.numPointShadows=x,D.numSpotShadows=S,D.numSpotMaps=R,D.numLightProbes=A,n.version=zp++)}function o(c,h){let p=0,f=0,m=0,_=0,g=0;const u=h.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){const x=c[d];if(x.isDirectionalLight){const S=n.directional[p];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),p++}else if(x.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(u),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),m++}else if(x.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(u),a.identity(),r.copy(x.matrixWorld),r.premultiply(u),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(u),f++}else if(x.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(u),g++}}}return{setup:l,setupView:o,state:n}}function Lo(i){const t=new Hp(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function l(){t.setup(e)}function o(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:o,pushLight:r,pushShadow:a}}function Gp(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let l;return a===void 0?(l=new Lo(i),t.set(s,[l])):r>=a.length?(l=new Lo(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Xp(i,t,e){let n=new hl;const s=new ie,r=new ie,a=new ce,l=new gh({depthPacking:cc}),o=new _h,c={},h=e.maxTextureSize,p={[bn]:De,[De]:bn,[Ee]:Ee},f=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Vp,fragmentShader:Wp}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new be;_.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new he(_,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let d=this.type;this.render=function(b,A,D){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(En),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const z=d!==ln&&this.type===ln,q=d===ln&&this.type!==ln;for(let Z=0,Y=b.length;Z<Y;Z++){const tt=b[Z],W=tt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ot=W.getFrameExtents();if(s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||z===!0||q===!0){const xt=this.type!==ln?{minFilter:Ce,magFilter:Ce}:{};W.map!==null&&W.map.dispose(),W.map=new Vn(s.x,s.y,xt),W.map.texture.name=tt.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const ht=W.getViewportCount();for(let xt=0;xt<ht;xt++){const Dt=W.getViewport(xt);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),B.viewport(a),W.updateMatrices(tt,xt),n=W.getFrustum(),S(A,D,W.camera,tt,this.type)}W.isPointLightShadow!==!0&&this.type===ln&&T(W,D),W.needsUpdate=!1}d=this.type,u.needsUpdate=!1,i.setRenderTarget(E,M,P)};function T(b,A){const D=t.update(g);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Vn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,D,f,g,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,D,m,g,null)}function x(b,A,D,E){let M=null;const P=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)M=P;else if(M=D.isPointLight===!0?o:l,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=M.uuid,z=A.uuid;let q=c[B];q===void 0&&(q={},c[B]=q);let Z=q[z];Z===void 0&&(Z=M.clone(),q[z]=Z,A.addEventListener("dispose",R)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,E===ln?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:p[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const B=i.properties.get(M);B.light=D}return M}function S(b,A,D,E,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===ln)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);const z=t.update(b),q=b.material;if(Array.isArray(q)){const Z=z.groups;for(let Y=0,tt=Z.length;Y<tt;Y++){const W=Z[Y],ot=q[W.materialIndex];if(ot&&ot.visible){const ht=x(b,ot,E,M);b.onBeforeShadow(i,b,A,D,z,ht,W),i.renderBufferDirect(D,null,z,ht,b,W),b.onAfterShadow(i,b,A,D,z,ht,W)}}}else if(q.visible){const Z=x(b,q,E,M);b.onBeforeShadow(i,b,A,D,z,Z,null),i.renderBufferDirect(D,null,z,Z,b,null),b.onAfterShadow(i,b,A,D,z,Z,null)}}const B=b.children;for(let z=0,q=B.length;z<q;z++)S(B[z],A,D,E,M)}function R(b){b.target.removeEventListener("dispose",R);for(const D in c){const E=c[D],M=b.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const Yp={[Sr]:yr,[Er]:wr,[Tr]:Ar,[xi]:br,[yr]:Sr,[wr]:Er,[Ar]:Tr,[br]:xi};function qp(i,t){function e(){let U=!1;const dt=new ce;let K=null;const et=new ce(0,0,0,0);return{setMask:function(_t){K!==_t&&!U&&(i.colorMask(_t,_t,_t,_t),K=_t)},setLocked:function(_t){U=_t},setClear:function(_t,gt,Ht,oe,xe){xe===!0&&(_t*=oe,gt*=oe,Ht*=oe),dt.set(_t,gt,Ht,oe),et.equals(dt)===!1&&(i.clearColor(_t,gt,Ht,oe),et.copy(dt))},reset:function(){U=!1,K=null,et.set(-1,0,0,0)}}}function n(){let U=!1,dt=!1,K=null,et=null,_t=null;return{setReversed:function(gt){if(dt!==gt){const Ht=t.get("EXT_clip_control");dt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const oe=_t;_t=null,this.setClear(oe)}dt=gt},getReversed:function(){return dt},setTest:function(gt){gt?H(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(gt){K!==gt&&!U&&(i.depthMask(gt),K=gt)},setFunc:function(gt){if(dt&&(gt=Yp[gt]),et!==gt){switch(gt){case Sr:i.depthFunc(i.NEVER);break;case yr:i.depthFunc(i.ALWAYS);break;case Er:i.depthFunc(i.LESS);break;case xi:i.depthFunc(i.LEQUAL);break;case Tr:i.depthFunc(i.EQUAL);break;case br:i.depthFunc(i.GEQUAL);break;case wr:i.depthFunc(i.GREATER);break;case Ar:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=gt}},setLocked:function(gt){U=gt},setClear:function(gt){_t!==gt&&(dt&&(gt=1-gt),i.clearDepth(gt),_t=gt)},reset:function(){U=!1,K=null,et=null,_t=null,dt=!1}}}function s(){let U=!1,dt=null,K=null,et=null,_t=null,gt=null,Ht=null,oe=null,xe=null;return{setTest:function(ee){U||(ee?H(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(ee){dt!==ee&&!U&&(i.stencilMask(ee),dt=ee)},setFunc:function(ee,Ve,en){(K!==ee||et!==Ve||_t!==en)&&(i.stencilFunc(ee,Ve,en),K=ee,et=Ve,_t=en)},setOp:function(ee,Ve,en){(gt!==ee||Ht!==Ve||oe!==en)&&(i.stencilOp(ee,Ve,en),gt=ee,Ht=Ve,oe=en)},setLocked:function(ee){U=ee},setClear:function(ee){xe!==ee&&(i.clearStencil(ee),xe=ee)},reset:function(){U=!1,dt=null,K=null,et=null,_t=null,gt=null,Ht=null,oe=null,xe=null}}}const r=new e,a=new n,l=new s,o=new WeakMap,c=new WeakMap;let h={},p={},f=new WeakMap,m=[],_=null,g=!1,u=null,d=null,T=null,x=null,S=null,R=null,b=null,A=new Ft(0,0,0),D=0,E=!1,M=null,P=null,B=null,z=null,q=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,tt=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=tt>=2);let ot=null,ht={};const xt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),zt=new ce().fromArray(xt),L=new ce().fromArray(Dt);function X(U,dt,K,et){const _t=new Uint8Array(4),gt=i.createTexture();i.bindTexture(U,gt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<K;Ht++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(dt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return gt}const j={};j[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),H(i.DEPTH_TEST),a.setFunc(xi),lt(!1),pt(Pa),H(i.CULL_FACE),C(En);function H(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function $(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ct(U,dt){return p[U]!==dt?(i.bindFramebuffer(U,dt),p[U]=dt,U===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=dt),U===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function it(U,dt){let K=m,et=!1;if(U){K=f.get(dt),K===void 0&&(K=[],f.set(dt,K));const _t=U.textures;if(K.length!==_t.length||K[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ht=_t.length;gt<Ht;gt++)K[gt]=i.COLOR_ATTACHMENT0+gt;K.length=_t.length,et=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,et=!0);et&&i.drawBuffers(K)}function wt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const At={[Bn]:i.FUNC_ADD,[Fl]:i.FUNC_SUBTRACT,[Nl]:i.FUNC_REVERSE_SUBTRACT};At[Ol]=i.MIN,At[Bl]=i.MAX;const Rt={[zl]:i.ZERO,[kl]:i.ONE,[Hl]:i.SRC_COLOR,[xr]:i.SRC_ALPHA,[ql]:i.SRC_ALPHA_SATURATE,[Xl]:i.DST_COLOR,[Vl]:i.DST_ALPHA,[Gl]:i.ONE_MINUS_SRC_COLOR,[Mr]:i.ONE_MINUS_SRC_ALPHA,[Yl]:i.ONE_MINUS_DST_COLOR,[Wl]:i.ONE_MINUS_DST_ALPHA,[Kl]:i.CONSTANT_COLOR,[jl]:i.ONE_MINUS_CONSTANT_COLOR,[Zl]:i.CONSTANT_ALPHA,[$l]:i.ONE_MINUS_CONSTANT_ALPHA};function C(U,dt,K,et,_t,gt,Ht,oe,xe,ee){if(U===En){g===!0&&($(i.BLEND),g=!1);return}if(g===!1&&(H(i.BLEND),g=!0),U!==Il){if(U!==u||ee!==E){if((d!==Bn||S!==Bn)&&(i.blendEquation(i.FUNC_ADD),d=Bn,S=Bn),ee)switch(U){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFunc(i.ONE,i.ONE);break;case La:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case un:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case La:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case un:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,x=null,R=null,b=null,A.set(0,0,0),D=0,u=U,E=ee}return}_t=_t||dt,gt=gt||K,Ht=Ht||et,(dt!==d||_t!==S)&&(i.blendEquationSeparate(At[dt],At[_t]),d=dt,S=_t),(K!==T||et!==x||gt!==R||Ht!==b)&&(i.blendFuncSeparate(Rt[K],Rt[et],Rt[gt],Rt[Ht]),T=K,x=et,R=gt,b=Ht),(oe.equals(A)===!1||xe!==D)&&(i.blendColor(oe.r,oe.g,oe.b,xe),A.copy(oe),D=xe),u=U,E=!1}function Lt(U,dt){U.side===Ee?$(i.CULL_FACE):H(i.CULL_FACE);let K=U.side===De;dt&&(K=!K),lt(K),U.blending===gi&&U.transparent===!1?C(En):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const et=U.stencilWrite;l.setTest(et),et&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),It(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function pt(U){U!==Dl?(H(i.CULL_FACE),U!==P&&(U===Pa?i.cullFace(i.BACK):U===Ll?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),P=U}function st(U){U!==B&&(Y&&i.lineWidth(U),B=U)}function It(U,dt,K){U?(H(i.POLYGON_OFFSET_FILL),(z!==dt||q!==K)&&(i.polygonOffset(dt,K),z=dt,q=K)):$(i.POLYGON_OFFSET_FILL)}function vt(U){U?H(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+Z-1),ot!==U&&(i.activeTexture(U),ot=U)}function v(U,dt,K){K===void 0&&(ot===null?K=i.TEXTURE0+Z-1:K=ot);let et=ht[K];et===void 0&&(et={type:void 0,texture:void 0},ht[K]=et),(et.type!==U||et.texture!==dt)&&(ot!==K&&(i.activeTexture(K),ot=K),i.bindTexture(U,dt||j[U]),et.type=U,et.texture=dt)}function k(){const U=ht[ot];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(U){zt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),zt.copy(U))}function Et(U){L.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),L.copy(U))}function qt(U,dt){let K=c.get(dt);K===void 0&&(K=new WeakMap,c.set(dt,K));let et=K.get(U);et===void 0&&(et=i.getUniformBlockIndex(dt,U.name),K.set(U,et))}function Vt(U,dt){const et=c.get(dt).get(U);o.get(dt)!==et&&(i.uniformBlockBinding(dt,et,U.__bindingPointIndex),o.set(dt,et))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,ht={},p={},f=new WeakMap,m=[],_=null,g=!1,u=null,d=null,T=null,x=null,S=null,R=null,b=null,A=new Ft(0,0,0),D=0,E=!1,M=null,P=null,B=null,z=null,q=null,zt.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:H,disable:$,bindFramebuffer:ct,drawBuffers:it,useProgram:wt,setBlending:C,setMaterial:Lt,setFlipSided:lt,setCullFace:pt,setLineWidth:st,setPolygonOffset:It,setScissorTest:vt,activeTexture:w,bindTexture:v,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:yt,texImage3D:Ut,updateUBOMapping:qt,uniformBlockBinding:Vt,texStorage2D:Kt,texStorage3D:at,texSubImage2D:J,texSubImage3D:bt,compressedTexSubImage2D:mt,compressedTexSubImage3D:St,scissor:Nt,viewport:Et,reset:se}}function Kp(i,t,e,n,s,r,a){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap;let p;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,v){return m?new OffscreenCanvas(w,v):Ps("canvas")}function g(w,v,k){let Q=1;const nt=vt(w);if((nt.width>k||nt.height>k)&&(Q=k/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const J=Math.floor(Q*nt.width),bt=Math.floor(Q*nt.height);p===void 0&&(p=_(J,bt));const mt=v?_(J,bt):p;return mt.width=J,mt.height=bt,mt.getContext("2d").drawImage(w,0,0,J,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+bt+")."),mt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),w;return w}function u(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(w,v,k,Q,nt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=v;if(v===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),v===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),v===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),v===i.RGBA){const bt=nt?Rs:$t.getTransfer(Q);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=bt===ne?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function S(w,v){let k;return w?v===null||v===Gn||v===yi?k=i.DEPTH24_STENCIL8:v===Qe?k=i.DEPTH32F_STENCIL8:v===Vi&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Gn||v===yi?k=i.DEPTH_COMPONENT24:v===Qe?k=i.DEPTH_COMPONENT32F:v===Vi&&(k=i.DEPTH_COMPONENT16),k}function R(w,v){return u(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ce&&w.minFilter!==Je?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function b(w){const v=w.target;v.removeEventListener("dispose",b),D(v),v.isVideoTexture&&h.delete(v)}function A(w){const v=w.target;v.removeEventListener("dispose",A),M(v)}function D(w){const v=n.get(w);if(v.__webglInit===void 0)return;const k=w.source,Q=f.get(k);if(Q){const nt=Q[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&E(w),Object.keys(Q).length===0&&f.delete(k)}n.remove(w)}function E(w){const v=n.get(w);i.deleteTexture(v.__webglTexture);const k=w.source,Q=f.get(k);delete Q[v.__cacheKey],a.memory.textures--}function M(w){const v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let nt=0;nt<v.__webglFramebuffer[Q].length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[Q][nt]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=w.textures;for(let Q=0,nt=k.length;Q<nt;Q++){const J=n.get(k[Q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(k[Q])}n.remove(w)}let P=0;function B(){P=0}function z(){const w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function q(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function Z(w,v){const k=n.get(w);if(w.isVideoTexture&&st(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){const Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(k,w,v);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function Y(w,v){const k=n.get(w);if(w.version>0&&k.__version!==w.version){L(k,w,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function tt(w,v){const k=n.get(w);if(w.version>0&&k.__version!==w.version){L(k,w,v);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function W(w,v){const k=n.get(w);if(w.version>0&&k.__version!==w.version){X(k,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}const ot={[Pr]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},ht={[Ce]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[Zi]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[zs]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},xt={[dc]:i.NEVER,[vc]:i.ALWAYS,[fc]:i.LESS,[Qo]:i.LEQUAL,[pc]:i.EQUAL,[_c]:i.GEQUAL,[mc]:i.GREATER,[gc]:i.NOTEQUAL};function Dt(w,v){if(v.type===Qe&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Je||v.magFilter===zs||v.magFilter===Zi||v.magFilter===Hn||v.minFilter===Je||v.minFilter===zs||v.minFilter===Zi||v.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ot[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ot[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ot[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ce||v.minFilter!==Zi&&v.minFilter!==Hn||v.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function zt(w,v){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",b));const Q=v.source;let nt=f.get(Q);nt===void 0&&(nt={},f.set(Q,nt));const J=q(v);if(J!==w.__cacheKey){nt[J]===void 0&&(nt[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),nt[J].usedTimes++;const bt=nt[w.__cacheKey];bt!==void 0&&(nt[w.__cacheKey].usedTimes--,bt.usedTimes===0&&E(v)),w.__cacheKey=J,w.__webglTexture=nt[J].texture}return k}function L(w,v,k){let Q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=i.TEXTURE_3D);const nt=zt(w,v),J=v.source;e.bindTexture(Q,w.__webglTexture,i.TEXTURE0+k);const bt=n.get(J);if(J.version!==bt.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);const mt=$t.getPrimaries($t.workingColorSpace),St=v.colorSpace===yn?null:$t.getPrimaries(v.colorSpace),Kt=v.colorSpace===yn||mt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let at=g(v.image,!1,s.maxTextureSize);at=It(v,at);const yt=r.convert(v.format,v.colorSpace),Ut=r.convert(v.type);let Nt=x(v.internalFormat,yt,Ut,v.colorSpace,v.isVideoTexture);Dt(Q,v);let Et;const qt=v.mipmaps,Vt=v.isVideoTexture!==!0,se=bt.__version===void 0||nt===!0,U=J.dataReady,dt=R(v,at);if(v.isDepthTexture)Nt=S(v.format===Ei,v.type),se&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Nt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Nt,at.width,at.height,0,yt,Ut,null));else if(v.isDataTexture)if(qt.length>0){Vt&&se&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,qt[0].width,qt[0].height);for(let K=0,et=qt.length;K<et;K++)Et=qt[K],Vt?U&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Et.width,Et.height,yt,Ut,Et.data):e.texImage2D(i.TEXTURE_2D,K,Nt,Et.width,Et.height,0,yt,Ut,Et.data);v.generateMipmaps=!1}else Vt?(se&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,at.width,at.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,yt,Ut,at.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,at.width,at.height,0,yt,Ut,at.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Vt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,qt[0].width,qt[0].height,at.depth);for(let K=0,et=qt.length;K<et;K++)if(Et=qt[K],v.format!==je)if(yt!==null)if(Vt){if(U)if(v.layerUpdates.size>0){const _t=oo(Et.width,Et.height,v.format,v.type);for(const gt of v.layerUpdates){const Ht=Et.data.subarray(gt*_t/Et.data.BYTES_PER_ELEMENT,(gt+1)*_t/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,gt,Et.width,Et.height,1,yt,Ht)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Et.width,Et.height,at.depth,yt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Nt,Et.width,Et.height,at.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Et.width,Et.height,at.depth,yt,Ut,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Nt,Et.width,Et.height,at.depth,0,yt,Ut,Et.data)}else{Vt&&se&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,qt[0].width,qt[0].height);for(let K=0,et=qt.length;K<et;K++)Et=qt[K],v.format!==je?yt!==null?Vt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Et.width,Et.height,yt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Nt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?U&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Et.width,Et.height,yt,Ut,Et.data):e.texImage2D(i.TEXTURE_2D,K,Nt,Et.width,Et.height,0,yt,Ut,Et.data)}else if(v.isDataArrayTexture)if(Vt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,at.width,at.height,at.depth),U)if(v.layerUpdates.size>0){const K=oo(at.width,at.height,v.format,v.type);for(const et of v.layerUpdates){const _t=at.data.subarray(et*K/at.data.BYTES_PER_ELEMENT,(et+1)*K/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,yt,Ut,_t)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,yt,Ut,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,at.width,at.height,at.depth,0,yt,Ut,at.data);else if(v.isData3DTexture)Vt?(se&&e.texStorage3D(i.TEXTURE_3D,dt,Nt,at.width,at.height,at.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,yt,Ut,at.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,at.width,at.height,at.depth,0,yt,Ut,at.data);else if(v.isFramebufferTexture){if(se)if(Vt)e.texStorage2D(i.TEXTURE_2D,dt,Nt,at.width,at.height);else{let K=at.width,et=at.height;for(let _t=0;_t<dt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Nt,K,et,0,yt,Ut,null),K>>=1,et>>=1}}else if(qt.length>0){if(Vt&&se){const K=vt(qt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Nt,K.width,K.height)}for(let K=0,et=qt.length;K<et;K++)Et=qt[K],Vt?U&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,yt,Ut,Et):e.texImage2D(i.TEXTURE_2D,K,Nt,yt,Ut,Et);v.generateMipmaps=!1}else if(Vt){if(se){const K=vt(at);e.texStorage2D(i.TEXTURE_2D,dt,Nt,K.width,K.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Ut,at)}else e.texImage2D(i.TEXTURE_2D,0,Nt,yt,Ut,at);u(v)&&d(Q),bt.__version=J.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function X(w,v,k){if(v.image.length!==6)return;const Q=zt(w,v),nt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);const J=n.get(nt);if(nt.version!==J.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);const bt=$t.getPrimaries($t.workingColorSpace),mt=v.colorSpace===yn?null:$t.getPrimaries(v.colorSpace),St=v.colorSpace===yn||bt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Kt=v.isCompressedTexture||v.image[0].isCompressedTexture,at=v.image[0]&&v.image[0].isDataTexture,yt=[];for(let et=0;et<6;et++)!Kt&&!at?yt[et]=g(v.image[et],!0,s.maxCubemapSize):yt[et]=at?v.image[et].image:v.image[et],yt[et]=It(v,yt[et]);const Ut=yt[0],Nt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),qt=x(v.internalFormat,Nt,Et,v.colorSpace),Vt=v.isVideoTexture!==!0,se=J.__version===void 0||Q===!0,U=nt.dataReady;let dt=R(v,Ut);Dt(i.TEXTURE_CUBE_MAP,v);let K;if(Kt){Vt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,qt,Ut.width,Ut.height);for(let et=0;et<6;et++){K=yt[et].mipmaps;for(let _t=0;_t<K.length;_t++){const gt=K[_t];v.format!==je?Nt!==null?Vt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,gt.width,gt.height,Nt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,qt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,gt.width,gt.height,Nt,Et,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,qt,gt.width,gt.height,0,Nt,Et,gt.data)}}}else{if(K=v.mipmaps,Vt&&se){K.length>0&&dt++;const et=vt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,qt,et.width,et.height)}for(let et=0;et<6;et++)if(at){Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt[et].width,yt[et].height,Nt,Et,yt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,qt,yt[et].width,yt[et].height,0,Nt,Et,yt[et].data);for(let _t=0;_t<K.length;_t++){const Ht=K[_t].image[et].image;Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Ht.width,Ht.height,Nt,Et,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,qt,Ht.width,Ht.height,0,Nt,Et,Ht.data)}}else{Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Nt,Et,yt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,qt,Nt,Et,yt[et]);for(let _t=0;_t<K.length;_t++){const gt=K[_t];Vt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Nt,Et,gt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,qt,Nt,Et,gt.image[et])}}}u(v)&&d(i.TEXTURE_CUBE_MAP),J.__version=nt.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function j(w,v,k,Q,nt,J){const bt=r.convert(k.format,k.colorSpace),mt=r.convert(k.type),St=x(k.internalFormat,bt,mt,k.colorSpace),Kt=n.get(v),at=n.get(k);if(at.__renderTarget=v,!Kt.__hasExternalTextures){const yt=Math.max(1,v.width>>J),Ut=Math.max(1,v.height>>J);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,St,yt,Ut,v.depth,0,bt,mt,null):e.texImage2D(nt,J,St,yt,Ut,0,bt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),pt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,nt,at.__webglTexture,0,lt(v)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,nt,at.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(w,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){const Q=v.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,J=S(v.stencilBuffer,nt),bt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=lt(v);pt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,J,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,w)}else{const Q=v.textures;for(let nt=0;nt<Q.length;nt++){const J=Q[nt],bt=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),St=x(J.internalFormat,bt,mt,J.colorSpace),Kt=lt(v);k&&pt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,St,v.width,v.height):pt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,St,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,St,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(v.depthTexture);Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);const nt=Q.__webglTexture,J=lt(v);if(v.depthTexture.format===_i)pt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(v.depthTexture.format===Ei)pt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function ct(w){const v=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const Q=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){const nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=Q}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");$(v.__webglFramebuffer,w)}else if(k){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=i.createRenderbuffer(),H(v.__webglDepthbuffer[Q],w,!1);else{const nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),H(v.__webglDepthbuffer,w,!1);else{const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(w,v,k){const Q=n.get(w);v!==void 0&&j(Q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ct(w)}function wt(w){const v=w.texture,k=n.get(w),Q=n.get(v);w.addEventListener("dispose",A);const nt=w.textures,J=w.isWebGLCubeRenderTarget===!0,bt=nt.length>1;if(bt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=v.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[mt]=[];for(let St=0;St<v.mipmaps.length;St++)k.__webglFramebuffer[mt][St]=i.createFramebuffer()}else k.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let mt=0;mt<v.mipmaps.length;mt++)k.__webglFramebuffer[mt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(bt)for(let mt=0,St=nt.length;mt<St;mt++){const Kt=n.get(nt[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&pt(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let mt=0;mt<nt.length;mt++){const St=nt[mt];k.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[mt]);const Kt=r.convert(St.format,St.colorSpace),at=r.convert(St.type),yt=x(St.internalFormat,Kt,at,St.colorSpace,w.isXRRenderTarget===!0),Ut=lt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,yt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,k.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),H(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,v);for(let mt=0;mt<6;mt++)if(v.mipmaps&&v.mipmaps.length>0)for(let St=0;St<v.mipmaps.length;St++)j(k.__webglFramebuffer[mt][St],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,St);else j(k.__webglFramebuffer[mt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);u(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let mt=0,St=nt.length;mt<St;mt++){const Kt=nt[mt],at=n.get(Kt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Dt(i.TEXTURE_2D,Kt),j(k.__webglFramebuffer,w,Kt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),u(Kt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(mt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Q.__webglTexture),Dt(mt,v),v.mipmaps&&v.mipmaps.length>0)for(let St=0;St<v.mipmaps.length;St++)j(k.__webglFramebuffer[St],w,v,i.COLOR_ATTACHMENT0,mt,St);else j(k.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,mt,0);u(v)&&d(mt),e.unbindTexture()}w.depthBuffer&&ct(w)}function At(w){const v=w.textures;for(let k=0,Q=v.length;k<Q;k++){const nt=v[k];if(u(nt)){const J=T(w),bt=n.get(nt).__webglTexture;e.bindTexture(J,bt),d(J),e.unbindTexture()}}}const Rt=[],C=[];function Lt(w){if(w.samples>0){if(pt(w)===!1){const v=w.textures,k=w.width,Q=w.height;let nt=i.COLOR_BUFFER_BIT;const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(w),mt=v.length>1;if(mt)for(let St=0;St<v.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<v.length;St++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);const Kt=n.get(v[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,k,Q,0,0,k,Q,nt,i.NEAREST),o===!0&&(Rt.length=0,C.length=0,Rt.push(i.COLOR_ATTACHMENT0+St),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Rt.push(J),C.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<v.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);const Kt=n.get(v[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&o){const v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function lt(w){return Math.min(s.maxSamples,w.samples)}function pt(w){const v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function st(w){const v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function It(w,v){const k=w.colorSpace,Q=w.format,nt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Ti&&k!==yn&&($t.getTransfer(k)===ne?(Q!==je||nt!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function vt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=Y,this.setTexture3D=tt,this.setTextureCube=W,this.rebindTextures=it,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=j,this.useMultisampledRTT=pt}function jp(i,t){function e(n,s=yn){let r;const a=$t.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wo)return i.BYTE;if(n===Xo)return i.SHORT;if(n===Vi)return i.UNSIGNED_SHORT;if(n===ha)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===Xi)return i.HALF_FLOAT;if(n===qo)return i.ALPHA;if(n===Ko)return i.RGB;if(n===je)return i.RGBA;if(n===jo)return i.LUMINANCE;if(n===Zo)return i.LUMINANCE_ALPHA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===fa)return i.RED;if(n===pa)return i.RED_INTEGER;if(n===$o)return i.RG;if(n===ma)return i.RG_INTEGER;if(n===ga)return i.RGBA_INTEGER;if(n===ys||n===Es||n===Ts||n===bs)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lr||n===Ur||n===Ir||n===Fr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ur)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ir)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nr||n===Or||n===Br)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nr||n===Or)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Br)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zr||n===kr||n===Hr||n===Gr||n===Vr||n===Wr||n===Xr||n===Yr||n===qr||n===Kr||n===jr||n===Zr||n===$r||n===Jr)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$r)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ws||n===Qr||n===ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ws)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===ea||n===na||n===ia)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ws)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Zp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$p=`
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

}`;class Jp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Te,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ve({vertexShader:Zp,fragmentShader:$p,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qp extends wi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,p=null,f=null,m=null,_=null;const g=new Jp,u=e.getContextAttributes();let d=null,T=null;const x=[],S=[],R=new ie;let b=null;const A=new He;A.viewport=new ce;const D=new He;D.viewport=new ce;const E=[A,D],M=new xh;let P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let X=x[L];return X===void 0&&(X=new rr,x[L]=X),X.getTargetRaySpace()},this.getControllerGrip=function(L){let X=x[L];return X===void 0&&(X=new rr,x[L]=X),X.getGripSpace()},this.getHand=function(L){let X=x[L];return X===void 0&&(X=new rr,x[L]=X),X.getHandSpace()};function z(L){const X=S.indexOf(L.inputSource);if(X===-1)return;const j=x[X];j!==void 0&&(j.update(L.inputSource,L.frame,c||a),j.dispatchEvent({type:L.type,data:L.inputSource}))}function q(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Z);for(let L=0;L<x.length;L++){const X=S[L];X!==null&&(S[L]=null,x[L].disconnect(X))}P=null,B=null,g.reset(),t.setRenderTarget(d),m=null,f=null,p=null,s=null,T=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){l=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Z),u.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,H=null,$=null;u.depth&&($=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=u.stencil?Ei:_i,H=u.stencil?yi:Gn);const ct={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};p=new XRWebGLBinding(s,e),f=p.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Vn(f.textureWidth,f.textureHeight,{format:je,type:dn,depthTexture:new dl(f.textureWidth,f.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const j={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Vn(m.framebufferWidth,m.framebufferHeight,{format:je,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(L){for(let X=0;X<L.removed.length;X++){const j=L.removed[X],H=S.indexOf(j);H>=0&&(S[H]=null,x[H].disconnect(j))}for(let X=0;X<L.added.length;X++){const j=L.added[X];let H=S.indexOf(j);if(H===-1){for(let ct=0;ct<x.length;ct++)if(ct>=S.length){S.push(j),H=ct;break}else if(S[ct]===null){S[ct]=j,H=ct;break}if(H===-1)break}const $=x[H];$&&$.connect(j)}}const Y=new O,tt=new O;function W(L,X,j){Y.setFromMatrixPosition(X.matrixWorld),tt.setFromMatrixPosition(j.matrixWorld);const H=Y.distanceTo(tt),$=X.projectionMatrix.elements,ct=j.projectionMatrix.elements,it=$[14]/($[10]-1),wt=$[14]/($[10]+1),At=($[9]+1)/$[5],Rt=($[9]-1)/$[5],C=($[8]-1)/$[0],Lt=(ct[8]+1)/ct[0],lt=it*C,pt=it*Lt,st=H/(-C+Lt),It=st*-C;if(X.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(It),L.translateZ(st),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),$[10]===-1)L.projectionMatrix.copy(X.projectionMatrix),L.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const vt=it+st,w=wt+st,v=lt-It,k=pt+(H-It),Q=At*wt/w*vt,nt=Rt*wt/w*vt;L.projectionMatrix.makePerspective(v,k,Q,nt,vt,w),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function ot(L,X){X===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(X.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let X=L.near,j=L.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(j=g.depthFar)),M.near=D.near=A.near=X,M.far=D.far=A.far=j,(P!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,B=M.far),A.layers.mask=L.layers.mask|2,D.layers.mask=L.layers.mask|4,M.layers.mask=A.layers.mask|D.layers.mask;const H=L.parent,$=M.cameras;ot(M,H);for(let ct=0;ct<$.length;ct++)ot($[ct],H);$.length===2?W(M,A,D):M.projectionMatrix.copy(A.projectionMatrix),ht(L,M,H)};function ht(L,X,j){j===null?L.matrix.copy(X.matrixWorld):(L.matrix.copy(j.matrixWorld),L.matrix.invert(),L.matrix.multiply(X.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(X.projectionMatrix),L.projectionMatrixInverse.copy(X.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Wi*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return o},this.setFoveation=function(L){o=L,f!==null&&(f.fixedFoveation=L),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=L)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let xt=null;function Dt(L,X){if(h=X.getViewerPose(c||a),_=X,h!==null){const j=h.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let H=!1;j.length!==M.cameras.length&&(M.cameras.length=0,H=!0);for(let it=0;it<j.length;it++){const wt=j[it];let At=null;if(m!==null)At=m.getViewport(wt);else{const C=p.getViewSubImage(f,wt);At=C.viewport,it===0&&(t.setRenderTargetTextures(T,C.colorTexture,f.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(T))}let Rt=E[it];Rt===void 0&&(Rt=new He,Rt.layers.enable(it),Rt.viewport=new ce,E[it]=Rt),Rt.matrix.fromArray(wt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(wt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(At.x,At.y,At.width,At.height),it===0&&(M.matrix.copy(Rt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),H===!0&&M.cameras.push(Rt)}const $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){const it=p.getDepthInformation(j[0]);it&&it.isValid&&it.texture&&g.init(t,it,s.renderState)}}for(let j=0;j<x.length;j++){const H=S[j],$=x[j];H!==null&&$!==void 0&&$.update(H,X,c||a)}xt&&xt(L,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),_=null}const zt=new fl;zt.setAnimationLoop(Dt),this.setAnimationLoop=function(L){xt=L},this.dispose=function(){}}}const Un=new Oe,tm=new te;function em(i,t){function e(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function n(u,d){d.color.getRGB(u.fogColor.value,ol(i)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function s(u,d,T,x,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(u,d):d.isMeshToonMaterial?(r(u,d),p(u,d)):d.isMeshPhongMaterial?(r(u,d),h(u,d)):d.isMeshStandardMaterial?(r(u,d),f(u,d),d.isMeshPhysicalMaterial&&m(u,d,S)):d.isMeshMatcapMaterial?(r(u,d),_(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),g(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(a(u,d),d.isLineDashedMaterial&&l(u,d)):d.isPointsMaterial?o(u,d,T,x):d.isSpriteMaterial?c(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,e(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===De&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,e(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===De&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,e(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,e(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);const T=t.get(d),x=T.envMap,S=T.envMapRotation;x&&(u.envMap.value=x,Un.copy(S),Un.x*=-1,Un.y*=-1,Un.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),u.envMapRotation.value.setFromMatrix4(tm.makeRotationFromEuler(Un)),u.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,u.aoMapTransform))}function a(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform))}function l(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function o(u,d,T,x){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*T,u.scale.value=x*.5,d.map&&(u.map.value=d.map,e(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function c(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function h(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function p(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function f(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function m(u,d,T){u.ior.value=d.ior,d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===De&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=T.texture,u.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,u.specularIntensityMapTransform))}function _(u,d){d.matcap&&(u.matcap.value=d.matcap)}function g(u,d){const T=t.get(d).light;u.referencePosition.value.setFromMatrixPosition(T.matrixWorld),u.nearDistance.value=T.shadow.camera.near,u.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nm(i,t,e,n){let s={},r={},a=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(T,x){const S=x.program;n.uniformBlockBinding(T,S)}function c(T,x){let S=s[T.id];S===void 0&&(_(T),S=h(T),s[T.id]=S,T.addEventListener("dispose",u));const R=x.program;n.updateUBOMapping(T,R);const b=t.render.frame;r[T.id]!==b&&(f(T),r[T.id]=b)}function h(T){const x=p();T.__bindingPointIndex=x;const S=i.createBuffer(),R=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,S),S}function p(){for(let T=0;T<l;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const x=s[T.id],S=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,A=S.length;b<A;b++){const D=Array.isArray(S[b])?S[b]:[S[b]];for(let E=0,M=D.length;E<M;E++){const P=D[E];if(m(P,b,E,R)===!0){const B=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let Z=0;Z<z.length;Z++){const Y=z[Z],tt=g(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,B+q,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,q),q+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,x,S,R){const b=T.value,A=x+"_"+S;if(R[A]===void 0)return typeof b=="number"||typeof b=="boolean"?R[A]=b:R[A]=b.clone(),!0;{const D=R[A];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return R[A]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function _(T){const x=T.uniforms;let S=0;const R=16;for(let A=0,D=x.length;A<D;A++){const E=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,P=E.length;M<P;M++){const B=E[M],z=Array.isArray(B.value)?B.value:[B.value];for(let q=0,Z=z.length;q<Z;q++){const Y=z[q],tt=g(Y),W=S%R,ot=W%tt.boundary,ht=W+ot;S+=ot,ht!==0&&R-ht<tt.storage&&(S+=R-ht),B.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=tt.storage}}}const b=S%R;return b>0&&(S+=R-b),T.__size=S,T.__cache={},this}function g(T){const x={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(x.boundary=4,x.storage=4):T.isVector2?(x.boundary=8,x.storage=8):T.isVector3||T.isColor?(x.boundary=16,x.storage=12):T.isVector4?(x.boundary=16,x.storage=16):T.isMatrix3?(x.boundary=48,x.storage=48):T.isMatrix4?(x.boundary=64,x.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),x}function u(T){const x=T.target;x.removeEventListener("dispose",u);const S=a.indexOf(x.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(const T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:o,update:c,dispose:d}}class im{constructor(t={}){const{canvas:e=Fc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),g=new Int32Array(4);let u=null,d=null;const T=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Tn,this.toneMappingExposure=1;const S=this;let R=!1,b=0,A=0,D=null,E=-1,M=null;const P=new ce,B=new ce;let z=null;const q=new Ft(0);let Z=0,Y=e.width,tt=e.height,W=1,ot=null,ht=null;const xt=new ce(0,0,Y,tt),Dt=new ce(0,0,Y,tt);let zt=!1;const L=new hl;let X=!1,j=!1;this.transmissionResolutionScale=1;const H=new te,$=new te,ct=new O,it=new ce,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function Rt(){return D===null?W:1}let C=n;function Lt(y,I){return e.getContext(y,I)}try{const y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ca}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),C===null){const I="webgl2";if(C=Lt(I,y),C===null)throw Lt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let lt,pt,st,It,vt,w,v,k,Q,nt,J,bt,mt,St,Kt,at,yt,Ut,Nt,Et,qt,Vt,se,U;function dt(){lt=new ff(C),lt.init(),Vt=new jp(C,lt),pt=new af(C,lt,t,Vt),st=new qp(C,lt),pt.reverseDepthBuffer&&f&&st.buffers.depth.setReversed(!0),It=new gf(C),vt=new Ip,w=new Kp(C,lt,st,vt,pt,Vt,It),v=new lf(S),k=new df(S),Q=new Sh(C),se=new sf(C,Q),nt=new pf(C,Q,It,se),J=new vf(C,nt,Q,It),Nt=new _f(C,pt,w),at=new of(vt),bt=new Up(S,v,k,lt,pt,se,at),mt=new em(S,vt),St=new Np,Kt=new Gp(lt),Ut=new nf(S,v,k,st,J,m,o),yt=new Xp(S,J,pt),U=new nm(C,It,pt,st),Et=new rf(C,lt,It),qt=new mf(C,lt,It),It.programs=bt.programs,S.capabilities=pt,S.extensions=lt,S.properties=vt,S.renderLists=St,S.shadowMap=yt,S.state=st,S.info=It}dt();const K=new Qp(S,C);this.xr=K,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const y=lt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=lt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(y){y!==void 0&&(W=y,this.setSize(Y,tt,!1))},this.getSize=function(y){return y.set(Y,tt)},this.setSize=function(y,I,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=y,tt=I,e.width=Math.floor(y*W),e.height=Math.floor(I*W),G===!0&&(e.style.width=y+"px",e.style.height=I+"px"),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Y*W,tt*W).floor()},this.setDrawingBufferSize=function(y,I,G){Y=y,tt=I,W=G,e.width=Math.floor(y*G),e.height=Math.floor(I*G),this.setViewport(0,0,y,I)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy(xt)},this.setViewport=function(y,I,G,V){y.isVector4?xt.set(y.x,y.y,y.z,y.w):xt.set(y,I,G,V),st.viewport(P.copy(xt).multiplyScalar(W).round())},this.getScissor=function(y){return y.copy(Dt)},this.setScissor=function(y,I,G,V){y.isVector4?Dt.set(y.x,y.y,y.z,y.w):Dt.set(y,I,G,V),st.scissor(B.copy(Dt).multiplyScalar(W).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(y){st.setScissorTest(zt=y)},this.setOpaqueSort=function(y){ot=y},this.setTransparentSort=function(y){ht=y},this.getClearColor=function(y){return y.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,G=!0){let V=0;if(y){let F=!1;if(D!==null){const rt=D.texture.format;F=rt===ga||rt===ma||rt===pa}if(F){const rt=D.texture.type,ft=rt===dn||rt===Gn||rt===Vi||rt===yi||rt===ua||rt===da,Mt=Ut.getClearColor(),Tt=Ut.getClearAlpha(),Ot=Mt.r,Bt=Mt.g,Ct=Mt.b;ft?(_[0]=Ot,_[1]=Bt,_[2]=Ct,_[3]=Tt,C.clearBufferuiv(C.COLOR,0,_)):(g[0]=Ot,g[1]=Bt,g[2]=Ct,g[3]=Tt,C.clearBufferiv(C.COLOR,0,g))}else V|=C.COLOR_BUFFER_BIT}I&&(V|=C.DEPTH_BUFFER_BIT),G&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut.dispose(),St.dispose(),Kt.dispose(),vt.dispose(),v.dispose(),k.dispose(),J.dispose(),se.dispose(),U.dispose(),bt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ea),K.removeEventListener("sessionend",Ta),wn.stop()};function et(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const y=It.autoReset,I=yt.enabled,G=yt.autoUpdate,V=yt.needsUpdate,F=yt.type;dt(),It.autoReset=y,yt.enabled=I,yt.autoUpdate=G,yt.needsUpdate=V,yt.type=F}function gt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ht(y){const I=y.target;I.removeEventListener("dispose",Ht),oe(I)}function oe(y){xe(y),vt.remove(y)}function xe(y){const I=vt.get(y).programs;I!==void 0&&(I.forEach(function(G){bt.releaseProgram(G)}),y.isShaderMaterial&&bt.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,G,V,F,rt){I===null&&(I=wt);const ft=F.isMesh&&F.matrixWorld.determinant()<0,Mt=Ml(y,I,G,V,F);st.setMaterial(V,ft);let Tt=G.index,Ot=1;if(V.wireframe===!0){if(Tt=nt.getWireframeAttribute(G),Tt===void 0)return;Ot=2}const Bt=G.drawRange,Ct=G.attributes.position;let jt=Bt.start*Ot,Jt=(Bt.start+Bt.count)*Ot;rt!==null&&(jt=Math.max(jt,rt.start*Ot),Jt=Math.min(Jt,(rt.start+rt.count)*Ot)),Tt!==null?(jt=Math.max(jt,0),Jt=Math.min(Jt,Tt.count)):Ct!=null&&(jt=Math.max(jt,0),Jt=Math.min(Jt,Ct.count));const ue=Jt-jt;if(ue<0||ue===1/0)return;se.setup(F,V,Mt,G,Tt);let le,Zt=Et;if(Tt!==null&&(le=Q.get(Tt),Zt=qt,Zt.setIndex(le)),F.isMesh)V.wireframe===!0?(st.setLineWidth(V.wireframeLinewidth*Rt()),Zt.setMode(C.LINES)):Zt.setMode(C.TRIANGLES);else if(F.isLine){let Pt=V.linewidth;Pt===void 0&&(Pt=1),st.setLineWidth(Pt*Rt()),F.isLineSegments?Zt.setMode(C.LINES):F.isLineLoop?Zt.setMode(C.LINE_LOOP):Zt.setMode(C.LINE_STRIP)}else F.isPoints?Zt.setMode(C.POINTS):F.isSprite&&Zt.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)In("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Zt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Pt=F._multiDrawStarts,ge=F._multiDrawCounts,Qt=F._multiDrawCount,We=Tt?Q.get(Tt).bytesPerElement:1,Kn=vt.get(V).currentProgram.getUniforms();for(let Ue=0;Ue<Qt;Ue++)Kn.setValue(C,"_gl_DrawID",Ue),Zt.render(Pt[Ue]/We,ge[Ue])}else if(F.isInstancedMesh)Zt.renderInstances(jt,ue,F.count);else if(G.isInstancedBufferGeometry){const Pt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ge=Math.min(G.instanceCount,Pt);Zt.renderInstances(jt,ue,ge)}else Zt.render(jt,ue)};function ee(y,I,G){y.transparent===!0&&y.side===Ee&&y.forceSinglePass===!1?(y.side=De,y.needsUpdate=!0,ji(y,I,G),y.side=bn,y.needsUpdate=!0,ji(y,I,G),y.side=Ee):ji(y,I,G)}this.compile=function(y,I,G=null){G===null&&(G=y),d=Kt.get(G),d.init(I),x.push(d),G.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),y!==G&&y.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const V=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const rt=F.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){const Mt=rt[ft];ee(Mt,G,F),V.add(Mt)}else ee(rt,G,F),V.add(rt)}),d=x.pop(),V},this.compileAsync=function(y,I,G=null){const V=this.compile(y,I,G);return new Promise(F=>{function rt(){if(V.forEach(function(ft){vt.get(ft).currentProgram.isReady()&&V.delete(ft)}),V.size===0){F(y);return}setTimeout(rt,10)}lt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Ve=null;function en(y){Ve&&Ve(y)}function Ea(){wn.stop()}function Ta(){wn.start()}const wn=new fl;wn.setAnimationLoop(en),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(y){Ve=y,K.setAnimationLoop(y),y===null?wn.stop():wn.start()},K.addEventListener("sessionstart",Ea),K.addEventListener("sessionend",Ta),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(I),I=K.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,I,D),d=Kt.get(y,x.length),d.init(I),x.push(d),$.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),L.setFromProjectionMatrix($),j=this.localClippingEnabled,X=at.init(this.clippingPlanes,j),u=St.get(y,T.length),u.init(),T.push(u),K.enabled===!0&&K.isPresenting===!0){const rt=S.xr.getDepthSensingMesh();rt!==null&&Ns(rt,I,-1/0,S.sortObjects)}Ns(y,I,0,S.sortObjects),u.finish(),S.sortObjects===!0&&u.sort(ot,ht),At=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,At&&Ut.addToRenderList(u,y),this.info.render.frame++,X===!0&&at.beginShadows();const G=d.state.shadowsArray;yt.render(G,y,I),X===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=u.opaque,F=u.transmissive;if(d.setupLights(),I.isArrayCamera){const rt=I.cameras;if(F.length>0)for(let ft=0,Mt=rt.length;ft<Mt;ft++){const Tt=rt[ft];wa(V,F,y,Tt)}At&&Ut.render(y);for(let ft=0,Mt=rt.length;ft<Mt;ft++){const Tt=rt[ft];ba(u,y,Tt,Tt.viewport)}}else F.length>0&&wa(V,F,y,I),At&&Ut.render(y),ba(u,y,I);D!==null&&A===0&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),y.isScene===!0&&y.onAfterRender(S,y,I),se.resetDefaultState(),E=-1,M=null,x.pop(),x.length>0?(d=x[x.length-1],X===!0&&at.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?u=T[T.length-1]:u=null};function Ns(y,I,G,V){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||L.intersectsSprite(y)){V&&it.setFromMatrixPosition(y.matrixWorld).applyMatrix4($);const ft=J.update(y),Mt=y.material;Mt.visible&&u.push(y,ft,Mt,G,it.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||L.intersectsObject(y))){const ft=J.update(y),Mt=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),it.copy(y.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),it.copy(ft.boundingSphere.center)),it.applyMatrix4(y.matrixWorld).applyMatrix4($)),Array.isArray(Mt)){const Tt=ft.groups;for(let Ot=0,Bt=Tt.length;Ot<Bt;Ot++){const Ct=Tt[Ot],jt=Mt[Ct.materialIndex];jt&&jt.visible&&u.push(y,ft,jt,G,it.z,Ct)}}else Mt.visible&&u.push(y,ft,Mt,G,it.z,null)}}const rt=y.children;for(let ft=0,Mt=rt.length;ft<Mt;ft++)Ns(rt[ft],I,G,V)}function ba(y,I,G,V){const F=y.opaque,rt=y.transmissive,ft=y.transparent;d.setupLightsView(G),X===!0&&at.setGlobalState(S.clippingPlanes,G),V&&st.viewport(P.copy(V)),F.length>0&&Ki(F,I,G),rt.length>0&&Ki(rt,I,G),ft.length>0&&Ki(ft,I,G),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function wa(y,I,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new Vn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Xi:dn,minFilter:Hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const rt=d.state.transmissionRenderTarget[V.id],ft=V.viewport||P;rt.setSize(ft.z*S.transmissionResolutionScale,ft.w*S.transmissionResolutionScale);const Mt=S.getRenderTarget();S.setRenderTarget(rt),S.getClearColor(q),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),At&&Ut.render(G);const Tt=S.toneMapping;S.toneMapping=Tn;const Ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),X===!0&&at.setGlobalState(S.clippingPlanes,V),Ki(y,G,V),w.updateMultisampleRenderTarget(rt),w.updateRenderTargetMipmap(rt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Ct=0,jt=I.length;Ct<jt;Ct++){const Jt=I[Ct],ue=Jt.object,le=Jt.geometry,Zt=Jt.material,Pt=Jt.group;if(Zt.side===Ee&&ue.layers.test(V.layers)){const ge=Zt.side;Zt.side=De,Zt.needsUpdate=!0,Aa(ue,G,V,le,Zt,Pt),Zt.side=ge,Zt.needsUpdate=!0,Bt=!0}}Bt===!0&&(w.updateMultisampleRenderTarget(rt),w.updateRenderTargetMipmap(rt))}S.setRenderTarget(Mt),S.setClearColor(q,Z),Ot!==void 0&&(V.viewport=Ot),S.toneMapping=Tt}function Ki(y,I,G){const V=I.isScene===!0?I.overrideMaterial:null;for(let F=0,rt=y.length;F<rt;F++){const ft=y[F],Mt=ft.object,Tt=ft.geometry,Ot=V===null?ft.material:V,Bt=ft.group;Mt.layers.test(G.layers)&&Aa(Mt,I,G,Tt,Ot,Bt)}}function Aa(y,I,G,V,F,rt){y.onBeforeRender(S,I,G,V,F,rt),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(S,I,G,V,y,rt),F.transparent===!0&&F.side===Ee&&F.forceSinglePass===!1?(F.side=De,F.needsUpdate=!0,S.renderBufferDirect(G,I,V,F,y,rt),F.side=bn,F.needsUpdate=!0,S.renderBufferDirect(G,I,V,F,y,rt),F.side=Ee):S.renderBufferDirect(G,I,V,F,y,rt),y.onAfterRender(S,I,G,V,F,rt)}function ji(y,I,G){I.isScene!==!0&&(I=wt);const V=vt.get(y),F=d.state.lights,rt=d.state.shadowsArray,ft=F.state.version,Mt=bt.getParameters(y,F.state,rt,I,G),Tt=bt.getProgramCacheKey(Mt);let Ot=V.programs;V.environment=y.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(y.isMeshStandardMaterial?k:v).get(y.envMap||V.environment),V.envMapRotation=V.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ot===void 0&&(y.addEventListener("dispose",Ht),Ot=new Map,V.programs=Ot);let Bt=Ot.get(Tt);if(Bt!==void 0){if(V.currentProgram===Bt&&V.lightsStateVersion===ft)return Ca(y,Mt),Bt}else Mt.uniforms=bt.getUniforms(y),y.onBeforeCompile(Mt,S),Bt=bt.acquireProgram(Mt,Tt),Ot.set(Tt,Bt),V.uniforms=Mt.uniforms;const Ct=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ct.clippingPlanes=at.uniform),Ca(y,Mt),V.needsLights=yl(y),V.lightsStateVersion=ft,V.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.directionalShadowMap.value=F.state.directionalShadowMap,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotShadowMap.value=F.state.spotShadowMap,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMap.value=F.state.pointShadowMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Bt,V.uniformsList=null,Bt}function Ra(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=As.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Ca(y,I){const G=vt.get(y);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function Ml(y,I,G,V,F){I.isScene!==!0&&(I=wt),w.resetTextureUnits();const rt=I.fog,ft=V.isMeshStandardMaterial?I.environment:null,Mt=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ti,Tt=(V.isMeshStandardMaterial?k:v).get(V.envMap||ft),Ot=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!G.morphAttributes.position,jt=!!G.morphAttributes.normal,Jt=!!G.morphAttributes.color;let ue=Tn;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ue=S.toneMapping);const le=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Zt=le!==void 0?le.length:0,Pt=vt.get(V),ge=d.state.lights;if(X===!0&&(j===!0||y!==M)){const we=y===M&&V.id===E;at.setState(V,y,we)}let Qt=!1;V.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==ge.state.version||Pt.outputColorSpace!==Mt||F.isBatchedMesh&&Pt.batching===!1||!F.isBatchedMesh&&Pt.batching===!0||F.isBatchedMesh&&Pt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pt.instancing===!1||!F.isInstancedMesh&&Pt.instancing===!0||F.isSkinnedMesh&&Pt.skinning===!1||!F.isSkinnedMesh&&Pt.skinning===!0||F.isInstancedMesh&&Pt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pt.instancingMorph===!1&&F.morphTexture!==null||Pt.envMap!==Tt||V.fog===!0&&Pt.fog!==rt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==Ot||Pt.vertexTangents!==Bt||Pt.morphTargets!==Ct||Pt.morphNormals!==jt||Pt.morphColors!==Jt||Pt.toneMapping!==ue||Pt.morphTargetsCount!==Zt)&&(Qt=!0):(Qt=!0,Pt.__version=V.version);let We=Pt.currentProgram;Qt===!0&&(We=ji(V,I,F));let Kn=!1,Ue=!1,Di=!1;const re=We.getUniforms(),Be=Pt.uniforms;if(st.useProgram(We.program)&&(Kn=!0,Ue=!0,Di=!0),V.id!==E&&(E=V.id,Ue=!0),Kn||M!==y){st.buffers.depth.getReversed()?(H.copy(y.projectionMatrix),Oc(H),Bc(H),re.setValue(C,"projectionMatrix",H)):re.setValue(C,"projectionMatrix",y.projectionMatrix),re.setValue(C,"viewMatrix",y.matrixWorldInverse);const Pe=re.map.cameraPosition;Pe!==void 0&&Pe.setValue(C,ct.setFromMatrixPosition(y.matrixWorld)),pt.logarithmicDepthBuffer&&re.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&re.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Ue=!0,Di=!0)}if(F.isSkinnedMesh){re.setOptional(C,F,"bindMatrix"),re.setOptional(C,F,"bindMatrixInverse");const we=F.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),re.setValue(C,"boneTexture",we.boneTexture,w))}F.isBatchedMesh&&(re.setOptional(C,F,"batchingTexture"),re.setValue(C,"batchingTexture",F._matricesTexture,w),re.setOptional(C,F,"batchingIdTexture"),re.setValue(C,"batchingIdTexture",F._indirectTexture,w),re.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&re.setValue(C,"batchingColorTexture",F._colorsTexture,w));const ze=G.morphAttributes;if((ze.position!==void 0||ze.normal!==void 0||ze.color!==void 0)&&Nt.update(F,G,We),(Ue||Pt.receiveShadow!==F.receiveShadow)&&(Pt.receiveShadow=F.receiveShadow,re.setValue(C,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Be.envMap.value=Tt,Be.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(Be.envMapIntensity.value=I.environmentIntensity),Ue&&(re.setValue(C,"toneMappingExposure",S.toneMappingExposure),Pt.needsLights&&Sl(Be,Di),rt&&V.fog===!0&&mt.refreshFogUniforms(Be,rt),mt.refreshMaterialUniforms(Be,V,W,tt,d.state.transmissionRenderTarget[y.id]),As.upload(C,Ra(Pt),Be,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(As.upload(C,Ra(Pt),Be,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&re.setValue(C,"center",F.center),re.setValue(C,"modelViewMatrix",F.modelViewMatrix),re.setValue(C,"normalMatrix",F.normalMatrix),re.setValue(C,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const we=V.uniformsGroups;for(let Pe=0,Os=we.length;Pe<Os;Pe++){const An=we[Pe];U.update(An,We),U.bind(An,We)}}return We}function Sl(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function yl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(y,I,G){vt.get(y.texture).__webglTexture=I,vt.get(y.depthTexture).__webglTexture=G;const V=vt.get(y);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,I){const G=vt.get(y);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0};const El=C.createFramebuffer();this.setRenderTarget=function(y,I=0,G=0){D=y,b=I,A=G;let V=!0,F=null,rt=!1,ft=!1;if(y){const Tt=vt.get(y);if(Tt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(Tt.__webglFramebuffer===void 0)w.setupRenderTarget(y);else if(Tt.__hasExternalTextures)w.rebindTextures(y,vt.get(y.texture).__webglTexture,vt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ct=y.depthTexture;if(Tt.__boundDepthTexture!==Ct){if(Ct!==null&&vt.has(Ct)&&(y.width!==Ct.image.width||y.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(y)}}const Ot=y.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ft=!0);const Bt=vt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Bt[I])?F=Bt[I][G]:F=Bt[I],rt=!0):y.samples>0&&w.useMultisampledRTT(y)===!1?F=vt.get(y).__webglMultisampledFramebuffer:Array.isArray(Bt)?F=Bt[G]:F=Bt,P.copy(y.viewport),B.copy(y.scissor),z=y.scissorTest}else P.copy(xt).multiplyScalar(W).floor(),B.copy(Dt).multiplyScalar(W).floor(),z=zt;if(G!==0&&(F=El),st.bindFramebuffer(C.FRAMEBUFFER,F)&&V&&st.drawBuffers(y,F),st.viewport(P),st.scissor(B),st.setScissorTest(z),rt){const Tt=vt.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,Tt.__webglTexture,G)}else if(ft){const Tt=vt.get(y.texture),Ot=I;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.__webglTexture,G,Ot)}else if(y!==null&&G!==0){const Tt=vt.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Tt.__webglTexture,G)}E=-1},this.readRenderTargetPixels=function(y,I,G,V,F,rt,ft){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){st.bindFramebuffer(C.FRAMEBUFFER,Mt);try{const Tt=y.texture,Ot=Tt.format,Bt=Tt.type;if(!pt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-V&&G>=0&&G<=y.height-F&&C.readPixels(I,G,V,F,Vt.convert(Ot),Vt.convert(Bt),rt)}finally{const Tt=D!==null?vt.get(D).__webglFramebuffer:null;st.bindFramebuffer(C.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(y,I,G,V,F,rt,ft){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){const Tt=y.texture,Ot=Tt.format,Bt=Tt.type;if(!pt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=y.width-V&&G>=0&&G<=y.height-F){st.bindFramebuffer(C.FRAMEBUFFER,Mt);const Ct=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ct),C.bufferData(C.PIXEL_PACK_BUFFER,rt.byteLength,C.STREAM_READ),C.readPixels(I,G,V,F,Vt.convert(Ot),Vt.convert(Bt),0);const jt=D!==null?vt.get(D).__webglFramebuffer:null;st.bindFramebuffer(C.FRAMEBUFFER,jt);const Jt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Nc(C,Jt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ct),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,rt),C.deleteBuffer(Ct),C.deleteSync(Jt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,I=null,G=0){y.isTexture!==!0&&(In("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,y=arguments[1]);const V=Math.pow(2,-G),F=Math.floor(y.image.width*V),rt=Math.floor(y.image.height*V),ft=I!==null?I.x:0,Mt=I!==null?I.y:0;w.setTexture2D(y,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,ft,Mt,F,rt),st.unbindTexture()};const Tl=C.createFramebuffer(),bl=C.createFramebuffer();this.copyTextureToTexture=function(y,I,G=null,V=null,F=0,rt=null){y.isTexture!==!0&&(In("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,y=arguments[1],I=arguments[2],rt=arguments[3]||0,G=null),rt===null&&(F!==0?(In("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=F,F=0):rt=0);let ft,Mt,Tt,Ot,Bt,Ct,jt,Jt,ue;const le=y.isCompressedTexture?y.mipmaps[rt]:y.image;if(G!==null)ft=G.max.x-G.min.x,Mt=G.max.y-G.min.y,Tt=G.isBox3?G.max.z-G.min.z:1,Ot=G.min.x,Bt=G.min.y,Ct=G.isBox3?G.min.z:0;else{const ze=Math.pow(2,-F);ft=Math.floor(le.width*ze),Mt=Math.floor(le.height*ze),y.isDataArrayTexture?Tt=le.depth:y.isData3DTexture?Tt=Math.floor(le.depth*ze):Tt=1,Ot=0,Bt=0,Ct=0}V!==null?(jt=V.x,Jt=V.y,ue=V.z):(jt=0,Jt=0,ue=0);const Zt=Vt.convert(I.format),Pt=Vt.convert(I.type);let ge;I.isData3DTexture?(w.setTexture3D(I,0),ge=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(w.setTexture2DArray(I,0),ge=C.TEXTURE_2D_ARRAY):(w.setTexture2D(I,0),ge=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);const Qt=C.getParameter(C.UNPACK_ROW_LENGTH),We=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Kn=C.getParameter(C.UNPACK_SKIP_PIXELS),Ue=C.getParameter(C.UNPACK_SKIP_ROWS),Di=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,le.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,le.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ot),C.pixelStorei(C.UNPACK_SKIP_ROWS,Bt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ct);const re=y.isDataArrayTexture||y.isData3DTexture,Be=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){const ze=vt.get(y),we=vt.get(I),Pe=vt.get(ze.__renderTarget),Os=vt.get(we.__renderTarget);st.bindFramebuffer(C.READ_FRAMEBUFFER,Pe.__webglFramebuffer),st.bindFramebuffer(C.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let An=0;An<Tt;An++)re&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.get(y).__webglTexture,F,Ct+An),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.get(I).__webglTexture,rt,ue+An)),C.blitFramebuffer(Ot,Bt,ft,Mt,jt,Jt,ft,Mt,C.DEPTH_BUFFER_BIT,C.NEAREST);st.bindFramebuffer(C.READ_FRAMEBUFFER,null),st.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||y.isRenderTargetTexture||vt.has(y)){const ze=vt.get(y),we=vt.get(I);st.bindFramebuffer(C.READ_FRAMEBUFFER,Tl),st.bindFramebuffer(C.DRAW_FRAMEBUFFER,bl);for(let Pe=0;Pe<Tt;Pe++)re?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.__webglTexture,F,Ct+Pe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ze.__webglTexture,F),Be?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.__webglTexture,rt,ue+Pe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,we.__webglTexture,rt),F!==0?C.blitFramebuffer(Ot,Bt,ft,Mt,jt,Jt,ft,Mt,C.COLOR_BUFFER_BIT,C.NEAREST):Be?C.copyTexSubImage3D(ge,rt,jt,Jt,ue+Pe,Ot,Bt,ft,Mt):C.copyTexSubImage2D(ge,rt,jt,Jt,Ot,Bt,ft,Mt);st.bindFramebuffer(C.READ_FRAMEBUFFER,null),st.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Be?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(ge,rt,jt,Jt,ue,ft,Mt,Tt,Zt,Pt,le.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(ge,rt,jt,Jt,ue,ft,Mt,Tt,Zt,le.data):C.texSubImage3D(ge,rt,jt,Jt,ue,ft,Mt,Tt,Zt,Pt,le):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,rt,jt,Jt,ft,Mt,Zt,Pt,le.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,rt,jt,Jt,le.width,le.height,Zt,le.data):C.texSubImage2D(C.TEXTURE_2D,rt,jt,Jt,ft,Mt,Zt,Pt,le);C.pixelStorei(C.UNPACK_ROW_LENGTH,Qt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,We),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Kn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ue),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Di),rt===0&&I.generateMipmaps&&C.generateMipmap(ge),st.unbindTexture()},this.copyTextureToTexture3D=function(y,I,G=null,V=null,F=0){return y.isTexture!==!0&&(In("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,y=arguments[2],I=arguments[3],F=arguments[4]||0),In('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,I,G,V,F)},this.initRenderTarget=function(y){vt.get(y).__webglFramebuffer===void 0&&w.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?w.setTextureCube(y,0):y.isData3DTexture?w.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?w.setTexture2DArray(y,0):w.setTexture2D(y,0),st.unbindTexture()},this.resetState=function(){b=0,A=0,D=null,st.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}function qi(i,t,e=0){let n=(i^2654435769)>>>0;return n=Math.imul(n^t*2246822507,3266489909)>>>0,n=Math.imul(n^e*668265261,374761393)>>>0,(n^n>>>15)>>>0}function Pi(i){let t=i>>>0;const e=()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return{next:e,range(n,s){return n+(s-n)*e()},int(n,s){return n+Math.floor(e()*(s-n+1))},pick(n){return n[Math.floor(e()*n.length)]},chance(n){return e()<n}}}function Ge(){return{position:new O,tangent:new O(0,0,-1),normal:new O(0,1,0),binormal:new O(1,0,0),unbankedUp:new O(0,1,0),roll:0}}const ae=.5;class sm{constructor(t){N(this,"params");N(this,"pYaw1",0);N(this,"pYaw2",0);N(this,"pYaw3",0);N(this,"pPitch1",0);N(this,"pPitch2",0);N(this,"pPitch3",0);N(this,"pTwist1",0);N(this,"pTwist2",0);N(this,"pTwistEnv",0);N(this,"posNodes",[]);N(this,"negNodes",[]);N(this,"tmpFrame",Ge());this.params={...t},this.reset(t)}reset(t){this.params={...t};const e=Pi(qi(t.seed,0,777)),n=Math.PI*2;this.pYaw1=e.range(0,n),this.pYaw2=e.range(0,n),this.pYaw3=e.range(0,n),this.pPitch1=e.range(0,n),this.pPitch2=e.range(0,n),this.pPitch3=e.range(0,n),this.pTwist1=e.range(0,n),this.pTwist2=e.range(0,n),this.pTwistEnv=e.range(0,n);const s={x:0,y:0,z:0,yaw:0};this.posNodes=[{...s}],this.negNodes=[{...s}]}evalYawRate(t){const e=this.params.turnIntensity;if(e<=1e-4)return 0;const n=t<0?.35:Math.min(1,t/18),s=Math.sin(t*.0145+this.pYaw1)*.0125+Math.sin(t*.031+this.pYaw2)*.0082+Math.sin(t*.062+this.pYaw3)*.0038,r=.55+.45*Math.sin(t*.0085+this.pYaw1*.5);return s*r*e*n}evalPitch(t){const e=this.params.hillIntensity;if(e<=1e-4)return 0;const n=t<0?.25:Math.min(1,t/16),r=(Math.sin(t*.019+this.pPitch1)*.21+Math.sin(t*.043+this.pPitch2)*.115+Math.sin(t*.079+this.pPitch3)*.045)*e*n;return Math.tanh(r/.56)*.56}evalRoll(t){const e=this.params.twistIntensity,n=this.evalYawRate(t),s=t<0?.25:Math.min(1,t/16),r=-n*26*(.45+.55*e);if(e<=1e-4)return r;const a=.5+.5*Math.sin(t*.011+this.pTwistEnv),l=(Math.sin(t*.025+this.pTwist1)*.58+Math.sin(t*.054+this.pTwist2)*.34*a)*e*s;return r+l}ensureIndex(t){if(t>=0){for(;this.posNodes.length<=t;){const e=this.posNodes.length-1,n=this.posNodes[e],s=e*ae,r=s+ae*.5,a=n.yaw+this.evalYawRate(s)*(ae*.5),l=n.yaw+this.evalYawRate(r)*ae,o=this.evalPitch(r),c=Math.cos(o),h=Math.sin(a)*c,p=Math.sin(o),f=-Math.cos(a)*c;this.posNodes.push({x:n.x+h*ae,y:n.y+p*ae,z:n.z+f*ae,yaw:l})}return this.posNodes[t]}else{const e=-t;for(;this.negNodes.length<=e;){const n=this.negNodes.length-1,s=this.negNodes[n],r=-n*ae,a=r-ae*.5,l=s.yaw-this.evalYawRate(r)*(ae*.5),o=s.yaw-this.evalYawRate(a)*ae,c=this.evalPitch(a),h=Math.cos(c),p=Math.sin(l)*h,f=Math.sin(c),m=-Math.cos(l)*h;this.negNodes.push({x:s.x-p*ae,y:s.y-f*ae,z:s.z-m*ae,yaw:o})}return this.negNodes[e]}}sampleFrame(t,e=Ge()){const n=t/ae,s=Math.floor(n),r=s+1,a=n-s,l=this.ensureIndex(s),o=this.ensureIndex(r),c=s*ae,h=r*ae,p=this.evalPitch(c),f=Math.cos(p),m=Math.sin(l.yaw)*f*ae,_=Math.sin(p)*ae,g=-Math.cos(l.yaw)*f*ae,u=this.evalPitch(h),d=Math.cos(u),T=Math.sin(o.yaw)*d*ae,x=Math.sin(u)*ae,S=-Math.cos(o.yaw)*d*ae,R=a*a,b=R*a,A=2*b-3*R+1,D=b-2*R+a,E=-2*b+3*R,M=b-R;e.position.set(A*l.x+D*m+E*o.x+M*T,A*l.y+D*_+E*o.y+M*x,A*l.z+D*g+E*o.z+M*S);const P=l.yaw+(o.yaw-l.yaw)*a,B=this.evalPitch(t),z=this.evalRoll(t),q=Math.cos(P),Z=Math.sin(P),Y=Math.cos(B),tt=Math.sin(B),W=Z*Y,ot=tt,ht=-q*Y;e.tangent.set(W,ot,ht);const xt=q,Dt=0,zt=Z,L=Dt*ht-zt*ot,X=zt*W-xt*ht,j=xt*ot-Dt*W;e.unbankedUp.set(L,X,j);const H=Math.cos(z),$=Math.sin(z);return e.binormal.set(xt*H+L*$,Dt*H+X*$,zt*H+j*$),e.normal.set(-xt*$+L*H,-Dt*$+X*H,-zt*$+j*H),e.roll=z,e}toWorld(t,e,n,s=new O){const r=this.sampleFrame(t,this.tmpFrame);return s.set(r.position.x+r.binormal.x*e+r.normal.x*n,r.position.y+r.binormal.y*e+r.normal.y*n,r.position.z+r.binormal.z*e+r.normal.z*n)}}const pr=[{id:"ok",label:"OK",hp:1,points:100,width:1.55,height:.78,hitHalfWidth:.8,isDefaultButton:!0,accentHex:47083,shatterColors:[1119260,16777215,47083,14212584]},{id:"open",label:"Open...",hp:1,points:120,width:1.88,height:.78,hitHalfWidth:.95,isDefaultButton:!0,accentHex:16770560,shatterColors:[1119260,16777215,16770560,14212584]},{id:"run",label:"Run",hp:1,points:120,width:1.62,height:.78,hitHalfWidth:.84,isDefaultButton:!1,accentHex:1119260,shatterColors:[1119260,16777215,47083,15466636]},{id:"install",label:"Install",hp:1,points:130,width:1.86,height:.78,hitHalfWidth:.94,isDefaultButton:!0,accentHex:47083,shatterColors:[47083,16777215,1119260,14212584]},{id:"preview",label:"Preview",hp:1,points:130,width:1.96,height:.78,hitHalfWidth:.98,isDefaultButton:!1,accentHex:15466636,shatterColors:[15466636,16770560,47083,16777215]},{id:"monitor",label:"Inspect",hp:1,points:120,width:1.92,height:.78,hitHalfWidth:.96,isDefaultButton:!1,accentHex:47083,shatterColors:[47083,1119260,16777215,14212584]}];function zi(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.lineTo(t+n-r,e),i.quadraticCurveTo(t+n,e,t+n,e+r),i.lineTo(t+n,e+s-r),i.quadraticCurveTo(t+n,e+s,t+n-r,e+s),i.lineTo(t+r,e+s),i.quadraticCurveTo(t,e+s,t,e+s-r),i.lineTo(t,e+r),i.quadraticCurveTo(t,e,t+r,e),i.closePath()}function rm(i,t){const e=Math.round(i.width*145),n=Math.round(i.height*145),s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d");if(r){r.imageSmoothingEnabled=!1,r.clearRect(0,0,e,n);const l=i.isDefaultButton?10:3,o=l,c=l,h=e-l*2,p=n-l*2,f=14;i.isDefaultButton&&(zi(r,2,2,e-4,n-4,f+6),r.fillStyle="#ffffff",r.fill(),r.strokeStyle="#11141c",r.lineWidth=5,r.stroke()),zi(r,o,c,h,p,f);{const m=r.createLinearGradient(0,c,0,c+p);m.addColorStop(0,"#ffffff"),m.addColorStop(.55,"#eef1f6"),m.addColorStop(1,"#d7dce6"),r.fillStyle=m}r.fill(),r.save(),r.clip(),r.strokeStyle="#ffffff",r.lineWidth=5,zi(r,o+3,c+3,h-4,p-4,Math.max(4,f-2)),r.stroke(),r.strokeStyle="#aeb6c6",r.lineWidth=5,zi(r,o-1,c-1,h-3,p-3,Math.max(4,f-2)),r.stroke(),r.restore(),zi(r,o,c,h,p,f),r.strokeStyle="#11141c",r.lineWidth=4,r.stroke(),r.fillStyle="#11141c",r.font=`bold ${Math.round(p*.44)}px "Chicago", "Geneva", "Charcoal", ui-monospace, "SF Mono", -apple-system, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(i.label,e*.5,n*.5+1)}const a=new Ma(s);return a.colorSpace=ye,a.anisotropy=4,a.needsUpdate=!0,a}const am=.24;function om(i){const t=new Yn(i.width,i.height,am);t.translate(0,i.height*.5,0);const e=rm(i),n=new Ze({color:12239568}),s=new Ze({color:13686498}),r=new Ze({color:16054010}),a=new Ze({color:1711656}),l=new Ze({color:13160412}),o=new Ze({map:e,transparent:!0,alphaTest:.25});return{geometry:t,materials:[n,s,r,a,o,l]}}const hi=72,ui=48,di=28,mr=24,lm=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,cm=`
  uniform sampler2D uTex;
  uniform float uFade;
  uniform float uScrollS;
  uniform float uTrackS;
  uniform float uFarFadeStart;
  uniform float uFarFadeEnd;

  varying vec2 vUv;

  void main() {
    float relS = uTrackS - uScrollS;
    float nearF = smoothstep(1.4, 5.2, relS);
    float farF = 1.0 - smoothstep(uFarFadeStart * 0.82, uFarFadeEnd * 0.96, relS);
    float alpha = uFade * nearF * farF;
    if (alpha <= 0.01) discard;

    vec4 tex = texture2D(uTex, vUv);
    if (tex.a < 0.05) discard;

    gl_FragColor = vec4(tex.rgb, tex.a * alpha);
  }
`;function hm(i,t,e,n,s,r,a){const o=t-6,c=e-6,h=30;i.clearRect(0,0,t,e),i.fillStyle="#191e28",i.fillRect(6,6,o,c),i.fillStyle=a,i.fillRect(0,0,o,c),i.fillStyle=s,i.fillRect(2,2,o-4,h),i.strokeStyle="#11141c",i.lineWidth=3,i.strokeRect(1.5,1.5,o-3,c-3),i.beginPath(),i.moveTo(0,h+2),i.lineTo(o,h+2),i.stroke();const p=["#00b7eb","#ec008c","#ffe600"];for(let f=0;f<3;f++)i.fillStyle=p[f],i.fillRect(10+f*16,11,10,10),i.strokeStyle="#11141c",i.lineWidth=1.5,i.strokeRect(10+f*16,11,10,10);return i.fillStyle=r,i.font='bold 13px ui-monospace, "SF Mono", Menlo, monospace',i.textBaseline="middle",i.fillText(n,66,h*.5+3),h+4}function xn(i,t,e,n,s,r,a,l,o,c,h){const p=document.createElement("canvas");p.width=n,p.height=s;const f=p.getContext("2d");let m=34;f&&(m=hm(f,n,s,r,a,l,o),h(f,n,s,m,0));const _=new Ma(p);return _.colorSpace=ye,_.anisotropy=4,_.needsUpdate=!0,{id:i,width:t,height:e,canvasW:n,canvasH:s,bodyTop:m,ctx:f,texture:_,drawBody:h,lastUpdateTime:-10,phaseOffset:c}}function Mn(i,t,e,n,s="#ffffff"){const r=t-6,a=e-6;return i.fillStyle=s,i.fillRect(3,n,r-6,a-n-3),{bw:r,bh:a}}const Ms=[["$ mount /dev/track0 --ratio=5:1 --mul","#008cb8"],["$ exec fish_swarm.rig --uniform-px","#11141c"],["[OK] bus_sync 0x7FF4 -> 60.0Hz locked","#b08e00"],["[RX] click_irq -> open_window(ripple)","#d6007d"],["$ pipe cmyk_wisps | cross_grid --ortho","#008cb8"],["[OK] prism_shell -> pade_grad nominal","#11141c"],["$ route layers[0..5] --angle=90deg","#b08e00"],["[TX] zoom_rect(3x) -> cascade_spawn","#d6007d"],["$ sample spline_rk2 --twist=dynamic","#008cb8"],["[OK] vram_flush 512KB -> 0 dropped","#11141c"]],Uo=[["cmy_bus0: sync 90deg OK","#008cb8"],["alloc 6x transparent","#11141c"],["sdf_dots: 7 pat active","#b08e00"],["fish_rig: 216 cursors","#d6007d"],["spline: RK2 bank C2","#008cb8"],["shell: prism grad ON","#11141c"],["wisp: 5 wavy strands","#b08e00"],["grid: + ortho static","#505868"],["mac_btn: click->win","#d6007d"],["zoom_rect: 3x active","#008cb8"],["ripple_spawn: 5x +s","#b08e00"],["tether: 90deg cyan","#d6007d"],["mem: 512KB free","#11141c"],["tty0: irq nominal","#008cb8"]],Io=["circuit_bus.sys -> /System/Extensions","fish_swarm.rig -> /Library/Cursors","prism_shell.bin -> /System/Drivers","mac_buttons.rsrc -> /System/Toolbox"],Fo=["Unpacking cmy_shader.pkg","Linking ortho_bus.dylib","Verifying 90deg checksum","Refreshing Finder cache"],um=["|","/","-","\\"];function dm(){const i=new Map;return i.set("terminal_wide",xn("terminal_wide",4.2,2.3,420,230,"tty0 — circuit_os","#f2f4f8","#11141c","#ffffff",0,(t,e,n,s,r)=>{Mn(t,e,n,s,"#ffffff"),t.font='bold 12px ui-monospace, "SF Mono", Menlo, monospace',t.textBaseline="middle";const a=r*1.45,l=Math.floor(a),o=a-l,c=5;let h=s+20;for(let d=0;d<c;d++){const T=(l+d)%Ms.length,[x,S]=Ms[T];t.fillStyle=S,t.fillText(x,14,h),h+=26}const p=(l+c)%Ms.length,[f,m]=Ms[p],_=Math.max(1,Math.floor(o*(f.length+4))),g=f.slice(0,Math.min(f.length,_));if(t.fillStyle=m,t.fillText(g,14,h),Math.floor(r*4.2)%2===0){const d=14+t.measureText(g).width+3;t.fillStyle="#00b7eb",t.fillRect(Math.min(e-26,d),h-7,9,14)}const u=um[Math.floor(r*8)%4];t.fillStyle="#ec008c",t.fillText(`[${u}]`,e-42,s+20)})),i.set("terminal_tall",xn("terminal_tall",2.7,4.6,270,460,"dmesg — kernel","#f2f4f8","#11141c","#ffffff",.008,(t,e,n,s,r)=>{Mn(t,e,n,s,"#ffffff"),t.font='bold 11px ui-monospace, "SF Mono", Menlo, monospace',t.textBaseline="middle";const a=Math.floor(r*2.8),l=14;let o=s+20;for(let c=0;c<l;c++){const h=a+c,[p,f]=Uo[h%Uo.length],m=(h*.037%99.9).toFixed(2).padStart(5,"0");t.fillStyle=f,t.fillText(`${m} ${p}`,12,o),o+=28}Math.floor(r*4.5)%2===0&&(t.fillStyle="#ec008c",t.fillRect(e-26,o-35,8,13))})),i.set("syslog_monitor",xn("syslog_monitor",3.5,2.3,350,230,"syslog — bus_monitor","#00b7eb","#ffffff","#ffffff",.016,(t,e,n,s,r)=>{const{bh:a}=Mn(t,e,n,s,"#ffffff");t.font='12px ui-monospace, "SF Mono", Menlo, monospace',t.textBaseline="middle";const l=[["0x00C2","CYAN_BUS","#00b7eb",.72,2.7,0],["0xFF09","MAG_SYNC","#ec008c",.64,3.4,1.4],["0xFFE6","YEL_CLK ","#d4b400",.78,2.2,2.8],["0x011A","KEY_GRID","#11141c",.56,4.1,4.1]];let o=s+20;for(const[f,m,_,g,u,d]of l){const T=.55*Math.sin(r*u+d)+.45*Math.sin(r*u*1.73+d*2.1),x=kt.clamp(g+T*.26,.14,.99),S=Math.round(x*118),R=`${(x*100).toFixed(1)}%`;t.fillStyle="#6c7484",t.fillText(f,14,o),t.fillStyle="#11141c",t.fillText(m,74,o),t.fillStyle=_,t.fillRect(148,o-6,S,12),t.strokeStyle="#11141c",t.lineWidth=1.5,t.strokeRect(148,o-6,120,12),t.fillStyle="#11141c",t.fillText(R,276,o),o+=30}const c=o+10,h=148;t.strokeStyle="#d4dae4",t.lineWidth=1,t.strokeRect(14,c-12,h,24),t.strokeStyle="#00b7eb",t.lineWidth=2,t.beginPath();for(let f=0;f<=h;f+=4){const m=f/h,_=Math.sin(m*14-r*7.5)*6.5+Math.sin(m*29-r*11)*2.5;f===0?t.moveTo(14+f,c+_):t.lineTo(14+f,c+_)}t.stroke();const p=String(1024+Math.floor(r*97)%8900).padStart(4,"0");t.fillStyle="#11141c",t.font='bold 11px ui-monospace, "SF Mono", Menlo, monospace',t.fillText(`PKTS:${p} · OK`,174,Math.min(a-14,c))})),i.set("loading_banner",xn("loading_banner",4.9,1.6,490,160,"System Transfer — /dev/track0","#ec008c","#ffffff","#ffffff",.024,(t,e,n,s,r)=>{Mn(t,e,n,s,"#ffffff"),t.textBaseline="middle";const a=3.2,l=Math.floor(r/a),o=r%a/a,c=Math.min(1,o/.88),h=".".repeat(1+Math.floor(r*3.5)%3),p=Io[l%Io.length];t.fillStyle="#11141c",t.font='bold 13px ui-monospace, "SF Mono", Menlo, monospace',t.fillText(`Copying ${p}${h}`,16,s+20);const f=16,m=s+36,_=e-42,g=26;t.strokeStyle="#11141c",t.lineWidth=2.5,t.strokeRect(f,m,_,g);const u=22,d=Math.max(1,Math.round(c*u)),T=(_-10)/u,x=Math.floor(r*14)%u;for(let A=0;A<d;A++){const D=A===x||A===(x+1)%u;t.fillStyle=D?"#11141c":A<7?"#00b7eb":A<15?"#ec008c":"#ffe600",t.fillRect(f+5+A*T,m+5,T-3,g-10)}const S=Math.round(c*100),R=(26.4+Math.sin(r*4.3)*4.8).toFixed(1),b=Math.max(.1,(1-c)*2.8).toFixed(1);t.fillStyle="#5c6473",t.font='11px ui-monospace, "SF Mono", Menlo, monospace',t.fillText(`${S}% · ${R} MB/s · ${b}s remaining`,16,m+46),t.strokeStyle="#11141c",t.lineWidth=2,t.strokeRect(e-96,m+34,72,22),t.fillStyle="#11141c",t.fillText("Cancel",e-81,m+46)})),i.set("loading_compact",xn("loading_compact",3.1,1.65,310,165,"Installing Update","#ffe600","#11141c","#ffffff",.032,(t,e,n,s,r)=>{Mn(t,e,n,s,"#ffffff"),t.textBaseline="middle";const a=2.6,l=Math.floor(r/a),o=Math.min(1,r%a/a/.86),c=".".repeat(1+Math.floor(r*4)%3),h=Fo[l%Fo.length];t.fillStyle="#11141c",t.font='bold 12px ui-monospace, "SF Mono", Menlo, monospace',t.fillText(`${h}${c}`,16,s+22);const p=16,f=s+40,m=e-40,_=24;t.strokeStyle="#11141c",t.lineWidth=2.5,t.strokeRect(p,f,m,_);const g=14,u=Math.max(1,Math.round(o*g)),d=(m-10)/g,T=Math.floor(r*11)%g;for(let D=0;D<u;D++)t.fillStyle=D===T?"#ec008c":"#00b7eb",t.fillRect(p+5+D*d,f+5,d-3,_-10);const x=Math.round(o*100);t.fillStyle="#5c6473",t.font='11px ui-monospace, "SF Mono", Menlo, monospace',t.fillText(`${x}% · verifying blocks`,16,f+46);const S=e-34,R=f+46,b=9;t.strokeStyle="#11141c",t.lineWidth=2,t.beginPath(),t.arc(S,R,b,0,Math.PI*2),t.stroke();const A=r*5;t.fillStyle="#00b7eb",t.beginPath(),t.moveTo(S,R),t.arc(S,R,b-1.5,A,A+Math.PI*.75),t.closePath(),t.fill()})),i.set("finder_large",xn("finder_large",4.4,3.8,440,380,"Macintosh HD / Circuit — Finder","#f2f4f8","#11141c","#ffffff",.04,(t,e,n,s,r)=>{const{bw:a,bh:l}=Mn(t,e,n,s,"#ffffff");t.textBaseline="middle";const o=104;t.fillStyle="#f5f7fb",t.fillRect(3,s,o-1,l-s-26),t.strokeStyle="#11141c",t.lineWidth=2,t.beginPath(),t.moveTo(o+2,s),t.lineTo(o+2,l-26),t.stroke();const c=["Desktop","Track0","Circuits","Cursors","Fonts","System","Trash"],h=1+Math.floor(r*.75)%5;t.font='bold 12px ui-monospace, "SF Mono", Menlo, monospace',c.forEach((D,E)=>{E===h?(t.fillStyle="#00b7eb",t.fillRect(8,s+10+E*30,o-12,22),t.fillStyle="#ffffff"):t.fillStyle="#11141c",t.fillText(D,14,s+21+E*30)});const p=[["bus.dir","#ffe600"],["layer0","#ffe600"],["img_04","#00b7eb"],["err.log","#ec008c"],["rig.bin","#00b7eb"],["cmy.pal","#ec008c"],["zoom.fx","#ffe600"],["wisps","#00b7eb"],["btn.ui","#ffffff"]],f=r*1.65,m=Math.floor(f)%p.length,_=(m+1)%p.length,g=f-Math.floor(f),u=D=>{const E=D%3,M=Math.floor(D/3);return[o+30+E*96+23,s+24+M*96+24]};p.forEach(([D,E],M)=>{const P=M%3,B=Math.floor(M/3),z=M===m,q=z?-Math.sin(Math.min(1,g*2.2)*Math.PI)*5:0,Z=o+30+P*96,Y=s+24+B*96+q;z&&(t.fillStyle="rgba(0, 183, 235, 0.16)",t.fillRect(Z-10,Y-6,66,72),t.strokeStyle="#00b7eb",t.lineWidth=2,t.strokeRect(Z-10,Y-6,66,72)),t.fillStyle=E,t.fillRect(Z,Y+8,46,34),t.fillRect(Z,Y,22,10),t.strokeStyle="#11141c",t.lineWidth=2,t.strokeRect(Z,Y+8,46,34),z?(t.fillStyle="#11141c",t.fillRect(Z-6,Y+48,58,16),t.fillStyle="#ffffff"):t.fillStyle="#11141c",t.font='11px ui-monospace, "SF Mono", Menlo, monospace',t.fillText(D,Z-2,Y+56)});const[d,T]=u(m),[x,S]=u(_),R=kt.smoothstep(g,.48,.96),b=d+(x-d)*R+6,A=T+(S-T)*R+4;t.fillStyle="#ffffff",t.strokeStyle="#11141c",t.lineWidth=2,t.beginPath(),t.moveTo(b,A),t.lineTo(b,A+18),t.lineTo(b+5,A+14),t.lineTo(b+9,A+21),t.lineTo(b+12,A+19),t.lineTo(b+8,A+12),t.lineTo(b+14,A+12),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#f2f4f8",t.fillRect(3,l-26,a-6,23),t.strokeStyle="#11141c",t.lineWidth=2,t.beginPath(),t.moveTo(0,l-26),t.lineTo(a,l-26),t.stroke(),t.fillStyle="#4e5563",t.font='11px ui-monospace, "SF Mono", Menlo, monospace',t.fillText(`Selected: ${p[m][0]} · 9 items · 1.44 MB`,14,l-14)})),i.set("image_portrait",xn("image_portrait",2.8,4.2,280,420,"POSTER_09.PNG","#ffffff","#11141c","#ffffff",.048,(t,e,n,s,r)=>{Mn(t,e,n,s,"#ffffff");const a=16,l=a,o=s+12,c=e-6-a*2,h=n-6-s-28;t.save(),t.beginPath(),t.rect(l,o,c,h),t.clip(),t.fillStyle="#ffffff",t.fillRect(l,o,c,h);const p=r*14%24;t.strokeStyle="rgba(17, 20, 28, 0.14)",t.lineWidth=1;for(let R=l+16;R<l+c;R+=24)for(let b=o-8+p;b<o+h+8;b+=24)t.beginPath(),t.moveTo(R-4,b),t.lineTo(R+4,b),t.moveTo(R,b-4),t.lineTo(R,b+4),t.stroke();t.globalCompositeOperation="multiply";const f=l+c*.5,m=o+h*.48,_=f-26+Math.cos(r*1.4)*34,g=m-46+Math.sin(r*1.9)*32,u=66+Math.sin(r*2.3)*8;t.fillStyle="#00b7eb",t.beginPath(),t.arc(_,g,u,0,Math.PI*2),t.fill();const d=f+26+Math.sin(r*1.65)*34,T=m+16+Math.cos(r*1.35)*36,x=70+Math.cos(r*2.1)*8;t.fillStyle="#ec008c",t.beginPath(),t.arc(d,T,x,0,Math.PI*2),t.fill();const S=Math.sin(r*1.8)*34;t.fillStyle="#ffe600",t.fillRect(l+24,o+h*.58+S,c-48,82),t.globalCompositeOperation="source-over",t.strokeStyle="#11141c",t.lineWidth=1.5,t.beginPath(),t.arc(f,m,44,r*1.5,r*1.5+Math.PI*1.35),t.stroke(),t.restore(),t.strokeStyle="#11141c",t.lineWidth=2,t.strokeRect(l,o,c,h)})),i.set("image_panoramic",xn("image_panoramic",4.8,2.4,480,240,"HORIZON_WIDE.BMP","#ffffff","#11141c","#ffffff",.056,(t,e,n,s,r)=>{Mn(t,e,n,s,"#ffffff");const a=14,l=a,o=s+10,c=e-6-a*2,h=n-6-s-24;t.save(),t.beginPath(),t.rect(l,o,c,h),t.clip();const p=t.createLinearGradient(0,o,0,o+h);p.addColorStop(0,"#d4f5ff"),p.addColorStop(.55,"#ffe0f2"),p.addColorStop(1,"#fff5c2"),t.fillStyle=p,t.fillRect(l,o,c,h);const f=l+c*.5+Math.sin(r*.8)*14,m=o+h*.44+Math.cos(r*1.1)*4,_=39+Math.sin(r*2.4)*3;t.fillStyle="#ffe600",t.beginPath(),t.arc(f,m,_,0,Math.PI*2),t.fill(),t.fillStyle="#ffe0f2";for(let R=0;R<4;R++){const b=(r*.55+R*.25)%1,A=m+_-b*(_*1.15),D=1.5+(1-b)*3.5;t.fillRect(f-_-2,A,_*2+4,D)}const g=o+h*.65,u=r*26%c;t.fillStyle="#ec008c";for(let R=-1;R<=1;R++){const b=l-u+R*c;t.beginPath(),t.moveTo(b,g),t.lineTo(b+c*.18,o+h*.3),t.lineTo(b+c*.36,o+h*.56),t.lineTo(b+c*.58,o+h*.23),t.lineTo(b+c*.8,o+h*.52),t.lineTo(b+c,g),t.closePath(),t.fill()}const d=h*.35;t.fillStyle="#00b7eb",t.fillRect(l,g,c,d),t.strokeStyle="#ffffff",t.lineWidth=1.5;const T=r*1.6%1,x=5;for(let R=0;R<x;R++){const b=(R+T)/x,A=g+b*b*d;t.beginPath(),t.moveTo(l,A),t.lineTo(l+c,A),t.stroke()}const S=Math.sin(r*.9)*14;for(let R=-5;R<=5;R++)t.beginPath(),t.moveTo(l+c*.5+R*24+S*.3,g),t.lineTo(l+c*.5+R*74+S,o+h),t.stroke();t.restore(),t.strokeStyle="#11141c",t.lineWidth=2,t.strokeRect(l,o,c,h)})),i}const Us=["terminal_wide","terminal_tall","syslog_monitor","loading_banner","loading_compact","finder_large","image_portrait","image_panoramic"];function fm(i){const t=Math.random();switch(i){case"open":return t<.72?"finder_large":"image_portrait";case"run":return t<.55?"terminal_wide":"terminal_tall";case"install":return t<.55?"loading_banner":"loading_compact";case"preview":return t<.5?"image_portrait":"image_panoramic";case"monitor":return t<.65?"syslog_monitor":"terminal_tall";case"ok":default:return Us[Math.floor(Math.random()*Us.length)]}}function pm(){const i=[-.5,-.5,0,.5,-.5,0,.5,-.5,0,.5,.5,0,.5,.5,0,-.5,.5,0,-.5,.5,0,-.5,-.5,0],t=new be;return t.setAttribute("position",new Xt(i,3)),t}class mm{constructor(){N(this,"root",new tn);N(this,"templates");N(this,"activeVariants",new Set);N(this,"sharedQuadGeom");N(this,"sharedRectGeom");N(this,"pool",[]);N(this,"zoomPool",[]);N(this,"tetherPool",[]);N(this,"popupCursor",0);N(this,"zoomCursor",0);N(this,"tetherCursor",0);N(this,"tmpFrame",Ge());N(this,"tmpNegTan",new O);N(this,"tmpBasis",new te);N(this,"tmpQuat",new Ne);N(this,"tmpExtraQuat",new Ne);N(this,"tmpEuler",new Oe(0,0,0,"YXZ"));this.templates=dm(),this.sharedQuadGeom=new qn(1,1),this.sharedRectGeom=pm();const t=this.templates.get("terminal_wide").texture;for(let e=0;e<hi;e++){const n={value:1},s={value:0},r={value:58},a={value:138},l={value:0},o=new ve({uniforms:{uTex:{value:t},uFade:n,uScrollS:s,uTrackS:l,uFarFadeStart:r,uFarFadeEnd:a},vertexShader:lm,fragmentShader:cm,transparent:!0,depthWrite:!0,depthTest:!0,side:Ee}),c=new he(this.sharedQuadGeom,o);c.frustumCulled=!1,c.visible=!1,this.root.add(c),this.pool.push({active:!1,variantId:"terminal_wide",s:0,x:0,y:0,yawInward:0,scaleW:1,scaleH:1,delay:0,age:0,maxAge:7.5,mesh:c,material:o,uFade:n,uScrollS:s,uFarFadeStart:r,uFarFadeEnd:a,uTrackS:l})}for(let e=0;e<ui;e++){const n=new sa({color:1119260,transparent:!0,opacity:.9,depthWrite:!1}),s=new mh(this.sharedRectGeom,n);s.frustumCulled=!1,s.visible=!1,this.root.add(s),this.zoomPool.push({active:!1,delay:0,age:0,duration:.22,s0:0,x0:0,y0:0,w0:1,h0:1,s1:0,x1:0,y1:0,w1:1,h1:1,yaw1:0,mesh:s,material:n})}for(let e=0;e<di;e++){const n=new Float32Array(mr*3),s=new _e(n,3);s.setUsage(_a);const r=new be;r.setAttribute("position",s);const a=new sa({color:47083,transparent:!0,opacity:.85,depthWrite:!1}),l=new ul(r,a);l.frustumCulled=!1,l.visible=!1,this.root.add(l),this.tetherPool.push({active:!1,age:0,duration:1,ptsS:[0,0,0,0,0],ptsX:[0,0,0,0,0],ptsY:[0,0,0,0,0],line:l,posAttr:s,material:a})}}reset(){for(const t of this.pool)t.active=!1,t.mesh.visible=!1;for(const t of this.zoomPool)t.active=!1,t.mesh.visible=!1;for(const t of this.tetherPool)t.active=!1,t.line.visible=!1}allocatePopup(){for(let e=0;e<hi;e++){const n=(this.popupCursor+e)%hi;if(!this.pool[n].active)return this.popupCursor=(n+1)%hi,this.pool[n]}const t=this.pool[this.popupCursor];return this.popupCursor=(this.popupCursor+1)%hi,t}allocateZoomRect(){for(let e=0;e<ui;e++){const n=(this.zoomCursor+e)%ui;if(!this.zoomPool[n].active)return this.zoomCursor=(n+1)%ui,this.zoomPool[n]}const t=this.zoomPool[this.zoomCursor];return this.zoomCursor=(this.zoomCursor+1)%ui,t}allocateTether(){for(let e=0;e<di;e++){const n=(this.tetherCursor+e)%di;if(!this.tetherPool[n].active)return this.tetherCursor=(n+1)%di,this.tetherPool[n]}const t=this.tetherPool[this.tetherCursor];return this.tetherCursor=(this.tetherCursor+1)%di,t}spawnClickConnectors(t,e,n,s,r,a,l,o,c,h,p,f){const m=this.allocateTether(),_=t+(a-t)*.55;m.active=!0,m.age=0,m.duration=1.15,m.ptsS=[t,_,_,_,a],m.ptsX=[e,e,l,l,l],m.ptsY=[n,n,n,o,o],m.material.color.setHex(f),m.material.opacity=.94,m.line.visible=!0;for(let g=0;g<3;g++){const u=this.allocateZoomRect();u.active=!0,u.delay=g*.048,u.age=0,u.duration=.28,u.s0=t,u.x0=e,u.y0=n,u.w0=s,u.h0=r,u.s1=a,u.x1=l,u.y1=o,u.w1=c,u.h1=h,u.yaw1=p,u.material.color.setHex(g===1?f:1119260),u.material.opacity=.85,u.mesh.visible=!1}}activateWindow(t,e,n,s,r,a,l){const o=this.allocatePopup();o.active=!0,o.variantId=t.id,o.s=e,o.x=n,o.y=s,o.yawInward=r,o.scaleW=t.width*a,o.scaleH=t.height*a,o.delay=l,o.age=0,o.maxAge=7.8,o.material.uniforms.uTex.value=t.texture,o.uTrackS.value=e,o.uFade.value=0,o.mesh.visible=!1}spawnForKill(t,e,n,s,r,a,l,o,c=1){const h=o.trackWidth*.5,p=fm(a),f=this.templates.get(p)??this.templates.get("terminal_wide"),m=kt.clamp((.95-c)/.5,0,1),_=Math.abs(e)>.6?e>=0?1:-1:Math.random()<.5?1:-1;if(Math.random()<.68){const u=4+Math.floor(Math.random()*4),d=kt.lerp(.8,.45,m),x=kt.lerp(.95,.78,m)+Math.random()*d,S=f.width*x,R=f.height*x,b=3.4+Math.random()*1.5,A=t+20+Math.random()*6,D=Math.random()<kt.lerp(.22,.54,m),E=kt.lerp(1.9,.85,m),M=h+E+S*kt.lerp(.52,.36,m),P=D?(Math.random()-.5)*kt.lerp(4.5,3,m):_*(M+Math.random()*kt.lerp(2.2,1,m)),B=D?o.trackHeight*.5+3.4+R*.52+m*1.4:o.trackHeight*.5+1.4+R*.45+Math.random()*1.8+m*1.1,z=D?(Math.random()-.5)*.5:_*(.28+Math.random()*.32),q=.3+Math.random()*.36,Z=D?0:-_*.32;this.spawnClickConnectors(t,e,n,s,r,A,P,B,S,R,Z,l);for(let Y=0;Y<u;Y++)this.activateWindow(f,A+Y*b,P+Y*z,B+Y*q,Z,x,.18+Y*.068)}else{const u=kt.lerp(1.15,.88,m)+Math.random()*kt.lerp(.8,.48,m),d=f.width*u,T=f.height*u,x=t+20+Math.random()*6,S=m>.3&&Math.random()<.45,R=S?(Math.random()-.5)*3:_*(h+kt.lerp(2,.9,m)+d*kt.lerp(.52,.36,m)+Math.random()*1.4),b=S?o.trackHeight*.5+4.2+T*.45:o.trackHeight*.5+1.5+T*.46+Math.random()*1.8+m*1,A=S?0:-_*.34;if(this.spawnClickConnectors(t,e,n,s,r,x,R,b,d,T,A,l),this.activateWindow(f,x,R,b,A,u,.18),Math.random()<.55){const D=Us[Math.floor(Math.random()*Us.length)],E=this.templates.get(D),M=kt.lerp(1,.82,m)+Math.random()*kt.lerp(.75,.42,m),P=E.width*M,B=E.height*M,z=-_*(h+kt.lerp(2,.9,m)+P*kt.lerp(.52,.36,m)+Math.random()*1.2),q=o.trackHeight*.5+1.6+B*.46+Math.random()*1.8+m*1,Z=_*.34;this.spawnClickConnectors(t,e,n,s,r,x+4,z,q,P,B,Z,l),this.activateWindow(E,x+4,z,q,Z,M,.25)}}}update(t,e,n,s,r,a){this.activeVariants.clear();for(let l=0;l<hi;l++){const o=this.pool[l];if(!o.active||o.delay>0&&(o.delay-=t,o.delay>0))continue;o.age+=t;const c=o.s-n;if(o.age>=o.maxAge||c<.5){o.active=!1,o.mesh.visible=!1;continue}this.activeVariants.add(o.variantId);const h=Math.min(1,o.age/.22),p=h<1?1+1.7*Math.pow(h-1,3)+.7*Math.pow(h-1,2):1,f=1-kt.smoothstep(o.age,o.maxAge-.85,o.maxAge),m=r.sampleFrame(o.s,this.tmpFrame);o.mesh.position.set(m.position.x+m.binormal.x*o.x+m.normal.x*o.y-a.x,m.position.y+m.binormal.y*o.x+m.normal.y*o.y-a.y,m.position.z+m.binormal.z*o.x+m.normal.z*o.y-a.z),this.tmpNegTan.copy(m.tangent).negate(),this.tmpBasis.makeBasis(m.binormal,m.normal,this.tmpNegTan),this.tmpQuat.setFromRotationMatrix(this.tmpBasis),this.tmpEuler.set(0,o.yawInward,0,"YXZ"),this.tmpExtraQuat.setFromEuler(this.tmpEuler),o.mesh.quaternion.copy(this.tmpQuat).multiply(this.tmpExtraQuat);const _=Math.max(.001,p);o.mesh.scale.set(o.scaleW*_,o.scaleH*_,1),o.uScrollS.value=n,o.uFarFadeStart.value=s.farFadeStart,o.uFarFadeEnd.value=s.farFadeEnd,o.uFade.value=Math.min(1,o.age/.08)*f,o.mesh.visible=!0}for(let l=0;l<ui;l++){const o=this.zoomPool[l];if(!o.active||o.delay>0&&(o.delay-=t,o.delay>0))continue;if(o.age+=t,o.age>=o.duration){o.active=!1,o.mesh.visible=!1;continue}const c=o.age/o.duration,h=1-Math.pow(1-c,2.2),p=o.s0+(o.s1-o.s0)*h,f=o.x0+(o.x1-o.x0)*h,m=o.y0+(o.y1-o.y0)*h,_=o.w0+(o.w1-o.w0)*h,g=o.h0+(o.h1-o.h0)*h,u=r.sampleFrame(p,this.tmpFrame);o.mesh.position.set(u.position.x+u.binormal.x*f+u.normal.x*m-a.x,u.position.y+u.binormal.y*f+u.normal.y*m-a.y,u.position.z+u.binormal.z*f+u.normal.z*m-a.z),this.tmpNegTan.copy(u.tangent).negate(),this.tmpBasis.makeBasis(u.binormal,u.normal,this.tmpNegTan),this.tmpQuat.setFromRotationMatrix(this.tmpBasis),this.tmpEuler.set(0,o.yaw1*h,0,"YXZ"),this.tmpExtraQuat.setFromEuler(this.tmpEuler),o.mesh.quaternion.copy(this.tmpQuat).multiply(this.tmpExtraQuat),o.mesh.scale.set(_,g,1),o.material.opacity=(1-c*c)*.92,o.mesh.visible=!0}for(let l=0;l<di;l++){const o=this.tetherPool[l];if(!o.active)continue;if(o.age+=t,o.age>=o.duration||o.ptsS[4]-n<.5){o.active=!1,o.line.visible=!1;continue}const c=o.age/o.duration,h=Math.min(1,c/.24),p=Math.max(0,(c-.46)/.54),f=o.posAttr.array;for(let m=0;m<mr;m++){const g=(p+(h-p)*(m/(mr-1)))*4,u=Math.min(3,Math.floor(g)),d=Math.min(1,g-u),T=o.ptsS[u]+(o.ptsS[u+1]-o.ptsS[u])*d,x=o.ptsX[u]+(o.ptsX[u+1]-o.ptsX[u])*d,S=o.ptsY[u]+(o.ptsY[u+1]-o.ptsY[u])*d,R=r.sampleFrame(T,this.tmpFrame);f[m*3+0]=R.position.x+R.binormal.x*x+R.normal.x*S-a.x,f[m*3+1]=R.position.y+R.binormal.y*x+R.normal.y*S-a.y,f[m*3+2]=R.position.z+R.binormal.z*x+R.normal.z*S-a.z}o.posAttr.needsUpdate=!0,o.material.opacity=(1-p)*.92,o.line.visible=h>p+.01}if(this.activeVariants.size>0)for(const o of this.activeVariants){const c=this.templates.get(o);if(!c||!c.ctx)continue;const h=e+c.phaseOffset;(h-c.lastUpdateTime>=.0625||e<c.lastUpdateTime)&&(c.lastUpdateTime=h,c.drawBody(c.ctx,c.canvasW,c.canvasH,c.bodyTop,e),c.texture.needsUpdate=!0)}}dispose(){this.sharedQuadGeom.dispose(),this.sharedRectGeom.dispose();for(const t of this.pool)t.material.dispose();for(const t of this.zoomPool)t.material.dispose();for(const t of this.tetherPool)t.line.geometry.dispose(),t.material.dispose();for(const t of this.templates.values())t.texture.dispose();this.templates.clear()}}const No=260;function gm(){const i=new qn(1.35,.95);return i.rotateX(-Math.PI/2),i}function _m(){return new ve({vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      void main() {
        float d = dot(vUv, vUv);
        float a = exp(-d * 3.0) * 0.22;
        if (a <= 0.004) discard;
        gl_FragColor = vec4(mix(vec3(1.0), vec3(0.16, 0.20, 0.30), a), 1.0);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:un})}class vm{constructor(){N(this,"root",new tn);N(this,"buttonAssets",new Map);N(this,"shadowGeom");N(this,"shadowMat");N(this,"buttons",[]);N(this,"nextSpawnS",28);N(this,"spawnCounter",0);N(this,"particleMesh");N(this,"particles",[]);N(this,"windowPopups");N(this,"score",0);N(this,"clicked",0);N(this,"combo",0);N(this,"comboTimer",0);N(this,"tmpFrame",Ge());N(this,"tmpNegTan",new O);N(this,"tmpBasis",new te);N(this,"tmpQuat",new Ne);N(this,"tmpEuler",new Oe(0,0,0,"YXZ"));N(this,"tmpExtraQuat",new Ne);N(this,"tmpPos",new O);N(this,"tmpScale",new O);N(this,"tmpMat",new te);N(this,"zeroMat",new te().makeScale(0,0,0));this.shadowGeom=gm(),this.shadowMat=_m();for(const n of pr)this.buttonAssets.set(n.id,om(n));const t=new Yn(.12,.12,.12),e=new Ze({color:16777215});this.particleMesh=new dh(t,e,No),this.particleMesh.frustumCulled=!1,this.particleMesh.instanceMatrix.setUsage(_a);for(let n=0;n<No;n++)this.particleMesh.setMatrixAt(n,this.zeroMat),this.particleMesh.setColorAt(n,new Ft(16777215)),this.particles.push({active:!1,s:0,x:0,y:0,vs:0,vx:0,vy:0,rx:0,ry:0,rz:0,vrx:0,vry:0,vrz:0,age:0,maxAge:.6,baseScale:1,color:new Ft(16777215)});this.particleMesh.instanceMatrix.needsUpdate=!0,this.particleMesh.instanceColor&&(this.particleMesh.instanceColor.needsUpdate=!0),this.root.add(this.particleMesh),this.windowPopups=new mm,this.root.add(this.windowPopups.root)}getStats(){let t=0;for(let e=0;e<this.buttons.length;e++)this.buttons[e].active&&t++;return{score:this.score,cleared:this.clicked,combo:this.combo,activeObstacles:t}}reset(t){for(const e of this.buttons)e.active&&(e.active=!1,e.mesh.visible=!1,e.shadow.visible=!1);for(let e=0;e<this.particles.length;e++)this.particles[e].active=!1,this.particleMesh.setMatrixAt(e,this.zeroMat);this.particleMesh.instanceMatrix.needsUpdate=!0,this.windowPopups.reset(),this.nextSpawnS=t+26,this.spawnCounter=0,this.score=0,this.clicked=0,this.combo=0,this.comboTimer=0}spawnButton(t,e,n,s){const r=this.buttonAssets.get(n.id);if(!r)return;for(const o of this.buttons)if(!o.active){o.active=!0,o.spec=n,o.s=t,o.x=e,o.phase=s,o.mesh.geometry=r.geometry,o.mesh.material=r.materials,o.mesh.visible=!0,o.shadow.visible=!0;return}const a=new he(r.geometry,r.materials);a.frustumCulled=!1;const l=new he(this.shadowGeom,this.shadowMat);l.frustumCulled=!1,this.root.add(a),this.root.add(l),this.buttons.push({active:!0,spec:n,s:t,x:e,phase:s,mesh:a,shadow:l})}spawnShatter(t,e,n,s){let a=0;for(let l=0;l<this.particles.length&&a<18;l++){const o=this.particles[l];if(o.active)continue;const c=a/18*Math.PI*2+Math.random()*.6,h=3.2+Math.random()*6.2;o.active=!0,o.s=t+(Math.random()-.5)*.4,o.x=e+(Math.random()-.5)*.9,o.y=n+.15+Math.random()*.7,o.vs=3+Math.random()*9,o.vx=Math.cos(c)*h,o.vy=2.8+Math.random()*6.2,o.rx=Math.random()*6.28,o.ry=Math.random()*6.28,o.rz=Math.random()*6.28,o.vrx=(Math.random()-.5)*14,o.vry=(Math.random()-.5)*14,o.vrz=(Math.random()-.5)*14,o.age=0,o.maxAge=.45+Math.random()*.35,o.baseScale=.75+Math.random()*.85,o.color.setHex(s[a%s.length]),this.particleMesh.setColorAt(l,o.color),a++}this.particleMesh.instanceColor&&(this.particleMesh.instanceColor.needsUpdate=!0)}ensureSpawns(t,e){if(e.obstacleDensity<=.01){this.nextSpawnS=Math.max(this.nextSpawnS,t+28);return}const n=t+Math.max(e.farFadeEnd-8,95),s=Math.max(1.2,e.trackWidth*.5-1.2);for(this.nextSpawnS<t+18&&(this.nextSpawnS=t+22);this.nextSpawnS<n;){const r=Pi(qi(e.seed,this.spawnCounter++,5511)),a=r.range(10.5,18.5)/Math.max(.25,e.obstacleDensity),o=r.next()<.74?1:2,c=r.pick(pr),h=r.range(-s,s);if(this.spawnButton(this.nextSpawnS,h,c,r.range(0,Math.PI*2)),o===2){const p=this.nextSpawnS+r.range(0,3),f=r.chance(.45)?c:r.pick(pr),m=h>0?-1:1,_=kt.clamp(h+m*r.range(2.6,4.8),-s,s);this.spawnButton(p,_,f,r.range(0,Math.PI*2))}this.nextSpawnS+=a}}update(t,e,n,s,r,a,l,o,c,h,p){const f=l.trackHeight*.5+.24;this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=0)),this.ensureSpawns(n,l);for(let _=0;_<this.buttons.length;_++){const g=this.buttons[_];if(!g.active)continue;if(g.s<n-4){g.active=!1,g.mesh.visible=!1,g.shadow.visible=!1;continue}if(a<1.25&&Math.abs(g.s-s)<1.05&&Math.abs(g.x-r)<g.spec.hitHalfWidth+.58){g.active=!1,g.mesh.visible=!1,g.shadow.visible=!1,this.spawnShatter(g.s,g.x,f,g.spec.shatterColors),this.windowPopups.spawnForKill(g.s,g.x,f+g.spec.height*.5,g.spec.width,g.spec.height,g.spec.id,g.spec.accentHex,l,h),this.clicked++,this.combo++,this.comboTimer=3.8,this.score+=g.spec.points*Math.min(5,Math.max(1,this.combo)),p();continue}const u=o.sampleFrame(g.s,this.tmpFrame),d=g.s-n,T=1-kt.smoothstep(d,l.farFadeStart*.82,l.farFadeEnd*.96),x=kt.smoothstep(d,.5,2.4),S=Math.max(.001,T*x),R=Math.sin(e*2.8+g.phase)*.05,b=f+.06+R,A=u.position.x-c.x,D=u.position.y-c.y,E=u.position.z-c.z;g.mesh.position.set(A+u.binormal.x*g.x+u.normal.x*b,D+u.binormal.y*g.x+u.normal.y*b,E+u.binormal.z*g.x+u.normal.z*b),this.tmpNegTan.copy(u.tangent).negate(),this.tmpBasis.makeBasis(u.binormal,u.normal,this.tmpNegTan),this.tmpQuat.setFromRotationMatrix(this.tmpBasis);const M=Math.sin(e*2.1+g.phase)*.06,P=Math.cos(e*1.6+g.phase)*.12;this.tmpEuler.set(0,P,M,"YXZ"),this.tmpExtraQuat.setFromEuler(this.tmpEuler),g.mesh.quaternion.copy(this.tmpQuat).multiply(this.tmpExtraQuat),g.mesh.scale.setScalar(S),g.shadow.position.set(A+u.binormal.x*g.x+u.normal.x*f,D+u.binormal.y*g.x+u.normal.y*f,E+u.binormal.z*g.x+u.normal.z*f),g.shadow.quaternion.copy(this.tmpQuat),g.shadow.scale.set(S*(g.spec.width/1.4),1,S*.85)}let m=!1;for(let _=0;_<this.particles.length;_++){const g=this.particles[_];if(!g.active)continue;if(g.age+=t,g.age>=g.maxAge){g.active=!1,this.particleMesh.setMatrixAt(_,this.zeroMat),m=!0;continue}g.vy-=18*t,g.s+=g.vs*t,g.x+=g.vx*t,g.y+=g.vy*t,g.y<f+.05&&(g.y=f+.05,g.vy=Math.abs(g.vy)*.45),g.rx+=g.vrx*t,g.ry+=g.vry*t,g.rz+=g.vrz*t;const u=o.sampleFrame(g.s,this.tmpFrame);this.tmpPos.set(u.position.x+u.binormal.x*g.x+u.normal.x*g.y-c.x,u.position.y+u.binormal.y*g.x+u.normal.y*g.y-c.y,u.position.z+u.binormal.z*g.x+u.normal.z*g.y-c.z),this.tmpEuler.set(g.rx,g.ry,g.rz,"YXZ"),this.tmpQuat.setFromEuler(this.tmpEuler);const d=g.age/g.maxAge,T=g.baseScale*(1-d*d);this.tmpScale.setScalar(Math.max(.01,T)),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.particleMesh.setMatrixAt(_,this.tmpMat),m=!0}m&&(this.particleMesh.instanceMatrix.needsUpdate=!0),this.windowPopups.update(t,e,n,l,o,c)}dispose(){this.windowPopups.dispose();for(const t of this.buttonAssets.values()){t.geometry.dispose();for(const e of t.materials)e instanceof Ze&&e.map&&e.map.dispose(),e.dispose()}this.buttonAssets.clear(),this.shadowGeom.dispose(),this.shadowMat.dispose(),this.particleMesh.geometry.dispose(),this.particleMesh.material.dispose()}}const ya=["#...........","##..........","#W#.........","#WW#........","#WWW#.......","#WWWW#......","#WWWWW#.....","#WWWWWW#....","#WWWWWWW#...","#WWWWWWWW#..","#WWWWWWWWW#.","#WWWWWW#####","#WWW#WW#....","#WW#.#WW#...","#W#..#WW#...","##....#WW#..",".......##..."],aa=ya[0].length,oa=ya.length,Sn=216;function xm(){const t=document.createElement("canvas");t.width=aa*2,t.height=oa*2;const e=t.getContext("2d");if(e){e.clearRect(0,0,t.width,t.height);for(let s=0;s<oa;s++)for(let r=0;r<aa;r++){const a=ya[s][r];a!=="."&&(e.fillStyle=a==="#"?"#0c0e14":"#ffffff",e.fillRect(r*2,s*2,2,2))}}const n=new Ma(t);return n.magFilter=Ce,n.minFilter=Ce,n.generateMipmaps=!1,n.colorSpace=ye,n.needsUpdate=!0,n}const Mm=`
  attribute vec2 aCorner;
  attribute vec2 aUv;
  attribute float aShade;

  uniform vec2 uResolution;
  uniform float uSpritePxH;

  varying vec2 vUv;
  varying float vShade;

  void main() {
    vUv = aUv;
    vShade = aShade;

    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;

    // Every mouse cursor sprite renders at the exact same crisp screen-space pixel size
    float pxH = uSpritePxH;
    float pxW = pxH * (${aa}.0 / ${oa}.0);

    vec2 ndcOffset = vec2(
      aCorner.x * pxW * (2.0 / max(1.0, uResolution.x)),
      aCorner.y * pxH * (2.0 / max(1.0, uResolution.y))
    );
    clipPos.xy += ndcOffset * clipPos.w;
    gl_Position = clipPos;
  }
`,Sm=`
  uniform sampler2D uCursorTex;

  varying vec2 vUv;
  varying float vShade;

  void main() {
    vec4 tex = texture2D(uCursorTex, vUv);
    if (tex.a < 0.5) discard;

    vec3 col = tex.rgb * mix(1.0, vShade, step(0.5, tex.r));
    gl_FragColor = vec4(col, 1.0);
  }
`;function ym(){const i=Pi(303811),t=[],e=114;for(let r=0;r<e;r++){const a=(r+i.range(.1,.9))/e,l=-1.05+a*1.63,o=Math.sin(Math.pow(a,.72)*Math.PI),c=.04+o*.24,h=.05+o*.36,p=r*2.3999632+i.range(-.35,.35),f=i.range(.84,1);t.push({bx:Math.cos(p)*c*f,by:.76+Math.sin(p)*h*f,bz:l,finKind:0,jitterAmp:.008,jitterPhase:i.range(0,Math.PI*2),jitterFreq:i.range(3.5,7),shade:(.9+.1*Math.sin(p))*i.range(.94,1)})}const n=44;for(let r=0;r<n;r++){const a=(r+i.range(.1,.9))/n,l=r%2===0?1:-1,o=.07+a*.44,c=.76+l*i.range(o*.25,o),h=.56+a*.64+(1-Math.abs(c-.76)/.52)*-.14*a;t.push({bx:i.range(-.025,.025),by:c,bz:h,finKind:0,jitterAmp:.01,jitterPhase:i.range(0,Math.PI*2),jitterFreq:i.range(4.5,8),shade:.95})}const s=22;for(let r=0;r<s;r++){const a=(r+i.range(.1,.9))/s,l=-.45+a*.75,o=Math.sin(a*Math.PI)*.3,c=.76+.33+i.range(.02,Math.max(.04,o));t.push({bx:i.range(-.02,.02),by:c,bz:l,finKind:0,jitterAmp:.008,jitterPhase:i.range(0,Math.PI*2),jitterFreq:i.range(4,7.5),shade:.98})}for(const r of[-1,1])for(let a=0;a<18;a++){const l=(a+i.range(.1,.9))/18,o=.2+l*.48,c=-.44+l*.44+i.range(-.08,.08),h=.64-l*.14+i.range(-.04,.04);t.push({bx:r*o,by:h,bz:c,finKind:r<0?1:2,jitterAmp:.009,jitterPhase:i.range(0,Math.PI*2),jitterFreq:i.range(4,7.5),shade:.93})}return t.slice(0,Sn)}class Em{constructor(){N(this,"mesh");N(this,"fishPts");N(this,"posArray");N(this,"posAttr");N(this,"texture");N(this,"material");N(this,"resolutionUniform");N(this,"spritePxHUniform");N(this,"swimPhase",0);N(this,"swarmTime",0);this.fishPts=ym(),this.posArray=new Float32Array(Sn*4*3);const t=new Float32Array(Sn*4),e=new Float32Array(Sn*4*2),n=new Float32Array(Sn*4*2),s=new Uint16Array(Sn*6),r=[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]];for(let c=0;c<Sn;c++){const h=this.fishPts[c],p=c*4;for(let m=0;m<4;m++){const[_,g,u,d]=r[m],T=p+m;e[T*2]=_,e[T*2+1]=g,n[T*2]=u,n[T*2+1]=d,t[T]=h.shade}const f=c*6;s[f+0]=p+0,s[f+1]=p+1,s[f+2]=p+2,s[f+3]=p+0,s[f+4]=p+2,s[f+5]=p+3}const a=new be;this.posAttr=new _e(this.posArray,3),this.posAttr.setUsage(_a),a.setAttribute("position",this.posAttr),a.setAttribute("aCorner",new _e(e,2)),a.setAttribute("aUv",new _e(n,2)),a.setAttribute("aShade",new _e(t,1)),a.setIndex(new _e(s,1)),this.texture=xm();const l=window.innerWidth||1280,o=window.innerHeight||720;this.resolutionUniform={value:new ie(l,o)},this.spritePxHUniform={value:this.computeSpritePxH(l,o)},this.material=new ve({uniforms:{uCursorTex:{value:this.texture},uResolution:this.resolutionUniform,uSpritePxH:this.spritePxHUniform},vertexShader:Mm,fragmentShader:Sm,transparent:!1,depthWrite:!0,depthTest:!0,side:Ee}),this.mesh=new he(a,this.material),this.mesh.frustumCulled=!1,this.updatePose(0,{strideSpeed:10,jumpY:0,jumpVelY:0,normVelX:0,clickPulse:0})}computeSpritePxH(t,e){const n=Math.min(t,e);return kt.clamp(Math.round(n*.03),12,19)}setViewportSize(t,e){const n=Math.max(1,t),s=Math.max(1,e);this.resolutionUniform.value.set(n,s),this.spritePxHUniform.value=this.computeSpritePxH(n,s)}updatePose(t,e){this.swarmTime+=t;const n=1+Math.abs(e.normVelX)*.45+e.clickPulse*.5;this.swimPhase+=t*e.strideSpeed*.88*n;const s=this.swarmTime,r=this.swimPhase,a=Math.sin(s*2.8)*.08+e.clickPulse*.14,l=-e.normVelX*.24,o=this.fishPts,c=this.posArray;for(let h=0;h<Sn;h++){const p=o[h],f=Math.max(0,(p.bz+1.05)/2.27),m=.03+f*f*.34,_=Math.sin(r-p.bz*3.1)*m+l*f*f;let g=p.bx+_,u=p.by+a,d=p.bz;if(p.finKind!==0){const A=p.finKind===1?-1:1,D=Math.sin(r*1.1+(A>0?.5:0))*.14;u+=D*Math.abs(p.bx),d+=Math.cos(r*1.1)*.08*Math.abs(p.bx)}const T=s*p.jitterFreq+p.jitterPhase,x=g+Math.sin(T)*p.jitterAmp,S=u+Math.cos(T*1.15)*p.jitterAmp,R=d+Math.sin(T*.85)*p.jitterAmp,b=h*12;c[b+0]=x,c[b+1]=S,c[b+2]=R,c[b+3]=x,c[b+4]=S,c[b+5]=R,c[b+6]=x,c[b+7]=S,c[b+8]=R,c[b+9]=x,c[b+10]=S,c[b+11]=R}this.posAttr.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.texture.dispose()}}function Tm(){const i=new qn(1.15,1.55);i.rotateX(-Math.PI/2);const t={value:.22},e=new ve({uniforms:{uOpacity:t},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float d = dot(vUv, vUv);
        float a = exp(-d * 3.0) * uOpacity;
        if (a <= 0.004) discard;
        vec3 col = mix(vec3(1.0), vec3(0.14, 0.17, 0.26), a);
        gl_FragColor = vec4(col, 1.0);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:un}),n=new he(i,e);return n.frustumCulled=!1,{mesh:n,opacityUniform:t}}class bm{constructor(){N(this,"root");N(this,"runner");N(this,"runnerHolder");N(this,"shadowMesh");N(this,"shadowOpacity");N(this,"x",0);N(this,"velX",0);N(this,"swayRoll",0);N(this,"swayRollVel",0);N(this,"swayYaw",0);N(this,"swayYawVel",0);N(this,"swayPitch",0);N(this,"clickPulse",0);N(this,"jumpY",0);N(this,"jumpVelY",0);N(this,"jumpBufferTimer",0);N(this,"landingDip",0);N(this,"viewportW",window.innerWidth||1280);N(this,"viewportH",window.innerHeight||720);N(this,"leadDistance",5.2);N(this,"keys",{left:!1,right:!1});N(this,"activeTouchId",null);N(this,"touchStartX",0);N(this,"touchStartY",0);N(this,"touchLastX",0);N(this,"touchLastY",0);N(this,"touchDragged",!1);N(this,"touchHoldSteer",0);N(this,"touchDragTargetX",null);N(this,"touchSwipedUp",!1);N(this,"shipFrame",Ge());N(this,"tmpNegTangent",new O);N(this,"tmpBasis",new te);N(this,"tmpTrackQuat",new Ne);N(this,"tmpSwayQuat",new Ne);N(this,"tmpEuler",new Oe(0,0,0,"YXZ"));N(this,"handleTouchStart",t=>{if(t.changedTouches.length===0||(t.preventDefault(),t.touches.length>=2&&(this.jumpBufferTimer=.16),this.activeTouchId!==null))return;const e=t.changedTouches[0];this.activeTouchId=e.identifier,this.touchStartX=e.clientX,this.touchStartY=e.clientY,this.touchLastX=e.clientX,this.touchLastY=e.clientY,this.touchDragged=!1,this.touchSwipedUp=!1,this.touchDragTargetX=null;const n=e.clientX/Math.max(1,this.viewportW);n<.42?this.touchHoldSteer=-1:n>.58?this.touchHoldSteer=1:this.touchHoldSteer=0});N(this,"handleTouchMove",t=>{if(this.activeTouchId===null)return;t.preventDefault();let e=null;for(let a=0;a<t.changedTouches.length;a++)if(t.changedTouches[a].identifier===this.activeTouchId){e=t.changedTouches[a];break}if(!e)return;const n=e.clientX-this.touchLastX;e.clientY-this.touchLastY;const s=e.clientX-this.touchStartX,r=e.clientY-this.touchStartY;if(this.touchLastX=e.clientX,this.touchLastY=e.clientY,!this.touchSwipedUp&&r<-36&&Math.abs(r)>Math.abs(s)*1.15&&(this.touchSwipedUp=!0,this.jumpBufferTimer=.16),!this.touchDragged&&Math.abs(s)>=8&&(this.touchDragged=!0,this.touchHoldSteer=0,this.touchDragTargetX=this.x),this.touchDragged&&this.touchDragTargetX!==null){const a=11.5/Math.max(240,this.viewportW*.68);this.touchDragTargetX+=n*a}});N(this,"handleTouchEnd",t=>{if(this.activeTouchId!==null){for(let e=0;e<t.changedTouches.length;e++)if(t.changedTouches[e].identifier===this.activeTouchId){this.activeTouchId=null,this.touchDragged=!1,this.touchHoldSteer=0,this.touchDragTargetX=null,this.touchSwipedUp=!1;break}}});N(this,"handleKeyDown",t=>{const e=t.target;if(!(e&&(e.tagName==="INPUT"||e.tagName==="SELECT")))switch(t.code){case"ArrowLeft":case"KeyA":this.keys.left=!0,t.preventDefault();break;case"ArrowRight":case"KeyD":this.keys.right=!0,t.preventDefault();break;case"ArrowUp":case"KeyW":case"Space":case"ShiftLeft":case"ShiftRight":t.repeat||(this.jumpBufferTimer=.16),t.preventDefault();break}});N(this,"handleKeyUp",t=>{switch(t.code){case"ArrowLeft":case"KeyA":this.keys.left=!1;break;case"ArrowRight":case"KeyD":this.keys.right=!1;break}});N(this,"handleBlur",()=>{this.keys.left=!1,this.keys.right=!1,this.activeTouchId=null,this.touchDragged=!1,this.touchHoldSteer=0,this.touchDragTargetX=null});this.root=new tn,this.runner=new Em,this.runnerHolder=new tn,this.runnerHolder.add(this.runner.mesh);const t=Tm();this.shadowMesh=t.mesh,this.shadowOpacity=t.opacityUniform,this.root.add(this.runnerHolder),this.root.add(this.shadowMesh),this.bindInput()}setViewportSize(t,e){this.viewportW=Math.max(1,t),this.viewportH=Math.max(1,e),this.runner.setViewportSize(this.viewportW,this.viewportH);const n=this.viewportW/this.viewportH,s=kt.clamp((1-n)/.55,0,1);this.leadDistance=5.2+s*2.2}getState(){return{x:this.x,velX:this.velX,jumpY:this.jumpY,swayRoll:this.swayRoll}}reset(){this.x=0,this.velX=0,this.swayRoll=0,this.swayRollVel=0,this.swayYaw=0,this.swayYawVel=0,this.swayPitch=0,this.clickPulse=0,this.jumpY=0,this.jumpVelY=0,this.jumpBufferTimer=0,this.landingDip=0,this.touchDragTargetX=null,this.touchHoldSteer=0,this.activeTouchId=null}applyClickPulse(){this.clickPulse=1,this.swayPitch+=.14}update(t,e,n,s,r){const a=(this.keys.right?1:0)-(this.keys.left?1:0),l=Math.max(1,n.trackWidth*.5-.8),o=Math.max(9.5,n.trackWidth*1.4);let c=a;if(this.touchDragTargetX!==null&&a===0){this.touchDragTargetX=kt.clamp(this.touchDragTargetX,-l,l);const D=this.touchDragTargetX,E=this.x,M=1-Math.exp(-18*t);this.x+=(D-this.x)*M;const P=t>1e-4?(this.x-E)/t:0;this.velX+=(kt.clamp(P,-o*1.3,o*1.3)-this.velX)*Math.min(1,t*16),c=kt.clamp(this.velX/o,-1,1)}else{const D=a!==0?a:this.touchHoldSteer;c=D;const E=o*4.4;if(D!==0){const M=Math.sign(this.velX)!==0&&Math.sign(this.velX)!==D;this.velX+=D*E*(M?1.85:1)*t,this.velX=kt.clamp(this.velX,-o,o)}else this.velX*=Math.exp(-10.5*t),Math.abs(this.velX)<.01&&(this.velX=0);this.x+=this.velX*t}this.x<-l?(this.x=-l,this.velX<0&&(this.swayRollVel-=this.velX*.35,this.velX=0)):this.x>l&&(this.x=l,this.velX>0&&(this.swayRollVel-=this.velX*.35,this.velX=0));const h=e+this.leadDistance;this.jumpBufferTimer>0&&(this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t)),this.jumpBufferTimer>0&&this.jumpY<=.001&&(this.jumpVelY=14.5,this.jumpY=.02,this.jumpBufferTimer=0,this.swayPitch=.28),(this.jumpY>.001||this.jumpVelY>0)&&(this.jumpVelY-=34.5*t,this.jumpY+=this.jumpVelY*t,this.jumpY<=0&&(this.jumpY=0,this.jumpVelY=0,this.landingDip=.16,this.swayPitch=-.14)),this.landingDip>.001&&(this.landingDip*=Math.exp(-12*t)),this.clickPulse>.001&&(this.clickPulse*=Math.exp(-12*t));const p=kt.clamp(this.velX/o,-1.2,1.2),f=kt.clamp(-p*.48-c*.12,-.62,.62);this.swayRollVel+=((f-this.swayRoll)*76-this.swayRollVel*9.8)*t,this.swayRoll+=this.swayRollVel*t;const m=kt.clamp(-p*.26-c*.08,-.36,.36);this.swayYawVel+=((m-this.swayYaw)*72-this.swayYawVel*10.2)*t,this.swayYaw+=this.swayYawVel*t;let _=-Math.abs(p)*.02;this.jumpY>.02&&(_=kt.clamp(this.jumpVelY*.024,-.24,.3)),this.swayPitch+=(_-this.swayPitch)*Math.min(1,t*10);const g=n.paused?0:Math.max(4.5,n.scrollSpeed*.62);this.runner.updatePose(t,{strideSpeed:g,jumpY:this.jumpY,jumpVelY:this.jumpVelY,normVelX:p,clickPulse:this.clickPulse});const u=s.sampleFrame(h,this.shipFrame),d=n.trackHeight*.5+.24,T=d+.06-this.landingDip+this.jumpY,x=u.position.x-r.x,S=u.position.y-r.y,R=u.position.z-r.z;this.runnerHolder.position.set(x+u.binormal.x*this.x+u.normal.x*T,S+u.binormal.y*this.x+u.normal.y*T,R+u.binormal.z*this.x+u.normal.z*T),this.tmpNegTangent.copy(u.tangent).negate(),this.tmpBasis.makeBasis(u.binormal,u.normal,this.tmpNegTangent),this.tmpTrackQuat.setFromRotationMatrix(this.tmpBasis),this.tmpEuler.set(this.swayPitch,this.swayYaw,this.swayRoll,"YXZ"),this.tmpSwayQuat.setFromEuler(this.tmpEuler),this.runnerHolder.quaternion.copy(this.tmpTrackQuat).multiply(this.tmpSwayQuat),this.shadowMesh.visible=!0,this.shadowMesh.position.set(x+u.binormal.x*this.x+u.normal.x*d,S+u.binormal.y*this.x+u.normal.y*d,R+u.binormal.z*this.x+u.normal.z*d),this.shadowMesh.quaternion.copy(this.tmpTrackQuat);const b=Math.max(.26,1-this.jumpY*.22);this.shadowOpacity.value=.22*b;const A=.5+.5*b;this.shadowMesh.scale.set(A,1,A)}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("touchstart",this.handleTouchStart),window.removeEventListener("touchmove",this.handleTouchMove),window.removeEventListener("touchend",this.handleTouchEnd),window.removeEventListener("touchcancel",this.handleTouchEnd),this.runner.dispose(),this.shadowMesh.geometry.dispose(),this.shadowMesh.material.dispose()}bindInput(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),window.addEventListener("touchstart",this.handleTouchStart,{passive:!1}),window.addEventListener("touchmove",this.handleTouchMove,{passive:!1}),window.addEventListener("touchend",this.handleTouchEnd,{passive:!1}),window.addEventListener("touchcancel",this.handleTouchEnd,{passive:!1})}}const wm=`
  attribute vec2 aRibbonUv;
  attribute vec3 aWaveDir;
  attribute float aColorIndex;
  // x = lineCount, y = waveFreq, z = phase, w = rippleAmp
  attribute vec4 aWispParams;
  attribute float aTrackS;

  uniform float uTime;
  uniform float uAnimSpeed;
  uniform float uWispWaveSpeed;
  uniform float uWispBillowAmp;
  uniform vec3 uColorC;
  uniform vec3 uColorM;
  uniform vec3 uColorY;
  uniform vec3 uColorK;

  varying vec2 vUv;
  varying vec3 vColor;
  varying vec4 vParams;
  varying float vTrackS;

  void main() {
    vUv = aRibbonUv;
    vParams = aWispParams;
    vTrackS = aTrackS;
    vColor = aColorIndex < 0.5
      ? uColorC
      : (aColorIndex < 1.5 ? uColorM : (aColorIndex < 2.5 ? uColorY : uColorK));

    // Smooth 3D travelling wave undulation along the entire long CMYK ribbon
    float t = uTime * max(0.0, uAnimSpeed) * max(0.0, uWispWaveSpeed);
    float endPinch = sin(aRibbonUv.x * 3.14159265);
    float wave3d =
      (sin(aRibbonUv.x * aWispParams.y * 0.72 - t * 2.5 + aWispParams.z) * 0.85 +
        cos(aRibbonUv.x * aWispParams.y * 1.25 + t * 1.7 - aWispParams.z) * 0.35) *
      endPinch *
      uWispBillowAmp;

    vec3 displaced = position + aWaveDir * wave3d;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`,Am=`
  uniform float uTime;
  uniform float uAnimSpeed;
  uniform float uWispWaveSpeed;
  uniform float uWispStrandAmp;
  uniform float uScrollS;
  uniform float uWispOpacity;
  uniform float uFarFadeStart;
  uniform float uFarFadeEnd;

  varying vec2 vUv;
  varying vec3 vColor;
  varying vec4 vParams;
  varying float vTrackS;

  void main() {
    float relS = vTrackS - uScrollS;
    float nearF = smoothstep(3.5, 16.0, relS);
    float farF = 1.0 - smoothstep(uFarFadeStart * 0.72, uFarFadeEnd * 0.94, relS);
    float fade = nearF * farF * uWispOpacity;
    if (fade <= 0.004) discard;

    float u = vUv.x;
    float v = vUv.y;

    float endFade = smoothstep(0.0, 0.16, u) * smoothstep(1.0, 0.84, u);
    if (endFade <= 0.004) discard;

    float lineCount = vParams.x;
    float waveFreq = vParams.y;
    float phase = vParams.z;
    float rippleAmp = vParams.w;

    float tFlow = uTime * max(0.0, uAnimSpeed) * max(0.0, uWispWaveSpeed) * 2.35;
    float amp = max(0.0, uWispStrandAmp);
    float wave =
      (0.26 * sin(u * waveFreq + phase - tFlow) +
        0.13 * sin(u * waveFreq * 1.85 - phase * 1.3 + tFlow * 0.78)) *
      amp;
    float spread = 0.62 + 0.28 * sin(u * 7.5 - tFlow * 0.85 + phase * 0.7) * min(1.3, amp);

    float vLocal = (v - wave) / max(0.28, spread);
    float contain = smoothstep(0.98, 0.80, abs(vLocal));
    if (contain <= 0.004) discard;

    float band = (vLocal * 0.52 + 0.5) * lineCount;
    float strandIdx = floor(band);
    float strandRipple =
      rippleAmp * 1.65 * amp * sin(u * waveFreq * 1.4 + strandIdx * 1.35 - tFlow * 1.45 + phase);
    float coord = band + strandRipple;

    float dist = abs(fract(coord) - 0.5);
    float fw = max(fwidth(coord), 0.012);
    float halfThickness = max(0.058, fw * 0.88);
    float lineMask = 1.0 - smoothstep(halfThickness - fw * 0.7, halfThickness + fw * 0.7, dist);

    float flowPulse = 0.72 + 0.28 * sin(u * 11.0 - tFlow * 1.6 + strandIdx * 0.7 + phase);
    float strandWeight = (0.65 + 0.35 * (1.0 - abs(vLocal))) * flowPulse;

    float alpha = clamp(lineMask * contain * endFade * strandWeight * fade, 0.0, 1.0);
    if (alpha <= 0.005) discard;

    gl_FragColor = vec4(mix(vec3(1.0), vColor, alpha), 1.0);
  }
`;function Rm(i){const t=Wn[i.palette];return{uTime:{value:0},uAnimSpeed:{value:i.animSpeed},uWispWaveSpeed:{value:i.wispWaveSpeed},uWispBillowAmp:{value:i.wispBillowAmp},uWispStrandAmp:{value:i.wispStrandAmp},uScrollS:{value:0},uWispOpacity:{value:i.wispOpacity},uFarFadeStart:{value:i.farFadeStart},uFarFadeEnd:{value:i.farFadeEnd},uColorC:{value:new Ft(...t.cyan)},uColorM:{value:new Ft(...t.magenta)},uColorY:{value:new Ft(...t.yellow)},uColorK:{value:new Ft(.16,.19,.25)}}}function Cm(i,t){const e=Wn[t.palette];i.uAnimSpeed.value=t.animSpeed,i.uWispWaveSpeed.value=t.wispWaveSpeed,i.uWispBillowAmp.value=t.wispBillowAmp,i.uWispStrandAmp.value=t.wispStrandAmp,i.uWispOpacity.value=t.wispOpacity,i.uFarFadeStart.value=t.farFadeStart,i.uFarFadeEnd.value=t.farFadeEnd,i.uColorC.value.setRGB(...e.cyan),i.uColorM.value.setRGB(...e.magenta),i.uColorY.value.setRGB(...e.yellow)}function Pm(i){return new ve({uniforms:i,vertexShader:wm,fragmentShader:Am,transparent:!0,depthWrite:!1,depthTest:!0,side:Ee,blending:un})}function Dm(i,t,e,n,s,r){const a=Pi(qi(n.seed,i,919)),l=n.trackWidth*.5,o=n.trackHeight*.5,c=l+4.4,h=o+3.6,p=5,f=[],m=[],_=[],g=[],u=[],d=[],T=[],x=Ge();for(let R=0;R<p;R++){const b=a.range(34,52),A=a.range(t,e-2);let D=0,E=0;a.next()<.76?(D=(a.chance(.5)?1:-1)*a.range(c+1,c+24),E=a.range(-6.5,13)):(D=a.range(-24,24),E=a.range(h+3,h+15));const P=a.range(-5,5),B=a.range(-3.2,3.2),z=a.range(1.2,2.6),q=a.range(0,Math.PI*2),Z=a.range(-Math.PI,Math.PI),Y=a.range(-1.1,1.1),tt=a.range(1.5,3.2),W=a.next(),ot=W<.27?0:W<.54?1:W<.78?2:3,ht=a.int(4,7),xt=a.range(7,15),Dt=a.range(0,Math.PI*2),zt=a.range(.08,.22),L=Math.max(14,Math.round(b/2.6)),X=f.length/3;for(let j=0;j<=L;j++){const H=j/L,$=A+b*H;s.sampleFrame($,x);const ct=Math.sin(H*Math.PI*z+q),it=D+P*ct*.5,wt=E+B*Math.cos(H*Math.PI*z*.8+q)*.5,At=Math.abs(wt)<h&&Math.abs(it)<c?(it>=0?1:-1)*c:it,Rt=Z+Y*H,C=Math.cos(Rt),Lt=Math.sin(Rt),lt=x.binormal.x*C+x.normal.x*Lt,pt=x.binormal.y*C+x.normal.y*Lt,st=x.binormal.z*C+x.normal.z*Lt,It=-x.binormal.x*Lt+x.normal.x*C,vt=-x.binormal.y*Lt+x.normal.y*C,w=-x.binormal.z*Lt+x.normal.z*C,v=lt*tt,k=pt*tt,Q=st*tt,nt=x.position.x+x.binormal.x*At+x.normal.x*wt-r.x,J=x.position.y+x.binormal.y*At+x.normal.y*wt-r.y,bt=x.position.z+x.binormal.z*At+x.normal.z*wt-r.z;f.push(nt-v,J-k,bt-Q),m.push(H,-1),_.push(It,vt,w),g.push(ot),u.push(ht,xt,Dt,zt),d.push($),f.push(nt+v,J+k,bt+Q),m.push(H,1),_.push(It,vt,w),g.push(ot),u.push(ht,xt,Dt,zt),d.push($)}for(let j=0;j<L;j++){const H=X+j*2,$=H+2;T.push(H,H+1,$+1,H,$+1,$)}}const S=new be;return S.setAttribute("position",new Xt(f,3)),S.setAttribute("aRibbonUv",new Xt(m,2)),S.setAttribute("aWaveDir",new Xt(_,3)),S.setAttribute("aColorIndex",new Xt(g,1)),S.setAttribute("aWispParams",new Xt(u,4)),S.setAttribute("aTrackS",new Xt(d,1)),S.setIndex(T),S.computeBoundingSphere(),S}const Lm=`
  attribute vec2 aSheetUv;
  attribute vec2 aGridCount;
  attribute float aColorIndex;
  attribute float aTrackS;

  uniform vec3 uColorC;
  uniform vec3 uColorM;
  uniform vec3 uColorY;
  uniform vec3 uColorK;

  varying vec2 vSheetUv;
  varying vec2 vGridUv;
  varying vec3 vColor;
  varying float vTrackS;

  void main() {
    vSheetUv = aSheetUv;
    vGridUv = aSheetUv * aGridCount;
    vTrackS = aTrackS;
    vColor = aColorIndex < 0.5
      ? uColorC
      : (aColorIndex < 1.5 ? uColorM : (aColorIndex < 2.5 ? uColorY : uColorK));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Um=`
  uniform float uScrollS;
  uniform float uCrossGridOpacity;
  uniform float uFarFadeStart;
  uniform float uFarFadeEnd;

  varying vec2 vSheetUv;
  varying vec2 vGridUv;
  varying vec3 vColor;
  varying float vTrackS;

  void main() {
    float relS = vTrackS - uScrollS;
    float nearF = smoothstep(3.5, 15.0, relS);
    float farF = 1.0 - smoothstep(uFarFadeStart * 0.70, uFarFadeEnd * 0.94, relS);
    float fade = nearF * farF * uCrossGridOpacity;
    if (fade <= 0.004) discard;

    float vigX = smoothstep(0.0, 0.24, vSheetUv.x) * smoothstep(1.0, 0.76, vSheetUv.x);
    float vigY = smoothstep(0.0, 0.24, vSheetUv.y) * smoothstep(1.0, 0.76, vSheetUv.y);
    float vig = vigX * vigY;
    if (vig <= 0.004) discard;

    vec2 cell = fract(vGridUv) - 0.5;
    vec2 fw = max(fwidth(vGridUv), vec2(0.006));
    float aa = max(fw.x, fw.y);

    float armLen = 0.21;
    float halfStroke = max(0.014, aa * 0.72);

    float hBar =
      (1.0 - smoothstep(halfStroke - aa * 0.65, halfStroke + aa * 0.65, abs(cell.y))) *
      (1.0 - smoothstep(armLen - aa, armLen + aa, abs(cell.x)));
    float vBar =
      (1.0 - smoothstep(halfStroke - aa * 0.65, halfStroke + aa * 0.65, abs(cell.x))) *
      (1.0 - smoothstep(armLen - aa, armLen + aa, abs(cell.y)));

    float crossMask = max(hBar, vBar);
    if (crossMask <= 0.005) discard;

    float alpha = clamp(crossMask * vig * fade, 0.0, 1.0);
    if (alpha <= 0.005) discard;

    gl_FragColor = vec4(mix(vec3(1.0), vColor, alpha), 1.0);
  }
`;function Im(i){const t=Wn[i.palette];return{uScrollS:{value:0},uCrossGridOpacity:{value:i.crossGridOpacity},uFarFadeStart:{value:i.farFadeStart},uFarFadeEnd:{value:i.farFadeEnd},uColorC:{value:new Ft(...t.cyan)},uColorM:{value:new Ft(...t.magenta)},uColorY:{value:new Ft(...t.yellow)},uColorK:{value:new Ft(.18,.21,.28)}}}function Fm(i,t){const e=Wn[t.palette];i.uCrossGridOpacity.value=t.crossGridOpacity,i.uFarFadeStart.value=t.farFadeStart,i.uFarFadeEnd.value=t.farFadeEnd,i.uColorC.value.setRGB(...e.cyan),i.uColorM.value.setRGB(...e.magenta),i.uColorY.value.setRGB(...e.yellow)}function Nm(i){return new ve({uniforms:i,vertexShader:Lm,fragmentShader:Um,transparent:!0,depthWrite:!1,depthTest:!0,side:Ee,blending:un})}function Om(i,t,e,n,s,r){const a=Pi(qi(n.seed,i,1414)),l=n.trackWidth*.5,o=n.trackHeight*.5,c=l+4.8,h=o+3.8,p=5,f=[],m=[],_=[],g=[],u=[],d=[],T=Ge(),x=new O,S=new O,R=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]];for(let A=0;A<p;A++){const D=a.range(t+2,e-2);s.sampleFrame(D,T);const E=a.next();let M=0,P=0,B=0,z=0,q=!0;E<.48?(M=(a.chance(.5)?1:-1)*a.range(c+1.5,c+17),P=a.range(-3,9.5),B=a.range(16,26),z=a.range(9,15),x.copy(T.tangent),S.copy(T.normal),q=!0):E<.8?(a.chance(.65)?(M=(a.chance(.5)?1:-1)*a.range(c+4.5,c+16),P=a.range(-5,7.5)):(M=a.range(-16,16),P=a.chance(.7)?a.range(h+2.5,h+11):-a.range(h+1.8,h+8.5)),B=a.range(14,22),z=a.range(10,16),x.copy(T.tangent),S.copy(T.binormal),q=!0):(M=(a.chance(.5)?1:-1)*a.range(c+6,c+16),P=a.range(-1.5,9),B=a.range(9,14),z=a.range(9,14),x.copy(T.binormal),S.copy(T.normal),q=!1);const Z=a.range(1.65,2.35),Y=Math.max(4,Math.round(B/Z)),tt=Math.max(4,Math.round(z/Z)),W=a.next(),ot=W<.48?3:W<.68?0:W<.86?1:2,ht=T.position.x+T.binormal.x*M+T.normal.x*P-r.x,xt=T.position.y+T.binormal.y*M+T.normal.y*P-r.y,Dt=T.position.z+T.binormal.z*M+T.normal.z*P-r.z,zt=B*.5,L=z*.5,X=f.length/3;for(const[j,H,$,ct]of R)f.push(ht+x.x*(j*zt)+S.x*(H*L),xt+x.y*(j*zt)+S.y*(H*L),Dt+x.z*(j*zt)+S.z*(H*L)),m.push($,ct),_.push(Y,tt),g.push(ot),u.push(q?D+j*zt:D);d.push(X,X+1,X+2,X,X+2,X+3)}const b=new be;return b.setAttribute("position",new Xt(f,3)),b.setAttribute("aSheetUv",new Xt(m,2)),b.setAttribute("aGridCount",new Xt(_,2)),b.setAttribute("aColorIndex",new Xt(g,1)),b.setAttribute("aTrackS",new Xt(u,1)),b.setIndex(d),b.computeBoundingSphere(),b}const Bm=.42,zm=.24,km=`
  attribute float aTrackS;
  // Precomputed per-profile static shading terms: x = vertShade, y = cornerGlow, z = sideBoost
  attribute vec3 aShellInfo;

  uniform float uScrollS;
  uniform float uNearFadeEnd;
  uniform float uFarFadeStart;
  uniform float uFarFadeEnd;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vShellInfo;
  varying float vEnv;
  varying float vDistT;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vShellInfo = aShellInfo;

    float relS = aTrackS - uScrollS;
    float nearF = smoothstep(0.6, uNearFadeEnd * 1.45, relS);
    float farF = 1.0 - smoothstep(uFarFadeStart * 0.68, uFarFadeEnd * 0.96, relS);
    vEnv = nearF * farF;

    float gradSpan = max(1.0, uFarFadeStart * 1.18 - uNearFadeEnd);
    vDistT = clamp((relS - uNearFadeEnd) / gradSpan, 0.0, 1.0);

    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Hm=`
  uniform float uShellDensity;
  uniform float uShellEdge;
  uniform vec3 uNearColor;
  uniform vec3 uMidColor;
  uniform vec3 uFarColor;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vShellInfo;
  varying float vEnv;
  varying float vDistT;

  void main() {
    if (vEnv <= 0.003) discard;

    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndotv = abs(dot(N, V));
    float oneMinus = 1.0 - ndotv;

    // Fast 3-stop distance gradient
    vec3 gradColor = vDistT < 0.5
      ? mix(uNearColor, uMidColor, vDistT * 2.0)
      : mix(uMidColor, uFarColor, (vDistT - 0.5) * 2.0);
    vec3 absorption = vec3(1.0) - gradColor;

    // Fast algebraic angle thickness & Fresnel (zero pow() / extra exp() calls)
    float angleThick = 0.62 + 0.86 * oneMinus * sqrt(max(oneMinus, 0.0));
    float fresnel = oneMinus * oneMinus;

    float faceWeight = gl_FrontFacing ? 0.52 : 0.48;
    float volTerm = uShellDensity * vEnv * angleThick * vShellInfo.x * faceWeight * 1.28;

    float edgeFace = gl_FrontFacing ? 1.0 : 0.65;
    float edgeTerm =
      uShellEdge * vEnv * edgeFace * (0.22 * fresnel * vShellInfo.z + 0.38 * vShellInfo.y);

    vec3 opt = absorption * (volTerm + edgeTerm);
    // Fast rational Padé approximation of exp(-opt), accurate within <1% without SFU exp()
    vec3 transmittance = vec3(1.0) / (vec3(1.0) + opt + 0.5 * opt * opt);
    gl_FragColor = vec4(transmittance, 1.0);
  }
`;function Gm(i){const t=la[i.shellGradient];return{uScrollS:{value:0},uNearFadeEnd:{value:i.nearFadeEnd},uFarFadeStart:{value:i.farFadeStart},uFarFadeEnd:{value:i.farFadeEnd},uShellDensity:{value:i.shellDensity},uShellEdge:{value:i.shellEdge},uNearColor:{value:new Ft(...t.near)},uMidColor:{value:new Ft(...t.mid)},uFarColor:{value:new Ft(...t.far)}}}function Vm(i,t){const e=la[t.shellGradient];i.uNearFadeEnd.value=t.nearFadeEnd,i.uFarFadeStart.value=t.farFadeStart,i.uFarFadeEnd.value=t.farFadeEnd,i.uShellDensity.value=t.shellDensity,i.uShellEdge.value=t.shellEdge,i.uNearColor.value.setRGB(...e.near),i.uMidColor.value.setRGB(...e.mid),i.uFarColor.value.setRGB(...e.far)}function Wm(i){return new ve({uniforms:i,vertexShader:km,fragmentShader:Hm,transparent:!0,depthWrite:!1,depthTest:!0,side:Ee,blending:un})}function Xm(i,t){const e=Math.min(.14,i*.25,t*.25),n=i-e,s=t-e,r=[{cx:-n,cy:s,a0:Math.PI*.5,a1:Math.PI},{cx:-n,cy:-s,a0:Math.PI,a1:Math.PI*1.5},{cx:n,cy:-s,a0:Math.PI*1.5,a1:Math.PI*2},{cx:n,cy:s,a0:0,a1:Math.PI*.5}],a=[],l=2;for(const o of r)for(let c=0;c<=l;c++){const h=o.a0+(o.a1-o.a0)*(c/l),p=Math.cos(h),f=Math.sin(h),m=o.cx+p*e,_=o.cy+f*e,g=m/i,u=_/t,d=1.2+(.8-1.2)*(u*.5+.5),T=Math.max(0,1-Math.abs(g))*i,x=Math.max(0,1-Math.abs(u))*t,S=Math.exp(-T*4.4)*Math.exp(-x*4.8),R=Math.max(0,Math.min(1,(Math.abs(g)-.86)/.13)),b=1+.45*R*R*(3-2*R);a.push({x:m,y:_,nx:p,ny:f,vertShade:d,cornerGlow:S,sideBoost:b})}return a}function Ym(i,t,e,n,s){const r=e.trackWidth*.5+Bm,a=e.trackHeight*.5+zm,l=Xm(r,a),o=l.length,c=Math.max(10,Math.round((t-i)/1.6)),h=[],p=[],f=[],m=[],_=[],g=Ge();for(let d=0;d<=c;d++){const T=i+(t-i)*(d/c);n.sampleFrame(T,g);const x=g.position.x-s.x,S=g.position.y-s.y,R=g.position.z-s.z;for(let b=0;b<o;b++){const A=l[b];h.push(x+g.binormal.x*A.x+g.normal.x*A.y,S+g.binormal.y*A.x+g.normal.y*A.y,R+g.binormal.z*A.x+g.normal.z*A.y),p.push(g.binormal.x*A.nx+g.normal.x*A.ny,g.binormal.y*A.nx+g.normal.y*A.ny,g.binormal.z*A.nx+g.normal.z*A.ny),f.push(T),m.push(A.vertShade,A.cornerGlow,A.sideBoost)}}for(let d=0;d<c;d++){const T=d*o,x=(d+1)*o;for(let S=0;S<o;S++){const R=(S+1)%o;_.push(T+S,x+R,T+R,T+S,x+S,x+R)}}const u=new be;return u.setAttribute("position",new Xt(h,3)),u.setAttribute("normal",new Xt(p,3)),u.setAttribute("aTrackS",new Xt(f,1)),u.setAttribute("aShellInfo",new Xt(m,3)),u.setIndex(_),u.computeBoundingSphere(),u}const Oo=1.85;function mi(i,t,e,n,s,r,a,l){const o=i.positions.length/3;return i.positions.push(t.x-e.x,t.y-e.y,t.z-e.z),i.colorIndices.push(n),i.dists.push(s),i.lens.push(r),i.anims.push(a.animPhase,a.animSpeed,a.animStyle,a.animDirection),i.trackS.push(l),o}function qm(i,t){const e=[i[0]],n=[t[0]];for(let s=0;s<i.length-1;s++){const r=i[s],a=i[s+1],l=t[s],o=t[s+1],c=Math.abs(a.s-r.s);if(c>Oo){const h=Math.ceil(c/Oo);for(let p=1;p<h;p++){const f=p/h;e.push({s:r.s+(a.s-r.s)*f,x:r.x+(a.x-r.x)*f,y:r.y+(a.y-r.y)*f}),n.push(l+(o-l)*f)}}e.push(a),n.push(o)}return{pts:e,dists:n}}function Bo(i,t,e,n,s,r,a){if(t.length<2)return;const{pts:l,dists:o}=qm(t,e),c=l.length,h=[],p=[];for(let u=0;u<c-1;u++){const d=l[u+1].x-l[u].x,T=l[u+1].s-l[u].s,x=Math.hypot(d,T)||1;h.push(d/x),p.push(T/x)}const f=u=>p[u],m=u=>-h[u],_=[],g=new O;for(let u=0;u<c;u++){let d,T;if(u===0)d=f(0)*s,T=m(0)*s;else if(u===c-1)d=f(c-2)*s,T=m(c-2)*s;else{const D=f(u-1),E=m(u-1),M=f(u),P=m(u),B=h[u-1]*h[u]+p[u-1]*p[u];Math.abs(B)>.9?(d=D*s,T=E*s):(d=(D+M)*s,T=(E+P)*s)}const x=l[u],S=o[u],R=n.totalLength,b=n.colorIndex,A=mi(i,r.toWorld(x.s-T,x.x-d,x.y,g),a,b,S,R,n,x.s);mi(i,r.toWorld(x.s+T,x.x+d,x.y,g),a,b,S,R,n,x.s),_.push(A)}for(let u=0;u<c-1;u++){const d=_[u],T=_[u+1];i.indices.push(d+0,d+1,T+1,d+0,T+1,T+0)}}function Km(i,t,e,n,s,r,a,l,o){const c=Math.min(t.y,e.y),h=Math.max(t.y,e.y);if(h<=c+.002)return;const p=t.y<e.y?n:s,f=t.y<e.y?s:n,m=t.s,_=t.x,g=r.colorIndex,u=r.totalLength,d=new O,T=mi(i,l.toWorld(m,_-a,c,d),o,g,p,u,r,m);mi(i,l.toWorld(m,_+a,c,d),o,g,p,u,r,m),mi(i,l.toWorld(m,_+a,h,d),o,g,f,u,r,m),mi(i,l.toWorld(m,_-a,h,d),o,g,f,u,r,m),i.indices.push(T,T+1,T+2,T,T+2,T+3)}function jm(i,t,e){const s=e.sampleFrame(i.sStart,Ge()).position.clone(),r={positions:[],colorIndices:[],dists:[],lens:[],anims:[],trackS:[],indices:[]};for(const R of i.wires){const b=R.points;if(b.length<2)continue;const A=t.wireWidth*.5*R.widthScale,D=A*.72,E=[R.startDist];for(let B=1;B<b.length;B++){const z=Math.abs(b[B].s-b[B-1].s)+Math.abs(b[B].x-b[B-1].x)+Math.abs(b[B].y-b[B-1].y);E.push(E[B-1]+z)}let M=[b[0]],P=[E[0]];for(let B=1;B<b.length;B++){const z=b[B-1],q=b[B];Math.abs(q.y-z.y)>1e-4?(M.length>=2&&Bo(r,M,P,R,A,e,s),Km(r,z,q,E[B-1],E[B],R,D,e,s),M=[q],P=[E[B]]):(M.push(q),P.push(E[B]))}M.length>=2&&Bo(r,M,P,R,A,e,s)}const a=new be;a.setAttribute("position",new Xt(r.positions,3)),a.setAttribute("aColorIndex",new Xt(r.colorIndices,1)),a.setAttribute("aDist",new Xt(r.dists,1)),a.setAttribute("aLen",new Xt(r.lens,1)),a.setAttribute("aAnim",new Xt(r.anims,4)),a.setAttribute("aTrackS",new Xt(r.trackS,1)),a.setIndex(r.indices),a.computeBoundingSphere();const l=[],o=[],c=[],h=[],p=[],f=[],m=[],_=[],g=[],u=[],d=Ge(),T=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let R=0;R<i.dots.length;R++){const b=i.dots[R];e.sampleFrame(b.s,d);const A=d.position.x+d.binormal.x*b.x+d.normal.x*b.y-s.x,D=d.position.y+d.binormal.y*b.x+d.normal.y*b.y-s.y,E=d.position.z+d.binormal.z*b.x+d.normal.z*b.y-s.z,M=R*4;for(const[P,B]of T)l.push(A,D,E),o.push(P,B),c.push(d.binormal.x,d.binormal.y,d.binormal.z),h.push(d.tangent.x,d.tangent.y,d.tangent.z),p.push(b.colorIndex),f.push(b.pattern),m.push(b.animPhase,b.animSpeed,0,b.rotation),_.push(b.s),g.push(b.radius);u.push(M,M+1,M+2,M,M+2,M+3)}const x=new be;x.setAttribute("position",new Xt(l,3)),x.setAttribute("aCorner",new Xt(o,2)),x.setAttribute("aBasisX",new Xt(c,3)),x.setAttribute("aBasisS",new Xt(h,3)),x.setAttribute("aColorIndex",new Xt(p,1)),x.setAttribute("aPattern",new Xt(f,1)),x.setAttribute("aAnim",new Xt(m,4)),x.setAttribute("aTrackS",new Xt(_,1)),x.setAttribute("aRadius",new Xt(g,1)),x.setIndex(u),x.computeBoundingSphere();const S=Ym(i.sStart,i.sEnd,t,e,s);return{anchor:s,wireGeometry:a,dotGeometry:x,shellGeometry:S}}function Ss(i,t,e,n,s){return t<n||t===n&&e<s?i*67108864+t*1048576+e*16384+n*256+s:i*67108864+n*1048576+s*16384+t*256+e}function gr(i,t,e){return i<<16|t+16<<8|e+16}function _r(i){return i.int(0,2)}function vr(i){const t=i.next();return t<.44?0:t<.8?1:2}function zo(i){const t=i.next();return t<.35?.7:t<.82?1:1.48}function Zm(i,t,e){const n=Pi(qi(t.seed,i,101)),s=Math.max(6,Math.round(t.trackWidth/t.gridStep)),r=Math.max(8,Math.round(t.chunkLength/t.gridStep)),a=Math.max(1,Math.round(t.layers)),l=i*t.chunkLength,o=l+t.chunkLength,c=t.chunkLength/r,h=t.trackWidth/s,p=t.trackWidth*.5,f=t.trackHeight*.5,m=L=>-p+L*h,_=L=>l+L*c,g=L=>a<=1?0:-f+L/(a-1)*t.trackHeight,u=new Set,d=Array.from({length:a},()=>[]),T=Array.from({length:a},()=>[]),x=[],S=[],R=[],b=[],A=new Set,D=(L,X,j,H,$)=>{if(X===H){const ct=$>j?1:-1;for(let it=j;it!==$;it+=ct)if(u.has(Ss(L,X,it,X,it+ct)))return!1;return!0}if(j===$){const ct=H>X?1:-1;for(let it=X;it!==H;it+=ct)if(u.has(Ss(L,it,j,it+ct,j)))return!1;return!0}return!1},E=(L,X,j,H,$)=>{if(X===H){const ct=$>j?1:-1;for(let it=j;it!==$;it+=ct)u.add(Ss(L,X,it,X,it+ct))}else if(j===$){const ct=H>X?1:-1;for(let it=X;it!==H;it+=ct)u.add(Ss(L,it,j,it+ct,j))}},M=(L,X,j,H,$,ct,it,wt)=>{if(L.length<2)return wt;const At=[L[0]];for(let Lt=1;Lt<L.length;Lt++){const lt=L[Lt],pt=At[At.length-1];if(!(lt.col===pt.col&&lt.row===pt.row&&lt.layer===pt.layer)){if(At.length>=2){const st=At[At.length-2],It=Math.sign(pt.col-st.col),vt=Math.sign(pt.row-st.row),w=Math.sign(pt.layer-st.layer),v=Math.sign(lt.col-pt.col),k=Math.sign(lt.row-pt.row),Q=Math.sign(lt.layer-pt.layer);if(It===v&&vt===k&&w===Q){At[At.length-1]=lt;continue}}At.push(lt)}}if(At.length<2)return wt;const Rt=[];let C=0;for(let Lt=0;Lt<At.length;Lt++){const lt=At[Lt],pt={s:_(lt.row),x:m(lt.col),y:g(lt.layer)};if(Lt>0){const st=At[Lt-1],It=Rt[Lt-1],vt=Math.abs(pt.s-It.s)+Math.abs(pt.x-It.x)+Math.abs(pt.y-It.y);if(C+=vt,lt.layer===st.layer?(E(lt.layer,st.col,st.row,lt.col,lt.row),lt.col===st.col?d[lt.layer].push({col:lt.col,r0:Math.min(st.row,lt.row),r1:Math.max(st.row,lt.row),colorIndex:X,animPhase:H,animSpeed:$}):lt.row===st.row&&T[lt.layer].push({row:lt.row,c0:Math.min(st.col,lt.col),c1:Math.max(st.col,lt.col),colorIndex:X,animPhase:H,animSpeed:$})):(x.push({col:st.col,row:st.row,layer:st.layer,colorA:X,colorB:X,animPhase:H,animSpeed:$,kind:"via"}),x.push({col:lt.col,row:lt.row,layer:lt.layer,colorA:X,colorB:X,animPhase:H,animSpeed:$,kind:"via"})),Lt>=1&&Lt<At.length-1){const w=At[Lt+1];st.layer===lt.layer&&lt.layer===w.layer&&S.push({col:lt.col,row:lt.row,layer:lt.layer,colorA:X,colorB:X,animPhase:H,animSpeed:$,kind:"elbow"})}}Rt.push(pt)}return C<.05?wt:(R.push({points:Rt,colorIndex:X,widthScale:j,animPhase:H,animSpeed:$,animStyle:ct,animDirection:it,startDist:wt,totalLength:C}),wt+C)},P=(L,X,j)=>{let H=Math.max(0,Math.min(s,L.col)),$=Math.max(0,Math.min(a-1,L.layer)),ct=X;const it=j?r:Math.min(r-2,X+n.int(10,Math.max(12,r-X-2))),wt=[{col:H,row:ct,layer:$}];for(;ct<it;){const Rt=it-ct,C=Math.min(Rt,n.int(3,14)),Lt=ct+C;if(D($,H,ct,H,Lt))ct=Lt,wt.push({col:H,row:ct,layer:$});else{const pt=n.chance(.5)?1:-1,st=H+pt*n.int(1,3);if(st>=0&&st<=s&&D($,H,ct,st,ct)){H=st,wt.push({col:H,row:ct,layer:$});continue}break}if(ct>=it)break;const lt=n.next();if(lt<t.turnFrequency){const pt=n.int(1,Math.min(6,Math.max(2,Math.floor(s*.35))));let st=n.chance(.5)?1:-1;(H+st*pt<0||H+st*pt>s)&&(st=-st);const It=Math.max(0,Math.min(s,H+st*pt));It!==H&&D($,H,ct,It,ct)&&(H=It,wt.push({col:H,row:ct,layer:$}))}else if(a>1&&lt<t.turnFrequency+t.viaProbability*.55){const pt=n.chance(.5)?1:-1;let st=$+pt;(st<0||st>=a)&&(st=$-pt),st>=0&&st<a&&st!==$&&($=st,wt.push({col:H,row:ct,layer:$}))}}const At=M(wt,L.colorIndex,L.widthScale,L.animPhase,L.animSpeed,L.animStyle,L.animDirection,L.cumulativeDist);if(j&&ct===r){const Rt=$<<10|H;A.has(Rt)||(A.add(Rt),b.push({col:H,layer:$,colorIndex:L.colorIndex,widthScale:L.widthScale,animPhase:L.animPhase,animSpeed:L.animSpeed,animStyle:L.animStyle,animDirection:L.animDirection,cumulativeDist:At}))}},B=Math.max(6,Math.round(14*t.wireDensity));for(const L of e){const X=b.length<B&&n.chance(.82);P(L,0,X)}const z=Math.max(1,Math.round(2.4*t.wireDensity));for(let L=0;L<z;L++){const X=n.int(2,3),j=n.int(0,a-1),H=n.int(1,Math.max(1,s-X-1)),$=n.int(0,Math.floor(r*.3)),ct=Math.min(r-6,$+n.int(6,18)),it=H>s*.5?-1:1,wt=n.int(2,Math.min(5,Math.max(2,Math.floor(s*.25)))),At=n.chance(.55)?r:Math.min(r-1,ct+n.int(8,22)),Rt=_r(n),C=n.chance(.75),Lt=n.range(.65,1.35),lt=vr(n),pt=n.chance(.7)?1:-1,st=n.next();for(let It=0;It<X;It++){const vt=H+It,w=vt+it*wt;if(w<0||w>s)continue;const v=it>0?ct+(X-1-It):ct+It;if(v<=$+1||v>=At-1||!D(j,vt,$,vt,v)||!D(j,vt,v,w,v)||!D(j,w,v,w,At))continue;const k=C?(Rt+It)%3:Rt,Q=(st+It*.08)%1,J=M([{col:vt,row:$,layer:j},{col:vt,row:v,layer:j},{col:w,row:v,layer:j},{col:w,row:At,layer:j}],k,.92,Q,Lt,lt,pt,0);if(At===r&&b.length<B+4){const bt=j<<10|w;A.has(bt)||(A.add(bt),b.push({col:w,layer:j,colorIndex:k,widthScale:.92,animPhase:Q,animSpeed:Lt,animStyle:lt,animDirection:pt,cumulativeDist:J}))}}}let q=0;for(;b.length<B&&q<B*4;){q++;const L=n.int(0,s),X=n.int(0,a-1),j=e.length===0?0:n.int(0,Math.floor(r*.45)),H={col:L,layer:X,colorIndex:_r(n),widthScale:zo(n),animPhase:n.next(),animSpeed:n.range(.55,1.5),animStyle:vr(n),animDirection:n.chance(.65)?1:-1,cumulativeDist:0};P(H,j,!0)}const Z=Math.max(4,Math.round(15*t.wireDensity));for(let L=0;L<Z;L++){const X=n.int(0,a-1);let j=n.int(2,r-3),H=n.int(0,s);const $=[{col:H,row:j,layer:X}],ct=n.int(2,5);let it=!0,wt=X;for(let At=0;At<ct;At++){if(it){const Rt=n.int(3,Math.max(4,Math.floor(s*.5)));let C=n.chance(.5)?1:-1;(H+C*Rt<0||H+C*Rt>s)&&(C=-C);const Lt=Math.max(0,Math.min(s,H+C*Rt));if(Lt!==H&&D(wt,H,j,Lt,j))H=Lt,$.push({col:H,row:j,layer:wt});else break}else{if(a>1&&n.chance(t.viaProbability)){const lt=n.chance(.5)?1:-1;let pt=wt+lt;if((pt<0||pt>=a)&&(pt=wt-lt),pt>=0&&pt<a&&pt!==wt){wt=pt,$.push({col:H,row:j,layer:wt}),it=n.chance(.65);continue}}const Rt=n.int(2,8),C=n.chance(.75)?1:-1,Lt=Math.max(1,Math.min(r-1,j+C*Rt));if(Lt!==j&&D(wt,H,j,H,Lt))j=Lt,$.push({col:H,row:j,layer:wt});else break}it=!it}$.length>=2&&M($,_r(n),zo(n),n.next(),n.range(.6,1.6),vr(n),n.chance(.5)?1:-1,0)}const Y=[],tt=new Set;for(let L=0;L<a;L++){const X=d[L],j=T[L];for(let H=0;H<j.length;H++){const $=j[H];for(let ct=0;ct<X.length;ct++){const it=X[ct];if(it.col>=$.c0&&it.col<=$.c1&&$.row>=it.r0&&$.row<=it.r1){const wt=gr(L,it.col,$.row);tt.has(wt)||(tt.add(wt),Y.push({col:it.col,row:$.row,layer:L,colorA:$.colorIndex,colorB:it.colorIndex,animPhase:$.animPhase,animSpeed:($.animSpeed+it.animSpeed)*.5,kind:"crossing"}))}}}}const W=[],ot=new Set,ht=(L,X,j)=>{if(!n.chance(X))return;for(let wt=-1;wt<=1;wt++)for(let At=-1;At<=1;At++)if(ot.has(gr(L.layer,L.col+wt,L.row+At)))return;ot.add(gr(L.layer,L.col,L.row));let H;const $=n.next();$<.36?H=L.colorA:$<.68?H=L.colorB:L.colorA!==L.colorB?H=3-L.colorA-L.colorB:H=(L.colorA+n.int(1,2))%3;const ct=n.pick(j),it=L.kind==="via"?n.range(.18,.28):n.range(.22,.42);W.push({s:_(L.row),x:m(L.col),y:g(L.layer),colorIndex:H,pattern:ct,radius:it,rotation:n.int(0,3)*(Math.PI*.5),animPhase:L.animPhase,animSpeed:L.animSpeed,kind:L.kind})},xt=[0,1,2,3,4,5,6],Dt=[0,2,5,3],zt=[0,1,4,6];for(const L of Y)ht(L,t.dotDensity,xt);for(const L of x)ht(L,t.dotDensity*.55,Dt);for(const L of S)ht(L,t.dotDensity*.14,zt);return{chunkIndex:i,sStart:l,sEnd:o,wires:R,dots:W,exitPorts:b}}function vl(i){switch(i){case"mixed":return 0;case"pulses":return 1;case"drawInOut":return 2;case"continuous":return 3}}function $m(i){const t=Wn[i.palette];return{uTime:{value:0},uScrollS:{value:0},uAnimSpeed:{value:i.animSpeed},uAnimMode:{value:vl(i.animMode)},uInkOpacity:{value:i.inkOpacity},uDotScale:{value:i.dotScale},uFarFadeStart:{value:i.farFadeStart},uFarFadeEnd:{value:i.farFadeEnd},uNearFadeEnd:{value:i.nearFadeEnd},uColorC:{value:new Ft(...t.cyan)},uColorM:{value:new Ft(...t.magenta)},uColorY:{value:new Ft(...t.yellow)}}}function Jm(i,t){const e=Wn[t.palette];i.uAnimSpeed.value=t.animSpeed,i.uAnimMode.value=vl(t.animMode),i.uInkOpacity.value=t.inkOpacity,i.uDotScale.value=t.dotScale,i.uFarFadeStart.value=t.farFadeStart,i.uFarFadeEnd.value=t.farFadeEnd,i.uNearFadeEnd.value=t.nearFadeEnd,i.uColorC.value.setRGB(...e.cyan),i.uColorM.value.setRGB(...e.magenta),i.uColorY.value.setRGB(...e.yellow)}const Qm=`
  attribute float aColorIndex;
  attribute float aDist;
  attribute float aLen;
  attribute vec4 aAnim;
  attribute float aTrackS;

  uniform float uScrollS;
  uniform float uFarFadeStart;
  uniform float uFarFadeEnd;
  uniform float uNearFadeEnd;
  uniform vec3 uColorC;
  uniform vec3 uColorM;
  uniform vec3 uColorY;

  varying vec3 vColor;
  varying float vDist;
  varying float vLen;
  varying vec4 vAnim;
  varying float vDistFade;

  void main() {
    vColor = aColorIndex < 0.5 ? uColorC : (aColorIndex < 1.5 ? uColorM : uColorY);
    vDist = aDist;
    vLen = aLen;
    vAnim = aAnim;

    float relS = aTrackS - uScrollS;
    float farFade = 1.0 - smoothstep(uFarFadeStart, uFarFadeEnd, relS);
    float nearFade = smoothstep(0.8, uNearFadeEnd, relS);
    vDistFade = farFade * nearFade;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,tg=`
  uniform float uTime;
  uniform float uAnimSpeed;
  uniform float uAnimMode;
  uniform float uInkOpacity;

  varying vec3 vColor;
  varying float vDist;
  varying float vLen;
  varying vec4 vAnim;
  varying float vDistFade;

  float easeInOutCubic(float t) {
    t = clamp(t, 0.0, 1.0);
    float u = 1.0 - t;
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - 4.0 * u * u * u;
  }

  void main() {
    if (vDistFade <= 0.003) discard;

    float phase = vAnim.x;
    float speedMul = vAnim.y;
    float style = uAnimMode < 0.5 ? vAnim.z : (uAnimMode - 1.0);
    float dir = vAnim.w;

    float animMask = 1.0;

    if (uAnimSpeed > 0.001) {
      if (style < 0.5) {
        float period = 20.0;
        float speed = (5.2 + 3.6 * speedMul) * uAnimSpeed;
        float p = fract((vDist * dir - uTime * speed) / period + phase);
        float head = smoothstep(0.10, 0.16, p);
        float tail = 1.0 - smoothstep(0.72, 0.80, p);
        animMask = head * tail;
      } else if (style < 1.5) {
        float span = max(vLen, 12.0);
        float localU = fract(vDist / span);
        if (dir < 0.0) localU = 1.0 - localU;

        float cycle = fract(uTime * 0.24 * speedMul * uAnimSpeed + phase);
        float drawHead = easeInOutCubic(cycle / 0.36);
        float retractTail = easeInOutCubic((cycle - 0.54) / 0.36);

        float insideHead = 1.0 - smoothstep(drawHead - 0.04, drawHead + 0.04, localU);
        float afterTail = smoothstep(retractTail - 0.04, retractTail + 0.04, localU);
        animMask = insideHead * afterTail;
      } else {
        float wave = sin(vDist * 0.22 - uTime * 2.2 * speedMul * uAnimSpeed + phase * 6.28318);
        animMask = 0.52 + 0.48 * smoothstep(-0.85, 0.65, wave);
      }
    }

    float alpha = clamp(animMask * vDistFade * uInkOpacity, 0.0, 1.0);
    if (alpha <= 0.004) discard;

    gl_FragColor = vec4(mix(vec3(1.0), vColor, alpha), 1.0);
  }
`,eg=`
  attribute vec2 aCorner;
  attribute vec3 aBasisX;
  attribute vec3 aBasisS;
  attribute float aColorIndex;
  attribute float aPattern;
  attribute vec4 aAnim;
  attribute float aTrackS;
  attribute float aRadius;

  uniform float uTime;
  uniform float uScrollS;
  uniform float uAnimSpeed;
  uniform float uInkOpacity;
  uniform float uDotScale;
  uniform float uFarFadeStart;
  uniform float uFarFadeEnd;
  uniform float uNearFadeEnd;
  uniform vec3 uColorC;
  uniform vec3 uColorM;
  uniform vec3 uColorY;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vPattern;
  varying float vAlpha;

  void main() {
    float relS = aTrackS - uScrollS;
    float farFade = 1.0 - smoothstep(uFarFadeStart, uFarFadeEnd, relS);
    float nearFade = smoothstep(1.0, uNearFadeEnd + 0.6, relS);
    float distFade = farFade * nearFade;

    float scale = 1.0;
    float fadeAnim = 1.0;
    if (uAnimSpeed > 0.001) {
      float phase = aAnim.x;
      float speedMul = aAnim.y;
      float cycle = fract(uTime * 0.22 * speedMul * uAnimSpeed + phase + aTrackS * 0.012);
      float inS = smoothstep(0.0, 0.14, cycle);
      float outS = 1.0 - smoothstep(0.76, 0.90, cycle);
      float pulse = 1.0 + 0.06 * sin(uTime * 3.0 * speedMul * uAnimSpeed + phase * 6.28318);
      fadeAnim = inS * outS;
      scale = mix(0.22, 1.0, fadeAnim) * pulse;
    }

    vAlpha = clamp(fadeAnim * distFade * uInkOpacity, 0.0, 1.0);

    // Cull invisible dots completely in the vertex shader (zero fragment work!)
    if (vAlpha <= 0.005) {
      vUv = vec2(0.0);
      vColor = vec3(1.0);
      vPattern = 0.0;
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    vUv = aCorner;
    vColor = aColorIndex < 0.5 ? uColorC : (aColorIndex < 1.5 ? uColorM : uColorY);
    vPattern = aPattern;

    float r = aRadius * uDotScale * scale;
    float rot = aAnim.w;
    float c = cos(rot);
    float s = sin(rot);
    vec2 rotated = vec2(aCorner.x * c - aCorner.y * s, aCorner.x * s + aCorner.y * c) * r;

    vec3 worldPos = position + aBasisX * rotated.x + aBasisS * rotated.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
  }
`,ng=`
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vPattern;
  varying float vAlpha;

  float sdBox(vec2 p, vec2 b) {
    vec2 d = abs(p) - b;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
  }

  float fillAA(float d, float aa) {
    return 1.0 - smoothstep(-aa, aa, d);
  }

  float strokeAA(float d, float halfWidth, float aa) {
    return 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, abs(d));
  }

  float evalPattern(vec2 p, float pat, float aa) {
    float r = length(p);

    if (pat < 0.5) {
      float outerRing = strokeAA(r - 0.78, 0.075, aa);
      float innerDot = fillAA(r - 0.34, aa);
      return max(outerRing, innerDot);
    } else if (pat < 1.5) {
      vec2 grid = clamp(round(p / 0.48), -1.0, 1.0) * 0.48;
      float d = length(p - grid) - 0.145;
      return fillAA(d, aa);
    } else if (pat < 2.5) {
      float ring = strokeAA(r - 0.64, 0.06, aa);
      float hTick = fillAA(sdBox(vec2(abs(p.x) - 0.66, p.y), vec2(0.24, 0.048)), aa);
      float vTick = fillAA(sdBox(vec2(p.x, abs(p.y) - 0.66), vec2(0.048, 0.24)), aa);
      float centerPin = fillAA(r - 0.17, aa);
      return max(max(ring, centerPin), max(hTick, vTick));
    } else if (pat < 3.5) {
      float angle = atan(p.y, p.x);
      float sector = 6.2831853 / 8.0;
      float a = mod(angle + sector * 0.5, sector) - sector * 0.5;
      vec2 q = vec2(cos(a), sin(a)) * r;
      float ringDots = fillAA(length(q - vec2(0.62, 0.0)) - 0.145, aa);
      float center = fillAA(r - 0.19, aa);
      return max(ringDots, center);
    } else if (pat < 4.5) {
      float l1 = abs(p.x) + abs(p.y);
      float outerDia = strokeAA(l1 - 0.84, 0.075, aa);
      float innerDia = fillAA(l1 - 0.36, aa);
      return max(outerDia, innerDia);
    } else if (pat < 5.5) {
      float ring = strokeAA(r - 0.64, 0.16, aa);
      float gapX = smoothstep(0.09 - aa, 0.09 + aa, abs(p.x));
      float gapY = smoothstep(0.09 - aa, 0.09 + aa, abs(p.y));
      float quadRing = ring * gapX * gapY;
      float center = fillAA(r - 0.25, aa);
      return max(quadRing, center);
    } else {
      float disc = fillAA(r - 0.80, aa);
      float rim = strokeAA(r - 0.80, 0.055, aa);
      float stripeWave = abs(fract((p.x + p.y) * 2.65) - 0.5);
      float stripes = 1.0 - smoothstep(0.19 - aa * 1.4, 0.19 + aa * 1.4, stripeWave);
      return max(rim, disc * stripes);
    }
  }

  void main() {
    float aa = max(length(fwidth(vUv)) * 0.85, 0.018);
    float shapeMask = evalPattern(vUv, vPattern, aa);
    float alpha = shapeMask * vAlpha;
    if (alpha <= 0.005) discard;

    gl_FragColor = vec4(mix(vec3(1.0), vColor, alpha), 1.0);
  }
`;function ig(i){return new ve({uniforms:i,vertexShader:Qm,fragmentShader:tg,transparent:!0,depthWrite:!1,depthTest:!0,side:Ee,blending:un})}function sg(i){return new ve({uniforms:i,vertexShader:eg,fragmentShader:ng,transparent:!0,depthWrite:!1,depthTest:!0,side:Ee,blending:un})}class rg{constructor(t,e,n){N(this,"container");N(this,"config");N(this,"path");N(this,"renderer");N(this,"scene");N(this,"camera");N(this,"trackRoot");N(this,"uniforms");N(this,"wireMaterial");N(this,"dotMaterial");N(this,"shellUniforms");N(this,"shellMaterial");N(this,"wispUniforms");N(this,"wispMaterial");N(this,"crossGridUniforms");N(this,"crossGridMaterial");N(this,"ship");N(this,"combat");N(this,"chunks",new Map);N(this,"exitPortsByChunk",new Map);N(this,"scrollS",0);N(this,"animTime",0);N(this,"lastTimestamp",0);N(this,"rafId",0);N(this,"fpsSmoothed",60);N(this,"frameMsSmoothed",2);N(this,"lastEffectiveFov",0);N(this,"viewportAspect",1);N(this,"maxDpr");N(this,"currentDpr");N(this,"perfCheckAccum",0);N(this,"camFrame",Ge());N(this,"aheadFrame",Ge());N(this,"tmpForward",new O);N(this,"tmpAheadDir",new O);N(this,"tmpRight0",new O);N(this,"tmpUp0",new O);N(this,"tmpCamRight",new O);N(this,"tmpCamUp",new O);N(this,"tmpNegForward",new O);N(this,"tmpBasisMat",new te);N(this,"tmpBaseQuat",new Ne);N(this,"tmpOffsetQuat",new Ne);N(this,"tmpEuler",new Oe(0,0,0,"YXZ"));N(this,"isDragging",!1);N(this,"lastPointerX",0);N(this,"lastPointerY",0);N(this,"dragYawOffset",0);N(this,"dragPitchOffset",0);N(this,"dragHeightOffset",0);N(this,"dragXOffset",0);N(this,"onStats");N(this,"statsAccum",0);N(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.viewportAspect=t/e,this.camera.aspect=this.viewportAspect,this.camera.fov=this.computeEffectiveFov(),this.lastEffectiveFov=this.camera.fov,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.ship.setViewportSize(t,e)});N(this,"handlePointerDown",t=>{t.pointerType!=="mouse"||t.button!==0||(this.isDragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.renderer.domElement.style.cursor="grabbing")});N(this,"handlePointerMove",t=>{if(!this.isDragging)return;const e=t.clientX-this.lastPointerX,n=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,t.shiftKey?(this.dragXOffset=kt.clamp(this.dragXOffset-e*.025,-14,14),this.dragHeightOffset=kt.clamp(this.dragHeightOffset+n*.02,-6,12)):(this.dragYawOffset=kt.clamp(this.dragYawOffset-e*.16,-65,65),this.dragPitchOffset=kt.clamp(this.dragPitchOffset-n*.14,-55,45)),this.syncCameraAndChunks(0)});N(this,"handlePointerUp",()=>{this.isDragging&&(this.isDragging=!1,this.renderer.domElement.style.cursor="grab")});N(this,"handleDoubleClick",()=>{this.resetViewDrag()});N(this,"tick",t=>{this.rafId=requestAnimationFrame(this.tick);const e=performance.now(),n=(t-this.lastTimestamp)*.001;this.lastTimestamp=t;const s=Math.min(n,.1);if(n>1e-4){const l=Math.min(144,1/n);this.fpsSmoothed=this.fpsSmoothed*.88+l*.12}const r=this.config.paused?0:s;this.config.paused||(this.scrollS+=this.config.scrollSpeed*s,this.animTime+=s),this.uniforms.uScrollS.value=this.scrollS,this.uniforms.uTime.value=this.animTime,this.shellUniforms.uScrollS.value=this.scrollS,this.wispUniforms.uScrollS.value=this.scrollS,this.wispUniforms.uTime.value=this.animTime,this.crossGridUniforms.uScrollS.value=this.scrollS,this.ensureChunks(),this.syncCameraAndChunks(r),this.renderer.render(this.scene,this.camera);const a=performance.now()-e;if(this.frameMsSmoothed=this.frameMsSmoothed*.9+a*.1,this.updateAdaptiveDpr(s),this.statsAccum+=s,this.onStats&&this.statsAccum>=.2){this.statsAccum=0;let l=0,o=0;for(const c of this.chunks.values())l+=c.data.wires.length,o+=c.data.dots.length;this.onStats({activeChunks:this.chunks.size,wireCount:l,dotCount:o,scrollS:this.scrollS,fps:Math.round(this.fpsSmoothed),frameMs:this.frameMsSmoothed,triangles:this.renderer.info.render.triangles,drawCalls:this.renderer.info.render.calls,combat:this.combat.getStats()})}});this.container=t,this.config={...e},this.path=new sm({seed:this.config.seed,turnIntensity:this.config.turnIntensity,hillIntensity:this.config.hillIntensity,twistIntensity:this.config.twistIntensity}),this.onStats=n,this.maxDpr=Math.min(window.devicePixelRatio||1,1.75),this.currentDpr=this.maxDpr,this.renderer=new im({antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.sortObjects=!1,this.renderer.setPixelRatio(this.currentDpr),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setClearColor(16777215,1),this.renderer.outputColorSpace=ye,t.appendChild(this.renderer.domElement),this.scene=new ch,this.scene.background=new Ft(16777215);const s=Math.max(1,t.clientWidth),r=Math.max(1,t.clientHeight);this.viewportAspect=s/r,this.camera=new He(this.computeEffectiveFov(),this.viewportAspect,.1,360),this.lastEffectiveFov=this.camera.fov,this.trackRoot=new tn,this.scene.add(this.trackRoot),this.uniforms=$m(this.config),this.wireMaterial=ig(this.uniforms),this.dotMaterial=sg(this.uniforms),this.shellUniforms=Gm(this.config),this.shellMaterial=Wm(this.shellUniforms),this.wispUniforms=Rm(this.config),this.wispMaterial=Pm(this.wispUniforms),this.crossGridUniforms=Im(this.config),this.crossGridMaterial=Nm(this.crossGridUniforms),this.ship=new bm,this.ship.setViewportSize(s,r),this.scene.add(this.ship.root),this.combat=new vm,this.scene.add(this.combat.root),this.ensureChunks(),this.syncCameraAndChunks(0),this.bindEvents(),this.lastTimestamp=performance.now(),this.rafId=requestAnimationFrame(this.tick)}getConfig(){return{...this.config}}updateConfig(t,e=!1){const n=t.seed!==void 0&&t.seed!==this.config.seed||t.turnIntensity!==void 0&&t.turnIntensity!==this.config.turnIntensity||t.hillIntensity!==void 0&&t.hillIntensity!==this.config.hillIntensity||t.twistIntensity!==void 0&&t.twistIntensity!==this.config.twistIntensity;Object.assign(this.config,t),Pl(this.config),Jm(this.uniforms,this.config),Vm(this.shellUniforms,this.config),Cm(this.wispUniforms,this.config),Fm(this.crossGridUniforms,this.config),n&&this.path.reset({seed:this.config.seed,turnIntensity:this.config.turnIntensity,hillIntensity:this.config.hillIntensity,twistIntensity:this.config.twistIntensity}),e||n?(this.rebuildAllChunks(),n&&this.combat.reset(this.scrollS)):this.ensureChunks(),this.syncCameraAndChunks(0)}applyCameraPreset(t){const e=On[t];this.dragYawOffset=0,this.dragPitchOffset=0,this.dragHeightOffset=0,this.dragXOffset=0,this.updateConfig({cameraPreset:t,cameraHeight:e.height,cameraPitch:e.pitchDeg,cameraFov:e.fov,cameraOffsetX:e.offsetX,cameraYaw:e.yawDeg})}resetViewDrag(){this.dragYawOffset=0,this.dragPitchOffset=0,this.dragHeightOffset=0,this.dragXOffset=0,this.ship.reset(),this.syncCameraAndChunks(0)}rebuildAllChunks(){for(const t of this.chunks.values())this.disposeChunk(t);this.chunks.clear(),this.exitPortsByChunk.clear(),this.ensureChunks()}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize);const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),t.removeEventListener("dblclick",this.handleDoubleClick);for(const e of this.chunks.values())this.disposeChunk(e);this.chunks.clear(),this.combat.dispose(),this.ship.dispose(),this.crossGridMaterial.dispose(),this.wispMaterial.dispose(),this.shellMaterial.dispose(),this.wireMaterial.dispose(),this.dotMaterial.dispose(),this.renderer.dispose(),t.remove()}bindEvents(){window.addEventListener("resize",this.handleResize);const t=this.renderer.domElement;t.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),t.addEventListener("dblclick",this.handleDoubleClick)}computeEffectiveFov(){const t=this.config.cameraFov;if(this.viewportAspect>=1)return t;const e=kt.degToRad(60),n=2*Math.atan(Math.tan(e*.5)/Math.max(.38,this.viewportAspect)),s=kt.radToDeg(n);return kt.clamp(Math.max(t,s),t,94)}syncCameraAndChunks(t){const e=this.computeEffectiveFov();Math.abs(e-this.lastEffectiveFov)>1e-4&&(this.camera.fov=e,this.camera.updateProjectionMatrix(),this.lastEffectiveFov=e);const n=kt.clamp((1-this.viewportAspect)/.55,0,1),s=this.path.sampleFrame(this.scrollS,this.camFrame),r=this.path.sampleFrame(this.scrollS+14,this.aheadFrame);this.ship.update(t,this.scrollS,this.config,this.path,s.position);const a=this.ship.getState(),l=this.scrollS+this.ship.leadDistance;this.combat.update(t,this.animTime,this.scrollS,l,a.x,a.jumpY,this.config,this.path,s.position,this.viewportAspect,()=>this.ship.applyClickPulse());const o=this.config.wispOpacity>.004,c=this.config.crossGridOpacity>.004;for(const x of this.chunks.values()){x.group.position.set(x.anchor.x-s.position.x,x.anchor.y-s.position.y,x.anchor.z-s.position.z);const S=x.data.sEnd>this.scrollS-2;x.wireMesh.visible=S,x.dotMesh.visible=S,x.shellMesh.visible=this.config.shellEnabled&&S,x.crossGridMesh.visible=c&&x.data.sEnd+16>this.scrollS,x.wispMesh.visible=o&&x.data.sEnd+54>this.scrollS}this.tmpAheadDir.subVectors(r.position,s.position),this.tmpAheadDir.lengthSq()>1e-6?(this.tmpAheadDir.normalize(),this.tmpForward.copy(s.tangent).lerp(this.tmpAheadDir,.34).normalize()):this.tmpForward.copy(s.tangent),this.tmpRight0.crossVectors(this.tmpForward,s.unbankedUp),this.tmpRight0.lengthSq()<1e-6?this.tmpRight0.set(1,0,0):this.tmpRight0.normalize(),this.tmpUp0.crossVectors(this.tmpRight0,this.tmpForward).normalize();const h=s.roll*this.config.cameraRollFollow+a.swayRoll*.14,p=Math.cos(h),f=Math.sin(h);this.tmpCamRight.copy(this.tmpRight0).multiplyScalar(p).addScaledVector(this.tmpUp0,f),this.tmpCamUp.copy(this.tmpRight0).multiplyScalar(-f).addScaledVector(this.tmpUp0,p);const m=a.x*(.28+n*.22),_=Math.max(0,a.jumpY)*.2,g=this.config.cameraOffsetX+this.dragXOffset+m,u=this.config.cameraHeight+n*1.15+this.dragHeightOffset+_;this.camera.position.copy(this.tmpCamRight).multiplyScalar(g).addScaledVector(this.tmpCamUp,u),this.tmpNegForward.copy(this.tmpForward).negate(),this.tmpBasisMat.makeBasis(this.tmpCamRight,this.tmpCamUp,this.tmpNegForward),this.tmpBaseQuat.setFromRotationMatrix(this.tmpBasisMat);const d=kt.degToRad(this.config.cameraPitch-n*3.8+this.dragPitchOffset),T=kt.degToRad(this.config.cameraYaw+this.dragYawOffset);this.tmpEuler.set(d,T,0,"YXZ"),this.tmpOffsetQuat.setFromEuler(this.tmpEuler),this.camera.quaternion.copy(this.tmpBaseQuat).multiply(this.tmpOffsetQuat)}ensureChunks(){const t=this.config.chunkLength,e=t*2.5,n=Math.max(this.config.farFadeEnd+t,t*5),s=Math.floor((this.scrollS-e)/t),r=Math.ceil((this.scrollS+n)/t);for(const[o,c]of this.chunks.entries())(o<s||o>r)&&(this.disposeChunk(c),this.chunks.delete(o));for(const o of this.exitPortsByChunk.keys())o<s-2&&this.exitPortsByChunk.delete(o);const a=this.config.wispOpacity>.004,l=this.config.crossGridOpacity>.004;for(let o=s;o<=r;o++){if(this.chunks.has(o))continue;const c=this.exitPortsByChunk.get(o-1)??[],h=Zm(o,this.config,c);this.exitPortsByChunk.set(o,h.exitPorts);const{anchor:p,wireGeometry:f,dotGeometry:m,shellGeometry:_}=jm(h,this.config,this.path),g=Dm(o,h.sStart,h.sEnd,this.config,this.path,p),u=Om(o,h.sStart,h.sEnd,this.config,this.path,p),d=new he(u,this.crossGridMaterial);d.frustumCulled=!1,d.visible=l;const T=new he(g,this.wispMaterial);T.frustumCulled=!1,T.visible=a;const x=new he(_,this.shellMaterial);x.frustumCulled=!1,x.visible=this.config.shellEnabled;const S=new he(f,this.wireMaterial);S.frustumCulled=!1;const R=new he(m,this.dotMaterial);R.frustumCulled=!1;const b=new tn;b.add(d),b.add(T),b.add(x),b.add(S),b.add(R),this.trackRoot.add(b),this.chunks.set(o,{chunkIndex:o,anchor:p,data:h,group:b,wireMesh:S,dotMesh:R,shellMesh:x,wispMesh:T,crossGridMesh:d})}}disposeChunk(t){this.trackRoot.remove(t.group),t.crossGridMesh.geometry.dispose(),t.wispMesh.geometry.dispose(),t.shellMesh.geometry.dispose(),t.wireMesh.geometry.dispose(),t.dotMesh.geometry.dispose()}updateAdaptiveDpr(t){this.perfCheckAccum+=t,!(this.perfCheckAccum<.85)&&(this.perfCheckAccum=0,this.fpsSmoothed<52&&this.frameMsSmoothed>7.5&&this.currentDpr>1?(this.currentDpr=Math.max(1,Math.round((this.currentDpr-.2)*20)/20),this.renderer.setPixelRatio(this.currentDpr)):this.fpsSmoothed>=58&&this.frameMsSmoothed<5&&this.currentDpr<this.maxDpr&&(this.currentDpr=Math.min(this.maxDpr,Math.round((this.currentDpr+.1)*20)/20),this.renderer.setPixelRatio(this.currentDpr)))}}const xl=document.getElementById("app");if(!xl)throw new Error("Missing #app root element");const ag=Cl();new rg(xl,ag);
