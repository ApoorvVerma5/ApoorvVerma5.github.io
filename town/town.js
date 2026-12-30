(()=>{var Js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},B1=0,Rf=1,H1=2;var Lc=1,V1=2,Ni=3,gi=0,en=1,gn=2,zn=0,Br=1,Bi=2,Cf=3,rc=4,G1=5,Os=100,W1=101,q1=102,Pf=103,Lf=104,X1=200,Y1=201,Z1=202,K1=203,Oh=204,Fh=205,j1=206,J1=207,$1=208,Q1=209,tx=210,ex=211,nx=212,ix=213,sx=214,rx=0,ox=1,ax=2,oc=3,cx=4,lx=5,hx=6,ux=7,lp=0,fx=1,dx=2,pi=0,px=1,mx=2,gx=3,xx=4,_x=5,yx=6,Df="attached",vx="detached",hp=300,Gr=301,Wr=302,qr=303,Bh=304,Dc=306,Vo=1e3,ni=1001,Hh=1002,on=1003,If=1004;var Po=1005;var dn=1006,sh=1007;var Oi=1008;var ss=1009,Mx=1010,bx=1011,M0=1012,up=1013,is=1014,di=1015,xi=1016,fp=1017,dp=1018,Hs=1020,wx=1021,xn=1023,Sx=1024,Ex=1025,Vs=1026,Xr=1027,Tx=1028,pp=1029,Ax=1030,mp=1031,gp=1033,rh=33776,oh=33777,ah=33778,ch=33779,kf=35840,zf=35841,Uf=35842,Nf=35843,xp=36196,Of=37492,Ff=37496,Bf=37808,Hf=37809,Vf=37810,Gf=37811,Wf=37812,qf=37813,Xf=37814,Yf=37815,Zf=37816,Kf=37817,jf=37818,Jf=37819,$f=37820,Qf=37821,lh=36492,td=36494,ed=36495,Rx=36283,nd=36284,id=36285,sd=36286;var ac=2300,cc=2301,hh=2302,rd=2400,od=2401,ad=2402;var _p=3e3,Gs=3001,Cx=3200,Px=3201,yp=0,Lx=1,Zn="",Oe="srgb",Hi="srgb-linear",b0="display-p3",Ic="display-p3-linear",lc="linear",ke="srgb",hc="rec709",uc="p3";var _r=7680;var cd=519,Dx=512,Ix=513,kx=514,vp=515,zx=516,Ux=517,Nx=518,Ox=519,Vh=35044,kc=35048;var ld="300 es",Gh=1035,Fi=2e3,fc=2001,_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=1234567,Fo=Math.PI/180,Go=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function pn(i,t,e){return Math.max(t,Math.min(e,i))}function w0(i,t){return(i%t+t)%t}function Fx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Bx(i,t,e){return i!==t?(e-i)/(t-i):0}function Bo(i,t,e){return(1-e)*i+e*t}function Hx(i,t,e,n){return Bo(i,t,1-Math.exp(-e*n))}function Vx(i,t=1){return t-Math.abs(w0(i,t*2)-t)}function Gx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xx(i,t){return i+Math.random()*(t-i)}function Yx(i){return i*(.5-Math.random())}function Zx(i){i!==void 0&&(hd=i);let t=hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kx(i){return i*Fo}function jx(i){return i*Go}function Wh(i){return(i&i-1)===0&&i!==0}function Jx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $x(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*u,l*d,a*h);break;case"YZY":i.set(l*d,a*c,l*u,a*h);break;case"ZXZ":i.set(l*u,l*d,a*c,a*h);break;case"XZX":i.set(a*c,l*g,l*m,a*h);break;case"YXY":i.set(l*m,a*c,l*g,a*h);break;case"ZYZ":i.set(l*g,l*m,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mp={DEG2RAD:Fo,RAD2DEG:Go,generateUUID:mi,clamp:pn,euclideanModulo:w0,mapLinear:Fx,inverseLerp:Bx,lerp:Bo,damp:Hx,pingpong:Vx,smoothstep:Gx,smootherstep:Wx,randInt:qx,randFloat:Xx,randFloatSpread:Yx,seededRandom:Zx,degToRad:Kx,radToDeg:jx,isPowerOfTwo:Wh,ceilPowerOfTwo:Jx,floorPowerOfTwo:dc,setQuaternionFromProperEuler:$x,normalize:Ce,denormalize:ii},Bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=s[0],f=s[3],p=s[6],y=s[1],_=s[4],v=s[7],b=s[2],w=s[5],S=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*f+a*_+l*w,r[6]=o*p+a*v+l*S,r[1]=h*x+c*y+u*b,r[4]=h*f+c*_+u*w,r[7]=h*p+c*v+u*S,r[2]=d*x+m*y+g*b,r[5]=d*f+m*_+g*w,r[8]=d*p+m*v+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,m=h*r-o*l,g=e*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*h-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uh.makeScale(t,e)),this}rotate(t){return this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uh=new de;function bp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qx(){let i=pc("canvas");return i.style.display="block",i}var ud={};function Ws(i){i in ud||(ud[i]=!0,console.warn(i))}var fd=new de().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dd=new de().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ia={[Hi]:{transfer:lc,primaries:hc,toReference:i=>i,fromReference:i=>i},[Oe]:{transfer:ke,primaries:hc,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ic]:{transfer:lc,primaries:uc,toReference:i=>i.applyMatrix3(dd),fromReference:i=>i.applyMatrix3(fd)},[b0]:{transfer:ke,primaries:uc,toReference:i=>i.convertSRGBToLinear().applyMatrix3(dd),fromReference:i=>i.applyMatrix3(fd).convertLinearToSRGB()}},t_=new Set([Hi,Ic]),Te={enabled:!0,_workingColorSpace:Hi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!t_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Ia[t].toReference,s=Ia[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ia[i].primaries},getTransfer:function(i){return i===Zn?lc:Ia[i].transfer}};function Hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fh(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,mc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yr===void 0&&(yr=pc("canvas")),yr.width=t.width,yr.height=t.height;let n=yr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hr(e[n]/255)*255):e[n]=Hr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e_=0,gc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dh(s[o].image)):r.push(dh(s[o]))}else r=dh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n_=0,An=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=dn,o=Oi,a=xn,l=ss,h=i.DEFAULT_ANISOTROPY,c=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=mi(),this.name="",this.source=new gc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Gs?Oe:Zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vo:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Hh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vo:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Hh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Oe?Gs:_p}set encoding(t){Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Gs?Oe:Zn}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=hp;An.DEFAULT_ANISOTROPY=1;var ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],m=l[5],g=l[9],x=l[2],f=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(m+1)/2,b=(p+1)/2,w=(c+d)/4,S=(u+x)/4,T=(g+f)/4;return _>v&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=S/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=S/r,s=T/r),this.set(n,s,r,e),this}let y=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-x)/y,this.z=(d-c)/y,this.w=Math.acos((h+m+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qh=class extends _i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Ws("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Gs?Oe:Zn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new An(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new gc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends qh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xc=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xh=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||h!==m||c!==g){let f=1-a,p=l*d+h*m+c*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),w=Math.atan2(b,p*y);f=Math.sin(f*w)/b,a=Math.sin(a*w)/b}let v=a*y;if(l=l*f+d*v,h=h*f+m*v,c=c*f+g*v,u=u*f+x*v,f===1-a){let b=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=b,h*=b,c*=b,u*=b}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+c*u+l*m-h*d,t[e+1]=l*g+c*d+h*u-a*m,t[e+2]=h*g+c*m+a*d-l*u,t[e+3]=c*g-a*u-l*d-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),u=a(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*m*g,this._y=h*m*u-d*c*g,this._z=h*c*g+d*m*u,this._w=h*c*u-d*m*g;break;case"YXZ":this._x=d*c*u+h*m*g,this._y=h*m*u-d*c*g,this._z=h*c*g-d*m*u,this._w=h*c*u+d*m*g;break;case"ZXY":this._x=d*c*u-h*m*g,this._y=h*m*u+d*c*g,this._z=h*c*g+d*m*u,this._w=h*c*u-d*m*g;break;case"ZYX":this._x=d*c*u-h*m*g,this._y=h*m*u+d*c*g,this._z=h*c*g-d*m*u,this._w=h*c*u+d*m*g;break;case"YZX":this._x=d*c*u+h*m*g,this._y=h*m*u+d*c*g,this._z=h*c*g-d*m*u,this._w=h*c*u-d*m*g;break;case"XZY":this._x=d*c*u-h*m*g,this._y=h*m*u-d*c*g,this._z=h*c*g+d*m*u,this._w=h*c*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(c-l)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(c-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ph=new W,pd=new si,Un=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lo),za.subVectors(this.max,Lo),vr.subVectors(t.a,Lo),Mr.subVectors(t.b,Lo),br.subVectors(t.c,Lo),Ji.subVectors(Mr,vr),$i.subVectors(br,Mr),Is.subVectors(vr,br);let e=[0,-Ji.z,Ji.y,0,-$i.z,$i.y,0,-Is.z,Is.y,Ji.z,0,-Ji.x,$i.z,0,-$i.x,Is.z,0,-Is.x,-Ji.y,Ji.x,0,-$i.y,$i.x,0,-Is.y,Is.x,0];return!mh(e,vr,Mr,br,za)||(e=[1,0,0,0,1,0,0,0,1],!mh(e,vr,Mr,br,za))?!1:(Ua.crossVectors(Ji,$i),e=[Ua.x,Ua.y,Ua.z],mh(e,vr,Mr,br,za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Di=[new W,new W,new W,new W,new W,new W,new W,new W],$n=new W,ka=new Un,vr=new W,Mr=new W,br=new W,Ji=new W,$i=new W,Is=new W,Lo=new W,za=new W,Ua=new W,ks=new W;function mh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),h=e.dot(ks),c=n.dot(ks);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var i_=new Un,Do=new W,gh=new W,Kn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(gh)),this.expandByPoint(Do.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new W,xh=new W,Na=new W,Qi=new W,_h=new W,Oa=new W,yh=new W,qs=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xh.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Na),a=Qi.dot(this.direction),l=-Qi.dot(Na),h=Qi.lengthSq(),c=Math.abs(1-o*o),u,d,m,g;if(c>0)if(u=o*l-a,d=o*a-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let x=1/c;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(Na,d),m}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){_h.subVectors(e,t),Oa.subVectors(n,t),yh.crossVectors(_h,Oa);let o=this.direction.dot(yh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,t);let l=a*this.direction.dot(Oa.crossVectors(Qi,Oa));if(l<0)return null;let h=a*this.direction.dot(_h.cross(Qi));if(h<0||l+h>o)return null;let c=-a*Qi.dot(yh);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,o,a,l,h,c,u,d,m,g,x,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,u,d,m,g,x,f)}set(t,e,n,s,r,o,a,l,h,c,u,d,m,g,x,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,m=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=m+g*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=g+m*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,m=l*u,g=h*c,x=h*u;e[0]=d+x*a,e[4]=g*a-m,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=m*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,m=l*u,g=h*c,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*c,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,m=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=g*h-m,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=m*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=x-d*u,e[8]=g*u+m,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=m*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,m=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=o*c,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s_,t,r_)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),ts.crossVectors(n,In),ts.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ts.crossVectors(n,In)),ts.normalize(),Fa.crossVectors(In,ts),s[0]=ts.x,s[4]=Fa.x,s[8]=In.x,s[1]=ts.y,s[5]=Fa.y,s[9]=In.y,s[2]=ts.z,s[6]=Fa.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],f=n[10],p=n[14],y=n[3],_=n[7],v=n[11],b=n[15],w=s[0],S=s[4],T=s[8],L=s[12],M=s[1],C=s[5],k=s[9],N=s[13],A=s[2],D=s[6],V=s[10],O=s[14],K=s[3],F=s[7],Z=s[11],Q=s[15];return r[0]=o*w+a*M+l*A+h*K,r[4]=o*S+a*C+l*D+h*F,r[8]=o*T+a*k+l*V+h*Z,r[12]=o*L+a*N+l*O+h*Q,r[1]=c*w+u*M+d*A+m*K,r[5]=c*S+u*C+d*D+m*F,r[9]=c*T+u*k+d*V+m*Z,r[13]=c*L+u*N+d*O+m*Q,r[2]=g*w+x*M+f*A+p*K,r[6]=g*S+x*C+f*D+p*F,r[10]=g*T+x*k+f*V+p*Z,r[14]=g*L+x*N+f*O+p*Q,r[3]=y*w+_*M+v*A+b*K,r[7]=y*S+_*C+v*D+b*F,r[11]=y*T+_*k+v*V+b*Z,r[15]=y*L+_*N+v*O+b*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],m=t[14],g=t[3],x=t[7],f=t[11],p=t[15];return g*(+r*l*u-s*h*u-r*a*d+n*h*d+s*a*m-n*l*m)+x*(+e*l*m-e*h*d+r*o*d-s*o*m+s*h*c-r*l*c)+f*(+e*h*u-e*a*m-r*o*u+n*o*m+r*a*c-n*h*c)+p*(-s*a*c-e*l*u+e*a*d+s*o*u-n*o*d+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],m=t[11],g=t[12],x=t[13],f=t[14],p=t[15],y=u*f*h-x*d*h+x*l*m-a*f*m-u*l*p+a*d*p,_=g*d*h-c*f*h-g*l*m+o*f*m+c*l*p-o*d*p,v=c*x*h-g*u*h+g*a*m-o*x*m-c*a*p+o*u*p,b=g*u*l-c*x*l-g*a*d+o*x*d+c*a*f-o*u*f,w=e*y+n*_+s*v+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=y*S,t[1]=(x*d*r-u*f*r-x*s*m+n*f*m+u*s*p-n*d*p)*S,t[2]=(a*f*r-x*l*r+x*s*h-n*f*h-a*s*p+n*l*p)*S,t[3]=(u*l*r-a*d*r-u*s*h+n*d*h+a*s*m-n*l*m)*S,t[4]=_*S,t[5]=(c*f*r-g*d*r+g*s*m-e*f*m-c*s*p+e*d*p)*S,t[6]=(g*l*r-o*f*r-g*s*h+e*f*h+o*s*p-e*l*p)*S,t[7]=(o*d*r-c*l*r+c*s*h-e*d*h-o*s*m+e*l*m)*S,t[8]=v*S,t[9]=(g*u*r-c*x*r-g*n*m+e*x*m+c*n*p-e*u*p)*S,t[10]=(o*x*r-g*a*r+g*n*h-e*x*h-o*n*p+e*a*p)*S,t[11]=(c*a*r-o*u*r-c*n*h+e*u*h+o*n*m-e*a*m)*S,t[12]=b*S,t[13]=(c*x*s-g*u*s+g*n*d-e*x*d-c*n*f+e*u*f)*S,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*f-e*a*f)*S,t[15]=(o*u*s-c*a*s+c*n*l-e*u*l-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,m=r*c,g=r*u,x=o*c,f=o*u,p=a*u,y=l*h,_=l*c,v=l*u,b=n.x,w=n.y,S=n.z;return s[0]=(1-(x+p))*b,s[1]=(m+v)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(m-v)*w,s[5]=(1-(d+p))*w,s[6]=(f+y)*w,s[7]=0,s[8]=(g+_)*S,s[9]=(f-y)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let h=1/r,c=1/o,u=1/a;return Qn.elements[0]*=h,Qn.elements[1]*=h,Qn.elements[2]*=h,Qn.elements[4]*=c,Qn.elements[5]*=c,Qn.elements[6]*=c,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Fi){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,g;if(a===Fi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fc)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fi){let l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(o-r),d=(e+t)*h,m=(n+s)*c,g,x;if(a===Fi)g=(o+r)*u,x=-2*u;else if(a===fc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wr=new W,Qn=new he,s_=new W(0,0,0),r_=new W(1,1,1),ts=new W,Fa=new W,In=new W,md=new he,gd=new si,_c=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_c.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o_=0,xd=new W,Sr=new si,ki=new he,Ba=new W,Io=new W,a_=new W,c_=new si,_d=new W(1,0,0),yd=new W(0,1,0),vd=new W(0,0,1),l_={type:"added"},h_={type:"removed"},an=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new _c,n=new si,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new de}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(_d,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_d,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Io,Ba,this.up):ki.lookAt(Ba,Io,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(ki),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(l_)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h_)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,a_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,c_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new W(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new W,zi=new W,vh=new W,Ui=new W,Er=new W,Tr=new W,Md=new W,Mh=new W,bh=new W,wh=new W,Bs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),zi.subVectors(n,e),vh.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(zi),l=ti.dot(vh),h=zi.dot(zi),c=zi.dot(vh),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(h*l-a*c)*d,g=(o*c-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),zi.subVectors(t,e),ti.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ti.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),Tr.subVectors(r,n),Mh.subVectors(t,n);let l=Er.dot(Mh),h=Tr.dot(Mh);if(l<=0&&h<=0)return e.copy(n);bh.subVectors(t,s);let c=Er.dot(bh),u=Tr.dot(bh);if(c>=0&&u<=c)return e.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(Er,o);wh.subVectors(t,r);let m=Er.dot(wh),g=Tr.dot(wh);if(g>=0&&m<=g)return e.copy(r);let x=m*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Tr,a);let f=c*g-m*u;if(f<=0&&u-c>=0&&m-g>=0)return Md.subVectors(r,s),a=(u-c)/(u-c+(m-g)),e.copy(s).addScaledVector(Md,a);let p=1/(f+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Er,o).addScaledVector(Tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Sh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=w0(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sh(o,r,t+1/3),this.g=Sh(o,r,t),this.b=Sh(o,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=wp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}copyLinearToSRGB(t){return this.r=fh(t.r),this.g=fh(t.g),this.b=fh(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Te.fromWorkingColorSpace(fn.copy(this),t),Math.round(pn(fn.r*255,0,255))*65536+Math.round(pn(fn.g*255,0,255))*256+Math.round(pn(fn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Oe){Te.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(Ha);let n=Bo(es.h,Ha.h,e),s=Bo(es.s,Ha.s,e),r=Bo(es.l,Ha.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Yt;Yt.NAMES=wp;var u_=0,rs=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Br,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Fh,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=oc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oh&&(n.blendSrc=this.blendSrc),this.blendDst!==Fh&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oc&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new W,Va=new Bt,pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Ws("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vh&&(t.usage=this.usage),t}};var Yr=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yc=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}};var f_=0,Yn=new he,Eh=new an,Ar=new W,kn=new Un,ko=new Un,tn=new W,Fe=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bp(t)?yc:Yr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Me(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(kn.min,ko.min),kn.expandByPoint(tn),tn.addVectors(kn.max,ko.max),kn.expandByPoint(tn)):(kn.expandByPoint(ko.min),kn.expandByPoint(ko.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)tn.fromBufferAttribute(a,h),l&&(Ar.fromBufferAttribute(t,h),tn.add(Ar)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let M=0;M<a;M++)h[M]=new W,c[M]=new W;let u=new W,d=new W,m=new W,g=new Bt,x=new Bt,f=new Bt,p=new W,y=new W;function _(M,C,k){u.fromArray(s,M*3),d.fromArray(s,C*3),m.fromArray(s,k*3),g.fromArray(o,M*2),x.fromArray(o,C*2),f.fromArray(o,k*2),d.sub(u),m.sub(u),x.sub(g),f.sub(g);let N=1/(x.x*f.y-f.x*x.y);isFinite(N)&&(p.copy(d).multiplyScalar(f.y).addScaledVector(m,-x.y).multiplyScalar(N),y.copy(m).multiplyScalar(x.x).addScaledVector(d,-f.x).multiplyScalar(N),h[M].add(p),h[C].add(p),h[k].add(p),c[M].add(y),c[C].add(y),c[k].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let M=0,C=v.length;M<C;++M){let k=v[M],N=k.start,A=k.count;for(let D=N,V=N+A;D<V;D+=3)_(n[D+0],n[D+1],n[D+2])}let b=new W,w=new W,S=new W,T=new W;function L(M){S.fromArray(r,M*3),T.copy(S);let C=h[M];b.copy(C),b.sub(S.multiplyScalar(S.dot(C))).normalize(),w.crossVectors(T,C);let N=w.dot(c[M])<0?-1:1;l[M*4]=b.x,l[M*4+1]=b.y,l[M*4+2]=b.z,l[M*4+3]=N}for(let M=0,C=v.length;M<C;++M){let k=v[M],N=k.start,A=k.count;for(let D=N,V=N+A;D<V;D+=3)L(n[D+0]),L(n[D+1]),L(n[D+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,h=new W,c=new W,u=new W;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),x=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,f),a.add(c),l.add(c),h.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),m=0,g=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*c;for(let p=0;p<c;p++)d[g++]=h[m++]}return new pe(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let m=h[u];c.push(m.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,m=u.length;d<m;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bd=new he,zs=new qs,Ga=new Kn,wd=new W,Rr=new W,Cr=new W,Pr=new W,Th=new W,Wa=new W,qa=new Bt,Xa=new Bt,Ya=new Bt,Sd=new W,Ed=new W,Td=new W,Za=new W,Ka=new W,le=class extends an{constructor(t=new Fe,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(Th.fromBufferAttribute(u,t),o?Wa.addScaledVector(Th,c):Wa.addScaledVector(Th.sub(e),c))}e.add(Wa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(Ga.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ga,wd)===null||zs.origin.distanceToSquared(wd)>(t.far-t.near)**2))&&(bd.copy(r).invert(),zs.copy(t.ray).applyMatrix4(bd),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=o[f.materialIndex],y=Math.max(f.start,m.start),_=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,b=_;v<b;v+=3){let w=a.getX(v),S=a.getX(v+1),T=a.getX(v+2);s=ja(this,p,t,n,h,c,u,w,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let y=a.getX(f),_=a.getX(f+1),v=a.getX(f+2);s=ja(this,o,t,n,h,c,u,y,_,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=o[f.materialIndex],y=Math.max(f.start,m.start),_=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,b=_;v<b;v+=3){let w=v,S=v+1,T=v+2;s=ja(this,p,t,n,h,c,u,w,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let y=f,_=f+1,v=f+2;s=ja(this,o,t,n,h,c,u,y,_,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function d_(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Ka);return h<e.near||h>e.far?null:{distance:h,point:Ka.clone(),object:i}}function ja(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Rr),i.getVertexPosition(l,Cr),i.getVertexPosition(h,Pr);let c=d_(i,t,e,n,Rr,Cr,Pr,Za);if(c){s&&(qa.fromBufferAttribute(s,a),Xa.fromBufferAttribute(s,l),Ya.fromBufferAttribute(s,h),c.uv=Bs.getInterpolation(Za,Rr,Cr,Pr,qa,Xa,Ya,new Bt)),r&&(qa.fromBufferAttribute(r,a),Xa.fromBufferAttribute(r,l),Ya.fromBufferAttribute(r,h),c.uv1=Bs.getInterpolation(Za,Rr,Cr,Pr,qa,Xa,Ya,new Bt),c.uv2=c.uv1),o&&(Sd.fromBufferAttribute(o,a),Ed.fromBufferAttribute(o,l),Td.fromBufferAttribute(o,h),c.normal=Bs.getInterpolation(Za,Rr,Cr,Pr,Sd,Ed,Td,new W),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new W,materialIndex:0};Bs.getNormal(Rr,Cr,Pr,u.normal),c.face=u}return c}var qo=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(u,2));function g(x,f,p,y,_,v,b,w,S,T,L){let M=v/S,C=b/T,k=v/2,N=b/2,A=w/2,D=S+1,V=T+1,O=0,K=0,F=new W;for(let Z=0;Z<V;Z++){let Q=Z*C-N;for(let P=0;P<D;P++){let z=P*M-k;F[x]=z*y,F[f]=Q*_,F[p]=A,h.push(F.x,F.y,F.z),F[x]=0,F[f]=0,F[p]=w>0?1:-1,c.push(F.x,F.y,F.z),u.push(P/S),u.push(1-Z/T),O+=1}}for(let Z=0;Z<T;Z++)for(let Q=0;Q<S;Q++){let P=d+Q+D*Z,z=d+Q+D*(Z+1),E=d+(Q+1)+D*(Z+1),U=d+(Q+1)+D*Z;l.push(P,z,U),l.push(z,E,U),K+=6}a.addGroup(m,K,L),m+=K,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=Zr(i[e]);for(let s in n)t[s]=n[s]}return t}function p_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sp(i){return i.getRenderTarget()===null?i.outputColorSpace:Te.workingColorSpace}var S0={clone:Zr,merge:Mn},m_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m_,this.fragmentShader=g_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=p_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vc=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new W,Ad=new Bt,Rd=new Bt,mn=class extends vc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Ad,Rd),e.subVectors(Rd,Ad)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lr=-90,Dr=1,Yh=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new mn(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new mn(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new mn(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let l=new mn(Lr,Dr,t,e);l.layers=this.layers,this.add(l);let h=new mn(Lr,Dr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mc=class extends An{constructor(t,e,n,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Gr,super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zh=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Ws("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Gs?Oe:Zn),this.texture=new Mc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qo(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:zn});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=dn),new Yh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ah=new W,x_=new W,__=new de,ei=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ah.subVectors(n,e).cross(x_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ah),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||__.getNormalMatrix(t),s=this.coplanarPoint(Ah).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new Kn,Ja=new W,Xs=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],m=s[8],g=s[9],x=s[10],f=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,d-h,f-m,v-p).normalize(),n[1].setComponents(l+r,d+h,f+m,v+p).normalize(),n[2].setComponents(l+o,d+c,f+g,v+y).normalize(),n[3].setComponents(l-o,d-c,f-g,v-y).normalize(),n[4].setComponents(l-a,d-u,f-x,v-_).normalize(),e===Fi)n[5].setComponents(l+a,d+u,f+x,v+_).normalize();else if(e===fc)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ep(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function y_(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,c){let u=h.array,d=h.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,d),h.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,c,u){let d=c.array,m=c._updateRange,g=c.updateRanges;if(i.bindBuffer(u,h),m.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let x=0,f=g.length;x<f;x++){let p=g[x];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),c.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=n.get(h);c&&(i.deleteBuffer(c.buffer),n.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let d=n.get(h);(!d||d.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);if(u===void 0)n.set(h,s(h,c));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,c),u.version=h.version}}return{get:o,remove:a,update:l}}var Kr=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=e/l,m=[],g=[],x=[],f=[];for(let p=0;p<c;p++){let y=p*d-o;for(let _=0;_<h;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),f.push(_/a),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+h*p,v=y+h*(p+1),b=y+1+h*(p+1),w=y+1+h*p;m.push(_,v,w),m.push(v,b,w)}this.setIndex(m),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},v_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M_=`#ifdef USE_ALPHAHASH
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
#endif`,b_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T_=`#ifdef USE_AOMAP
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
#endif`,A_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R_=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,C_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,P_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I_=`#ifdef USE_IRIDESCENCE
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
#endif`,k_=`#ifdef USE_BUMPMAP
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,G_=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,W_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q_=`vec3 transformedNormal = objectNormal;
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
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j_="gl_FragColor = linearToOutputTexel( gl_FragColor );",J_=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$_=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,cy=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fy=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,dy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_y=`PhysicalMaterial material;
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
#endif`,yy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,vy=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ty=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Py=`#if defined( USE_POINTS_UV )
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
#endif`,Ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iy=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ky=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,zy=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pv=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
	#endif
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,kv=`uniform vec3 diffuse;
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
}`,zv=`#define LAMBERT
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
}`,Uv=`#define LAMBERT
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
}`,Nv=`#define MATCAP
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
}`,Ov=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Vv=`#define PHONG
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
}`,Gv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,qv=`#define TOON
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
}`,Xv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,jv=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,$v=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:v_,alphahash_pars_fragment:M_,alphamap_fragment:b_,alphamap_pars_fragment:w_,alphatest_fragment:S_,alphatest_pars_fragment:E_,aomap_fragment:T_,aomap_pars_fragment:A_,batching_pars_vertex:R_,batching_vertex:C_,begin_vertex:P_,beginnormal_vertex:L_,bsdfs:D_,iridescence_fragment:I_,bumpmap_pars_fragment:k_,clipping_planes_fragment:z_,clipping_planes_pars_fragment:U_,clipping_planes_pars_vertex:N_,clipping_planes_vertex:O_,color_fragment:F_,color_pars_fragment:B_,color_pars_vertex:H_,color_vertex:V_,common:G_,cube_uv_reflection_fragment:W_,defaultnormal_vertex:q_,displacementmap_pars_vertex:X_,displacementmap_vertex:Y_,emissivemap_fragment:Z_,emissivemap_pars_fragment:K_,colorspace_fragment:j_,colorspace_pars_fragment:J_,envmap_fragment:$_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:ty,envmap_pars_vertex:ey,envmap_physical_pars_fragment:dy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:sy,fog_fragment:ry,fog_pars_fragment:oy,gradientmap_pars_fragment:ay,lightmap_fragment:cy,lightmap_pars_fragment:ly,lights_lambert_fragment:hy,lights_lambert_pars_fragment:uy,lights_pars_begin:fy,lights_toon_fragment:py,lights_toon_pars_fragment:my,lights_phong_fragment:gy,lights_phong_pars_fragment:xy,lights_physical_fragment:_y,lights_physical_pars_fragment:yy,lights_fragment_begin:vy,lights_fragment_maps:My,lights_fragment_end:by,logdepthbuf_fragment:wy,logdepthbuf_pars_fragment:Sy,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:Ty,map_fragment:Ay,map_pars_fragment:Ry,map_particle_fragment:Cy,map_particle_pars_fragment:Py,metalnessmap_fragment:Ly,metalnessmap_pars_fragment:Dy,morphcolor_vertex:Iy,morphnormal_vertex:ky,morphtarget_pars_vertex:zy,morphtarget_vertex:Uy,normal_fragment_begin:Ny,normal_fragment_maps:Oy,normal_pars_fragment:Fy,normal_pars_vertex:By,normal_vertex:Hy,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Gy,clearcoat_normal_fragment_maps:Wy,clearcoat_pars_fragment:qy,iridescence_pars_fragment:Xy,opaque_fragment:Yy,packing:Zy,premultiplied_alpha_fragment:Ky,project_vertex:jy,dithering_fragment:Jy,dithering_pars_fragment:$y,roughnessmap_fragment:Qy,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:cv,specularmap_fragment:lv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:fv,transmission_fragment:dv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:xv,worldpos_vertex:_v,background_vert:yv,background_frag:vv,backgroundCube_vert:Mv,backgroundCube_frag:bv,cube_vert:wv,cube_frag:Sv,depth_vert:Ev,depth_frag:Tv,distanceRGBA_vert:Av,distanceRGBA_frag:Rv,equirect_vert:Cv,equirect_frag:Pv,linedashed_vert:Lv,linedashed_frag:Dv,meshbasic_vert:Iv,meshbasic_frag:kv,meshlambert_vert:zv,meshlambert_frag:Uv,meshmatcap_vert:Nv,meshmatcap_frag:Ov,meshnormal_vert:Fv,meshnormal_frag:Bv,meshphong_vert:Hv,meshphong_frag:Vv,meshphysical_vert:Gv,meshphysical_frag:Wv,meshtoon_vert:qv,meshtoon_frag:Xv,points_vert:Yv,points_frag:Zv,shadow_vert:Kv,shadow_frag:jv,sprite_vert:Jv,sprite_frag:$v},kt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},fi={basic:{uniforms:Mn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Mn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Mn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Mn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Mn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Mn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Mn([kt.points,kt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Mn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Mn([kt.common,kt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Mn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Mn([kt.sprite,kt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Mn([kt.common,kt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Mn([kt.lights,kt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};fi.physical={uniforms:Mn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var $a={r:0,b:0,g:0};function Qv(i,t,e,n,s,r,o){let a=new Yt(0),l=r===!0?0:1,h,c,u=null,d=0,m=null;function g(f,p){let y=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Dc)?(c===void 0&&(c=new le(new qo(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Zr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Te.getTransfer(_.colorSpace)!==ke,(u!==_||d!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,m=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new le(new Kr(2,2),new Be({name:"BackgroundMaterial",uniforms:Zr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Te.getTransfer(_.colorSpace)!==ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,m=i.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null))}function x(f,p){f.getRGB($a,Sp(i)),n.buffers.color.setClear($a.r,$a.g,$a.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(f,p=1){a.set(f),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,x(a,l)},render:g}}function t2(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=f(null),h=l,c=!1;function u(A,D,V,O,K){let F=!1;if(o){let Z=x(O,V,D);h!==Z&&(h=Z,m(h.object)),F=p(A,O,V,K),F&&y(A,O,V,K)}else{let Z=D.wireframe===!0;(h.geometry!==O.id||h.program!==V.id||h.wireframe!==Z)&&(h.geometry=O.id,h.program=V.id,h.wireframe=Z,F=!0)}K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(F||c)&&(c=!1,T(A,D,V,O),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(A){return n.isWebGL2?i.bindVertexArray(A):r.bindVertexArrayOES(A)}function g(A){return n.isWebGL2?i.deleteVertexArray(A):r.deleteVertexArrayOES(A)}function x(A,D,V){let O=V.wireframe===!0,K=a[A.id];K===void 0&&(K={},a[A.id]=K);let F=K[D.id];F===void 0&&(F={},K[D.id]=F);let Z=F[O];return Z===void 0&&(Z=f(d()),F[O]=Z),Z}function f(A){let D=[],V=[],O=[];for(let K=0;K<s;K++)D[K]=0,V[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:O,object:A,attributes:{},index:null}}function p(A,D,V,O){let K=h.attributes,F=D.attributes,Z=0,Q=V.getAttributes();for(let P in Q)if(Q[P].location>=0){let E=K[P],U=F[P];if(U===void 0&&(P==="instanceMatrix"&&A.instanceMatrix&&(U=A.instanceMatrix),P==="instanceColor"&&A.instanceColor&&(U=A.instanceColor)),E===void 0||E.attribute!==U||U&&E.data!==U.data)return!0;Z++}return h.attributesNum!==Z||h.index!==O}function y(A,D,V,O){let K={},F=D.attributes,Z=0,Q=V.getAttributes();for(let P in Q)if(Q[P].location>=0){let E=F[P];E===void 0&&(P==="instanceMatrix"&&A.instanceMatrix&&(E=A.instanceMatrix),P==="instanceColor"&&A.instanceColor&&(E=A.instanceColor));let U={};U.attribute=E,E&&E.data&&(U.data=E.data),K[P]=U,Z++}h.attributes=K,h.attributesNum=Z,h.index=O}function _(){let A=h.newAttributes;for(let D=0,V=A.length;D<V;D++)A[D]=0}function v(A){b(A,0)}function b(A,D){let V=h.newAttributes,O=h.enabledAttributes,K=h.attributeDivisors;V[A]=1,O[A]===0&&(i.enableVertexAttribArray(A),O[A]=1),K[A]!==D&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,D),K[A]=D)}function w(){let A=h.newAttributes,D=h.enabledAttributes;for(let V=0,O=D.length;V<O;V++)D[V]!==A[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function S(A,D,V,O,K,F,Z){Z===!0?i.vertexAttribIPointer(A,D,V,K,F):i.vertexAttribPointer(A,D,V,O,K,F)}function T(A,D,V,O){if(n.isWebGL2===!1&&(A.isInstancedMesh||O.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let K=O.attributes,F=V.getAttributes(),Z=D.defaultAttributeValues;for(let Q in F){let P=F[Q];if(P.location>=0){let z=K[Q];if(z===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),z!==void 0){let E=z.normalized,U=z.itemSize,G=e.get(z);if(G===void 0)continue;let Y=G.buffer,tt=G.type,st=G.bytesPerElement,gt=n.isWebGL2===!0&&(tt===i.INT||tt===i.UNSIGNED_INT||z.gpuType===up);if(z.isInterleavedBufferAttribute){let it=z.data,H=it.stride,_t=z.offset;if(it.isInstancedInterleavedBuffer){for(let ut=0;ut<P.locationSize;ut++)b(P.location+ut,it.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ut=0;ut<P.locationSize;ut++)v(P.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ut=0;ut<P.locationSize;ut++)S(P.location+ut,U/P.locationSize,tt,E,H*st,(_t+U/P.locationSize*ut)*st,gt)}else{if(z.isInstancedBufferAttribute){for(let it=0;it<P.locationSize;it++)b(P.location+it,z.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let it=0;it<P.locationSize;it++)v(P.location+it);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let it=0;it<P.locationSize;it++)S(P.location+it,U/P.locationSize,tt,E,U*st,U/P.locationSize*it*st,gt)}}else if(Z!==void 0){let E=Z[Q];if(E!==void 0)switch(E.length){case 2:i.vertexAttrib2fv(P.location,E);break;case 3:i.vertexAttrib3fv(P.location,E);break;case 4:i.vertexAttrib4fv(P.location,E);break;default:i.vertexAttrib1fv(P.location,E)}}}}w()}function L(){k();for(let A in a){let D=a[A];for(let V in D){let O=D[V];for(let K in O)g(O[K].object),delete O[K];delete D[V]}delete a[A]}}function M(A){if(a[A.id]===void 0)return;let D=a[A.id];for(let V in D){let O=D[V];for(let K in O)g(O[K].object),delete O[K];delete D[V]}delete a[A.id]}function C(A){for(let D in a){let V=a[D];if(V[A.id]===void 0)continue;let O=V[A.id];for(let K in O)g(O[K].object),delete O[K];delete V[A.id]}}function k(){N(),c=!0,h!==l&&(h=l,m(h.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:k,resetDefaultState:N,dispose:L,releaseStatesOfGeometry:M,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:v,disableUnusedAttributes:w}}function e2(i,t,e,n){let s=n.isWebGL2,r;function o(c){r=c}function a(c,u){i.drawArrays(r,c,u),e.update(u,r,1)}function l(c,u,d){if(d===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,c,u,d),e.update(u,r,d)}function h(c,u,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(c[g],u[g]);else{m.multiDrawArraysWEBGL(r,c,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function n2(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=o||t.has("WEBGL_draw_buffers"),c=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,v=o||t.has("OES_texture_float"),b=_&&v,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:f,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:b,maxSamples:w}}function i2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ei,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?c(null):h();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=c(g,d,_,m);for(let b=0;b!==_;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,m,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let p=m+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<p)&&(f=new Float32Array(p));for(let _=0,v=m;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(f,v),f[v+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function s2(i){let t=new WeakMap;function e(o,a){return a===qr?o.mapping=Gr:a===Bh&&(o.mapping=Wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qr||a===Bh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Zh(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jr=class extends vc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Or=4,Cd=[.125,.215,.35,.446,.526,.582],Fs=20,Rh=new jr,Pd=new Yt,Ch=null,Ph=0,Lh=0,Ns=(1+Math.sqrt(5))/2,Ir=1/Ns,Ld=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,Ns,Ir),new W(0,Ns,-Ir),new W(Ir,0,Ns),new W(-Ir,0,Ns),new W(Ns,Ir,0),new W(-Ns,Ir,0)],Jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ch,Ph,Lh),t.scissorTest=!1,Qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:xi,format:xn,colorSpace:Hi,depthBuffer:!1},s=Dd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r2(r)),this._blurMaterial=o2(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Rh)}_sceneToCubeUV(t,e,n,s){let a=new mn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Pd),c.toneMapping=pi,c.autoClear=!1;let m=new yi({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new le(new qo,m),x=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,x=!0):(m.color.copy(Pd),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let _=this._cubeSize;Qa(s,y*_,p>2?_:0,_,_),c.setRenderTarget(s),x&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Gr||t.mapping===Wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Qa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Rh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ld[(s-1)%Ld.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new le(this._lodPlanes[s],h),d=h.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Fs-1),x=r/g,f=isFinite(r)?1+Math.floor(c*x):Fs;f>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Fs}`);let p=[],y=0;for(let S=0;S<Fs;++S){let T=S/x,L=Math.exp(-T*T/2);p.push(L),S===0?y+=L:S<f&&(y+=2*L)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let v=this._sizeLods[s],b=3*v*(s>_-Or?s-_+Or:0),w=4*(this._cubeSize-v);Qa(e,b,w,3*v,2*v),l.setRenderTarget(e),l.render(u,Rh)}};function r2(i){let t=[],e=[],n=[],s=i,r=i-Or+1+Cd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Or?l=Cd[o-i+Or-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,g=6,x=3,f=2,p=1,y=new Float32Array(x*g*m),_=new Float32Array(f*g*m),v=new Float32Array(p*g*m);for(let w=0;w<m;w++){let S=w%3*2/3-1,T=w>2?0:-1,L=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];y.set(L,x*g*w),_.set(d,f*g*w);let M=[w,w,w,w,w,w];v.set(M,p*g*w)}let b=new Fe;b.setAttribute("position",new pe(y,x)),b.setAttribute("uv",new pe(_,f)),b.setAttribute("faceIndex",new pe(v,p)),t.push(b),s>Or&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dd(i,t,e){let n=new _n(i,t,e);return n.texture.mapping=Dc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function o2(i,t,e){let n=new Float32Array(Fs),s=new W(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:E0(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Id(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:E0(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function kd(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:E0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function E0(){return`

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
	`}function a2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===qr||l===Bh,c=l===Gr||l===Wr;if(h||c)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Jr(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(h&&u&&u.height>0||c&&u&&s(u)){e===null&&(e=new Jr(i));let d=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function c2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l2(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let f=0,p=x.length;f<p;f++)t.remove(x[f])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let f=0,p=x.length;f<p;f++)t.update(x[f],i.ARRAY_BUFFER)}}function h(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let _=0,v=y.length;_<v;_+=3){let b=y[_+0],w=y[_+1],S=y[_+2];d.push(b,w,w,S,S,b)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let b=_+0,w=_+1,S=_+2;d.push(b,w,w,S,S,b)}}else return;let f=new(bp(d)?yc:Yr)(d,1);f.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,f)}function c(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function h2(i,t,e,n){let s=n.isWebGL2,r;function o(m){r=m}let a,l;function h(m){a=m.type,l=m.bytesPerElement}function c(m,g){i.drawElements(r,g,a,m*l),e.update(g,r,1)}function u(m,g,x){if(x===0)return;let f,p;if(s)f=i,p="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](r,g,a,m*l,x),e.update(g,r,x)}function d(m,g,x){if(x===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<x;p++)this.render(m[p]/l,g[p]);else{f.multiDrawElementsWEBGL(r,g,0,a,m,0,x);let p=0;for(let y=0;y<x;y++)p+=g[y];e.update(p,r,1)}}this.setMode=o,this.setIndex=h,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function u2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f2(i,t){return i[0]-t[0]}function d2(i,t){return Math.abs(t[1])-Math.abs(i[1])}function p2(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new ze,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,c,u){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=m!==void 0?m.length:0,x=r.get(c);if(x===void 0||x.count!==g){let A=function(){k.dispose(),r.delete(c),c.removeEventListener("dispose",A)};x!==void 0&&x.texture.dispose();let y=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,b=c.morphAttributes.position||[],w=c.morphAttributes.normal||[],S=c.morphAttributes.color||[],T=0;y===!0&&(T=1),_===!0&&(T=2),v===!0&&(T=3);let L=c.attributes.position.count*T,M=1;L>t.maxTextureSize&&(M=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let C=new Float32Array(L*M*4*g),k=new xc(C,L,M,g);k.type=di,k.needsUpdate=!0;let N=T*4;for(let D=0;D<g;D++){let V=b[D],O=w[D],K=S[D],F=L*M*4*D;for(let Z=0;Z<V.count;Z++){let Q=Z*N;y===!0&&(o.fromBufferAttribute(V,Z),C[F+Q+0]=o.x,C[F+Q+1]=o.y,C[F+Q+2]=o.z,C[F+Q+3]=0),_===!0&&(o.fromBufferAttribute(O,Z),C[F+Q+4]=o.x,C[F+Q+5]=o.y,C[F+Q+6]=o.z,C[F+Q+7]=0),v===!0&&(o.fromBufferAttribute(K,Z),C[F+Q+8]=o.x,C[F+Q+9]=o.y,C[F+Q+10]=o.z,C[F+Q+11]=K.itemSize===4?o.w:1)}}x={count:g,texture:k,size:new Bt(L,M)},r.set(c,x),c.addEventListener("dispose",A)}let f=0;for(let y=0;y<d.length;y++)f+=d[y];let p=c.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let m=d===void 0?0:d.length,g=n[c.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[c.id]=g}for(let _=0;_<m;_++){let v=g[_];v[0]=_,v[1]=d[_]}g.sort(d2);for(let _=0;_<8;_++)_<m&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(f2);let x=c.morphAttributes.position,f=c.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let v=a[_],b=v[0],w=v[1];b!==Number.MAX_SAFE_INTEGER&&w?(x&&c.getAttribute("morphTarget"+_)!==x[b]&&c.setAttribute("morphTarget"+_,x[b]),f&&c.getAttribute("morphNormal"+_)!==f[b]&&c.setAttribute("morphNormal"+_,f[b]),s[_]=w,p+=w):(x&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),f&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),s[_]=0)}let y=c.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function m2(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var $r=class extends An{constructor(t,e,n,s,r,o,a,l,h,c){if(c=c!==void 0?c:Vs,c!==Vs&&c!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Vs&&(n=is),n===void 0&&c===Xr&&(n=Hs),super(null,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Tp=new An,Ap=new $r(1,1);Ap.compareFunction=vp;var Rp=new xc,Cp=new Xh,Pp=new Mc,zd=[],Ud=[],Nd=new Float32Array(16),Od=new Float32Array(9),Fd=new Float32Array(4);function ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=Ud[t];e===void 0&&(e=new Int32Array(t),Ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function _2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function v2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(je(e,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),Je(e,n)}}function M2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(je(e,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Je(e,n)}}function b2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(je(e,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),Je(e,n)}}function w2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function E2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function T2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function A2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function R2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function C2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function P2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function L2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Ap:Tp;e.setTexture2D(t||r,s)}function D2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cp,s)}function I2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pp,s)}function k2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rp,s)}function z2(i){switch(i){case 5126:return g2;case 35664:return x2;case 35665:return _2;case 35666:return y2;case 35674:return v2;case 35675:return M2;case 35676:return b2;case 5124:case 35670:return w2;case 35667:case 35671:return S2;case 35668:case 35672:return E2;case 35669:case 35673:return T2;case 5125:return A2;case 36294:return R2;case 36295:return C2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return k2}}function U2(i,t){i.uniform1fv(this.addr,t)}function N2(i,t){let e=ro(t,this.size,2);i.uniform2fv(this.addr,e)}function O2(i,t){let e=ro(t,this.size,3);i.uniform3fv(this.addr,e)}function F2(i,t){let e=ro(t,this.size,4);i.uniform4fv(this.addr,e)}function B2(i,t){let e=ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H2(i,t){let e=ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V2(i,t){let e=ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G2(i,t){i.uniform1iv(this.addr,t)}function W2(i,t){i.uniform2iv(this.addr,t)}function q2(i,t){i.uniform3iv(this.addr,t)}function X2(i,t){i.uniform4iv(this.addr,t)}function Y2(i,t){i.uniform1uiv(this.addr,t)}function Z2(i,t){i.uniform2uiv(this.addr,t)}function K2(i,t){i.uniform3uiv(this.addr,t)}function j2(i,t){i.uniform4uiv(this.addr,t)}function J2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Tp,r[o])}function $2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cp,r[o])}function Q2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pp,r[o])}function tM(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rp,r[o])}function eM(i){switch(i){case 5126:return U2;case 35664:return N2;case 35665:return O2;case 35666:return F2;case 35674:return B2;case 35675:return H2;case 35676:return V2;case 5124:case 35670:return G2;case 35667:case 35671:return W2;case 35668:case 35672:return q2;case 35669:case 35673:return X2;case 5125:return Y2;case 36294:return Z2;case 36295:return K2;case 36296:return j2;case 35678:case 36198:case 36298:case 36306:case 35682:return J2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return tM}}var Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z2(e.type)}},jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eM(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Bd(i,t){i.seq.push(t),i.map[t.id]=t}function nM(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Bd(e,h===void 0?new Kh(a,i,t):new jh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Jh(a),Bd(e,u)),e=u}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);nM(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var iM=37297,sM=0;function rM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function oM(i){let t=Te.getPrimaries(Te.workingColorSpace),e=Te.getPrimaries(i),n;switch(t===e?n="":t===uc&&e===hc?n="LinearDisplayP3ToLinearSRGB":t===hc&&e===uc&&(n="LinearSRGBToLinearDisplayP3"),i){case Hi:case Ic:return[n,"LinearTransferOETF"];case Oe:case b0:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Vd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+rM(i.getShaderSource(t),o)}else return s}function aM(i,t){let e=oM(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function cM(i,t){let e;switch(t){case px:e="Linear";break;case mx:e="Reinhard";break;case gx:e="OptimizedCineon";break;case xx:e="ACESFilmic";break;case yx:e="AgX";break;case _x:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function lM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Fr).join(`
`)}function hM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function uM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fr(i){return i!==""}function Gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(dM,mM)}var pM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function mM(i,t){let e=ie[t];if(e===void 0){let n=pM.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $h(e)}var gM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(gM,xM)}function xM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(t+=`precision ${i.precision} sampler3D;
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
		`),i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _M(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===V1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function yM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gr:case Wr:t="ENVMAP_TYPE_CUBE";break;case Dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vM(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Wr&&(t="ENVMAP_MODE_REFRACTION"),t}function MM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lp:t="ENVMAP_BLENDING_MULTIPLY";break;case fx:t="ENVMAP_BLENDING_MIX";break;case dx:t="ENVMAP_BLENDING_ADD";break}return t}function bM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_M(e),h=yM(e),c=vM(e),u=MM(e),d=bM(e),m=e.isWebGL2?"":lM(e),g=hM(e),x=uM(r),f=s.createProgram(),p,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Fr).join(`
`),p.length>0&&(p+=`
`),y=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Fr).join(`
`),y.length>0&&(y+=`
`)):(p=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),y=[m,Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ie.tonemapping_pars_fragment:"",e.toneMapping!==pi?cM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,aM("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),o=$h(o),o=Gd(o,e),o=Wd(o,e),a=$h(a),a=Gd(a,e),a=Wd(a,e),o=qd(o),a=qd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=_+p+o,b=_+y+a,w=Hd(s,s.VERTEX_SHADER,v),S=Hd(s,s.FRAGMENT_SHADER,b);s.attachShader(f,w),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function T(k){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(f).trim(),A=s.getShaderInfoLog(w).trim(),D=s.getShaderInfoLog(S).trim(),V=!0,O=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,w,S);else{let K=Vd(s,w,"vertex"),F=Vd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+N+`
`+K+`
`+F)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(A===""||D==="")&&(O=!1);O&&(k.diagnostics={runnable:V,programLog:N,vertexShader:{log:A,prefix:p},fragmentShader:{log:D,prefix:y}})}s.deleteShader(w),s.deleteShader(S),L=new Vr(s,f),M=fM(s,f)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,iM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sM++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=S,this}var SM=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new t0(t),e.set(t,n)),n}},t0=class{constructor(t){this.id=SM++,this.code=t,this.usedTimes=0}};function EM(i,t,e,n,s,r,o){let a=new Wo,l=new Qh,h=new Set,c=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,m=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return h.add(M),M===0?"uv":`uv${M}`}function p(M,C,k,N,A){let D=N.fog,V=A.geometry,O=M.isMeshStandardMaterial?N.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),F=K&&K.mapping===Dc?K.image.height:null,Z=x[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,P=Q!==void 0?Q.length:0,z=0;V.morphAttributes.position!==void 0&&(z=1),V.morphAttributes.normal!==void 0&&(z=2),V.morphAttributes.color!==void 0&&(z=3);let E,U,G,Y;if(Z){let fe=fi[Z];E=fe.vertexShader,U=fe.fragmentShader}else E=M.vertexShader,U=M.fragmentShader,l.update(M),G=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let tt=i.getRenderTarget(),st=A.isInstancedMesh===!0,gt=A.isBatchedMesh===!0,it=!!M.map,H=!!M.matcap,_t=!!K,ut=!!M.aoMap,dt=!!M.lightMap,q=!!M.bumpMap,nt=!!M.normalMap,$=!!M.displacementMap,I=!!M.emissiveMap,R=!!M.metalnessMap,j=!!M.roughnessMap,ot=M.anisotropy>0,rt=M.clearcoat>0,pt=M.iridescence>0,mt=M.sheen>0,vt=M.transmission>0,wt=ot&&!!M.anisotropyMap,Et=rt&&!!M.clearcoatMap,zt=rt&&!!M.clearcoatNormalMap,xt=rt&&!!M.clearcoatRoughnessMap,Ft=pt&&!!M.iridescenceMap,Zt=pt&&!!M.iridescenceThicknessMap,qt=mt&&!!M.sheenColorMap,Ot=mt&&!!M.sheenRoughnessMap,Lt=!!M.specularMap,Qt=!!M.specularColorMap,J=!!M.specularIntensityMap,Ct=vt&&!!M.transmissionMap,Ut=vt&&!!M.thicknessMap,Jt=!!M.gradientMap,X=!!M.alphaMap,Pt=M.alphaTest>0,Rt=!!M.alphaHash,Vt=!!M.extensions,Kt=pi;M.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let ce={isWebGL2:u,shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:E,fragmentShader:U,defines:M.defines,customVertexShaderID:G,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:gt,instancing:st,instancingColor:st&&A.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Hi,alphaToCoverage:!!M.alphaToCoverage,map:it,matcap:H,envMap:_t,envMapMode:_t&&K.mapping,envMapCubeUVHeight:F,aoMap:ut,lightMap:dt,bumpMap:q,normalMap:nt,displacementMap:m&&$,emissiveMap:I,normalMapObjectSpace:nt&&M.normalMapType===Lx,normalMapTangentSpace:nt&&M.normalMapType===yp,metalnessMap:R,roughnessMap:j,anisotropy:ot,anisotropyMap:wt,clearcoat:rt,clearcoatMap:Et,clearcoatNormalMap:zt,clearcoatRoughnessMap:xt,iridescence:pt,iridescenceMap:Ft,iridescenceThicknessMap:Zt,sheen:mt,sheenColorMap:qt,sheenRoughnessMap:Ot,specularMap:Lt,specularColorMap:Qt,specularIntensityMap:J,transmission:vt,transmissionMap:Ct,thicknessMap:Ut,gradientMap:Jt,opaque:M.transparent===!1&&M.blending===Br&&M.alphaToCoverage===!1,alphaMap:X,alphaTest:Pt,alphaHash:Rt,combine:M.combine,mapUv:it&&f(M.map.channel),aoMapUv:ut&&f(M.aoMap.channel),lightMapUv:dt&&f(M.lightMap.channel),bumpMapUv:q&&f(M.bumpMap.channel),normalMapUv:nt&&f(M.normalMap.channel),displacementMapUv:$&&f(M.displacementMap.channel),emissiveMapUv:I&&f(M.emissiveMap.channel),metalnessMapUv:R&&f(M.metalnessMap.channel),roughnessMapUv:j&&f(M.roughnessMap.channel),anisotropyMapUv:wt&&f(M.anisotropyMap.channel),clearcoatMapUv:Et&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:zt&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&f(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&f(M.sheenRoughnessMap.channel),specularMapUv:Lt&&f(M.specularMap.channel),specularColorMapUv:Qt&&f(M.specularColorMap.channel),specularIntensityMapUv:J&&f(M.specularIntensityMap.channel),transmissionMapUv:Ct&&f(M.transmissionMap.channel),thicknessMapUv:Ut&&f(M.thicknessMap.channel),alphaMapUv:X&&f(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(nt||ot),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!V.attributes.uv&&(it||X),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:A.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:z,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:it&&M.map.isVideoTexture===!0&&Te.getTransfer(M.map.colorSpace)===ke,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gn,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Vt&&M.extensions.derivatives===!0,extensionFragDepth:Vt&&M.extensions.fragDepth===!0,extensionDrawBuffers:Vt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Vt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Vt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Vt&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ce.vertexUv1s=h.has(1),ce.vertexUv2s=h.has(2),ce.vertexUv3s=h.has(3),h.clear(),ce}function y(M){let C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(let k in M.defines)C.push(k),C.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(_(C,M),v(C,M),C.push(i.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function _(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapCubeUVHeight),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.morphAttributeCount),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function v(M,C){a.disableAll(),C.isWebGL2&&a.enable(0),C.supportsVertexTextures&&a.enable(1),C.instancing&&a.enable(2),C.instancingColor&&a.enable(3),C.matcap&&a.enable(4),C.envMap&&a.enable(5),C.normalMapObjectSpace&&a.enable(6),C.normalMapTangentSpace&&a.enable(7),C.clearcoat&&a.enable(8),C.iridescence&&a.enable(9),C.alphaTest&&a.enable(10),C.vertexColors&&a.enable(11),C.vertexAlphas&&a.enable(12),C.vertexUv1s&&a.enable(13),C.vertexUv2s&&a.enable(14),C.vertexUv3s&&a.enable(15),C.vertexTangents&&a.enable(16),C.anisotropy&&a.enable(17),C.alphaHash&&a.enable(18),C.batching&&a.enable(19),M.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.skinning&&a.enable(4),C.morphTargets&&a.enable(5),C.morphNormals&&a.enable(6),C.morphColors&&a.enable(7),C.premultipliedAlpha&&a.enable(8),C.shadowMapEnabled&&a.enable(9),C.useLegacyLights&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.alphaToCoverage&&a.enable(20),M.push(a.mask)}function b(M){let C=x[M.type],k;if(C){let N=fi[C];k=S0.clone(N.uniforms)}else k=M.uniforms;return k}function w(M,C){let k;for(let N=0,A=c.length;N<A;N++){let D=c[N];if(D.cacheKey===C){k=D,++k.usedTimes;break}}return k===void 0&&(k=new wM(i,C,M,r),c.push(k)),k}function S(M){if(--M.usedTimes===0){let C=c.indexOf(M);c[C]=c[c.length-1],c.pop(),M.destroy()}}function T(M){l.remove(M)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:L}}function TM(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function AM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,m,g,x,f){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=f),t++,p}function a(u,d,m,g,x,f){let p=o(u,d,m,g,x,f);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(u,d,m,g,x,f){let p=o(u,d,m,g,x,f);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||AM),n.length>1&&n.sort(d||Yd),s.length>1&&s.sort(d||Yd)}function c(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function RM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zd,i.set(n,[o])):s>=r.length?(o=new Zd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function CM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Yt};break;case"SpotLight":e={position:new W,direction:new W,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function PM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var LM=0;function DM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function IM(i,t){let e=new CM,n=PM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new W);let r=new W,o=new he,a=new he;function l(c,u){let d=0,m=0,g=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let x=0,f=0,p=0,y=0,_=0,v=0,b=0,w=0,S=0,T=0,L=0;c.sort(DM);let M=u===!0?Math.PI:1;for(let k=0,N=c.length;k<N;k++){let A=c[k],D=A.color,V=A.intensity,O=A.distance,K=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=D.r*V*M,m+=D.g*V*M,g+=D.b*V*M;else if(A.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(A.sh.coefficients[F],V);L++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity*M),A.castShadow){let Z=A.shadow,Q=n.get(A);Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,s.directionalShadow[x]=Q,s.directionalShadowMap[x]=K,s.directionalShadowMatrix[x]=A.shadow.matrix,v++}s.directional[x]=F,x++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(D).multiplyScalar(V*M),F.distance=O,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,s.spot[p]=F;let Z=A.shadow;if(A.map&&(s.spotLightMap[S]=A.map,S++,Z.updateMatrices(A),A.castShadow&&T++),s.spotLightMatrix[p]=Z.matrix,A.castShadow){let Q=n.get(A);Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,s.spotShadow[p]=Q,s.spotShadowMap[p]=K,w++}p++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(D).multiplyScalar(V),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),s.rectArea[y]=F,y++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity*M),F.distance=A.distance,F.decay=A.decay,A.castShadow){let Z=A.shadow,Q=n.get(A);Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,s.pointShadow[f]=Q,s.pointShadowMap[f]=K,s.pointShadowMatrix[f]=A.shadow.matrix,b++}s.point[f]=F,f++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(V*M),F.groundColor.copy(A.groundColor).multiplyScalar(V*M),s.hemi[_]=F,_++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=kt.LTC_FLOAT_1,s.rectAreaLTC2=kt.LTC_FLOAT_2):(s.rectAreaLTC1=kt.LTC_HALF_1,s.rectAreaLTC2=kt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=kt.LTC_FLOAT_1,s.rectAreaLTC2=kt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=kt.LTC_HALF_1,s.rectAreaLTC2=kt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=g;let C=s.hash;(C.directionalLength!==x||C.pointLength!==f||C.spotLength!==p||C.rectAreaLength!==y||C.hemiLength!==_||C.numDirectionalShadows!==v||C.numPointShadows!==b||C.numSpotShadows!==w||C.numSpotMaps!==S||C.numLightProbes!==L)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=y,s.point.length=f,s.hemi.length=_,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=w+S-T,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=L,C.directionalLength=x,C.pointLength=f,C.spotLength=p,C.rectAreaLength=y,C.hemiLength=_,C.numDirectionalShadows=v,C.numPointShadows=b,C.numSpotShadows=w,C.numSpotMaps=S,C.numLightProbes=L,s.version=LM++)}function h(c,u){let d=0,m=0,g=0,x=0,f=0,p=u.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isDirectionalLight){let b=s.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),d++}else if(v.isSpotLight){let b=s.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),a.identity(),o.copy(v.matrixWorld),o.premultiply(p),a.extractRotation(o),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let b=s.point[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),m++}else if(v.isHemisphereLight){let b=s.hemi[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),f++}}}return{setup:l,setupView:h,state:s}}function Kd(i,t){let e=new IM(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function h(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function kM(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Kd(i,t),e.set(r,[l])):o>=a.length?(l=new Kd(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var e0=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},n0=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},zM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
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
}`;function NM(i,t,e){let n=new Xs,s=new Bt,r=new Bt,o=new ze,a=new e0({depthPacking:Px}),l=new n0,h={},c=e.maxTextureSize,u={[gi]:en,[en]:gi,[gn]:gn},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:zM,fragmentShader:UM}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let p=this.type;this.render=function(w,S,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let L=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(zn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=p!==Ni&&this.type===Ni,A=p===Ni&&this.type!==Ni;for(let D=0,V=w.length;D<V;D++){let O=w[D],K=O.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let F=K.getFrameExtents();if(s.multiply(F),r.copy(K.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/F.x),s.x=r.x*F.x,K.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/F.y),s.y=r.y*F.y,K.mapSize.y=r.y)),K.map===null||N===!0||A===!0){let Q=this.type!==Ni?{minFilter:on,magFilter:on}:{};K.map!==null&&K.map.dispose(),K.map=new _n(s.x,s.y,Q),K.map.texture.name=O.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let Z=K.getViewportCount();for(let Q=0;Q<Z;Q++){let P=K.getViewport(Q);o.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),k.viewport(o),K.updateMatrices(O,Q),n=K.getFrustum(),v(S,T,K.camera,O,this.type)}K.isPointLightShadow!==!0&&this.type===Ni&&y(K,T),K.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(L,M,C)};function y(w,S){let T=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _n(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(S,null,T,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(S,null,T,m,x,null)}function _(w,S,T,L){let M=null,C=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let k=M.uuid,N=S.uuid,A=h[k];A===void 0&&(A={},h[k]=A);let D=A[N];D===void 0&&(D=M.clone(),A[N]=D,S.addEventListener("dispose",b)),M=D}if(M.visible=S.visible,M.wireframe=S.wireframe,L===Ni?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=T}return M}function v(w,S,T,L,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let N=t.update(w),A=w.material;if(Array.isArray(A)){let D=N.groups;for(let V=0,O=D.length;V<O;V++){let K=D[V],F=A[K.materialIndex];if(F&&F.visible){let Z=_(w,F,L,M);w.onBeforeShadow(i,w,S,T,N,Z,K),i.renderBufferDirect(T,null,N,Z,w,K),w.onAfterShadow(i,w,S,T,N,Z,K)}}}else if(A.visible){let D=_(w,A,L,M);w.onBeforeShadow(i,w,S,T,N,D,null),i.renderBufferDirect(T,null,N,D,w,null),w.onAfterShadow(i,w,S,T,N,D,null)}}let k=w.children;for(let N=0,A=k.length;N<A;N++)v(k[N],S,T,L,M)}function b(w){w.target.removeEventListener("dispose",b);for(let T in h){let L=h[T],M=w.target.uuid;M in L&&(L[M].dispose(),delete L[M])}}}function OM(i,t,e){let n=e.isWebGL2;function s(){let X=!1,Pt=new ze,Rt=null,Vt=new ze(0,0,0,0);return{setMask:function(Kt){Rt!==Kt&&!X&&(i.colorMask(Kt,Kt,Kt,Kt),Rt=Kt)},setLocked:function(Kt){X=Kt},setClear:function(Kt,ce,fe,Se,Xe){Xe===!0&&(Kt*=Se,ce*=Se,fe*=Se),Pt.set(Kt,ce,fe,Se),Vt.equals(Pt)===!1&&(i.clearColor(Kt,ce,fe,Se),Vt.copy(Pt))},reset:function(){X=!1,Rt=null,Vt.set(-1,0,0,0)}}}function r(){let X=!1,Pt=null,Rt=null,Vt=null;return{setTest:function(Kt){Kt?st(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Kt){Pt!==Kt&&!X&&(i.depthMask(Kt),Pt=Kt)},setFunc:function(Kt){if(Rt!==Kt){switch(Kt){case rx:i.depthFunc(i.NEVER);break;case ox:i.depthFunc(i.ALWAYS);break;case ax:i.depthFunc(i.LESS);break;case oc:i.depthFunc(i.LEQUAL);break;case cx:i.depthFunc(i.EQUAL);break;case lx:i.depthFunc(i.GEQUAL);break;case hx:i.depthFunc(i.GREATER);break;case ux:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Kt}},setLocked:function(Kt){X=Kt},setClear:function(Kt){Vt!==Kt&&(i.clearDepth(Kt),Vt=Kt)},reset:function(){X=!1,Pt=null,Rt=null,Vt=null}}}function o(){let X=!1,Pt=null,Rt=null,Vt=null,Kt=null,ce=null,fe=null,Se=null,Xe=null;return{setTest:function(ge){X||(ge?st(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(ge){Pt!==ge&&!X&&(i.stencilMask(ge),Pt=ge)},setFunc:function(ge,Ve,ft){(Rt!==ge||Vt!==Ve||Kt!==ft)&&(i.stencilFunc(ge,Ve,ft),Rt=ge,Vt=Ve,Kt=ft)},setOp:function(ge,Ve,ft){(ce!==ge||fe!==Ve||Se!==ft)&&(i.stencilOp(ge,Ve,ft),ce=ge,fe=Ve,Se=ft)},setLocked:function(ge){X=ge},setClear:function(ge){Xe!==ge&&(i.clearStencil(ge),Xe=ge)},reset:function(){X=!1,Pt=null,Rt=null,Vt=null,Kt=null,ce=null,fe=null,Se=null,Xe=null}}}let a=new s,l=new r,h=new o,c=new WeakMap,u=new WeakMap,d={},m={},g=new WeakMap,x=[],f=null,p=!1,y=null,_=null,v=null,b=null,w=null,S=null,T=null,L=new Yt(0,0,0),M=0,C=!1,k=null,N=null,A=null,D=null,V=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,F=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(Z)[1]),K=F>=1):Z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),K=F>=2);let Q=null,P={},z=i.getParameter(i.SCISSOR_BOX),E=i.getParameter(i.VIEWPORT),U=new ze().fromArray(z),G=new ze().fromArray(E);function Y(X,Pt,Rt,Vt){let Kt=new Uint8Array(4),ce=i.createTexture();i.bindTexture(X,ce),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<Rt;fe++)n&&(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)?i.texImage3D(Pt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Kt):i.texImage2D(Pt+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Kt);return ce}let tt={};tt[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(tt[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),st(i.DEPTH_TEST),l.setFunc(oc),$(!1),I(Rf),st(i.CULL_FACE),q(zn);function st(X){d[X]!==!0&&(i.enable(X),d[X]=!0)}function gt(X){d[X]!==!1&&(i.disable(X),d[X]=!1)}function it(X,Pt){return m[X]!==Pt?(i.bindFramebuffer(X,Pt),m[X]=Pt,n&&(X===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Pt),X===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Pt)),!0):!1}function H(X,Pt){let Rt=x,Vt=!1;if(X)if(Rt=g.get(Pt),Rt===void 0&&(Rt=[],g.set(Pt,Rt)),X.isWebGLMultipleRenderTargets){let Kt=X.texture;if(Rt.length!==Kt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,fe=Kt.length;ce<fe;ce++)Rt[ce]=i.COLOR_ATTACHMENT0+ce;Rt.length=Kt.length,Vt=!0}}else Rt[0]!==i.COLOR_ATTACHMENT0&&(Rt[0]=i.COLOR_ATTACHMENT0,Vt=!0);else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Vt=!0);Vt&&(e.isWebGL2?i.drawBuffers(Rt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Rt))}function _t(X){return f!==X?(i.useProgram(X),f=X,!0):!1}let ut={[Os]:i.FUNC_ADD,[W1]:i.FUNC_SUBTRACT,[q1]:i.FUNC_REVERSE_SUBTRACT};if(n)ut[Pf]=i.MIN,ut[Lf]=i.MAX;else{let X=t.get("EXT_blend_minmax");X!==null&&(ut[Pf]=X.MIN_EXT,ut[Lf]=X.MAX_EXT)}let dt={[X1]:i.ZERO,[Y1]:i.ONE,[Z1]:i.SRC_COLOR,[Oh]:i.SRC_ALPHA,[tx]:i.SRC_ALPHA_SATURATE,[$1]:i.DST_COLOR,[j1]:i.DST_ALPHA,[K1]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[Q1]:i.ONE_MINUS_DST_COLOR,[J1]:i.ONE_MINUS_DST_ALPHA,[ex]:i.CONSTANT_COLOR,[nx]:i.ONE_MINUS_CONSTANT_COLOR,[ix]:i.CONSTANT_ALPHA,[sx]:i.ONE_MINUS_CONSTANT_ALPHA};function q(X,Pt,Rt,Vt,Kt,ce,fe,Se,Xe,ge){if(X===zn){p===!0&&(gt(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),X!==G1){if(X!==y||ge!==C){if((_!==Os||w!==Os)&&(i.blendEquation(i.FUNC_ADD),_=Os,w=Os),ge)switch(X){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.ONE,i.ONE);break;case Cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,b=null,S=null,T=null,L.set(0,0,0),M=0,y=X,C=ge}return}Kt=Kt||Pt,ce=ce||Rt,fe=fe||Vt,(Pt!==_||Kt!==w)&&(i.blendEquationSeparate(ut[Pt],ut[Kt]),_=Pt,w=Kt),(Rt!==v||Vt!==b||ce!==S||fe!==T)&&(i.blendFuncSeparate(dt[Rt],dt[Vt],dt[ce],dt[fe]),v=Rt,b=Vt,S=ce,T=fe),(Se.equals(L)===!1||Xe!==M)&&(i.blendColor(Se.r,Se.g,Se.b,Xe),L.copy(Se),M=Xe),y=X,C=!1}function nt(X,Pt){X.side===gn?gt(i.CULL_FACE):st(i.CULL_FACE);let Rt=X.side===en;Pt&&(Rt=!Rt),$(Rt),X.blending===Br&&X.transparent===!1?q(zn):q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),l.setFunc(X.depthFunc),l.setTest(X.depthTest),l.setMask(X.depthWrite),a.setMask(X.colorWrite);let Vt=X.stencilWrite;h.setTest(Vt),Vt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),j(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(X){k!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),k=X)}function I(X){X!==B1?(st(i.CULL_FACE),X!==N&&(X===Rf?i.cullFace(i.BACK):X===H1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),N=X}function R(X){X!==A&&(K&&i.lineWidth(X),A=X)}function j(X,Pt,Rt){X?(st(i.POLYGON_OFFSET_FILL),(D!==Pt||V!==Rt)&&(i.polygonOffset(Pt,Rt),D=Pt,V=Rt)):gt(i.POLYGON_OFFSET_FILL)}function ot(X){X?st(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function rt(X){X===void 0&&(X=i.TEXTURE0+O-1),Q!==X&&(i.activeTexture(X),Q=X)}function pt(X,Pt,Rt){Rt===void 0&&(Q===null?Rt=i.TEXTURE0+O-1:Rt=Q);let Vt=P[Rt];Vt===void 0&&(Vt={type:void 0,texture:void 0},P[Rt]=Vt),(Vt.type!==X||Vt.texture!==Pt)&&(Q!==Rt&&(i.activeTexture(Rt),Q=Rt),i.bindTexture(X,Pt||tt[X]),Vt.type=X,Vt.texture=Pt)}function mt(){let X=P[Q];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function vt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Qt(X){U.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),U.copy(X))}function J(X){G.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),G.copy(X))}function Ct(X,Pt){let Rt=u.get(Pt);Rt===void 0&&(Rt=new WeakMap,u.set(Pt,Rt));let Vt=Rt.get(X);Vt===void 0&&(Vt=i.getUniformBlockIndex(Pt,X.name),Rt.set(X,Vt))}function Ut(X,Pt){let Vt=u.get(Pt).get(X);c.get(Pt)!==Vt&&(i.uniformBlockBinding(Pt,Vt,X.__bindingPointIndex),c.set(Pt,Vt))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Q=null,P={},m={},g=new WeakMap,x=[],f=null,p=!1,y=null,_=null,v=null,b=null,w=null,S=null,T=null,L=new Yt(0,0,0),M=0,C=!1,k=null,N=null,A=null,D=null,V=null,U.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:st,disable:gt,bindFramebuffer:it,drawBuffers:H,useProgram:_t,setBlending:q,setMaterial:nt,setFlipSided:$,setCullFace:I,setLineWidth:R,setPolygonOffset:j,setScissorTest:ot,activeTexture:rt,bindTexture:pt,unbindTexture:mt,compressedTexImage2D:vt,compressedTexImage3D:wt,texImage2D:Ot,texImage3D:Lt,updateUBOMapping:Ct,uniformBlockBinding:Ut,texStorage2D:Zt,texStorage3D:qt,texSubImage2D:Et,texSubImage3D:zt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Ft,scissor:Qt,viewport:J,reset:Jt}}function FM(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return m?new OffscreenCanvas(I,R):pc("canvas")}function x(I,R,j,ot){let rt=1;if((I.width>ot||I.height>ot)&&(rt=ot/Math.max(I.width,I.height)),rt<1||R===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let pt=R?dc:Math.floor,mt=pt(rt*I.width),vt=pt(rt*I.height);u===void 0&&(u=g(mt,vt));let wt=j?g(mt,vt):u;return wt.width=mt,wt.height=vt,wt.getContext("2d").drawImage(I,0,0,mt,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+mt+"x"+vt+")."),wt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function f(I){return Wh(I.width)&&Wh(I.height)}function p(I){return a?!1:I.wrapS!==ni||I.wrapT!==ni||I.minFilter!==on&&I.minFilter!==dn}function y(I,R){return I.generateMipmaps&&R&&I.minFilter!==on&&I.minFilter!==dn}function _(I){i.generateMipmap(I)}function v(I,R,j,ot,rt=!1){if(a===!1)return R;if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pt=R;if(R===i.RED&&(j===i.FLOAT&&(pt=i.R32F),j===i.HALF_FLOAT&&(pt=i.R16F),j===i.UNSIGNED_BYTE&&(pt=i.R8)),R===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(pt=i.R8UI),j===i.UNSIGNED_SHORT&&(pt=i.R16UI),j===i.UNSIGNED_INT&&(pt=i.R32UI),j===i.BYTE&&(pt=i.R8I),j===i.SHORT&&(pt=i.R16I),j===i.INT&&(pt=i.R32I)),R===i.RG&&(j===i.FLOAT&&(pt=i.RG32F),j===i.HALF_FLOAT&&(pt=i.RG16F),j===i.UNSIGNED_BYTE&&(pt=i.RG8)),R===i.RGBA){let mt=rt?lc:Te.getTransfer(ot);j===i.FLOAT&&(pt=i.RGBA32F),j===i.HALF_FLOAT&&(pt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(pt=mt===ke?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function b(I,R,j){return y(I,j)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==dn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function w(I){return I===on||I===If||I===Po?i.NEAREST:i.LINEAR}function S(I){let R=I.target;R.removeEventListener("dispose",S),L(R),R.isVideoTexture&&c.delete(R)}function T(I){let R=I.target;R.removeEventListener("dispose",T),C(R)}function L(I){let R=n.get(I);if(R.__webglInit===void 0)return;let j=I.source,ot=d.get(j);if(ot){let rt=ot[R.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(I),Object.keys(ot).length===0&&d.delete(j)}n.remove(I)}function M(I){let R=n.get(I);i.deleteTexture(R.__webglTexture);let j=I.source,ot=d.get(j);delete ot[R.__cacheKey],o.memory.textures--}function C(I){let R=I.texture,j=n.get(I),ot=n.get(R);if(ot.__webglTexture!==void 0&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(j.__webglFramebuffer[rt]))for(let pt=0;pt<j.__webglFramebuffer[rt].length;pt++)i.deleteFramebuffer(j.__webglFramebuffer[rt][pt]);else i.deleteFramebuffer(j.__webglFramebuffer[rt]);j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer[rt])}else{if(Array.isArray(j.__webglFramebuffer))for(let rt=0;rt<j.__webglFramebuffer.length;rt++)i.deleteFramebuffer(j.__webglFramebuffer[rt]);else i.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&i.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let rt=0;rt<j.__webglColorRenderbuffer.length;rt++)j.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(j.__webglColorRenderbuffer[rt]);j.__webglDepthRenderbuffer&&i.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let rt=0,pt=R.length;rt<pt;rt++){let mt=n.get(R[rt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(R[rt])}n.remove(R),n.remove(I)}let k=0;function N(){k=0}function A(){let I=k;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function D(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function V(I,R){let j=n.get(I);if(I.isVideoTexture&&nt(I),I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){let ot=I.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(j,I,R);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+R)}function O(I,R){let j=n.get(I);if(I.version>0&&j.__version!==I.version){U(j,I,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+R)}function K(I,R){let j=n.get(I);if(I.version>0&&j.__version!==I.version){U(j,I,R);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+R)}function F(I,R){let j=n.get(I);if(I.version>0&&j.__version!==I.version){G(j,I,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+R)}let Z={[Vo]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Hh]:i.MIRRORED_REPEAT},Q={[on]:i.NEAREST,[If]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},P={[Dx]:i.NEVER,[Ox]:i.ALWAYS,[Ix]:i.LESS,[vp]:i.LEQUAL,[kx]:i.EQUAL,[Nx]:i.GEQUAL,[zx]:i.GREATER,[Ux]:i.NOTEQUAL};function z(I,R,j){if(R.type===di&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===dn||R.magFilter===sh||R.magFilter===Po||R.magFilter===Oi||R.minFilter===dn||R.minFilter===sh||R.minFilter===Po||R.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),j?(i.texParameteri(I,i.TEXTURE_WRAP_S,Z[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Z[R.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Z[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Q[R.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Q[R.minFilter])):(i.texParameteri(I,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(I,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(R.wrapS!==ni||R.wrapT!==ni)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(I,i.TEXTURE_MAG_FILTER,w(R.magFilter)),i.texParameteri(I,i.TEXTURE_MIN_FILTER,w(R.minFilter)),R.minFilter!==on&&R.minFilter!==dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,P[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ot=t.get("EXT_texture_filter_anisotropic");if(R.magFilter===on||R.minFilter!==Po&&R.minFilter!==Oi||R.type===di&&t.has("OES_texture_float_linear")===!1||a===!1&&R.type===xi&&t.has("OES_texture_half_float_linear")===!1)return;(R.anisotropy>1||n.get(R).__currentAnisotropy)&&(i.texParameterf(I,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy)}}function E(I,R){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",S));let ot=R.source,rt=d.get(ot);rt===void 0&&(rt={},d.set(ot,rt));let pt=D(R);if(pt!==I.__cacheKey){rt[pt]===void 0&&(rt[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),rt[pt].usedTimes++;let mt=rt[I.__cacheKey];mt!==void 0&&(rt[I.__cacheKey].usedTimes--,mt.usedTimes===0&&M(R)),I.__cacheKey=pt,I.__webglTexture=rt[pt].texture}return j}function U(I,R,j){let ot=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ot=i.TEXTURE_3D);let rt=E(I,R),pt=R.source;e.bindTexture(ot,I.__webglTexture,i.TEXTURE0+j);let mt=n.get(pt);if(pt.version!==mt.__version||rt===!0){e.activeTexture(i.TEXTURE0+j);let vt=Te.getPrimaries(Te.workingColorSpace),wt=R.colorSpace===Zn?null:Te.getPrimaries(R.colorSpace),Et=R.colorSpace===Zn||vt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let zt=p(R)&&f(R.image)===!1,xt=x(R.image,zt,!1,s.maxTextureSize);xt=$(R,xt);let Ft=f(xt)||a,Zt=r.convert(R.format,R.colorSpace),qt=r.convert(R.type),Ot=v(R.internalFormat,Zt,qt,R.colorSpace,R.isVideoTexture);z(ot,R,Ft);let Lt,Qt=R.mipmaps,J=a&&R.isVideoTexture!==!0&&Ot!==xp,Ct=mt.__version===void 0||rt===!0,Ut=pt.dataReady,Jt=b(R,xt,Ft);if(R.isDepthTexture)Ot=i.DEPTH_COMPONENT,a?R.type===di?Ot=i.DEPTH_COMPONENT32F:R.type===is?Ot=i.DEPTH_COMPONENT24:R.type===Hs?Ot=i.DEPTH24_STENCIL8:Ot=i.DEPTH_COMPONENT16:R.type===di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===Vs&&Ot===i.DEPTH_COMPONENT&&R.type!==M0&&R.type!==is&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=is,qt=r.convert(R.type)),R.format===Xr&&Ot===i.DEPTH_COMPONENT&&(Ot=i.DEPTH_STENCIL,R.type!==Hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=Hs,qt=r.convert(R.type))),Ct&&(J?e.texStorage2D(i.TEXTURE_2D,1,Ot,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,xt.width,xt.height,0,Zt,qt,null));else if(R.isDataTexture)if(Qt.length>0&&Ft){J&&Ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Ot,Qt[0].width,Qt[0].height);for(let X=0,Pt=Qt.length;X<Pt;X++)Lt=Qt[X],J?Ut&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Lt.width,Lt.height,Zt,qt,Lt.data):e.texImage2D(i.TEXTURE_2D,X,Ot,Lt.width,Lt.height,0,Zt,qt,Lt.data);R.generateMipmaps=!1}else J?(Ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Ot,xt.width,xt.height),Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Zt,qt,xt.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,xt.width,xt.height,0,Zt,qt,xt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){J&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Ot,Qt[0].width,Qt[0].height,xt.depth);for(let X=0,Pt=Qt.length;X<Pt;X++)Lt=Qt[X],R.format!==xn?Zt!==null?J?Ut&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Lt.width,Lt.height,xt.depth,Zt,Lt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ot,Lt.width,Lt.height,xt.depth,0,Lt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Lt.width,Lt.height,xt.depth,Zt,qt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Ot,Lt.width,Lt.height,xt.depth,0,Zt,qt,Lt.data)}else{J&&Ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Ot,Qt[0].width,Qt[0].height);for(let X=0,Pt=Qt.length;X<Pt;X++)Lt=Qt[X],R.format!==xn?Zt!==null?J?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Lt.width,Lt.height,Zt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Ot,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Ut&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Lt.width,Lt.height,Zt,qt,Lt.data):e.texImage2D(i.TEXTURE_2D,X,Ot,Lt.width,Lt.height,0,Zt,qt,Lt.data)}else if(R.isDataArrayTexture)J?(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Ot,xt.width,xt.height,xt.depth),Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Zt,qt,xt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,xt.width,xt.height,xt.depth,0,Zt,qt,xt.data);else if(R.isData3DTexture)J?(Ct&&e.texStorage3D(i.TEXTURE_3D,Jt,Ot,xt.width,xt.height,xt.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Zt,qt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,xt.width,xt.height,xt.depth,0,Zt,qt,xt.data);else if(R.isFramebufferTexture){if(Ct)if(J)e.texStorage2D(i.TEXTURE_2D,Jt,Ot,xt.width,xt.height);else{let X=xt.width,Pt=xt.height;for(let Rt=0;Rt<Jt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Ot,X,Pt,0,Zt,qt,null),X>>=1,Pt>>=1}}else if(Qt.length>0&&Ft){J&&Ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Ot,Qt[0].width,Qt[0].height);for(let X=0,Pt=Qt.length;X<Pt;X++)Lt=Qt[X],J?Ut&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Zt,qt,Lt):e.texImage2D(i.TEXTURE_2D,X,Ot,Zt,qt,Lt);R.generateMipmaps=!1}else J?(Ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Ot,xt.width,xt.height),Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Zt,qt,xt)):e.texImage2D(i.TEXTURE_2D,0,Ot,Zt,qt,xt);y(R,Ft)&&_(ot),mt.__version=pt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function G(I,R,j){if(R.image.length!==6)return;let ot=E(I,R),rt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+j);let pt=n.get(rt);if(rt.version!==pt.__version||ot===!0){e.activeTexture(i.TEXTURE0+j);let mt=Te.getPrimaries(Te.workingColorSpace),vt=R.colorSpace===Zn?null:Te.getPrimaries(R.colorSpace),wt=R.colorSpace===Zn||mt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Et=R.isCompressedTexture||R.image[0].isCompressedTexture,zt=R.image[0]&&R.image[0].isDataTexture,xt=[];for(let X=0;X<6;X++)!Et&&!zt?xt[X]=x(R.image[X],!1,!0,s.maxCubemapSize):xt[X]=zt?R.image[X].image:R.image[X],xt[X]=$(R,xt[X]);let Ft=xt[0],Zt=f(Ft)||a,qt=r.convert(R.format,R.colorSpace),Ot=r.convert(R.type),Lt=v(R.internalFormat,qt,Ot,R.colorSpace),Qt=a&&R.isVideoTexture!==!0,J=pt.__version===void 0||ot===!0,Ct=rt.dataReady,Ut=b(R,Ft,Zt);z(i.TEXTURE_CUBE_MAP,R,Zt);let Jt;if(Et){Qt&&J&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Lt,Ft.width,Ft.height);for(let X=0;X<6;X++){Jt=xt[X].mipmaps;for(let Pt=0;Pt<Jt.length;Pt++){let Rt=Jt[Pt];R.format!==xn?qt!==null?Qt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt,0,0,Rt.width,Rt.height,qt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt,Lt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt,0,0,Rt.width,Rt.height,qt,Ot,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt,Lt,Rt.width,Rt.height,0,qt,Ot,Rt.data)}}}else{Jt=R.mipmaps,Qt&&J&&(Jt.length>0&&Ut++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Lt,xt[0].width,xt[0].height));for(let X=0;X<6;X++)if(zt){Qt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,xt[X].width,xt[X].height,qt,Ot,xt[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Lt,xt[X].width,xt[X].height,0,qt,Ot,xt[X].data);for(let Pt=0;Pt<Jt.length;Pt++){let Vt=Jt[Pt].image[X].image;Qt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt+1,0,0,Vt.width,Vt.height,qt,Ot,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt+1,Lt,Vt.width,Vt.height,0,qt,Ot,Vt.data)}}else{Qt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,qt,Ot,xt[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Lt,qt,Ot,xt[X]);for(let Pt=0;Pt<Jt.length;Pt++){let Rt=Jt[Pt];Qt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt+1,0,0,qt,Ot,Rt.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt+1,Lt,qt,Ot,Rt.image[X])}}}y(R,Zt)&&_(i.TEXTURE_CUBE_MAP),pt.__version=rt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Y(I,R,j,ot,rt,pt){let mt=r.convert(j.format,j.colorSpace),vt=r.convert(j.type),wt=v(j.internalFormat,mt,vt,j.colorSpace);if(!n.get(R).__hasExternalTextures){let zt=Math.max(1,R.width>>pt),xt=Math.max(1,R.height>>pt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,pt,wt,zt,xt,R.depth,0,mt,vt,null):e.texImage2D(rt,pt,wt,zt,xt,0,mt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),q(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,rt,n.get(j).__webglTexture,0,dt(R)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,rt,n.get(j).__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(I,R,j){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer&&!R.stencilBuffer){let ot=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(j||q(R)){let rt=R.depthTexture;rt&&rt.isDepthTexture&&(rt.type===di?ot=i.DEPTH_COMPONENT32F:rt.type===is&&(ot=i.DEPTH_COMPONENT24));let pt=dt(R);q(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,ot,R.width,R.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,ot,R.width,R.height)}else i.renderbufferStorage(i.RENDERBUFFER,ot,R.width,R.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,I)}else if(R.depthBuffer&&R.stencilBuffer){let ot=dt(R);j&&q(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,i.DEPTH24_STENCIL8,R.width,R.height):q(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,i.DEPTH24_STENCIL8,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,I)}else{let ot=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let rt=0;rt<ot.length;rt++){let pt=ot[rt],mt=r.convert(pt.format,pt.colorSpace),vt=r.convert(pt.type),wt=v(pt.internalFormat,mt,vt,pt.colorSpace),Et=dt(R);j&&q(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,wt,R.width,R.height):q(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,wt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,wt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),V(R.depthTexture,0);let ot=n.get(R.depthTexture).__webglTexture,rt=dt(R);if(R.depthTexture.format===Vs)q(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(R.depthTexture.format===Xr)q(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function gt(I){let R=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");st(R.__webglFramebuffer,I)}else if(j){R.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ot]),R.__webglDepthbuffer[ot]=i.createRenderbuffer(),tt(R.__webglDepthbuffer[ot],I,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=i.createRenderbuffer(),tt(R.__webglDepthbuffer,I,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,R,j){let ot=n.get(I);R!==void 0&&Y(ot.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&gt(I)}function H(I){let R=I.texture,j=n.get(I),ot=n.get(R);I.addEventListener("dispose",T),I.isWebGLMultipleRenderTargets!==!0&&(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=R.version,o.memory.textures++);let rt=I.isWebGLCubeRenderTarget===!0,pt=I.isWebGLMultipleRenderTargets===!0,mt=f(I)||a;if(rt){j.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(a&&R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[vt]=[];for(let wt=0;wt<R.mipmaps.length;wt++)j.__webglFramebuffer[vt][wt]=i.createFramebuffer()}else j.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(a&&R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let vt=0;vt<R.mipmaps.length;vt++)j.__webglFramebuffer[vt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(pt)if(s.drawBuffers){let vt=I.texture;for(let wt=0,Et=vt.length;wt<Et;wt++){let zt=n.get(vt[wt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&q(I)===!1){let vt=pt?R:[R];j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let wt=0;wt<vt.length;wt++){let Et=vt[wt];j.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[wt]);let zt=r.convert(Et.format,Et.colorSpace),xt=r.convert(Et.type),Ft=v(Et.internalFormat,zt,xt,Et.colorSpace,I.isXRRenderTarget===!0),Zt=dt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Ft,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,j.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(j.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),z(i.TEXTURE_CUBE_MAP,R,mt);for(let vt=0;vt<6;vt++)if(a&&R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)Y(j.__webglFramebuffer[vt][wt],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,wt);else Y(j.__webglFramebuffer[vt],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);y(R,mt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){let vt=I.texture;for(let wt=0,Et=vt.length;wt<Et;wt++){let zt=vt[wt],xt=n.get(zt);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),z(i.TEXTURE_2D,zt,mt),Y(j.__webglFramebuffer,I,zt,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),y(zt,mt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(vt,ot.__webglTexture),z(vt,R,mt),a&&R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)Y(j.__webglFramebuffer[wt],I,R,i.COLOR_ATTACHMENT0,vt,wt);else Y(j.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,vt,0);y(R,mt)&&_(vt),e.unbindTexture()}I.depthBuffer&&gt(I)}function _t(I){let R=f(I)||a,j=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let ot=0,rt=j.length;ot<rt;ot++){let pt=j[ot];if(y(pt,R)){let mt=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,vt=n.get(pt).__webglTexture;e.bindTexture(mt,vt),_(mt),e.unbindTexture()}}}function ut(I){if(a&&I.samples>0&&q(I)===!1){let R=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],j=I.width,ot=I.height,rt=i.COLOR_BUFFER_BIT,pt=[],mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(I),wt=I.isWebGLMultipleRenderTargets===!0;if(wt)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){pt.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&pt.push(mt);let zt=vt.__ignoreDepthValues!==void 0?vt.__ignoreDepthValues:!1;if(zt===!1&&(I.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),wt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Et]),zt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[mt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[mt])),wt){let xt=n.get(R[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,j,ot,0,0,j,ot,rt,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Et]);let zt=n.get(R[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}}function dt(I){return Math.min(s.maxSamples,I.samples)}function q(I){let R=n.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function nt(I){let R=o.render.frame;c.get(I)!==R&&(c.set(I,R),I.update())}function $(I,R){let j=I.colorSpace,ot=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Gh||j!==Hi&&j!==Zn&&(Te.getTransfer(j)===ke?a===!1?t.has("EXT_sRGB")===!0&&ot===xn?(I.format=Gh,I.minFilter=dn,I.generateMipmaps=!1):R=mc.sRGBToLinear(R):(ot!==xn||rt!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),R}this.allocateTextureUnit=A,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=F,this.rebindTextures=it,this.setupRenderTarget=H,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=q}function BM(i,t,e){let n=e.isWebGL2;function s(r,o=Zn){let a,l=Te.getTransfer(o);if(r===ss)return i.UNSIGNED_BYTE;if(r===fp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===dp)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Mx)return i.BYTE;if(r===bx)return i.SHORT;if(r===M0)return i.UNSIGNED_SHORT;if(r===up)return i.INT;if(r===is)return i.UNSIGNED_INT;if(r===di)return i.FLOAT;if(r===xi)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===wx)return i.ALPHA;if(r===xn)return i.RGBA;if(r===Sx)return i.LUMINANCE;if(r===Ex)return i.LUMINANCE_ALPHA;if(r===Vs)return i.DEPTH_COMPONENT;if(r===Xr)return i.DEPTH_STENCIL;if(r===Gh)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Tx)return i.RED;if(r===pp)return i.RED_INTEGER;if(r===Ax)return i.RG;if(r===mp)return i.RG_INTEGER;if(r===gp)return i.RGBA_INTEGER;if(r===rh||r===oh||r===ah||r===ch)if(l===ke)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===rh)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===oh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ah)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ch)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===rh)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===oh)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ah)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ch)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kf||r===zf||r===Uf||r===Nf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===kf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Uf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xp)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Of||r===Ff)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Of)return l===ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ff)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bf||r===Hf||r===Vf||r===Gf||r===Wf||r===qf||r===Xf||r===Yf||r===Zf||r===Kf||r===jf||r===Jf||r===$f||r===Qf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Bf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Vf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Wf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$f)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Qf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===lh||r===td||r===ed)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===lh)return l===ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===td)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ed)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Rx||r===nd||r===id||r===sd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===lh)return a.COMPRESSED_RED_RGTC1_EXT;if(r===nd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===id)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Hs?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var i0=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},HM={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),p=this._getHandJoint(h,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),m=.02,g=.005;h.inputState.pinching&&d>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(HM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},VM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,s0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,s=new Be({extensions:{fragDepth:!0},vertexShader:VM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new le(new Kr(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},r0=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,m=null,g=null,x=new s0,f=e.getContextAttributes(),p=null,y=null,_=[],v=[],b=new Bt,w=null,S=new mn;S.layers.enable(1),S.viewport=new ze;let T=new mn;T.layers.enable(2),T.viewport=new ze;let L=[S,T],M=new i0;M.layers.enable(1),M.layers.enable(2);let C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let U=_[E];return U===void 0&&(U=new Ho,_[E]=U),U.getTargetRaySpace()},this.getControllerGrip=function(E){let U=_[E];return U===void 0&&(U=new Ho,_[E]=U),U.getGripSpace()},this.getHand=function(E){let U=_[E];return U===void 0&&(U=new Ho,_[E]=U),U.getHandSpace()};function N(E){let U=v.indexOf(E.inputSource);if(U===-1)return;let G=_[U];G!==void 0&&(G.update(E.inputSource,E.frame,h||o),G.dispatchEvent({type:E.type,data:E.inputSource}))}function A(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",D);for(let E=0;E<_.length;E++){let U=v[E];U!==null&&(v[E]=null,_[E].disconnect(U))}C=null,k=null,x.reset(),t.setRenderTarget(p),m=null,d=null,u=null,s=null,y=null,z.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(E){h=E},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",A),s.addEventListener("inputsourceschange",D),f.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let U={antialias:s.renderState.layers===void 0?f.antialias:!0,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,U),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new _n(m.framebufferWidth,m.framebufferHeight,{format:xn,type:ss,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let U=null,G=null,Y=null;f.depth&&(Y=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=f.stencil?Xr:Vs,G=f.stencil?Hs:is);let tt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new _n(d.textureWidth,d.textureHeight,{format:xn,type:ss,depthTexture:new $r(d.textureWidth,d.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0});let st=t.properties.get(y);st.__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),z.setContext(s),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(E){for(let U=0;U<E.removed.length;U++){let G=E.removed[U],Y=v.indexOf(G);Y>=0&&(v[Y]=null,_[Y].disconnect(G))}for(let U=0;U<E.added.length;U++){let G=E.added[U],Y=v.indexOf(G);if(Y===-1){for(let st=0;st<_.length;st++)if(st>=v.length){v.push(G),Y=st;break}else if(v[st]===null){v[st]=G,Y=st;break}if(Y===-1)break}let tt=_[Y];tt&&tt.connect(G)}}let V=new W,O=new W;function K(E,U,G){V.setFromMatrixPosition(U.matrixWorld),O.setFromMatrixPosition(G.matrixWorld);let Y=V.distanceTo(O),tt=U.projectionMatrix.elements,st=G.projectionMatrix.elements,gt=tt[14]/(tt[10]-1),it=tt[14]/(tt[10]+1),H=(tt[9]+1)/tt[5],_t=(tt[9]-1)/tt[5],ut=(tt[8]-1)/tt[0],dt=(st[8]+1)/st[0],q=gt*ut,nt=gt*dt,$=Y/(-ut+dt),I=$*-ut;U.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(I),E.translateZ($),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert();let R=gt+$,j=it+$,ot=q-I,rt=nt+(Y-I),pt=H*it/j*R,mt=_t*it/j*R;E.projectionMatrix.makePerspective(ot,rt,pt,mt,R,j),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}function F(E,U){U===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(U.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;x.texture!==null&&(E.near=x.depthNear,E.far=x.depthFar),M.near=T.near=S.near=E.near,M.far=T.far=S.far=E.far,(C!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,k=M.far,S.near=C,S.far=k,T.near=C,T.far=k,S.updateProjectionMatrix(),T.updateProjectionMatrix(),E.updateProjectionMatrix());let U=E.parent,G=M.cameras;F(M,U);for(let Y=0;Y<G.length;Y++)F(G[Y],U);G.length===2?K(M,S,T):M.projectionMatrix.copy(S.projectionMatrix),Z(E,M,U)};function Z(E,U,G){G===null?E.matrix.copy(U.matrixWorld):(E.matrix.copy(G.matrixWorld),E.matrix.invert(),E.matrix.multiply(U.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(U.projectionMatrix),E.projectionMatrixInverse.copy(U.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=Go*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(E){l=E,d!==null&&(d.fixedFoveation=E),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=E)},this.hasDepthSensing=function(){return x.texture!==null};let Q=null;function P(E,U){if(c=U.getViewerPose(h||o),g=U,c!==null){let G=c.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let Y=!1;G.length!==M.cameras.length&&(M.cameras.length=0,Y=!0);for(let st=0;st<G.length;st++){let gt=G[st],it=null;if(m!==null)it=m.getViewport(gt);else{let _t=u.getViewSubImage(d,gt);it=_t.viewport,st===0&&(t.setRenderTargetTextures(y,_t.colorTexture,d.ignoreDepthValues?void 0:_t.depthStencilTexture),t.setRenderTarget(y))}let H=L[st];H===void 0&&(H=new mn,H.layers.enable(st),H.viewport=new ze,L[st]=H),H.matrix.fromArray(gt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(gt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(it.x,it.y,it.width,it.height),st===0&&(M.matrix.copy(H.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Y===!0&&M.cameras.push(H)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")){let st=u.getDepthInformation(G[0]);st&&st.isValid&&st.texture&&x.init(t,st,s.renderState)}}for(let G=0;G<_.length;G++){let Y=v[G],tt=_[G];Y!==null&&tt!==void 0&&tt.update(Y,U,h||o)}x.render(t,M),Q&&Q(E,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}let z=new Ep;z.setAnimationLoop(P),this.setAnimationLoop=function(E){Q=E},this.dispose=function(){}}};function WM(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Sp(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),c(f,p)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,v)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),x(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?l(f,p,y,_):p.isSpriteMaterial?h(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===en&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===en&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let y=t.get(p).envMap;if(y&&(f.envMap.value=y,f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap){f.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,f.lightMapTransform)}p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,y,_){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=_*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),t.get(p).envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,y){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&f.clearcoatNormalScale.value.negate())),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let y=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qM(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function h(y,_){let v=s[y.id];v===void 0&&(g(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",f));let b=_.program;n.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function c(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,S=v.length;w<S;w++){let T=Array.isArray(v[w])?v[w]:[v[w]];for(let L=0,M=T.length;L<M;L++){let C=T[L];if(m(C,w,L,b)===!0){let k=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],A=0;for(let D=0;D<N.length;D++){let V=N[D],O=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+A,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,_,v,b){let w=y.value,S=_+"_"+v;if(b[S]===void 0)return typeof w=="number"||typeof w=="boolean"?b[S]=w:b[S]=w.clone(),!0;{let T=b[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return b[S]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(y){let _=y.uniforms,v=0,b=16;for(let S=0,T=_.length;S<T;S++){let L=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,C=L.length;M<C;M++){let k=L[M],N=Array.isArray(k.value)?k.value:[k.value];for(let A=0,D=N.length;A<D;A++){let V=N[A],O=x(V),K=v%b;K!==0&&b-K<O.boundary&&(v+=b-K),k.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=O.storage}}}let w=v%b;return w>0&&(v+=b-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function f(y){let _=y.target;_.removeEventListener("dispose",f);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Xo=class{constructor(t={}){let{canvas:e=Qx(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,f=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this._useLegacyLights=!1,this.toneMapping=pi,this.toneMappingExposure=1;let _=this,v=!1,b=0,w=0,S=null,T=-1,L=null,M=new ze,C=new ze,k=null,N=new Yt(0),A=0,D=e.width,V=e.height,O=1,K=null,F=null,Z=new ze(0,0,D,V),Q=new ze(0,0,D,V),P=!1,z=new Xs,E=!1,U=!1,G=null,Y=new he,tt=new Bt,st=new W,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function it(){return S===null?O:1}let H=n;function _t(B,et){for(let at=0;at<B.length;at++){let ht=B[at],lt=e.getContext(ht,et);if(lt!==null)return lt}return null}try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r161"),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",X,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),H===null){let et=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&et.shift(),H=_t(et,B),H===null)throw _t(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let ut,dt,q,nt,$,I,R,j,ot,rt,pt,mt,vt,wt,Et,zt,xt,Ft,Zt,qt,Ot,Lt,Qt,J;function Ct(){ut=new c2(H),dt=new n2(H,ut,t),ut.init(dt),Lt=new BM(H,ut,dt),q=new OM(H,ut,dt),nt=new u2(H),$=new TM,I=new FM(H,ut,q,$,dt,Lt,nt),R=new s2(_),j=new a2(_),ot=new y_(H,dt),Qt=new t2(H,ut,ot,dt),rt=new l2(H,ot,nt,Qt),pt=new m2(H,rt,ot,nt),Zt=new p2(H,dt,I),zt=new i2($),mt=new EM(_,R,j,ut,dt,Qt,zt),vt=new WM(_,$),wt=new RM,Et=new kM(ut,dt),Ft=new Qv(_,R,j,q,pt,d,l),xt=new NM(_,pt,dt),J=new qM(H,nt,dt,q),qt=new e2(H,ut,nt,dt),Ot=new h2(H,ut,nt,dt),nt.programs=mt.programs,_.capabilities=dt,_.extensions=ut,_.properties=$,_.renderLists=wt,_.shadowMap=xt,_.state=q,_.info=nt}Ct();let Ut=new r0(_,H);this.xr=Ut,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let B=ut.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=ut.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(B){B!==void 0&&(O=B,this.setSize(D,V,!1))},this.getSize=function(B){return B.set(D,V)},this.setSize=function(B,et,at=!0){if(Ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=B,V=et,e.width=Math.floor(B*O),e.height=Math.floor(et*O),at===!0&&(e.style.width=B+"px",e.style.height=et+"px"),this.setViewport(0,0,B,et)},this.getDrawingBufferSize=function(B){return B.set(D*O,V*O).floor()},this.setDrawingBufferSize=function(B,et,at){D=B,V=et,O=at,e.width=Math.floor(B*at),e.height=Math.floor(et*at),this.setViewport(0,0,B,et)},this.getCurrentViewport=function(B){return B.copy(M)},this.getViewport=function(B){return B.copy(Z)},this.setViewport=function(B,et,at,ht){B.isVector4?Z.set(B.x,B.y,B.z,B.w):Z.set(B,et,at,ht),q.viewport(M.copy(Z).multiplyScalar(O).floor())},this.getScissor=function(B){return B.copy(Q)},this.setScissor=function(B,et,at,ht){B.isVector4?Q.set(B.x,B.y,B.z,B.w):Q.set(B,et,at,ht),q.scissor(C.copy(Q).multiplyScalar(O).floor())},this.getScissorTest=function(){return P},this.setScissorTest=function(B){q.setScissorTest(P=B)},this.setOpaqueSort=function(B){K=B},this.setTransparentSort=function(B){F=B},this.getClearColor=function(B){return B.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(B=!0,et=!0,at=!0){let ht=0;if(B){let lt=!1;if(S!==null){let At=S.texture.format;lt=At===gp||At===mp||At===pp}if(lt){let At=S.texture.type,Dt=At===ss||At===is||At===M0||At===Hs||At===fp||At===dp,Wt=Ft.getClearColor(),jt=Ft.getClearAlpha(),Nt=Wt.r,ee=Wt.g,se=Wt.b;Dt?(m[0]=Nt,m[1]=ee,m[2]=se,m[3]=jt,H.clearBufferuiv(H.COLOR,0,m)):(g[0]=Nt,g[1]=ee,g[2]=se,g[3]=jt,H.clearBufferiv(H.COLOR,0,g))}else ht|=H.COLOR_BUFFER_BIT}et&&(ht|=H.DEPTH_BUFFER_BIT),at&&(ht|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),wt.dispose(),Et.dispose(),$.dispose(),R.dispose(),j.dispose(),pt.dispose(),Qt.dispose(),J.dispose(),mt.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",Xe),Ut.removeEventListener("sessionend",ge),G&&(G.dispose(),G=null),Ve.stop()};function Jt(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function X(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let B=nt.autoReset,et=xt.enabled,at=xt.autoUpdate,ht=xt.needsUpdate,lt=xt.type;Ct(),nt.autoReset=B,xt.enabled=et,xt.autoUpdate=at,xt.needsUpdate=ht,xt.type=lt}function Pt(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Rt(B){let et=B.target;et.removeEventListener("dispose",Rt),Vt(et)}function Vt(B){Kt(B),$.remove(B)}function Kt(B){let et=$.get(B).programs;et!==void 0&&(et.forEach(function(at){mt.releaseProgram(at)}),B.isShaderMaterial&&mt.releaseShaderCache(B))}this.renderBufferDirect=function(B,et,at,ht,lt,At){et===null&&(et=gt);let Dt=lt.isMesh&&lt.matrixWorld.determinant()<0,Wt=xe(B,et,at,ht,lt);q.setMaterial(ht,Dt);let jt=at.index,Nt=1;if(ht.wireframe===!0){if(jt=rt.getWireframeAttribute(at),jt===void 0)return;Nt=2}let ee=at.drawRange,se=at.attributes.position,Ie=ee.start*Nt,Qe=(ee.start+ee.count)*Nt;At!==null&&(Ie=Math.max(Ie,At.start*Nt),Qe=Math.min(Qe,(At.start+At.count)*Nt)),jt!==null?(Ie=Math.max(Ie,0),Qe=Math.min(Qe,jt.count)):se!=null&&(Ie=Math.max(Ie,0),Qe=Math.min(Qe,se.count));let Ne=Qe-Ie;if(Ne<0||Ne===1/0)return;Qt.setup(lt,ht,Wt,at,jt);let qn,ye=qt;if(jt!==null&&(qn=ot.get(jt),ye=Ot,ye.setIndex(qn)),lt.isMesh)ht.wireframe===!0?(q.setLineWidth(ht.wireframeLinewidth*it()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if(lt.isLine){let re=ht.linewidth;re===void 0&&(re=1),q.setLineWidth(re*it()),lt.isLineSegments?ye.setMode(H.LINES):lt.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else lt.isPoints?ye.setMode(H.POINTS):lt.isSprite&&ye.setMode(H.TRIANGLES);if(lt.isBatchedMesh)ye.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else if(lt.isInstancedMesh)ye.renderInstances(Ie,Ne,lt.count);else if(at.isInstancedBufferGeometry){let re=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,xr=Math.min(at.instanceCount,re);ye.renderInstances(Ie,Ne,xr)}else ye.render(Ie,Ne)};function ce(B,et,at){B.transparent===!0&&B.side===gn&&B.forceSinglePass===!1?(B.side=en,B.needsUpdate=!0,ne(B,et,at),B.side=gi,B.needsUpdate=!0,ne(B,et,at),B.side=gn):ne(B,et,at)}this.compile=function(B,et,at=null){at===null&&(at=B),f=Et.get(at),f.init(),y.push(f),at.traverseVisible(function(lt){lt.isLight&&lt.layers.test(et.layers)&&(f.pushLight(lt),lt.castShadow&&f.pushShadow(lt))}),B!==at&&B.traverseVisible(function(lt){lt.isLight&&lt.layers.test(et.layers)&&(f.pushLight(lt),lt.castShadow&&f.pushShadow(lt))}),f.setupLights(_._useLegacyLights);let ht=new Set;return B.traverse(function(lt){let At=lt.material;if(At)if(Array.isArray(At))for(let Dt=0;Dt<At.length;Dt++){let Wt=At[Dt];ce(Wt,at,lt),ht.add(Wt)}else ce(At,at,lt),ht.add(At)}),y.pop(),f=null,ht},this.compileAsync=function(B,et,at=null){let ht=this.compile(B,et,at);return new Promise(lt=>{function At(){if(ht.forEach(function(Dt){$.get(Dt).currentProgram.isReady()&&ht.delete(Dt)}),ht.size===0){lt(B);return}setTimeout(At,10)}ut.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let fe=null;function Se(B){fe&&fe(B)}function Xe(){Ve.stop()}function ge(){Ve.start()}let Ve=new Ep;Ve.setAnimationLoop(Se),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(B){fe=B,Ut.setAnimationLoop(B),B===null?Ve.stop():Ve.start()},Ut.addEventListener("sessionstart",Xe),Ut.addEventListener("sessionend",ge),this.render=function(B,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(et),et=Ut.getCamera()),B.isScene===!0&&B.onBeforeRender(_,B,et,S),f=Et.get(B,y.length),f.init(),y.push(f),Y.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),z.setFromProjectionMatrix(Y),U=this.localClippingEnabled,E=zt.init(this.clippingPlanes,U),x=wt.get(B,p.length),x.init(),p.push(x),ft(B,et,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(K,F),this.info.render.frame++,E===!0&&zt.beginShadows();let at=f.state.shadowsArray;if(xt.render(at,B,et),E===!0&&zt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1)&&Ft.render(x,B),f.setupLights(_._useLegacyLights),et.isArrayCamera){let ht=et.cameras;for(let lt=0,At=ht.length;lt<At;lt++){let Dt=ht[lt];bt(x,B,Dt,Dt.viewport)}}else bt(x,B,et);S!==null&&(I.updateMultisampleRenderTarget(S),I.updateRenderTargetMipmap(S)),B.isScene===!0&&B.onAfterRender(_,B,et),Qt.resetDefaultState(),T=-1,L=null,y.pop(),y.length>0?f=y[y.length-1]:f=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function ft(B,et,at,ht){if(B.visible===!1)return;if(B.layers.test(et.layers)){if(B.isGroup)at=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(et);else if(B.isLight)f.pushLight(B),B.castShadow&&f.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||z.intersectsSprite(B)){ht&&st.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Y);let Dt=pt.update(B),Wt=B.material;Wt.visible&&x.push(B,Dt,Wt,at,st.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||z.intersectsObject(B))){let Dt=pt.update(B),Wt=B.material;if(ht&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),st.copy(B.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),st.copy(Dt.boundingSphere.center)),st.applyMatrix4(B.matrixWorld).applyMatrix4(Y)),Array.isArray(Wt)){let jt=Dt.groups;for(let Nt=0,ee=jt.length;Nt<ee;Nt++){let se=jt[Nt],Ie=Wt[se.materialIndex];Ie&&Ie.visible&&x.push(B,Dt,Ie,at,st.z,se)}}else Wt.visible&&x.push(B,Dt,Wt,at,st.z,null)}}let At=B.children;for(let Dt=0,Wt=At.length;Dt<Wt;Dt++)ft(At[Dt],et,at,ht)}function bt(B,et,at,ht){let lt=B.opaque,At=B.transmissive,Dt=B.transparent;f.setupLightsView(at),E===!0&&zt.setGlobalState(_.clippingPlanes,at),At.length>0&&Mt(lt,At,et,at),ht&&q.viewport(M.copy(ht)),lt.length>0&&It(lt,et,at),At.length>0&&It(At,et,at),Dt.length>0&&It(Dt,et,at),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Mt(B,et,at,ht){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;let At=dt.isWebGL2;G===null&&(G=new _n(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")?xi:ss,minFilter:Oi,samples:At?4:0})),_.getDrawingBufferSize(tt),At?G.setSize(tt.x,tt.y):G.setSize(dc(tt.x),dc(tt.y));let Dt=_.getRenderTarget();_.setRenderTarget(G),_.getClearColor(N),A=_.getClearAlpha(),A<1&&_.setClearColor(16777215,.5),_.clear();let Wt=_.toneMapping;_.toneMapping=pi,It(B,at,ht),I.updateMultisampleRenderTarget(G),I.updateRenderTargetMipmap(G);let jt=!1;for(let Nt=0,ee=et.length;Nt<ee;Nt++){let se=et[Nt],Ie=se.object,Qe=se.geometry,Ne=se.material,qn=se.group;if(Ne.side===gn&&Ie.layers.test(ht.layers)){let ye=Ne.side;Ne.side=en,Ne.needsUpdate=!0,$t(Ie,at,ht,Qe,Ne,qn),Ne.side=ye,Ne.needsUpdate=!0,jt=!0}}jt===!0&&(I.updateMultisampleRenderTarget(G),I.updateRenderTargetMipmap(G)),_.setRenderTarget(Dt),_.setClearColor(N,A),_.toneMapping=Wt}function It(B,et,at){let ht=et.isScene===!0?et.overrideMaterial:null;for(let lt=0,At=B.length;lt<At;lt++){let Dt=B[lt],Wt=Dt.object,jt=Dt.geometry,Nt=ht===null?Dt.material:ht,ee=Dt.group;Wt.layers.test(at.layers)&&$t(Wt,et,at,jt,Nt,ee)}}function $t(B,et,at,ht,lt,At){B.onBeforeRender(_,et,at,ht,lt,At),B.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),lt.onBeforeRender(_,et,at,ht,B,At),lt.transparent===!0&&lt.side===gn&&lt.forceSinglePass===!1?(lt.side=en,lt.needsUpdate=!0,_.renderBufferDirect(at,et,ht,lt,B,At),lt.side=gi,lt.needsUpdate=!0,_.renderBufferDirect(at,et,ht,lt,B,At),lt.side=gn):_.renderBufferDirect(at,et,ht,lt,B,At),B.onAfterRender(_,et,at,ht,lt,At)}function ne(B,et,at){et.isScene!==!0&&(et=gt);let ht=$.get(B),lt=f.state.lights,At=f.state.shadowsArray,Dt=lt.state.version,Wt=mt.getParameters(B,lt.state,At,et,at),jt=mt.getProgramCacheKey(Wt),Nt=ht.programs;ht.environment=B.isMeshStandardMaterial?et.environment:null,ht.fog=et.fog,ht.envMap=(B.isMeshStandardMaterial?j:R).get(B.envMap||ht.environment),Nt===void 0&&(B.addEventListener("dispose",Rt),Nt=new Map,ht.programs=Nt);let ee=Nt.get(jt);if(ee!==void 0){if(ht.currentProgram===ee&&ht.lightsStateVersion===Dt)return Gt(B,Wt),ee}else Wt.uniforms=mt.getUniforms(B),B.onBuild(at,Wt,_),B.onBeforeCompile(Wt,_),ee=mt.acquireProgram(Wt,jt),Nt.set(jt,ee),ht.uniforms=Wt.uniforms;let se=ht.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(se.clippingPlanes=zt.uniform),Gt(B,Wt),ht.needsLights=De(B),ht.lightsStateVersion=Dt,ht.needsLights&&(se.ambientLightColor.value=lt.state.ambient,se.lightProbe.value=lt.state.probe,se.directionalLights.value=lt.state.directional,se.directionalLightShadows.value=lt.state.directionalShadow,se.spotLights.value=lt.state.spot,se.spotLightShadows.value=lt.state.spotShadow,se.rectAreaLights.value=lt.state.rectArea,se.ltc_1.value=lt.state.rectAreaLTC1,se.ltc_2.value=lt.state.rectAreaLTC2,se.pointLights.value=lt.state.point,se.pointLightShadows.value=lt.state.pointShadow,se.hemisphereLights.value=lt.state.hemi,se.directionalShadowMap.value=lt.state.directionalShadowMap,se.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,se.spotShadowMap.value=lt.state.spotShadowMap,se.spotLightMatrix.value=lt.state.spotLightMatrix,se.spotLightMap.value=lt.state.spotLightMap,se.pointShadowMap.value=lt.state.pointShadowMap,se.pointShadowMatrix.value=lt.state.pointShadowMatrix),ht.currentProgram=ee,ht.uniformsList=null,ee}function ae(B){if(B.uniformsList===null){let et=B.currentProgram.getUniforms();B.uniformsList=Vr.seqWithValue(et.seq,B.uniforms)}return B.uniformsList}function Gt(B,et){let at=$.get(B);at.outputColorSpace=et.outputColorSpace,at.batching=et.batching,at.instancing=et.instancing,at.instancingColor=et.instancingColor,at.skinning=et.skinning,at.morphTargets=et.morphTargets,at.morphNormals=et.morphNormals,at.morphColors=et.morphColors,at.morphTargetsCount=et.morphTargetsCount,at.numClippingPlanes=et.numClippingPlanes,at.numIntersection=et.numClipIntersection,at.vertexAlphas=et.vertexAlphas,at.vertexTangents=et.vertexTangents,at.toneMapping=et.toneMapping}function xe(B,et,at,ht,lt){et.isScene!==!0&&(et=gt),I.resetTextureUnits();let At=et.fog,Dt=ht.isMeshStandardMaterial?et.environment:null,Wt=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Hi,jt=(ht.isMeshStandardMaterial?j:R).get(ht.envMap||Dt),Nt=ht.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ee=!!at.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),se=!!at.morphAttributes.position,Ie=!!at.morphAttributes.normal,Qe=!!at.morphAttributes.color,Ne=pi;ht.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ne=_.toneMapping);let qn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ye=qn!==void 0?qn.length:0,re=$.get(ht),xr=f.state.lights;if(E===!0&&(U===!0||B!==L)){let Xn=B===L&&ht.id===T;zt.setState(ht,B,Xn)}let Ue=!1;ht.version===re.__version?(re.needsLights&&re.lightsStateVersion!==xr.state.version||re.outputColorSpace!==Wt||lt.isBatchedMesh&&re.batching===!1||!lt.isBatchedMesh&&re.batching===!0||lt.isInstancedMesh&&re.instancing===!1||!lt.isInstancedMesh&&re.instancing===!0||lt.isSkinnedMesh&&re.skinning===!1||!lt.isSkinnedMesh&&re.skinning===!0||lt.isInstancedMesh&&re.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&re.instancingColor===!1&&lt.instanceColor!==null||re.envMap!==jt||ht.fog===!0&&re.fog!==At||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==zt.numPlanes||re.numIntersection!==zt.numIntersection)||re.vertexAlphas!==Nt||re.vertexTangents!==ee||re.morphTargets!==se||re.morphNormals!==Ie||re.morphColors!==Qe||re.toneMapping!==Ne||dt.isWebGL2===!0&&re.morphTargetsCount!==ye)&&(Ue=!0):(Ue=!0,re.__version=ht.version);let ui=re.currentProgram;Ue===!0&&(ui=ne(ht,et,lt));let Da=!1,ji=!1,eh=!1,hn=ui.getUniforms(),Ds=re.uniforms;if(q.useProgram(ui.program)&&(Da=!0,ji=!0,eh=!0),ht.id!==T&&(T=ht.id,ji=!0),Da||L!==B){hn.setValue(H,"projectionMatrix",B.projectionMatrix),hn.setValue(H,"viewMatrix",B.matrixWorldInverse);let Xn=hn.map.cameraPosition;Xn!==void 0&&Xn.setValue(H,st.setFromMatrixPosition(B.matrixWorld)),dt.logarithmicDepthBuffer&&hn.setValue(H,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&hn.setValue(H,"isOrthographic",B.isOrthographicCamera===!0),L!==B&&(L=B,ji=!0,eh=!0)}if(lt.isSkinnedMesh){hn.setOptional(H,lt,"bindMatrix"),hn.setOptional(H,lt,"bindMatrixInverse");let Xn=lt.skeleton;Xn&&(dt.floatVertexTextures?(Xn.boneTexture===null&&Xn.computeBoneTexture(),hn.setValue(H,"boneTexture",Xn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}lt.isBatchedMesh&&(hn.setOptional(H,lt,"batchingTexture"),hn.setValue(H,"batchingTexture",lt._matricesTexture,I));let nh=at.morphAttributes;if((nh.position!==void 0||nh.normal!==void 0||nh.color!==void 0&&dt.isWebGL2===!0)&&Zt.update(lt,at,ui),(ji||re.receiveShadow!==lt.receiveShadow)&&(re.receiveShadow=lt.receiveShadow,hn.setValue(H,"receiveShadow",lt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Ds.envMap.value=jt,Ds.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),ji&&(hn.setValue(H,"toneMappingExposure",_.toneMappingExposure),re.needsLights&&Ee(Ds,eh),At&&ht.fog===!0&&vt.refreshFogUniforms(Ds,At),vt.refreshMaterialUniforms(Ds,ht,O,V,G),Vr.upload(H,ae(re),Ds,I)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Vr.upload(H,ae(re),Ds,I),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&hn.setValue(H,"center",lt.center),hn.setValue(H,"modelViewMatrix",lt.modelViewMatrix),hn.setValue(H,"normalMatrix",lt.normalMatrix),hn.setValue(H,"modelMatrix",lt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){let Xn=ht.uniformsGroups;for(let ih=0,F1=Xn.length;ih<F1;ih++)if(dt.isWebGL2){let Af=Xn[ih];J.update(Af,ui),J.bind(Af,ui)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ui}function Ee(B,et){B.ambientLightColor.needsUpdate=et,B.lightProbe.needsUpdate=et,B.directionalLights.needsUpdate=et,B.directionalLightShadows.needsUpdate=et,B.pointLights.needsUpdate=et,B.pointLightShadows.needsUpdate=et,B.spotLights.needsUpdate=et,B.spotLightShadows.needsUpdate=et,B.rectAreaLights.needsUpdate=et,B.hemisphereLights.needsUpdate=et}function De(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(B,et,at){$.get(B.texture).__webglTexture=et,$.get(B.depthTexture).__webglTexture=at;let ht=$.get(B);ht.__hasExternalTextures=!0,ht.__hasExternalTextures&&(ht.__autoAllocateDepthBuffer=at===void 0,ht.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(B,et){let at=$.get(B);at.__webglFramebuffer=et,at.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(B,et=0,at=0){S=B,b=et,w=at;let ht=!0,lt=null,At=!1,Dt=!1;if(B){let jt=$.get(B);jt.__useDefaultFramebuffer!==void 0?(q.bindFramebuffer(H.FRAMEBUFFER,null),ht=!1):jt.__webglFramebuffer===void 0?I.setupRenderTarget(B):jt.__hasExternalTextures&&I.rebindTextures(B,$.get(B.texture).__webglTexture,$.get(B.depthTexture).__webglTexture);let Nt=B.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Dt=!0);let ee=$.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(ee[et])?lt=ee[et][at]:lt=ee[et],At=!0):dt.isWebGL2&&B.samples>0&&I.useMultisampledRTT(B)===!1?lt=$.get(B).__webglMultisampledFramebuffer:Array.isArray(ee)?lt=ee[at]:lt=ee,M.copy(B.viewport),C.copy(B.scissor),k=B.scissorTest}else M.copy(Z).multiplyScalar(O).floor(),C.copy(Q).multiplyScalar(O).floor(),k=P;if(q.bindFramebuffer(H.FRAMEBUFFER,lt)&&dt.drawBuffers&&ht&&q.drawBuffers(B,lt),q.viewport(M),q.scissor(C),q.setScissorTest(k),At){let jt=$.get(B.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+et,jt.__webglTexture,at)}else if(Dt){let jt=$.get(B.texture),Nt=et||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,jt.__webglTexture,at||0,Nt)}T=-1},this.readRenderTargetPixels=function(B,et,at,ht,lt,At,Dt){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=$.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Dt!==void 0&&(Wt=Wt[Dt]),Wt){q.bindFramebuffer(H.FRAMEBUFFER,Wt);try{let jt=B.texture,Nt=jt.format,ee=jt.type;if(Nt!==xn&&Lt.convert(Nt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let se=ee===xi&&(ut.has("EXT_color_buffer_half_float")||dt.isWebGL2&&ut.has("EXT_color_buffer_float"));if(ee!==ss&&Lt.convert(ee)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ee===di&&(dt.isWebGL2||ut.has("OES_texture_float")||ut.has("WEBGL_color_buffer_float")))&&!se){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=B.width-ht&&at>=0&&at<=B.height-lt&&H.readPixels(et,at,ht,lt,Lt.convert(Nt),Lt.convert(ee),At)}finally{let jt=S!==null?$.get(S).__webglFramebuffer:null;q.bindFramebuffer(H.FRAMEBUFFER,jt)}}},this.copyFramebufferToTexture=function(B,et,at=0){let ht=Math.pow(2,-at),lt=Math.floor(et.image.width*ht),At=Math.floor(et.image.height*ht);I.setTexture2D(et,0),H.copyTexSubImage2D(H.TEXTURE_2D,at,0,0,B.x,B.y,lt,At),q.unbindTexture()},this.copyTextureToTexture=function(B,et,at,ht=0){let lt=et.image.width,At=et.image.height,Dt=Lt.convert(at.format),Wt=Lt.convert(at.type);I.setTexture2D(at,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,at.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,at.unpackAlignment),et.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ht,B.x,B.y,lt,At,Dt,Wt,et.image.data):et.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ht,B.x,B.y,et.mipmaps[0].width,et.mipmaps[0].height,Dt,et.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,ht,B.x,B.y,Dt,Wt,et.image),ht===0&&at.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),q.unbindTexture()},this.copyTextureToTexture3D=function(B,et,at,ht,lt=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let At=B.max.x-B.min.x+1,Dt=B.max.y-B.min.y+1,Wt=B.max.z-B.min.z+1,jt=Lt.convert(ht.format),Nt=Lt.convert(ht.type),ee;if(ht.isData3DTexture)I.setTexture3D(ht,0),ee=H.TEXTURE_3D;else if(ht.isDataArrayTexture||ht.isCompressedArrayTexture)I.setTexture2DArray(ht,0),ee=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,ht.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,ht.unpackAlignment);let se=H.getParameter(H.UNPACK_ROW_LENGTH),Ie=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Qe=H.getParameter(H.UNPACK_SKIP_PIXELS),Ne=H.getParameter(H.UNPACK_SKIP_ROWS),qn=H.getParameter(H.UNPACK_SKIP_IMAGES),ye=at.isCompressedTexture?at.mipmaps[lt]:at.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,ye.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ye.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,B.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,B.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,B.min.z),at.isDataTexture||at.isData3DTexture?H.texSubImage3D(ee,lt,et.x,et.y,et.z,At,Dt,Wt,jt,Nt,ye.data):at.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(ee,lt,et.x,et.y,et.z,At,Dt,Wt,jt,ye.data)):H.texSubImage3D(ee,lt,et.x,et.y,et.z,At,Dt,Wt,jt,Nt,ye),H.pixelStorei(H.UNPACK_ROW_LENGTH,se),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Qe),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ne),H.pixelStorei(H.UNPACK_SKIP_IMAGES,qn),lt===0&&ht.generateMipmaps&&H.generateMipmap(ee),q.unbindTexture()},this.initTexture=function(B){B.isCubeTexture?I.setTextureCube(B,0):B.isData3DTexture?I.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?I.setTexture2DArray(B,0):I.setTexture2D(B,0),q.unbindTexture()},this.resetState=function(){b=0,w=0,S=null,q.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===b0?"display-p3":"srgb",e.unpackColorSpace=Te.workingColorSpace===Ic?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Oe?Gs:_p}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Gs?Oe:Hi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},o0=class extends Xo{};o0.prototype.isWebGL1Renderer=!0;var bc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},a0=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Ws("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new W,wc=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ii(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yo=class extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kr,zo=new W,zr=new W,Ur=new W,Nr=new Bt,Uo=new Bt,Lp=new he,tc=new W,No=new W,ec=new W,jd=new Bt,Ih=new Bt,Jd=new Bt,Sc=class extends an{constructor(t=new Yo){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new a0(e,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new wc(n,3,0,!1)),kr.setAttribute("uv",new wc(n,2,3,!1))}this.geometry=kr,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),Lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;nc(tc.set(-.5,-.5,0),Ur,o,zr,s,r),nc(No.set(.5,-.5,0),Ur,o,zr,s,r),nc(ec.set(.5,.5,0),Ur,o,zr,s,r),jd.set(0,0),Ih.set(1,0),Jd.set(1,1);let a=t.ray.intersectTriangle(tc,No,ec,!1,zo);if(a===null&&(nc(No.set(-.5,.5,0),Ur,o,zr,s,r),Ih.set(0,1),a=t.ray.intersectTriangle(tc,ec,No,!1,zo),a===null))return;let l=t.ray.origin.distanceTo(zo);l<t.near||l>t.far||e.push({distance:l,point:zo.clone(),uv:Bs.getInterpolation(zo,tc,No,ec,jd,Ih,Jd,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function nc(i,t,e,n,s,r){Nr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Uo.x=r*Nr.x-s*Nr.y,Uo.y=s*Nr.x+r*Nr.y):Uo.copy(Nr),i.copy(t),i.x+=Uo.x,i.y+=Uo.y,i.applyMatrix4(Lp)}var $d=new W,Qd=new ze,tp=new ze,XM=new W,ep=new he,ic=new W,kh=new Kn,np=new he,zh=new qs,Qr=class extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Df,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ic),this.boundingBox.expandByPoint(ic)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ic),this.boundingSphere.expandByPoint(ic)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kh.copy(this.boundingSphere),kh.applyMatrix4(s),t.ray.intersectsSphere(kh)!==!1&&(np.copy(s).invert(),zh.copy(t.ray).applyMatrix4(np),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ze,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Qd.fromBufferAttribute(s.attributes.skinIndex,t),tp.fromBufferAttribute(s.attributes.skinWeight,t),$d.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=tp.getComponent(r);if(o!==0){let a=Qd.getComponent(r);ep.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(XM.copy($d).applyMatrix4(ep),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zo=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,l,h=on,c=on,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ip=new he,YM=new he,to=class i{constructor(t=[],e=[]){this.uuid=mi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new he;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:YM;ip.multiplyMatrices(a,e[r]),ip.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Zo(e,t,t,xn,di);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zs),this.bones.push(o),this.boneInverses.push(new he().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var os=class extends An{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ec=class i extends Fe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],h=[],c=[],u=t,d=(e-t)/s,m=new W,g=new Bt;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){let p=r+f/n*o;m.x=u*Math.cos(p),m.y=u*Math.sin(p),l.push(m.x,m.y,m.z),h.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,c.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let f=x*(n+1);for(let p=0;p<n;p++){let y=p+f,_=y,v=y+n+1,b=y+n+2,w=y+1;a.push(_,v,w),a.push(v,b,w)}}this.setIndex(a),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var as=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new W,d=new W,m=[],g=[],x=[],f=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let w=b/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(w+v,1-_),y.push(h++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=c[p][y+1],v=c[p][y],b=c[p+1][y],w=c[p+1][y+1];(p!==0||o>0)&&m.push(_,v,w),(p!==n-1||l<Math.PI)&&m.push(v,b,w)}this.setIndex(m),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tc=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ac=class extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yp,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function sc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ZM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var eo=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},c0=class extends eo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rd,endingEnd:rd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case od:r=t,a=2*e-n;break;case ad:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case od:o=t,l=2*n-e;break;case ad:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),x=g*g,f=x*g,p=-d*f+2*d*x-d*g,y=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-m)*f+(1.5+m)*x+.5*g,v=m*f-m*x;for(let b=0;b!==a;++b)r[b]=p*o[c+b]+y*o[h+b]+_*o[l+b]+v*o[u+b];return r}},l0=class extends eo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},h0=class extends eo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sc(e,this.TimeBufferType),this.values=sc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sc(t.times,Array),values:sc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new h0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new l0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new c0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ac:e=this.InterpolantFactoryMethodDiscrete;break;case cc:e=this.InterpolantFactoryMethodLinear;break;case hh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ac;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ZM(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=cc;var Ks=class extends ri{};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=ac;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var u0=class extends ri{};u0.prototype.ValueTypeName="color";var f0=class extends ri{};f0.prototype.ValueTypeName="number";var d0=class extends eo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)si.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ko=class extends ri{InterpolantFactoryMethodLinear(t){return new d0(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.DefaultInterpolation=cc;Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends ri{};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=ac;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var p0=class extends ri{};p0.prototype.ValueTypeName="vector";var m0=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let m=h[u],g=h[u+1];if(m.global&&(m.lastIndex=0),m.test(c))return g}return null}}},KM=new m0,g0=class{constructor(t){this.manager=t!==void 0?t:KM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};g0.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Rc=class extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uh=new he,sp=new W,rp=new W,Cc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(sp),rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rp),e.updateMatrixWorld(),Uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var op=new he,Oo=new W,Nh=new W,x0=class extends Cc{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Oo),Nh.copy(n.position),Nh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nh),n.updateMatrixWorld(),s.makeTranslation(-Oo.x,-Oo.y,-Oo.z),op.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(op)}},Pc=class extends jo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new x0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_0=class extends Cc{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new _0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var io=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ap(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ap();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ap(){return(typeof performance>"u"?Date:performance).now()}var T0="\\[\\]\\.:\\/",jM=new RegExp("["+T0+"]","g"),A0="[^"+T0+"]",JM="[^"+T0.replace("\\.","")+"]",$M=/((?:WC+[\/:])*)/.source.replace("WC",A0),QM=/(WCOD+)?/.source.replace("WCOD",JM),tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",A0),eb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",A0),nb=new RegExp("^"+$M+QM+tb+eb+"$"),ib=["material","materials","bones","map"],y0=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jM,"")}static parseTrackName(t){let e=nb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ib.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=y0;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KT=new Float32Array(1);var so=class{constructor(t,e,n=0,s=1/0){this.ray=new qs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return v0(t,this,n,e),n.sort(cp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)v0(t[s],this,n,e);return n.sort(cp),n}};function cp(i,t){return i.distance-t.distance}function v0(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)v0(s[r],t,e,!0)}}var Jo=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(pn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"161"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="161");var Dp={type:"change"},R0={type:"start"},Ip={type:"end"},Uc=new qs,kp=new ei,sb=Math.cos(70*Mp.DEG2RAD),Nc=class extends _i{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:$s.ROTATE,TWO:$s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(J){J.addEventListener("keydown",Et),this._domElementKeyEvents=J},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Et),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Dp),n.update(),r=s.NONE},this.update=(function(){let J=new W,Ct=new si().setFromUnitVectors(t.up,new W(0,1,0)),Ut=Ct.clone().invert(),Jt=new W,X=new si,Pt=new W,Rt=2*Math.PI;return function(Kt=null){let ce=n.object.position;J.copy(ce).sub(n.target),J.applyQuaternion(Ct),a.setFromVector3(J),n.autoRotate&&r===s.NONE&&k(M(Kt)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let fe=n.minAzimuthAngle,Se=n.maxAzimuthAngle;isFinite(fe)&&isFinite(Se)&&(fe<-Math.PI?fe+=Rt:fe>Math.PI&&(fe-=Rt),Se<-Math.PI?Se+=Rt:Se>Math.PI&&(Se-=Rt),fe<=Se?a.theta=Math.max(fe,Math.min(Se,a.theta)):a.theta=a.theta>(fe+Se)/2?Math.max(fe,a.theta):Math.min(Se,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(c,n.dampingFactor):n.target.add(c),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&w||n.object.isOrthographicCamera?a.radius=Z(a.radius):a.radius=Z(a.radius*h),J.setFromSpherical(a),J.applyQuaternion(Ut),ce.copy(n.target).add(J),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,c.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),c.set(0,0,0));let Xe=!1;if(n.zoomToCursor&&w){let ge=null;if(n.object.isPerspectiveCamera){let Ve=J.length();ge=Z(Ve*h);let ft=Ve-ge;n.object.position.addScaledVector(v,ft),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Ve=new W(b.x,b.y,0);Ve.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),Xe=!0;let ft=new W(b.x,b.y,0);ft.unproject(n.object),n.object.position.sub(ft).add(Ve),n.object.updateMatrixWorld(),ge=J.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;ge!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(ge).add(n.object.position):(Uc.origin.copy(n.object.position),Uc.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Uc.direction))<sb?t.lookAt(n.target):(kp.setFromNormalAndCoplanarPoint(n.object.up,n.target),Uc.intersectPlane(kp,n.target))))}else n.object.isOrthographicCamera&&(Xe=h!==1,Xe&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix()));return h=1,w=!1,Xe||Jt.distanceToSquared(n.object.position)>o||8*(1-X.dot(n.object.quaternion))>o||Pt.distanceToSquared(n.target)>0?(n.dispatchEvent(Dp),Jt.copy(n.object.position),X.copy(n.object.quaternion),Pt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Ft),n.domElement.removeEventListener("pointerdown",I),n.domElement.removeEventListener("pointercancel",j),n.domElement.removeEventListener("wheel",pt),n.domElement.removeEventListener("pointermove",R),n.domElement.removeEventListener("pointerup",j),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Et),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Jo,l=new Jo,h=1,c=new W,u=new Bt,d=new Bt,m=new Bt,g=new Bt,x=new Bt,f=new Bt,p=new Bt,y=new Bt,_=new Bt,v=new W,b=new Bt,w=!1,S=[],T={},L=!1;function M(J){return J!==null?2*Math.PI/60*n.autoRotateSpeed*J:2*Math.PI/60/60*n.autoRotateSpeed}function C(J){let Ct=Math.abs(J*.01);return Math.pow(.95,n.zoomSpeed*Ct)}function k(J){l.theta-=J}function N(J){l.phi-=J}let A=(function(){let J=new W;return function(Ut,Jt){J.setFromMatrixColumn(Jt,0),J.multiplyScalar(-Ut),c.add(J)}})(),D=(function(){let J=new W;return function(Ut,Jt){n.screenSpacePanning===!0?J.setFromMatrixColumn(Jt,1):(J.setFromMatrixColumn(Jt,0),J.crossVectors(n.object.up,J)),J.multiplyScalar(Ut),c.add(J)}})(),V=(function(){let J=new W;return function(Ut,Jt){let X=n.domElement;if(n.object.isPerspectiveCamera){let Pt=n.object.position;J.copy(Pt).sub(n.target);let Rt=J.length();Rt*=Math.tan(n.object.fov/2*Math.PI/180),A(2*Ut*Rt/X.clientHeight,n.object.matrix),D(2*Jt*Rt/X.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(A(Ut*(n.object.right-n.object.left)/n.object.zoom/X.clientWidth,n.object.matrix),D(Jt*(n.object.top-n.object.bottom)/n.object.zoom/X.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function O(J){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h/=J:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function K(J){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h*=J:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function F(J,Ct){if(!n.zoomToCursor)return;w=!0;let Ut=n.domElement.getBoundingClientRect(),Jt=J-Ut.left,X=Ct-Ut.top,Pt=Ut.width,Rt=Ut.height;b.x=Jt/Pt*2-1,b.y=-(X/Rt)*2+1,v.set(b.x,b.y,1).unproject(n.object).sub(n.object.position).normalize()}function Z(J){return Math.max(n.minDistance,Math.min(n.maxDistance,J))}function Q(J){u.set(J.clientX,J.clientY)}function P(J){F(J.clientX,J.clientX),p.set(J.clientX,J.clientY)}function z(J){g.set(J.clientX,J.clientY)}function E(J){d.set(J.clientX,J.clientY),m.subVectors(d,u).multiplyScalar(n.rotateSpeed);let Ct=n.domElement;k(2*Math.PI*m.x/Ct.clientHeight),N(2*Math.PI*m.y/Ct.clientHeight),u.copy(d),n.update()}function U(J){y.set(J.clientX,J.clientY),_.subVectors(y,p),_.y>0?O(C(_.y)):_.y<0&&K(C(_.y)),p.copy(y),n.update()}function G(J){x.set(J.clientX,J.clientY),f.subVectors(x,g).multiplyScalar(n.panSpeed),V(f.x,f.y),g.copy(x),n.update()}function Y(J){F(J.clientX,J.clientY),J.deltaY<0?K(C(J.deltaY)):J.deltaY>0&&O(C(J.deltaY)),n.update()}function tt(J){let Ct=!1;switch(J.code){case n.keys.UP:J.ctrlKey||J.metaKey||J.shiftKey?N(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(0,n.keyPanSpeed),Ct=!0;break;case n.keys.BOTTOM:J.ctrlKey||J.metaKey||J.shiftKey?N(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(0,-n.keyPanSpeed),Ct=!0;break;case n.keys.LEFT:J.ctrlKey||J.metaKey||J.shiftKey?k(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(n.keyPanSpeed,0),Ct=!0;break;case n.keys.RIGHT:J.ctrlKey||J.metaKey||J.shiftKey?k(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(-n.keyPanSpeed,0),Ct=!0;break}Ct&&(J.preventDefault(),n.update())}function st(J){if(S.length===1)u.set(J.pageX,J.pageY);else{let Ct=Lt(J),Ut=.5*(J.pageX+Ct.x),Jt=.5*(J.pageY+Ct.y);u.set(Ut,Jt)}}function gt(J){if(S.length===1)g.set(J.pageX,J.pageY);else{let Ct=Lt(J),Ut=.5*(J.pageX+Ct.x),Jt=.5*(J.pageY+Ct.y);g.set(Ut,Jt)}}function it(J){let Ct=Lt(J),Ut=J.pageX-Ct.x,Jt=J.pageY-Ct.y,X=Math.sqrt(Ut*Ut+Jt*Jt);p.set(0,X)}function H(J){n.enableZoom&&it(J),n.enablePan&&gt(J)}function _t(J){n.enableZoom&&it(J),n.enableRotate&&st(J)}function ut(J){if(S.length==1)d.set(J.pageX,J.pageY);else{let Ut=Lt(J),Jt=.5*(J.pageX+Ut.x),X=.5*(J.pageY+Ut.y);d.set(Jt,X)}m.subVectors(d,u).multiplyScalar(n.rotateSpeed);let Ct=n.domElement;k(2*Math.PI*m.x/Ct.clientHeight),N(2*Math.PI*m.y/Ct.clientHeight),u.copy(d)}function dt(J){if(S.length===1)x.set(J.pageX,J.pageY);else{let Ct=Lt(J),Ut=.5*(J.pageX+Ct.x),Jt=.5*(J.pageY+Ct.y);x.set(Ut,Jt)}f.subVectors(x,g).multiplyScalar(n.panSpeed),V(f.x,f.y),g.copy(x)}function q(J){let Ct=Lt(J),Ut=J.pageX-Ct.x,Jt=J.pageY-Ct.y,X=Math.sqrt(Ut*Ut+Jt*Jt);y.set(0,X),_.set(0,Math.pow(y.y/p.y,n.zoomSpeed)),O(_.y),p.copy(y);let Pt=(J.pageX+Ct.x)*.5,Rt=(J.pageY+Ct.y)*.5;F(Pt,Rt)}function nt(J){n.enableZoom&&q(J),n.enablePan&&dt(J)}function $(J){n.enableZoom&&q(J),n.enableRotate&&ut(J)}function I(J){n.enabled!==!1&&(S.length===0&&(n.domElement.setPointerCapture(J.pointerId),n.domElement.addEventListener("pointermove",R),n.domElement.addEventListener("pointerup",j)),Zt(J),J.pointerType==="touch"?zt(J):ot(J))}function R(J){n.enabled!==!1&&(J.pointerType==="touch"?xt(J):rt(J))}function j(J){switch(qt(J),S.length){case 0:n.domElement.releasePointerCapture(J.pointerId),n.domElement.removeEventListener("pointermove",R),n.domElement.removeEventListener("pointerup",j),n.dispatchEvent(Ip),r=s.NONE;break;case 1:let Ct=S[0],Ut=T[Ct];zt({pointerId:Ct,pageX:Ut.x,pageY:Ut.y});break}}function ot(J){let Ct;switch(J.button){case 0:Ct=n.mouseButtons.LEFT;break;case 1:Ct=n.mouseButtons.MIDDLE;break;case 2:Ct=n.mouseButtons.RIGHT;break;default:Ct=-1}switch(Ct){case Js.DOLLY:if(n.enableZoom===!1)return;P(J),r=s.DOLLY;break;case Js.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(n.enablePan===!1)return;z(J),r=s.PAN}else{if(n.enableRotate===!1)return;Q(J),r=s.ROTATE}break;case Js.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(n.enableRotate===!1)return;Q(J),r=s.ROTATE}else{if(n.enablePan===!1)return;z(J),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(R0)}function rt(J){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;E(J);break;case s.DOLLY:if(n.enableZoom===!1)return;U(J);break;case s.PAN:if(n.enablePan===!1)return;G(J);break}}function pt(J){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(J.preventDefault(),n.dispatchEvent(R0),Y(mt(J)),n.dispatchEvent(Ip))}function mt(J){let Ct=J.deltaMode,Ut={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Ct){case 1:Ut.deltaY*=16;break;case 2:Ut.deltaY*=100;break}return J.ctrlKey&&!L&&(Ut.deltaY*=10),Ut}function vt(J){J.key==="Control"&&(L=!0,n.domElement.getRootNode().addEventListener("keyup",wt,{passive:!0,capture:!0}))}function wt(J){J.key==="Control"&&(L=!1,n.domElement.getRootNode().removeEventListener("keyup",wt,{passive:!0,capture:!0}))}function Et(J){n.enabled===!1||n.enablePan===!1||tt(J)}function zt(J){switch(Ot(J),S.length){case 1:switch(n.touches.ONE){case $s.ROTATE:if(n.enableRotate===!1)return;st(J),r=s.TOUCH_ROTATE;break;case $s.PAN:if(n.enablePan===!1)return;gt(J),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case $s.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;H(J),r=s.TOUCH_DOLLY_PAN;break;case $s.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;_t(J),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(R0)}function xt(J){switch(Ot(J),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;ut(J),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;dt(J),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;nt(J),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;$(J),n.update();break;default:r=s.NONE}}function Ft(J){n.enabled!==!1&&J.preventDefault()}function Zt(J){S.push(J.pointerId)}function qt(J){delete T[J.pointerId];for(let Ct=0;Ct<S.length;Ct++)if(S[Ct]==J.pointerId){S.splice(Ct,1);return}}function Ot(J){let Ct=T[J.pointerId];Ct===void 0&&(Ct=new Bt,T[J.pointerId]=Ct),Ct.set(J.pageX,J.pageY)}function Lt(J){let Ct=J.pointerId===S[0]?S[1]:S[0];return T[Ct]}n.domElement.addEventListener("contextmenu",Ft),n.domElement.addEventListener("pointerdown",I),n.domElement.addEventListener("pointercancel",j),n.domElement.addEventListener("wheel",pt,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",vt,{passive:!0,capture:!0}),this.update()}};var zp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rb=new jr(-1,1,1,-1,0,1),C0=class extends Fe{constructor(){super(),this.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Me([0,2,0,0,2,0],2))}},ob=new C0,cs=class{constructor(t){this._mesh=new le(ob,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,rb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Oc=class extends Nn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=S0.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new cs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var $o=class extends Nn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Fc=class extends Nn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Bc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Bt);this._width=n.width,this._height=n.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oc(zp),this.copyPass.material.blending=zn,this.clock=new io}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$o!==void 0&&(o instanceof $o?n=!0:o instanceof Fc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hc=class extends Nn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Yt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var P0={sides:2,stacks:2};function Vi(i){let t=2166136261;for(let e=0;e<String(i).length;e++)t^=String(i).charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function We(i){let t=typeof i=="number"?i:Vi(i);return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ct=(i,t,e)=>i+(t-i)*e,St=(i,t,e)=>i<t?t:i>e?e:i,Re=i=>i*i*(3-2*i),Tt=(i,t,e)=>t+i()*(e-t),ue=(i,t)=>t[Math.floor(i()*t.length)%t.length],Qo=i=>Math.max(3,Math.round(i*P0.sides)),Qs=["cloth","leather","metal","skin","stone","wood","cobble","foliage","bark"],Mi=Object.fromEntries(Qs.map((i,t)=>[i,t])),cn={cloth:["#4a4034","#3d3a33","#55483a","#403c39","#4e453b","#37342f"],clothDk:["#2b2622","#242220","#31291f","#282723"],accent:["#7a3b2e","#6b5027","#3f4a44","#5a3550","#2f4450"],leather:["#3a2c21","#2f251c","#453126","#332a22"],metal:["#6a6a70","#585a60","#77736a","#4f5158"],metalDk:["#3a3b40","#33343a"],skinDk:["#5b4a3c","#4a3d31","#6a5442"],stone:["#5b5951","#4e4c45","#66625a","#57544c"],stoneDk:["#3a3833","#332f2b"],wood:["#4a3a29","#403122","#54402c","#3a2e21"],woodDk:["#2c2118","#251c14"],ember:["#ff9a4a","#ffb968","#e8763a"]},Gi=[{name:"ash",dark:"#191819",base:"#332f2c",mid:"#57503f",light:"#9c917c",accent:"#7d3527",metal:"#8c8f96"},{name:"olive",dark:"#15180f",base:"#2c3223",mid:"#4c5338",light:"#95996f",accent:"#8a6320",metal:"#767a72"},{name:"slate",dark:"#121418",base:"#272c33",mid:"#454c56",light:"#8b93a1",accent:"#2f6b74",metal:"#969aa4"},{name:"rust",dark:"#1a1210",base:"#382520",mid:"#5e3a2b",light:"#a87c58",accent:"#93401f",metal:"#8a8079"},{name:"oxblood",dark:"#14100f",base:"#2e1c1d",mid:"#513035",light:"#95737a",accent:"#7c1f2b",metal:"#8d8a8e"},{name:"bone",dark:"#1b1917",base:"#3a352e",mid:"#6a6152",light:"#c0b49b",accent:"#5a4a2a",metal:"#9a9ba0"},{name:"moss",dark:"#11150f",base:"#242c22",mid:"#3e4a38",light:"#7e8c6d",accent:"#6d5a2c",metal:"#707870"},{name:"dusk",dark:"#141019",base:"#2a2333",mid:"#453a52",light:"#8a7f9c",accent:"#4a3f7a",metal:"#8b8894"}],oo=new Yt;function te(i,t=0,e=null){return oo.set(i),t&&e&&(oo.multiplyScalar(1+(e()-.5)*t),oo.offsetHSL((e()-.5)*.02,(e()-.5)*.05,0)),[oo.r,oo.g,oo.b]}function bi(i,t,e=.12){return te(ue(t,cn[i]),e,t)}var nn=class{constructor(){this.p=[],this.c=[],this.uv=[],this.si=[],this.sw=[],this.surfOf=[],this.groups={},this.cur="cloth",this.skinned=!1}get count(){return this.p.length/3}use(t){return this.cur=t,this}vert(t,e,n,s,r,o=0,a=0){if(this.p.push(t,e,n),this.c.push(s[0],s[1],s[2]),this.uv.push(o,a),this.surfOf.push(Mi[this.cur]??0),r){this.skinned=!0;let l=[0,0,0,0],h=[0,0,0,0],c=0;for(let u=0;u<4&&u<r.length;u++)l[u]=r[u][0],h[u]=r[u][1],c+=h[u];if(c>0)for(let u=0;u<4;u++)h[u]/=c;this.si.push(...l),this.sw.push(...h)}else this.skinned&&(this.si.push(0,0,0,0),this.sw.push(1,0,0,0));return this.count-1}tri(t,e,n){(this.groups[this.cur]||(this.groups[this.cur]=[])).push(t,e,n)}quad(t,e,n,s){this.tri(t,e,n),this.tri(t,n,s)}tube(t,e=8,{capStart:n=!0,capEnd:s=!0,hemJitter:r=0,rng:o=null,arc:a=1,arcFrom:l=0,uvScale:h=1}={}){e=Qo(e);let c=a<.999,u=c?e+1:e,d=[],m=[],g=0;for(let x=0;x<t.length;x++){let f=t[x];f.surf&&this.use(f.surf);let p=t[Math.max(0,x-1)].p,y=t[Math.min(t.length-1,x+1)].p,_=y[0]-p[0],v=y[1]-p[1],b=y[2]-p[2],w=Math.hypot(_,v,b)||1;_/=w,v/=w,b/=w;let S=0,T=1,L=0;Math.abs(v)>.94&&(S=0,T=0,L=1),f.up&&(S=f.up[0],T=f.up[1],L=f.up[2]);let M=T*b-L*v,C=L*_-S*b,k=S*v-T*_,N=Math.hypot(M,C,k)||1;M/=N,C/=N,k/=N;let A=v*k-b*C,D=b*M-_*k,V=_*C-v*M;if(x>0){let F=t[x-1].p;g+=Math.hypot(f.p[0]-F[0],f.p[1]-F[1],f.p[2]-F[2])}let O=Math.PI*(f.rx+f.rz),K=[];for(let F=0;F<u;F++){let Z=c?l+F/e*a:F/e,Q=Z*Math.PI*2+(f.roll||0),P=Math.cos(Q),z=Math.sin(Q);if(f.sq){let tt=Math.max(Math.abs(P),Math.abs(z))||1;P=ct(P,P/tt,f.sq),z=ct(z,z/tt,f.sq)}let E=f.fold?1+f.fold.amp*Math.sin(Z*(f.fold.freq||6)*Math.PI*2+(f.fold.phase||0)):1,U=f.p[0]+M*(f.rx*E*P)+A*(f.rz*E*z),G=f.p[1]+C*(f.rx*E*P)+D*(f.rz*E*z),Y=f.p[2]+k*(f.rx*E*P)+V*(f.rz*E*z);r&&x===t.length-1&&o&&(G-=o()*r),K.push(this.vert(U,G,Y,f.color,f.bw,Z*O*h,g*h))}d.push(K),m.push({tx:_,ty:v,tz:b})}for(let x=0;x<d.length-1;x++){t[x].surf&&this.use(t[x].surf);for(let f=0;f<e;f++){let p=c?f+1:(f+1)%e;this.quad(d[x][f],d[x][p],d[x+1][p],d[x+1][f])}}return!c&&n&&this._cap(t[0],e,m[0],!0),!c&&s&&this._cap(t[t.length-1],e,m[m.length-1],!1),d}_cap(t,e,n,s){t.surf&&this.use(t.surf);let r=0,o=1,a=0;Math.abs(n.ty)>.94&&(r=0,o=0,a=1),t.up&&(r=t.up[0],o=t.up[1],a=t.up[2]);let l=o*n.tz-a*n.ty,h=a*n.tx-r*n.tz,c=r*n.ty-o*n.tx,u=Math.hypot(l,h,c)||1;l/=u,h/=u,c/=u;let d=n.ty*c-n.tz*h,m=n.tz*l-n.tx*c,g=n.tx*h-n.ty*l,x=this.vert(t.p[0],t.p[1],t.p[2],t.color,t.bw,0,0),f=[];for(let p=0;p<e;p++){let y=p/e*Math.PI*2+(t.roll||0),_=Math.cos(y),v=Math.sin(y);if(t.sq){let b=Math.max(Math.abs(_),Math.abs(v))||1;_=ct(_,_/b,t.sq),v=ct(v,v/b,t.sq)}f.push(this.vert(t.p[0]+l*(t.rx*_)+d*(t.rz*v),t.p[1]+h*(t.rx*_)+m*(t.rz*v),t.p[2]+c*(t.rx*_)+g*(t.rz*v),t.color,t.bw,_*t.rx,v*t.rz))}for(let p=0;p<e;p++){let y=(p+1)%e;s?this.tri(x,f[y],f[p]):this.tri(x,f[p],f[y])}}dome(t,e,n,s,r,o,a,l,{sides:h=8,stacks:c=3,squash:u=1,bottom:d=!1,surf:m=null}={}){m&&this.use(m),h=Qo(h),c=Math.max(2,Math.round(c*P0.stacks));let g=[];for(let p=0;p<=c;p++){let y=p/c,_=y*Math.PI*.5,v=Math.sin(_),b=Math.cos(_);if(p===c){g.push([this.vert(t,e+r,n,a,l,0,r)]);break}let w=[];for(let S=0;S<h;S++){let T=S/h*Math.PI*2;w.push(this.vert(t+Math.cos(T)*s*b,e+v*r*u,n+Math.sin(T)*o*b,a,l,S/h*Math.PI*(s+o),y*r*1.6))}g.push(w)}for(let p=0;p<g.length-2;p++)for(let y=0;y<h;y++){let _=(y+1)%h;this.quad(g[p][y],g[p][_],g[p+1][_],g[p+1][y])}let x=g[g.length-1][0],f=g[g.length-2];for(let p=0;p<h;p++)this.tri(x,f[p],f[(p+1)%h]);if(d){let p=this.vert(t,e,n,a,l,0,0);for(let y=0;y<h;y++)this.tri(p,g[0][(y+1)%h],g[0][y])}return g}sphere(t,e,n,s,r,o,a,l,{sides:h=10,stacks:c=6,noise:u=.22,rng:d=null,surf:m=null,squash:g=1}={}){m&&this.use(m),h=Qo(h),c=Math.max(3,Math.round(c*P0.stacks));let x=d?d()*1e3:7.3,f=(y,_)=>1+u*(Math.sin(y*2.1+x)*.5+Math.sin(_*3.3-x*.7)*.3+Math.sin(y*4.7+_*2.2)*.2),p=[];for(let y=0;y<=c;y++){let _=y/c,v=_*Math.PI,b=Math.cos(v),w=Math.sin(v);if(y===0||y===c){let T=f(0,v);p.push([this.vert(t,e+b*r*T*g,n,a,l,0,_*r*3)]);continue}let S=[];for(let T=0;T<h;T++){let L=T/h*Math.PI*2,M=f(L,v);S.push(this.vert(t+Math.cos(L)*s*w*M,e+b*r*M*g,n+Math.sin(L)*o*w*M,a,l,T/h*Math.PI*(s+o),_*r*3))}p.push(S)}for(let y=0;y<p.length-1;y++){let _=p[y],v=p[y+1];if(_.length===1){for(let b=0;b<v.length;b++)this.tri(_[0],v[(b+1)%v.length],v[b]);continue}if(v.length===1){for(let b=0;b<_.length;b++)this.tri(v[0],_[b],_[(b+1)%_.length]);continue}for(let b=0;b<_.length;b++){let w=(b+1)%_.length;this.quad(_[b],_[w],v[w],v[b])}}}box(t,e,n,s,r,o,a,l,{inset:h=0,chamfer:c=.14,surf:u=null}={}){u&&this.use(u);let d=h*(s-t),m=h*(o-n),g=s-t,x=r-e,f=o-n,p=c*Math.min(Math.abs(g),Math.abs(x),Math.abs(f))*.5,y=[[t,e,n],[s,e,n],[s,e,o],[t,e,o],[t+d,r,n+m],[s-d,r,n+m],[s-d,r,o-m],[t+d,r,o-m]],_=[(t+s)/2,(e+r)/2,(n+o)/2],v=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],b=[];for(let T of v){let M=T.map(C=>{let k=y[C],N=Math.sign(_[0]-k[0])*p,A=Math.sign(_[1]-k[1])*p,D=Math.sign(_[2]-k[2])*p;return{p:[k[0]+N,k[1]+A,k[2]+D],raw:k}}).map((C,k)=>this.vert(C.p[0],C.p[1],C.p[2],a,l,k===1||k===2?Math.hypot(g,f):0,k>=2?Math.abs(x):0));this.quad(M[0],M[1],M[2],M[3]),b.push({f:T,vi:M})}let w=(T,L)=>T<L?T+"_"+L:L+"_"+T,S={};for(let{f:T,vi:L}of b)for(let M=0;M<4;M++){let C=T[M],k=T[(M+1)%4],N=w(C,k);if(S[N]){let A=S[N];this.quad(L[M],L[(M+1)%4],A.a,A.b)}else S[N]={a:L[(M+1)%4],b:L[M]}}return b}vec3sub(t,e){return[t[0]-e[0],t[1]-e[1],t[2]-e[2]]}slab(t,e,n,s,r,o,a,{surf:l=null,uvScale:h=1}={}){l&&this.use(l);let c=this.vec3sub(e,t),u=this.vec3sub(s,t),d=c[1]*u[2]-c[2]*u[1],m=c[2]*u[0]-c[0]*u[2],g=c[0]*u[1]-c[1]*u[0],x=Math.hypot(d,m,g)||1;d/=x,m/=x,g/=x;let f=r*.5,p=(S,T)=>[S[0]+d*T*f,S[1]+m*T*f,S[2]+g*T*f],y=Math.hypot(c[0],c[1],c[2])*h,_=Math.hypot(u[0],u[1],u[2])*h,v=(S,T,L,M,C)=>{let k=this.vert(S[0],S[1],S[2],o,a,0,0),N=this.vert(T[0],T[1],T[2],o,a,C?y:0,0),A=this.vert(L[0],L[1],L[2],o,a,C?y:0,C?_:0),D=this.vert(M[0],M[1],M[2],o,a,0,C?_:0);this.quad(k,N,A,D)},b=[t,e,n,s].map(S=>p(S,1)),w=[t,e,n,s].map(S=>p(S,-1));v(b[0],b[1],b[2],b[3],!0),v(w[3],w[2],w[1],w[0],!0),v(w[0],w[1],b[1],b[0]),v(w[1],w[2],b[2],b[1]),v(w[2],w[3],b[3],b[2]),v(w[3],w[0],b[0],b[3])}bakeAO(t,{res:e=48,radius:n=.11,strength:s=.55,floor:r=.52}={}){let o=this.count,a=this.p,l=1/0,h=1/0,c=1/0,u=-1/0,d=-1/0,m=-1/0;for(let M=0;M<o;M++){let C=a[M*3],k=a[M*3+1],N=a[M*3+2];C<l&&(l=C),k<h&&(h=k),N<c&&(c=N),C>u&&(u=C),k>d&&(d=k),N>m&&(m=N)}let g=.02;l-=g,h-=g,c-=g,u+=g,d+=g,m+=g;let f=(Math.max(u-l,d-h,m-c)||1)/e,p=Math.max(1,Math.ceil((u-l)/f)),y=Math.max(1,Math.ceil((d-h)/f)),_=Math.max(1,Math.ceil((m-c)/f)),v=new Uint8Array(p*y*_),b=(M,C,k)=>M<0||C<0||k<0||M>=p||C>=y||k>=_?0:v[(k*y+C)*p+M];for(let M=0;M<o;M++){let C=Math.floor((a[M*3]-l)/f),k=Math.floor((a[M*3+1]-h)/f),N=Math.floor((a[M*3+2]-c)/f);C>=0&&k>=0&&N>=0&&C<p&&k<y&&N<_&&(v[(N*y+k)*p+C]=1)}let w=14,S=[];for(let M=0;M<w;M++){let C=(M+.5)/w,k=Math.acos(1-C*.92),N=M*2.399963;S.push([Math.cos(N)*Math.sin(k),Math.cos(k),Math.sin(N)*Math.sin(k)])}let T=new Float32Array(o),L=5;for(let M=0;M<o;M++){let C=a[M*3],k=a[M*3+1],N=a[M*3+2],A=t[M*3],D=t[M*3+1],V=t[M*3+2],O=Math.hypot(A,D,V)||1;A/=O,D/=O,V/=O;let K=Math.abs(D)<.9?0:1,F=Math.abs(D)<.9?1:0,Z=F*V-0*D,Q=0*A-K*V,P=K*D-F*A,z=Math.hypot(Z,Q,P)||1;Z/=z,Q/=z,P/=z;let E=D*P-V*Q,U=V*Z-A*P,G=A*Q-D*Z,Y=0;for(let tt of S){let st=Z*tt[0]+A*tt[1]+E*tt[2],gt=Q*tt[0]+D*tt[1]+U*tt[2],it=P*tt[0]+V*tt[1]+G*tt[2];for(let H=1;H<=L;H++){let _t=H/L*n,ut=C+st*_t+A*f*.9,dt=k+gt*_t+D*f*.9,q=N+it*_t+V*f*.9;if(b(Math.floor((ut-l)/f),Math.floor((dt-h)/f),Math.floor((q-c)/f))){Y++;break}}}T[M]=Math.max(r,1-Y/w*s)}return T}geometry({ao:t=!0,wear:e=.55}={}){let n=new Fe;n.setAttribute("position",new Me(this.p,3)),n.setAttribute("uv",new Me(this.uv,2)),this.skinned&&(n.setAttribute("skinIndex",new Yr(this.si,4)),n.setAttribute("skinWeight",new Me(this.sw,4)));let s=[],r=[];for(let a of Qs){let l=this.groups[a];if(!(!l||!l.length)){r.push({start:s.length,count:l.length,mat:Mi[a]});for(let h of l)s.push(h)}}n.setIndex(s),n.computeVertexNormals();let o=this.c.slice();if(t){let a=n.attributes.normal.array,l=this.bakeAO(a),h={[Mi.metal]:1,[Mi.leather]:.62,[Mi.wood]:.34,[Mi.stone]:.28};for(let c=0;c<l.length;c++){let u=l[c],d=u,m=e*(h[this.surfOf[c]]||0);if(m>0){let g=Math.max(0,a[c*3+1]),x=Math.max(0,(u-.72)/.28)*(.55+.45*g);d*=1+m*x*.85}o[c*3]*=d,o[c*3+1]*=d,o[c*3+2]*=d}n.setAttribute("aOcclusion",new Me(l,1))}n.setAttribute("color",new Me(o,3)),n.clearGroups();for(let a of r)n.addGroup(a.start,a.count,a.mat);return n.computeBoundingSphere(),n}};function ab(i){let t=i>>>0,e=()=>{t|=0,t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296},n=new Uint8Array(512);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){let r=Math.floor(e()*(s+1)),o=n[s];n[s]=n[r],n[r]=o}for(let s=0;s<256;s++)n[256+s]=n[s];return n}var Up=i=>i*i*i*(i*(i*6-15)+10);function Vc(i,t,e){switch(i&7){case 0:return t+e;case 1:return-t+e;case 2:return t-e;case 3:return-t-e;case 4:return t;case 5:return-t;case 6:return e;default:return-e}}function tr(i,t,e,n,s){let r=Math.floor(t),o=Math.floor(e),a=t-r,l=e-o,h=(r%n+n)%n&255,c=(o%s+s)%s&255,u=((r+1)%n+n)%n&255,d=((o+1)%s+s)%s&255,m=Up(a),g=Up(l),x=i[i[h]+c],f=i[i[u]+c],p=i[i[h]+d],y=i[i[u]+d],_=Vc(x,a,l)*(1-m)+Vc(f,a-1,l)*m,v=Vc(p,a,l-1)*(1-m)+Vc(y,a-1,l-1)*m;return(_*(1-g)+v*g)*.7}var Bp=42;function oe(i,t,e,n,s,r=4,o=.5,a=0,l=0){let h=0,c=1,u=0,d=1;for(let m=0;m<r;m++){let g=Math.max(1,Math.round(n*d)),x=Math.max(1,Math.round(s*d));if(m>0&&Math.max(g,x)>Bp)break;h+=tr(i,t*g+a,e*x+l,g,x)*c,u+=c,c*=o,d*=2}return h/u}var Rn=0,Cn=0;function ao(i,t,e,n,s=.13,r=.045){let o=Math.max(1,Math.round(n*.5)),a=Math.max(1,Math.round(n*1.7));Rn=t+tr(i,t*o,e*o,o,o)*s+tr(i,t*a+11.3,e*a+3.1,a,a)*r,Cn=e+tr(i,t*o+23.7,e*o+5.9,o,o)*s+tr(i,t*a+7.7,e*a+19.1,a,a)*r}var z0=i=>i<0?0:i>1?1:i,oi=i=>{let t=z0(i);return t*t*(3-2*t)},Le=i=>i*.5+.5,Np=null,L0=new Map;function cb(i,t){Np!==i&&(Np=i,L0.clear());let e=L0.get(t);if(e)return e;e=new Float64Array(t*t*2);for(let n=0;n<t;n++)for(let s=0;s<t;s++){let r=(n*t+s)*2;e[r]=tr(i,s*2.7+.3,n*1.9,t,t)*.95,e[r+1]=tr(i,s*1.1,n*3.3+.7,t,t)*.95}return L0.set(t,e),e}function D0(i,t,e,n,s=0,r=0){let o=cb(i,n),a=(t+s)*n,l=(e+r)*n,h=Math.floor(a),c=Math.floor(l),u=81,d=81,m=0,g=0,x=0;for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++){let y=((h+p)%n+n)%n,_=((c+f)%n+n)%n,v=(_*n+y)*2,b=a-(h+p+.5+o[v]),w=l-(c+f+.5+o[v+1]),S=b*b+w*w;S<u?(d=u,u=S,m=y*73856093^_*19349663,g=b,x=w):S<d&&(d=S)}return u=Math.sqrt(u),d=Math.sqrt(d),{f1:u,edge:d-u,id:(m>>>0)%1024/1024,ox:g,oy:x}}var lb=(i,t)=>oi((i-.5)*t+.5),co=(i,t)=>z0(Math.abs(i)/t),hb={cloth(i,t,e,n){let r=oe(i,t,e,n*.8,n*.8,2)*2.1,o=oe(i,t,e,n*.8,n*.8,2,.5,23.1,7.7)*2.1,a=Math.max(Math.sin(t*Math.PI*2*19+r),Math.sin(e*Math.PI*2*19+o))*.5+.5,l=Le(oe(i,t,e,n*.42,n*.42,3)),h=Le(oe(i,t,e,n*1.3,n*1,3)),c=Le(oe(i,t,e,n*3.4,n*4,2));return{h:h*.7+c*.16+l*.14,r:.84+(1-a)*.13+(1-c)*.05,a:l*.44+h*.34+c*.19+a*.03,t:[1+(l-.5)*.2,1+(l-.5)*.04,1-(l-.5)*.17]}},leather(i,t,e,n){let s=oe(i,t,e,n*.9,n*.9,2)*.1,r=oe(i,t,e,n*.9,n*.9,2,.5,5.1,41.7)*.1,o=D0(i,t,e,15,s,r),a=1-oi(o.edge/.52),l=Le(oe(i,t,e,n*.38,n*.38,3));ao(i,t,e,n);let h=oe(i,Rn,Cn,n*.95,n*.95,3),c=Math.pow(Math.abs(h),.62),u=co(h,.3),d=Le(oe(i,Rn,Cn,n*2.6,n*2.6,2));return{h:c*.34+a*.26+l*.28+d*.12,r:.52+(1-a)*.2+(1-c)*.22+d*.06,a:l*.52+u*.24+a*.1+d*.14,t:[1+(u-.5)*.14+(l-.5)*.09,1,1-(u-.5)*.13-(l-.5)*.08]}},metal(i,t,e,n){let s=Le(oe(i,t,e,n*.5,n*.5,3));ao(i,t,e,n);let r=Le(oe(i,Rn,Cn,n*1.1,n*1.1,3)),o=Le(oe(i,Rn,Cn,n*2.6,n*.5,3)),a=oe(i,Rn,Cn,n*2.4,n*.55,2),l=Math.pow(Math.abs(a),.48),h=co(a,.24),c=Math.pow(Le(oe(i,t,e,n*2.2,n*2.2,2)),6);return{h:s*.3+r*.34+o*.18+l*.12-c*.32+.12,r:.7+o*.12+(1-l)*.14+c*.12+(1-s)*.08,a:r*.3+o*.28+s*.24+h*.18-c*.3,t:[1+c*.34,1+c*.06,1-c*.26]}},skin(i,t,e,n){let s=Le(oe(i,t,e,n*.5,n*.5,3));ao(i,t,e,n,.09,.03);let r=Le(oe(i,Rn,Cn,n*1.1,n*1.1,4)),o=Le(oe(i,Rn,Cn,n*2.6,n*2.6,2));return{h:s*.3+r*.48+o*.22,r:.44+r*.22+o*.14+(1-s)*.08,a:r*.54+s*.28+o*.18,t:[1+(1-r)*.09,1-(1-r)*.01,1-(1-r)*.07]}},stone(i,t,e,n){let s=oi(Le(oe(i,t,e,n*.34,n*.34,2))*1.25-.125)*.58+lb(Le(oe(i,t,e,n*.62,n*.62,2,.5,5.3,-2.1)),11)*.42,r=Le(oe(i,t,e,n*1,n*1,3));ao(i,t,e,n,.022,.01);let o=Rn,a=Cn,l=Le(oe(i,o,a,n*1.3,n*1.3,3,.62)),h=oe(i,o,a,n*1.8,n*1.8,3),c=Math.pow(Math.abs(h),.76),u=co(h,.3),d=Le(oe(i,o,a,n*2.6,n*2.6,2)),m=oi(d*1.4-.2),g=Le(oe(i,o,a,n*4,n*4,1)),x=oi(g*1.3-.15);return{h:c*.14+r*.22+l*.26+s*.16+d*.1+g*.12,r:.54+s*.28+m*.14+x*.06+(1-c)*.14,a:s*.22+r*.18+l*.3+u*.1+m*.1+x*.1,t:[1+(1-s)*.15-.03,1+(1-s)*.01,1-(1-s)*.13+.03]}},cobble(i,t,e,n){let s=oe(i,t,e,n*.6,n*.6,2)*.12,r=oe(i,t,e,n*.6,n*.6,2,.5,31.7,11.3)*.12,o=D0(i,t,e,12,s,r),a=Le(oe(i,t,e,n*.45,n*.45,3)),l=Le(oe(i,t+s,e+r,n*2,n*2,3)),h=Le(oe(i,t+r,e-s,n*2.4,n*2.4,2)),c=Le(oe(i,t-s,e+r,n*4,n*4,1)),u=o.id,d=oi(l*1.34-.17),m=oi(h*1.34-.17),g=oi((o.edge-(m-.5)*.03)/(.125+u*.05)),x=oi(o.edge/.1),f=(o.ox*Math.cos(u*6.2832)+o.oy*Math.sin(u*6.2832))*.055,p=c*.17+h*.13+l*.2+a*.22+x*.13+(u-.5)*.07+f*g,y=(a-.5)*.4,_=oi(c*1.28-.14),v=(.7+u*.24)*(.62+d*.24+m*.1+_*.1)*(1-a*.26),b=.655+m*.11+_*.06-a*.1;return{h:p,r:.7+d*.07+(1-a)*.04+(1-g)*.14+_*.05,a:b+(v-b)*g,t:[1+y*.22,1+y*.03,1-y*.2]}},foliage(i,t,e,n){let s=oe(i,t,e,n*.8,n*.8,2)*.105,r=oe(i,t,e,n*.8,n*.8,2,.5,17.3,29.1)*.105,o=D0(i,t,e,13,s,r),a=Math.min(1,o.edge/.22),l=Le(oe(i,t,e,n*.5,n*.5,3)),h=Le(oe(i,t,e,n*2,n*2,4));return{h:a*.4+h*.34+l*.16+o.id*.1,r:.54+h*.32+(1-l)*.24,a:h*.34+l*.24+a*.24+o.id*.18,t:[1+(o.id-.5)*.26-(1-l)*.07,1+(o.id-.5)*.05,1-(o.id-.5)*.23+(1-l)*.1]}},bark(i,t,e,n){let s=Le(oe(i,t,e,n*.5,n*.35,3));ao(i,t,e,n,.1,.035);let r=oe(i,Rn,Cn,n*1.9,n*.7,4),o=Math.pow(Math.abs(r),.46),a=co(r,.34),l=oe(i,Rn,Cn,n*3.4,n*1.1,3),h=Math.pow(Math.abs(l),.4),c=co(l,.26),u=Le(oe(i,Rn,Cn,n*4.4,n*4.4,2));return{h:o*.4+h*.3+s*.18+u*.12,r:.68+u*.2+(1-h)*.2,a:a*.4+c*.26+s*.28+u*.06,t:[1-(1-c)*.13,1+(1-c)*.03+(s-.5)*.03,1-(1-c)*.03]}},wood(i,t,e,n){let s=Le(oe(i,t,e,n*.5,n*.22,2)),r=t*12+oe(i,t,e,n*.55,n*.3,3)*1.3+s*1.2,o=oi(Math.abs(r-Math.floor(r)-.5)*2/.17);ao(i,t,e,n,.08,.028);let a=Le(oe(i,Rn,Cn,n*.8,n*2,3)),l=oe(i,Rn,Cn,n*1.3,n*.35,3),h=Math.pow(Math.abs(l),.78),c=co(l,.3);return{h:a*.36+h*.3+s*.26+o*.08,r:.5+(1-o)*.18+a*.14+(1-h)*.16,a:o*.3+a*.34+s*.24+c*.12,t:[1+(1-o)*.15+(s-.5)*.07,1+(1-o)*.02,1-(1-o)*.13-(s-.5)*.06]}}},Hp={cloth:{tile:.34,res:256,rough:1,metal:0,normal:.2,env:.85,albedo:.44,mean:.93,hue:[1,1,1]},leather:{tile:.2,res:128,rough:1,metal:.04,normal:.46,env:.95,albedo:.34,mean:.951,hue:[1.11,.99,.84]},metal:{tile:.2,res:128,rough:1,metal:.3,normal:.54,env:.85,albedo:.32,mean:.961,hue:[.96,.99,1.08],ibl:!0},skin:{tile:.1,res:128,rough:1,metal:0,normal:.42,env:1.05,albedo:.2,mean:.972,hue:[1.07,1,.92],solid:!0},stone:{tile:.78,res:256,rough:.98,metal:0,normal:.42,env:.85,albedo:.64,mean:.92,hue:[1,1,1.03]},wood:{tile:.4,res:256,rough:.98,metal:0,normal:.19,env:.85,albedo:.56,mean:.94,hue:[1.13,.99,.81],solid:!0},cobble:{tile:1.45,res:256,rough:.98,metal:0,normal:.26,env:.5,albedo:.38,mean:.93,hue:[1.035,1,.968],solid:!0},foliage:{tile:.62,res:256,rough:1,metal:0,normal:.78,env:.9,albedo:.56,mean:.896,hue:[.84,1.07,.86]},bark:{tile:.82,res:256,rough:1,metal:0,normal:1,env:.75,albedo:.56,mean:.92,hue:[1.05,1,.93]}},I0=i=>i<=.0031308?i*12.92:1.055*Math.pow(i,1/2.4)-.055,ls=.22,ub=i=>i<ls?ls*Math.exp((i-ls)/ls):i>1-ls?1-ls*Math.exp((1-ls-i)/ls):i;function fb(i){let t=Hp[i],e=hb[i],n=ab(2654435769^i.length*2654435761),s=8,r=t.res,o=r*r;Bp=r/6;let a=new Float32Array(o),l=new Uint8Array(o),h=new Float32Array(o),c=new Float32Array(o*3),u=1e9,d=-1e9;for(let O=0;O<r;O++)for(let K=0;K<r;K++){let F=e(n,K/r,O/r,s),Z=O*r+K;a[Z]=F.h,l[Z]=Math.round(z0(F.r)*255),h[Z]=F.a,F.a<u&&(u=F.a),F.a>d&&(d=F.a);let Q=F.t;c[Z*3]=Q?Q[0]:1,c[Z*3+1]=Q?Q[1]:1,c[Z*3+2]=Q?Q[2]:1}let m=new Uint8Array(o*4),g=(O,K)=>a[(K%r+r)%r*r+(O%r+r)%r],x=t.normal*3.2*(r/256);for(let O=0;O<r;O++)for(let K=0;K<r;K++){let F=g(K+1,O-1)+2*g(K+1,O)+g(K+1,O+1)-(g(K-1,O-1)+2*g(K-1,O)+g(K-1,O+1)),Z=g(K-1,O+1)+2*g(K,O+1)+g(K+1,O+1)-(g(K-1,O-1)+2*g(K,O-1)+g(K+1,O-1)),Q=-F*x,P=-Z*x,z=1,E=Math.hypot(Q,P,z)||1;Q/=E,P/=E,z/=E;let U=(O*r+K)*4;m[U]=Math.round((Q*.5+.5)*255),m[U+1]=Math.round((P*.5+.5)*255),m[U+2]=Math.round((z*.5+.5)*255),m[U+3]=255}let f=512,p=new Int32Array(f),y=Math.max(1e-6,d-u);for(let O=0;O<o;O++)p[Math.min(f-1,(h[O]-u)/y*f|0)]++;let _=0,v=0,b=f-1;for(let O=0;O<f;O++)if(_+=p[O],_>=o*.06){v=O;break}_=0;for(let O=f-1;O>=0;O--)if(_+=p[O],_>=o*.06){b=O+1;break}let w=u+v/f*y,S=Math.max(1e-6,u+b/f*y-w),T=t.albedo,L=new Float32Array(o*3),M=0,C=0,k=0;for(let O=0;O<o;O++){let K=1-T*(1-ub((h[O]-w)/S)),F=K*c[O*3],Z=K*c[O*3+1],Q=K*c[O*3+2];L[O*3]=F,L[O*3+1]=Z,L[O*3+2]=Q,M+=F,C+=Z,k+=Q}M=o/M,C=o/C,k=o/k;let N=1e-6;for(let O=0;O<o;O++){let K=L[O*3]*=M,F=L[O*3+1]*=C,Z=L[O*3+2]*=k;K>N&&(N=K),F>N&&(N=F),Z>N&&(N=Z)}let A=new Uint8Array(o*4),D=new Uint8Array(o*4);for(let O=0;O<o;O++)A[O*4]=Math.round(I0(L[O*3]/N)*255),A[O*4+1]=Math.round(I0(L[O*3+1]/N)*255),A[O*4+2]=Math.round(I0(L[O*3+2]/N)*255),A[O*4+3]=255,D[O*4]=D[O*4+1]=D[O*4+2]=l[O],D[O*4+3]=255;let V=(O,K)=>{let F=new Zo(O,r,r,xn);return F.wrapS=F.wrapT=Vo,F.magFilter=dn,F.minFilter=Oi,F.generateMipmaps=!0,F.anisotropy=4,K&&(F.colorSpace=Oe),F.needsUpdate=!0,F};return{map:V(A,!0),normalMap:V(m,!1),roughnessMap:V(D,!1),gain:N*t.mean}}var k0="vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );",Op=k0.replace(";"," * ( 0.52 + 0.48 * abs( dotNL ) );"),ta="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",db="if ( directLight.visible ) "+ta,pb="#if ( NUM_SPOT_LIGHTS > 0 )",Fp=`vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );`,mb=`vec3 lVector = pointLight.position - geometryPosition;
		float lightDistSq = dot( lVector, lVector );
		if ( pointLight.distance > 0.0 && lightDistSq >= pointLight.distance * pointLight.distance ) {
			light.color = vec3( 0.0 ); light.direction = vec3( 0.0, 1.0, 0.0 ); light.visible = false; return;
		}
		light.direction = normalize( lVector );
		float lightDistance = sqrt( lightDistSq );`;function gb(){let i=ie.lights_pars_begin;if(i.indexOf(Op)>=0)return;i.indexOf(k0)<0?console.warn("forge: three's hemisphere chunk moved \u2014 orientation skipped"):ie.lights_pars_begin=i.replace(k0,Op);let t=ie.lights_pars_begin;t.indexOf(Fp)<0?console.warn("forge: three's getPointLightInfo moved \u2014 range skip not installed"):ie.lights_pars_begin=t.replace(Fp,mb);let e=ie.lights_fragment_begin,n=e.indexOf(pb),s=n<0?"":e.slice(0,n);n<0||s.indexOf(ta)<0||s.indexOf(ta)!==s.lastIndexOf(ta)?console.warn("forge: three's point-light loop moved \u2014 dead-light skip not installed"):ie.lights_fragment_begin=s.replace(ta,db)+e.slice(n)}gb();var ea=null;function $e(){return ea||(ea=Qs.map(i=>{let t=Hp[i],e=fb(i),n=1/t.tile;for(let h of["map","normalMap","roughnessMap"])e[h].repeat.set(n,n);let s=new Ac({vertexColors:!0,side:t.solid?gi:gn,map:e.map,normalMap:e.normalMap,roughnessMap:e.roughnessMap,roughness:t.rough,metalness:t.metal,normalScale:new Bt(1,1),envMapIntensity:t.env}),[r,o,a]=t.hue,l=.2126*r+.7152*o+.0722*a;return s.color.setRGB(e.gain*r/l,e.gain*o/l,e.gain*a/l),s.name="forge_"+i,s.userData.ibl=!!t.ibl,s}),ea)}function Gc(i,t){for(let e of t||ea||[])e&&e.userData.ibl&&(e.envMap=i)}function Vp(i,{top:t="#2b3450",horizon:e="#5c4c3a",ground:n="#2b241d",sun:s="#ffd8b4",sunDir:r=[-.6,.5,.62],size:o=64}={}){let a=o,l=Math.hypot(...r)||1,h=r[0]/l,c=r[1]/l,u=r[2]/l,d=(Math.atan2(u,h)/(Math.PI*2)+.5+1)%1,m=Math.asin(Math.max(-1,Math.min(1,c)))/Math.PI+.5,g=document.createElement("canvas");g.width=a*2,g.height=a;let x=g.getContext("2d"),f=x.createLinearGradient(0,0,0,a);f.addColorStop(0,t),f.addColorStop(.46,e),f.addColorStop(.54,e),f.addColorStop(1,n),x.fillStyle=f,x.fillRect(0,0,a*2,a);let p=d*a*2,y=(1-m)*a,_=x.createRadialGradient(p,y,0,p,y,a*.2);_.addColorStop(0,s),_.addColorStop(.3,"rgba(255,186,124,0.42)"),_.addColorStop(1,"rgba(255,186,124,0)"),x.globalCompositeOperation="lighter",x.fillStyle=_,x.fillRect(0,0,a*2,a),x.globalCompositeOperation="source-over";let v=new os(g);v.mapping=qr,v.colorSpace=Oe;let b=new Jr(i),w=b.fromEquirectangular(v).texture;b.dispose();let S=document.createElement("canvas");S.width=a*2,S.height=a;let T=S.getContext("2d"),L=T.createLinearGradient(0,0,0,a);L.addColorStop(0,"#0e0f16"),L.addColorStop(.34,"#1b1c26"),L.addColorStop(.49,"#3a3730"),L.addColorStop(.52,"#241f19"),L.addColorStop(1,"#121016"),T.fillStyle=L,T.fillRect(0,0,a*2,a);let M=T.createRadialGradient(p,y,0,p,y,a*.34);M.addColorStop(0,"rgba(255,196,140,0.50)"),M.addColorStop(1,"rgba(255,196,140,0)"),T.globalCompositeOperation="lighter",T.fillStyle=M,T.fillRect(0,0,a*2,a);let C=new os(S);return C.mapping=qr,C.colorSpace=Oe,{env:w,sky:C}}function Gp({radius:i=300,zenith:t="#0a0b12",horizon:e="#2e2a24",nadir:n="#0c0b10",haze:s="#6b5942",sun:r="#ffd9a4",sunDir:o=[-.62,.3,.72],sunSize:a=.16}={}){let l={uZenith:{value:new Yt(t)},uHorizon:{value:new Yt(e)},uNadir:{value:new Yt(n)},uHaze:{value:new Yt(s)},uSun:{value:new Yt(r)},uSunDir:{value:new W(...o).normalize()},uSunSize:{value:a},uNight:{value:0},uCloud:{value:.62}},h=new Be({uniforms:l,side:en,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vDir;
      void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
      uniform vec3 uZenith, uHorizon, uNadir, uHaze, uSun, uSunDir;
      uniform float uSunSize, uNight, uCloud;
      varying vec3 vDir;
      float h21(vec2 p){ p = fract(p * vec2(127.31, 311.7)); p += dot(p, p + 34.19); return fract(p.x * p.y); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 sd = normalize(uSunDir);
        float ca = max(dot(d, sd), 0.0);
        // Two-sided vertical ramp, both exponents deliberately soft. A camera looking slightly down sees
        // a strip of SUB-horizon sky between the true horizon and the far edge of the ground; if either
        // side of h=0 falls away fast, that strip darkens and the frame reads as a bright RING hovering
        // over a dark rim \u2014 a skydome seam, not depth.
        vec3 c = h > 0.0 ? mix(uHorizon, uZenith, pow(clamp(h,0.0,1.0), 0.72))
                         : mix(uHorizon, uNadir,  pow(clamp(-h,0.0,1.0), 2.2));
        // the haze band leans toward the sun's azimuth: a ring of equal glow reads as a backdrop, an
        // asymmetric one reads as a direction the light is coming FROM. Peaked AT the horizon and
        // monotonic away from it, spreading further down than up for the same reason as the ramp.
        float az = 0.45 + 0.55 * max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(sd.x, 0.0, sd.z))), 0.0);
        c += uHaze * exp(h > 0.0 ? -h * 7.0 : h * 1.5) * 0.62 * az;
        // stars: cells of a 3D lattice sliced by the unit sphere, so they stay round and evenly
        // spread instead of smearing into bands the way a lat/long grid does near the pole
        // a field, not three lonely pixels: at step(0.976) with a 7th-power falloff barely a handful of
        // lattice cells survived to screen, and isolated white dots read as stuck pixels
        if (uNight > 0.01 && h > 0.02) {
          vec3 q = d * 84.0, qi = floor(q), qf = fract(q) - 0.5;
          float r = h21(qi.xy + qi.z * 31.7);
          float sparkle = step(0.952, r) * pow(max(0.0, 1.0 - length(qf) * 2.4), 4.0);
          c += vec3(0.74, 0.80, 1.0) * sparkle * uNight * smoothstep(0.03, 0.30, h) * ${window.__stars||"2.6"};
        }
        // Cloud deck: value noise on a flat-plane projection, so the bands foreshorten into the horizon
        // instead of wrapping the dome like wallpaper. Both lobes are stated RELATIVE to the sky they sit
        // in, and that is the whole fix for the floating bright ring: an absolute lit tone derived from
        // uHorizon*1.45 does not fall off with altitude, so it out-shone the horizon glow it was supposed
        // to sit under, and the coverage ramp ending at h=0.16 gave that band a hard lower edge with an
        // unclouded strip beneath it. Relative lobes cannot break the vertical ramp's monotonicity; the
        // warm crown is instead attenuated by the same exp(-h) the haze uses, and coverage now fades in
        // over a real altitude (aerial perspective: a deck near the horizon is behind kilometres of the
        // haze that lights it, so its CONTRAST goes to zero there, not its existence).
        // two octaves, not three: the dome measured 0.50 ms of a 20 ms frame and the third octave is
        // noise the deck reads better without (value noise at that frequency stipples rather than billows)
        if (uCloud > 0.01 && h > 0.010) {
          vec2 cp = (d.xz / max(h, 0.055)) * vec2(1.0, 0.62);      // sheared: the deck has a wind direction
          float n = vn(cp * 0.55) * 0.62 + vn(cp * 1.45) * 0.38;
          float dep = smoothstep(0.012, 0.40, h) * uCloud;
          vec3 dk = c * 0.42 + uZenith * 0.20;
          // The lit lobe must be a GAIN on the sky it sits in, never an absolute tone added to it.
          // An absolute term (uHaze * exp(-h*2)) still carries 13% of its value at the zenith while the
          // base ramp has fallen to a tenth of the horizon \u2014 so the deck out-shone the glow it was
          // meant to sit under and the measured column peaked ~25\xB0 up: a bright ring over a dark rim.
          // Multiplicative cannot break the ramp's monotonicity at any altitude.
          // The one additive term left is a crown on the clouds NEAR the sun \u2014 local in azimuth, so
          // it reads as a direction the light comes from, never as a band.
          vec3 lt = c * (1.0 + 0.62 * exp(-h * 2.4)) + uSun * 0.55 * pow(ca, 4.0) * exp(-h * 2.2);
          c = mix(c, dk, smoothstep(0.28, 0.66, n) * dep * 0.92);
          c = mix(c, lt, smoothstep(0.50, 0.84, n) * dep);
        }
        // broad forward-scatter lobe, then a soft disc \u2014 the anchor the whole frame reads against.
        // Tied to altitude as well as to the sun angle: a lobe that keeps its value straight up turns
        // the whole sun-side hemisphere into one flat bright wall (measured 176-182 over 90\xB0 of arc).
        c += uSun * pow(ca, 5.0) * 0.42 * exp(-h * 1.6);
        c += uSun * smoothstep(1.0 - uSunSize * 0.06, 1.0 - uSunSize * 0.015, ca) * 1.8;
        gl_FragColor = vec4(c, 1.0);
      }`}),c=new le(new as(i,32,20),h);return c.frustumCulled=!1,c.renderOrder=1e3,c.name="__sky",c}var He=(i,t,e)=>[ct(i[0],t[0],e),ct(i[1],t[1],e),ct(i[2],t[2],e)],Xt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],lo=Math.PI*2;function yn(i,t,e,{tuck:n=0,tuckDim:s=.55,tuckOut:r=.55,hem:o=0,rng:a=null,capLo:l=!1,capHi:h=!1,capK:c=.45}={}){e=Qo(e);let u=[],d=[];for(let x=0;x<t.length;x++){let f=t[x];f.surf&&i.use(f.surf);let p=f.arc===void 0?1:f.arc,y=p<.999,_=f.from===void 0?.75-p*.5:f.from,v=o&&a&&x===0?a()*o:0,b=(T,L,M)=>{let C=T*lo,k=Math.cos(C),N=Math.sin(C);if(f.sq){let K=Math.max(Math.abs(k),Math.abs(N))||1;k=ct(k,k/K,f.sq),N=ct(N,N/K,f.sq)}let A=f.fold?1+f.fold.amp*Math.sin(T*(f.fold.freq||6)*lo+(f.fold.phase||0)):1,D=f.mod?f.mod(T):null,V=L*A*(D?D.k:1),O=M*(D?D.s:1);return i.vert(-k*f.rx*V+f.p[0],f.p[1]-v,N*f.rz*V+f.p[2],O===1?f.color:Xt(f.color,O),f.bw,T*Math.PI*(f.rx+f.rz),f.p[1])},w=[];y&&n&&w.push(b(_-r/e*p,n,s));let S=y?e+1:e;for(let T=0;T<S;T++){let L=y?_+T/e*p:T/e,M=y&&(T===0||T===S-1)?ct(1,s,.42):1;w.push(b(L,1,M))}y&&n&&w.push(b(_+p+r/e*p,n,s)),u.push(w),d.push(y)}for(let x=0;x<u.length-1;x++){t[x].surf&&i.use(t[x].surf);let f=u[x],p=u[x+1],y=Math.min(f.length,p.length),_=!d[x]&&!d[x+1];for(let v=0;v<(_?y:y-1);v++){let b=(v+1)%y;i.quad(f[v],f[b],p[b],p[v])}}let m=(x,f,p,y)=>{let _=i.vert(f.p[0],f.p[1]+p,f.p[2],f.color,f.bw,0,f.p[1]);for(let v=0;v<x.length;v++){let b=(v+1)%x.length;y?i.tri(_,x[b],x[v]):i.tri(_,x[v],x[b])}};l&&!d[0]&&m(u[0],t[0],-t[0].rz*c,!0);let g=t.length-1;return h&&!d[g]&&m(u[g],t[g],t[g].rz*c,!1),u}function xb(i){let t=i.shoulder,e=i.hipW,n=i.stance||{shoulder:0,splay:1},s={root:[0,0,0],hips:[0,.505,0],spine:[0,.585,0],chest:[0,.685,0],neck:[0,.795,0],head:[0,.845,0],cloakA:[0,.495,-.015],cloakB:[0,.345,-.03],cloakC:[0,.185,-.045],cloakD:[0,.03,-.06]};for(let o of[-1,1]){let a=o<0?"L":"R",l=o*n.shoulder,h=n.splay;s["clav"+a]=[o*t*.38,.788+l,0],s["arm"+a]=[o*t,.748+l,0],s["fore"+a]=[o*(t*1.19*h),.614+l*.7,.004],s["hand"+a]=[o*(t*1.34*h),.458+l*.5,.01],s["thigh"+a]=[o*e,.492,0],s["shin"+a]=[o*(e+.004),.272,.004],s["foot"+a]=[o*(e+.006),.04,0],s["toe"+a]=[o*(e+.006),.018,.082]}let r=i.height;for(let o in s)s[o]=[s[o][0]*r,s[o][1]*r,s[o][2]*r];return s}var wi={hips:"root",spine:"hips",chest:"spine",neck:"chest",head:"neck",cloakA:"hips",cloakB:"cloakA",cloakC:"cloakB",cloakD:"cloakC"};for(let i of["L","R"])wi["clav"+i]="chest",wi["arm"+i]="clav"+i,wi["fore"+i]="arm"+i,wi["hand"+i]="fore"+i,wi["thigh"+i]="hips",wi["shin"+i]="thigh"+i,wi["foot"+i]="shin"+i,wi["toe"+i]="foot"+i;var U0={knight:{bulk:1.2,shoulder:.116,hood:0,helm:1,cloak:.55,cloakLen:.62,pauldron:1,robe:0,tabard:.6,metal:.85,chest:"cuirass",helmKind:"great",tassets:.65,scabbard:.8,baldric:.45,pouch:.25,hat:0,sleeve:0,halfCape:.15,horns:0,tatter:0,bareArm:0,apron:0,mask:0,beard:.3,weapon:"sword",stature:1.02},rogue:{bulk:.92,shoulder:.1,hood:1,helm:0,cloak:.92,cloakLen:.74,pauldron:.3,robe:0,tabard:.1,metal:.2,chest:"jerkin",helmKind:null,tassets:0,scabbard:.55,baldric:.5,pouch:.55,hat:0,sleeve:0,halfCape:.62,horns:0,tatter:.25,bareArm:0,apron:0,hoodPoint:.55,mask:.45,beard:.1,weapon:"dagger",stature:.98},mage:{bulk:.94,shoulder:.098,hood:.95,helm:0,cloak:.78,cloakLen:.94,pauldron:0,robe:1,tabard:0,metal:.05,chest:"stole",helmKind:null,tassets:0,scabbard:0,baldric:.2,pouch:.5,hat:0,sleeve:1,halfCape:0,horns:0,tatter:.2,bareArm:0,apron:0,hoodPoint:1,mask:0,beard:.6,weapon:"staff",robeOpen:.8,stature:1},villager:{bulk:1.04,shoulder:.101,hood:.14,helm:0,cloak:.12,cloakLen:.5,pauldron:0,robe:.72,tabard:0,metal:.02,chest:null,helmKind:null,tassets:0,scabbard:0,baldric:.1,pouch:.45,hat:.86,sleeve:.3,halfCape:0,horns:0,tatter:0,bareArm:.5,apron:.66,robeLen:.3,robeOpen:.86,mask:0,beard:.5,weapon:null,stature:.955},brute:{bulk:1.46,shoulder:.13,hood:.1,helm:.68,cloak:.25,cloakLen:.46,pauldron:.95,robe:0,tabard:.35,metal:.5,chest:"harness",helmKind:"half",tassets:.45,scabbard:0,baldric:.4,pouch:.3,hat:0,sleeve:0,halfCape:.2,horns:0,tatter:0,bareArm:.9,apron:0,mask:0,beard:.65,weapon:"axe",tusks:1,stature:1.12},wraith:{bulk:.84,shoulder:.098,hood:1,helm:0,cloak:1,cloakLen:1,pauldron:0,robe:1,tabard:0,metal:0,chest:null,helmKind:null,tassets:0,scabbard:0,baldric:0,pouch:0,hat:0,sleeve:.7,halfCape:0,horns:.8,tatter:1,bareArm:0,apron:0,hoodPoint:1,mask:0,beard:0,weapon:"spear",robeLen:.27,robeOpen:.9,stature:1}},_b=["#221a13","#2f2419","#3f3122","#171618","#5c5449","#4a2f1e"];function yb(i,t="villager",e={}){let n=We(i),s=U0[t]||U0.villager,r=Tt(n,-1,1),o=s.bulk*Tt(n,.95,1.05)*(1+r*.11),a=ue(n,Gi),l=n()<.35,h=y=>n()<(y||0),c=te(l?a.mid:a.base,.1,n),u=te(a.dark,.1,n),d=te(a.light,.1,n),m=bi("skinDk",n),g=He(bi("metalDk",n,.06),bi("metal",n,.06),.34),x={seed:i,role:t,rng:n,scheme:a.name,build:r,height:Tt(n,1.75,1.89)*(s.stature||1)*(1-r*.025),bulk:o,shoulder:s.shoulder*o*Tt(n,.96,1.05)*(1+r*.045),hipW:.064*o,stance:{shoulder:Tt(n,-1,1)*.0075,splay:Tt(n,.93,1.11)},hood:h(s.hood),helm:h(s.helm),helmKind:s.helmKind||"great",cloak:h(s.cloak),cloakLen:s.cloakLen*Tt(n,.86,1.14),capeSide:n()<.5?-1:1,chestCut:n()<.5,pauldron:h(s.pauldron),robe:h(s.robe),tabard:h(s.tabard),tassets:h(s.tassets),scabbard:h(s.scabbard),baldric:h(s.baldric),pouch:h(s.pouch),hat:h(s.hat),sleeve:h(s.sleeve),halfCape:h(s.halfCape),horns:h(s.horns),bareArm:h(s.bareArm),apron:h(s.apron),mask:h(s.mask),beard:h(s.beard),hoodPoint:s.hoodPoint?St(s.hoodPoint*Tt(n,.58,1.28),0,1.1):0,tatter:s.tatter||0,robeLen:s.robeLen||0,robeOpen:s.robeOpen===void 0?1:s.robeOpen,chest:s.chest||null,tusks:!!s.tusks,metalness:s.metal,weapon:s.weapon||null,known:!0,tone:{cloth:c,clothDk:u,clothLt:d,leather:te(l?a.base:a.mid,.1,n),leatherDk:He(te(a.dark,.08,n),bi("leather",n,.08),.5),plate:g,trim:te(a.metal,.06,n),metal:g,metalDk:bi("metalDk",n,.06),accent:te(a.accent,.08,n),skin:m,skinLt:Xt(m,1.14),skinDk:Xt(m,.72),socket:Xt(m,.3),hair:te(ue(n,_b),.1,n),straw:te(ue(n,cn.wood),.14,n)},eyeColor:t==="wraith"?"#9fe8ff":ue(n,["#ffb066","#f0d98a","#a8e2cf","#ff8a5c"]),...e};if(t==="wraith"){let y=Xt(u,.3);Object.assign(x.tone,{skin:y,skinLt:Xt(y,1.3),skinDk:Xt(y,.7),socket:Xt(y,.35)})}let f=x.hood||x.helm&&x.helmKind==="great";x.faceLift=t==="wraith"?f?.85:1:f?1.36:1.28;let p=Xt(x.tone.skin,x.faceLift);return x.face={skin:p,lt:Xt(p,1.12),dk:Xt(p,.84),socket:Xt(p,.62),void_:Xt(p,.5),spark:Xt(p,1.9)},x.known||(x.tone.accent=He(x.tone.accent,x.tone.clothDk,.72),x.tone.trim=He(x.tone.trim,x.tone.metalDk,.6)),x}function vb(i,t,e,n,s=!1){let r=[],o=0;for(let a of t)o=Math.max(o,Math.PI*(a.rx+a.rz));for(let a of t){let l=[];for(let h=0;h<e;h++){let c=h/e,u=c*lo,d=Math.max(0,Math.cos((c-.25)*lo)),m=a.mod?a.mod(c):null,g=m?m.k:1,x=a.cf?He(a.c,a.cf,d*d):a.c;m&&m.s!==1&&(x=Xt(x,m.s)),l.push(i.vert(-Math.cos(u)*a.rx*g,a.y,Math.sin(u)*a.rz*g+a.z,x,n,Math.abs(c-.5)*2*o,a.y))}r.push(l)}for(let a=0;a<r.length-1;a++)for(let l=0;l<e;l++){let h=(l+1)%e;i.quad(r[a][l],r[a][h],r[a+1][h],r[a+1][l])}if(s){let a=t[0],l=i.vert(0,a.y-a.rx*.5,a.z,a.c,n,0,a.y);for(let h=0;h<e;h++)i.tri(l,r[0][(h+1)%e],r[0][h])}return r}var Mb=(i,t,e)=>{let n=i-t;return n-=Math.round(n),Math.exp(-(n*n)/(2*e*e))},On=i=>t=>{let e=1,n=1;for(let s of i){let r=Mb(t,s.at,s.w);s.k&&(e+=s.k*r),s.s!==void 0&&(n*=1+(s.s-1)*r)}return{k:e,s:n}},qp=28,Wc=2/qp;function bb(i,t,e,n,{bald:s=!1,eyes:r=!0,noseK:o=1}={}){let a=t.height,l=t.face,h=(m,g,x,f,p,y,_)=>({y:e+m*a,rx:g*a,rz:x*a,z:f*a,c:p,cf:y,mod:_}),c=(m,g)=>[{...g,at:.25-m},{...g,at:.25+m}],u=m=>c(.2,{w:.048,...m}),d=(m,g,x,f)=>({at:m,w:g,k:x*o,s:f});if(i.use("skin"),vb(i,[h(-.052,.0105,.0155,.006,l.void_,l.void_),h(-.045,.021,.032,.005,l.dk,l.lt,On([{at:.25,w:.046,k:.035},...c(.098,{w:.034,s:.86})])),h(-.038,.0296,.0378,.002,l.dk,l.dk,On([...c(.135,{w:.038,k:.045,s:.9})])),h(-.0325,.0334,.0392,0,l.dk,l.lt,On([{at:.25,w:.034,k:.028,s:1.04},...c(.044,{w:.018,s:.82})])),h(-.0275,.0352,.0374,-.001,l.dk,l.socket,On([{at:.25,w:.03,k:-.03,s:.72},...c(.042,{w:.016,k:-.018,s:.76})])),h(-.0215,.0378,.041,-.001,l.dk,l.skin,On([d(.25,.03,.16,1.06),{at:.25,w:.012,k:-.012,s:.88},...c(.062,{w:.026,s:.86})])),h(-.012,.0412,.0448,-.001,l.dk,l.skin,On([d(.25,.028,.3,1.06),...c(.03,{w:.012,s:.74}),...c(.056,{w:.024,k:-.02,s:.9}),...c(.112,{w:.048,k:.014,s:1.04})])),h(-.002,.0437,.0452,-.002,l.dk,l.skin,On([d(.25,.026,.24,1.04),...c(.07,{w:.03,s:.9}),...c(.112,{w:.044,k:.03,s:1.14})])),h(.006,.0434,.0426,-.004,l.dk,l.skin,On([d(.25,.024,.25,1.02),...c(Wc,{w:.03,k:-.14,s:.82}),...u({s:.88})])),h(.0135,.0424,.0404,-.006,l.dk,l.skin,On([d(.25,.022,.22,1.1),...c(Wc,{w:.032,k:-.165,s:.8}),...u({s:.86})])),h(.0195,.0428,.0444,-.003,l.dk,l.skin,On([d(.25,.02,.03,.94),...c(Wc,{w:.03,k:-.05,s:.85}),...u({s:.84})])),h(.026,.0432,.0496,-.001,l.dk,l.lt,On([...c(Wc,{w:.034,k:.05,s:1.14}),{at:.25,w:.016,k:-.034,s:.9},...u({k:-.016,s:.82})])),h(.039,.0424,.0464,-.004,l.dk,l.skin,On([...u({s:.86})])),h(.052,.0386,.0428,-.006,l.dk,l.dk),h(.064,.033,.0378,-.01,l.dk,l.dk)],qp,n,!0),i.dome(0,e+.064*a,-.01*a,.033*a,.016*a,.0378*a,l.dk,n,{sides:7,stacks:2,surf:"skin"}),!s)for(let m of[-1,1])i.sphere(m*.0408*a,e+.006*a,-.008*a,.0056*a,.0158*a,.0128*a,l.socket,n,{sides:5,stacks:3,noise:0,surf:"skin"});if(r)for(let m of[-1,1])i.sphere(m*.0148*a,e+.0132*a,.0228*a,.0068*a,.0046*a,.0036*a,Xt(l.void_,1.12),n,{sides:5,stacks:3,noise:0,surf:"skin"}),i.sphere(m*.0138*a,e+.014*a,.0252*a,.002*a,.0017*a,.0013*a,l.spark,n,{sides:4,stacks:2,noise:0,surf:"skin"})}function wb(i,t,e,n){let s=t.height,r=t.tone,o=r.hair;i.use("cloth"),yn(i,[{p:[0,e-.026*s,-.018*s],rx:.04*s,rz:.04*s,color:Xt(o,.62),bw:n,arc:.62,surf:"cloth"},{p:[0,e-.01*s,-.012*s],rx:.048*s,rz:.048*s,color:Xt(o,.8),bw:n,arc:.62},{p:[0,e+.016*s,-.008*s],rx:.05*s,rz:.05*s,color:o,bw:n,arc:.64},{p:[0,e+.036*s,-.006*s],rx:.048*s,rz:.049*s,color:o,bw:n,arc:.7},{p:[0,e+.052*s,-.006*s],rx:.0405*s,rz:.042*s,color:o,bw:n,arc:.82}],9,{tuck:.84,tuckDim:.55,hem:.02*s,rng:t.rng}),i.dome(0,e+.05*s,-.006*s,.041*s,.03*s,.046*s,o,n,{sides:7,stacks:2,surf:"cloth"}),i.tube([{p:[0,e+.058*s,0*s],rx:.0392*s,rz:.041*s,color:o,bw:n,surf:"cloth"},{p:[0,e+.044*s,.002*s],rx:.0475*s,rz:.048*s,color:Xt(o,.86),bw:n}],9,{arc:.44,arcFrom:.25-.22,capStart:!1,capEnd:!1,hemJitter:.008*s,rng:t.rng})}function Sb(i,t,e,n){let s=t.height,r=t.tone,o=Xt(r.hair,.9);i.use("cloth"),yn(i,[{p:[0,e-.086*s,.004*s],rx:.014*s,rz:.017*s,color:Xt(o,.7),bw:n,arc:.4,surf:"cloth"},{p:[0,e-.068*s,.008*s],rx:.0242*s,rz:.03*s,color:Xt(o,.82),bw:n,arc:.46,fold:{amp:.05,freq:4,phase:.6}},{p:[0,e-.052*s,.008*s],rx:.03*s,rz:.038*s,color:o,bw:n,arc:.5,fold:{amp:.05,freq:4,phase:1.4}},{p:[0,e-.038*s,.004*s],rx:.0326*s,rz:.0404*s,color:o,bw:n,arc:.54,fold:{amp:.055,freq:4,phase:2.2}}].map(a=>({...a,from:.25-a.arc*.5})),9,{tuck:.86,tuckDim:.55,hem:.02*s,rng:t.rng})}function Eb(i,t,e,n,s,r,o,a){let{x:l,y:h,z:c}=e,d=e.ar*(.62+.38*(t.bulk||1))/(t.bulk||1),m=d*.58,g=d*.26,x=d*.62,f=p=>y=>{let _=-Math.cos(y*lo),v=Math.abs(Math.sin(_*Math.PI*2));return{k:1-p*.26*(1-v),s:1-p*.46*(1-v)}};return i.use(r),o?(yn(i,[{p:[l,h-x*2.3,c+g*.34],rx:m*.8,rz:g*1,color:Xt(s,.82),bw:n,sq:.3,surf:r,mod:f(.7)},{p:[l,h-x*1.8,c+g*.3],rx:m*1,rz:g*1.26,color:s,bw:n,sq:.32,mod:f(1)},{p:[l,h-x*1.28,c+g*.26],rx:m*1.06,rz:g*1.36,color:s,bw:n,sq:.34,mod:f(1)},{p:[l,h-x*.78,c+g*.16],rx:m*1.08,rz:g*1.3,color:s,bw:n,sq:.34,mod:f(.6)},{p:[l,h-x*.3,c+g*.04],rx:m*1,rz:g*1.1,color:s,bw:n,sq:.3},{p:[l,h+d*.1,c],rx:m*.74,rz:g*.92,color:Xt(s,.9),bw:n,sq:.24}],6,{capLo:!0,capHi:!0}),i.tube([{p:[l-a*m*.86,h-x*.42,c+g*.62],rx:d*.17,rz:d*.17,color:s,bw:n,surf:r},{p:[l-a*m*.52,h-x*1.1,c+g*1.24],rx:d*.145,rz:d*.145,color:s,bw:n},{p:[l-a*m*.1,h-x*1.46,c+g*1.34],rx:d*.115,rz:d*.115,color:Xt(s,.9),bw:n}],5,{})):(yn(i,[{p:[l,h-x*3.05,c+g*1.05],rx:m*.62,rz:g*.5,color:Xt(s,.8),bw:n,sq:.2,surf:r,mod:f(1)},{p:[l,h-x*2.55,c+g*.86],rx:m*.9,rz:g*.68,color:s,bw:n,sq:.24,mod:f(1)},{p:[l,h-x*1.95,c+g*.52],rx:m*1.02,rz:g*.82,color:s,bw:n,sq:.28,mod:f(.9)},{p:[l,h-x*1.35,c+g*.2],rx:m*1.07,rz:g*.94,color:s,bw:n,sq:.32,mod:f(.55)},{p:[l,h-x*.7,c+g*.04],rx:m*1.03,rz:g*1,color:s,bw:n,sq:.32},{p:[l,h-x*.2,c],rx:m*.92,rz:g*.98,color:s,bw:n,sq:.28},{p:[l,h+d*.1,c],rx:m*.74,rz:g*.9,color:Xt(s,.9),bw:n,sq:.24}],6,{capLo:!0,capHi:!0}),i.tube([{p:[l+a*m*.84,h-x*.66,c+g*.28],rx:d*.17,rz:d*.17,color:s,bw:n,surf:r},{p:[l+a*m*.62,h-x*1.42,c+g*.86],rx:d*.145,rz:d*.145,color:s,bw:n},{p:[l+a*m*.4,h-x*1.92,c+g*1.1],rx:d*.11,rz:d*.11,color:Xt(s,.9),bw:n}],5,{})),[0,-x*1.3,g*.28]}function Xp(i,t="villager",e={}){let n=yb(i,t,e),s=n.rng,r=n.height,o=n.tone,a=xb(n),l=Object.keys(wi);l.unshift("root");let h={},c=[];for(let z of l){let E=new Zs;E.name=z,h[z]=E,c.push(E)}for(let z of l){let E=wi[z];E&&(h[E].add(h[z]),h[z].position.set(a[z][0]-a[E][0],a[z][1]-a[E][1],a[z][2]-a[E][2]))}h.root.updateMatrixWorld(!0);let u={};c.forEach((z,E)=>u[z.name]=E);let d=(z,E=1)=>[[u[z],E]],m=(z,E,U,G)=>[[u[z],E],[u[U],G]],g=new nn,x=(z,E,U)=>[ct(z[0],E[0],U),ct(z[1],E[1],U),ct(z[2],E[2],U)];g.use("cloth");let f=.078*r*n.bulk,p=.1*r*n.bulk,y=[{y:x(a.hips,a.thighL,-.35)[1],rx:f*.88,rz:f*.68,color:o.clothDk,bw:d("hips"),sq:.42},{y:a.hips[1],rx:f*1.02,rz:f*.74,color:o.cloth,bw:d("hips"),sq:.46},{y:a.spine[1]-.004*r,rx:f*.85,rz:f*.62,color:o.cloth,bw:m("hips",.4,"spine",.6),sq:.5},{y:ct(a.spine[1],a.chest[1],.58),rx:p*.95,rz:f*.74,color:o.cloth,bw:m("spine",.45,"chest",.55),sq:.5},{y:a.chest[1],rx:p*1.06,rz:f*.8,color:o.cloth,bw:d("chest"),sq:.55},{y:a.clavL[1]-.012*r,rx:p*1.1,rz:f*.8,color:o.cloth,bw:d("chest"),sq:.5},{y:a.clavL[1]+.014*r,rx:p*.74,rz:f*.62,color:o.clothDk,bw:d("chest"),sq:.4}];g.tube(y.map(z=>({...z,p:[0,z.y,0]})),10,{rng:s});let _=z=>{let E=y[0],U=y[y.length-1];for(let Y=0;Y<y.length-1;Y++)if(z>=y[Y].y&&z<=y[Y+1].y){E=y[Y],U=y[Y+1];break}z<=y[0].y?E=U=y[0]:z>=y[y.length-1].y&&(E=U=y[y.length-1]);let G=E===U?0:St((z-E.y)/(U.y-E.y),0,1);return{rx:ct(E.rx,U.rx,G),rz:ct(E.rz,U.rz,G),sq:ct(E.sq,U.sq,G)}},v=(z,E,U)=>{let G=_(z),Y=1+Math.max(0,G.sq-E)*.42;return{rx:G.rx*Y+U,rz:G.rz*Y+U}},b=(z,E)=>{let U=_(z),G=0,Y=1e9;for(let tt=0;tt<=40;tt++){let st=tt/40*Math.PI,gt=Math.cos(st),it=Math.sin(st),H=Math.max(Math.abs(gt),Math.abs(it))||1;gt=ct(gt,gt/H,U.sq),it=ct(it,it/H,U.sq);let _t=Math.abs(-gt*U.rx-E);_t<Y&&(Y=_t,G=it*U.rz)}return G};g.use("leather");let w=a.spine[1]-.004*r,S=_(w);g.tube([{p:[0,w-.014*r,0],rx:S.rx*1.06,rz:S.rz*1.07,color:o.leatherDk,bw:m("hips",.5,"spine",.5),sq:.5,surf:"leather"},{p:[0,w+.006*r,0],rx:S.rx*1.12,rz:S.rz*1.13,color:o.leather,bw:m("hips",.4,"spine",.6),sq:.5},{p:[0,w+.018*r,0],rx:S.rx*1.06,rz:S.rz*1.07,color:o.leatherDk,bw:m("hips",.4,"spine",.6),sq:.5}],10,{capStart:!1,capEnd:!1}),g.box(-.026*r,w-.008*r,S.rz*1,.026*r,w+.01*r,S.rz*1.3,n.metalness>.3?o.trim:o.clothLt,m("hips",.5,"spine",.5),{inset:.2,surf:"metal"});let T=a.head[1],L=.056*r;g.use("cloth"),g.tube([{p:[0,a.neck[1]-.024*r,0],rx:.042*r,rz:.038*r,color:o.clothDk,bw:d("chest"),surf:"cloth"},{p:[0,a.neck[1]-.004*r,0],rx:.036*r,rz:.033*r,color:Xt(n.face.dk,.9),bw:m("chest",.4,"neck",.6),surf:"skin"},{p:[0,T-.032*r,0],rx:.032*r,rz:.031*r,color:Xt(n.face.dk,.9),bw:d("head"),surf:"skin"}],8,{capEnd:!1});let M=d("head"),C=n.helm&&n.helmKind==="great";if(bb(g,n,T,M,{bald:C,eyes:n.role!=="wraith",noseK:C?.45:1}),!n.helm&&!n.hood&&!n.hat&&n.role!=="wraith"&&wb(g,n,T,M),n.beard&&!C&&!n.mask&&Sb(g,n,T,M),n.mask){g.use("cloth");let z=He(o.cloth,o.clothLt,.26),E=o.cloth,U=He(o.cloth,o.clothDk,.62),G=On([{at:.25,w:.034,k:.055,s:1.1},...[-1,1].map(Y=>({at:.25+Y*.07,w:.03,s:.8}))]);yn(g,[{p:[0,T-.052*r,.002*r],rx:.036*r,rz:.044*r,color:U,bw:M,surf:"cloth",arc:.54,from:.25-.27},{p:[0,T-.03*r,.001*r],rx:.044*r,rz:.058*r,color:He(U,E,.55),bw:M,arc:.6,from:.25-.3,mod:G},{p:[0,T-.012*r,-.001*r],rx:.046*r,rz:.0665*r,color:E,bw:M,arc:.58,from:.25-.29,fold:{amp:.03,freq:3,phase:1.1},mod:G},{p:[0,T-.002*r,-.004*r],rx:.046*r,rz:.0625*r,color:z,bw:M,arc:.5,from:.25-.25,mod:G}],10,{tuck:.9,tuckDim:.62})}if(n.hood){g.use("cloth");let z=[{y:-.11,k:1.3,z:.014,arc:.78,c:o.clothDk,b:d("neck")},{y:-.088,k:1.22,z:.01,arc:.76,c:o.clothDk,b:m("neck",.6,"head",.4),fold:{amp:.02,freq:5}},{y:-.066,k:1.16,z:.004,arc:.74,c:o.clothDk,b:m("neck",.3,"head",.7),fold:{amp:.024,freq:5,phase:.3}},{y:-.046,k:1.21,z:-.006,arc:.72,c:o.cloth,b:M,fold:{amp:.028,freq:5,phase:.6}},{y:-.028,k:1.26,z:-.017,arc:.72,c:o.cloth,b:M,fold:{amp:.032,freq:5,phase:1}},{y:-.01,k:1.3,z:-.028,arc:.72,c:o.cloth,b:M,fold:{amp:.036,freq:5,phase:1.4}},{y:.008,k:1.32,z:-.038,arc:.72,c:o.cloth,b:M,fold:{amp:.034,freq:5,phase:1.8}},{y:.026,k:1.33,z:-.046,arc:.72,c:o.cloth,b:M,fold:{amp:.028,freq:5,phase:2.2}},{y:.044,k:1.36,z:-.054,arc:.74,c:o.cloth,b:M,fold:{amp:.022,freq:5,phase:2.6}},{y:.056,k:1.36,z:-.06,arc:.78,c:o.cloth,b:M,fold:{amp:.018,freq:5,phase:2.8}},{y:.068,k:1.28,z:-.066,arc:.84,c:o.cloth,b:M,fold:{amp:.014,freq:5,phase:3}}],E=(Y,tt=1,st=null)=>({p:[0,T+Y.y*r,Y.z*r],rx:L*Y.k*tt,rz:L*Y.k*tt*.99,color:st||Y.c,bw:Y.b,sq:.2,fold:Y.fold,arc:Y.arc,from:.75-Y.arc*.5});yn(g,z.map(Y=>E(Y)),10,{tuck:.9,tuckDim:.6,tuckOut:.9});let U=n.hoodPoint;if(g.tube([{p:[0,T+.068*r,-.066*r],rx:L*1.28,rz:L*1.27,color:o.cloth,bw:M,sq:.18,surf:"cloth",fold:{amp:.014,freq:5,phase:3}},{p:[0,T+.088*r,-.082*r],rx:L*1.02,rz:L*1.06,color:o.cloth,bw:M,sq:.12},U>.75?{p:[0,T+.102*r,-.13*r],rx:L*.42,rz:L*.46,color:o.clothDk,bw:M}:{p:[0,T+.09*r,-.11*r],rx:L*.36,rz:L*.4,color:o.clothDk,bw:M}],10,{capStart:!1}),U>.3){let Y=ct(.1,.24,U);g.tube([{p:[0,T+(U>.75?.102:.09)*r,-(U>.75?.13:.11)*r],rx:L*.42,rz:L*.46,color:o.clothDk,bw:M,surf:"cloth"},{p:[0,T+.062*r,-(Y*.72+.074)*r],rx:L*.24,rz:L*.26,color:o.clothDk,bw:M},{p:[0,T+.014*r,-(Y+.074)*r],rx:L*.07,rz:L*.08,color:Xt(o.clothDk,.8),bw:M}],6,{rng:s})}let G=He(o.clothDk,o.cloth,.34);g.tube([{p:[0,T-.12*r,-.002*r],rx:L*1,rz:L*.96,color:o.clothDk,bw:d("neck"),sq:.25,surf:"cloth"},{p:[0,T-.096*r,-.003*r],rx:L*1.08,rz:L*1.04,color:G,bw:d("neck"),sq:.25},{p:[0,T-.074*r,-.004*r],rx:L*1.1,rz:L*1.06,color:G,bw:m("neck",.6,"head",.4),sq:.25}],10,{capStart:!1,capEnd:!1})}else if(n.helm){g.use("metal");let z=n.helmKind==="great";if(z&&g.tube([{p:[0,T-.052*r,.002*r],rx:L*.86,rz:L*.88,color:o.metalDk,bw:m("neck",.35,"head",.65),sq:.35},{p:[0,T-.034*r,.001*r],rx:L*.98,rz:L*1,color:o.plate,bw:M,sq:.4},{p:[0,T-.014*r,0],rx:L*1.04,rz:L*1.04,color:o.plate,bw:M,sq:.4}],9,{capStart:!0,capEnd:!1}),g.tube([{p:[0,T+.008*r,0],rx:L*1.06,rz:L*1.06,color:o.plate,bw:M,sq:.35,surf:"metal"},{p:[0,T+.046*r,-.002*r],rx:L*1.02,rz:L*1.02,color:o.plate,bw:M,sq:.25}],9,{capStart:!1,capEnd:!1}),g.dome(0,T+.046*r,-.002*r,L*1.02,L*.62,L*1.02,o.plate,M,{sides:9,stacks:3,surf:"metal"}),yn(g,[{p:[0,T-.016*r,0],rx:L*1.04,rz:L*1.04,color:o.plate,bw:M,sq:.4,surf:"metal",arc:z?.74:.82},{p:[0,T-.004*r,0],rx:L*1.05,rz:L*1.05,color:o.plate,bw:M,sq:.38,arc:z?.64:.74},{p:[0,T+.008*r,0],rx:L*1.06,rz:L*1.06,color:o.plate,bw:M,sq:.35,arc:z?.7:.8}],10,{tuck:.9,tuckDim:.5}),g.tube([{p:[0,T+.006*r,.004*r],rx:L*1.1,rz:L*1.12,color:o.plate,bw:M,sq:.3,surf:"metal"},{p:[0,T+.018*r,-.002*r],rx:L*1.06,rz:L*1.07,color:o.trim,bw:M,sq:.3}],9,{arc:.44,arcFrom:.25-.22,capStart:!1,capEnd:!1}),z&&g.box(-L*.1,T-.03*r,L*.8,L*.1,T+.012*r,L*1.16,o.plate,M,{chamfer:.3,surf:"metal"}),n.tusks)for(let E of[-1,1])g.tube([{p:[E*L*.86,T-.014*r,L*.36],rx:L*.16,rz:L*.16,color:o.metalDk,bw:M,surf:"metal"},{p:[E*L*1.02,T-.048*r,L*.52],rx:L*.1,rz:L*.1,color:o.plate,bw:M},{p:[E*L*1.06,T-.078*r,L*.4],rx:L*.03,rz:L*.03,color:o.trim,bw:M}],5,{rng:s});n.known&&g.tube([{p:[0,T+.054*r,L*.8],rx:L*.09,rz:L*.15,color:o.accent,bw:M,up:[0,1,0],surf:"cloth"},{p:[0,T+.082*r,0],rx:L*.1,rz:L*.3,color:o.accent,bw:M,up:[0,1,0]},{p:[0,T+.05*r,-L*.9],rx:L*.09,rz:L*.15,color:o.accent,bw:M,up:[0,1,0]}],5,{})}else n.hat&&(g.use("cloth"),g.tube([{p:[0,T+.1*r,-.002*r],rx:.014*r,rz:.014*r,color:o.straw,bw:M,surf:"cloth"},{p:[0,T+.082*r,-.002*r],rx:.038*r,rz:.039*r,color:o.straw,bw:M},{p:[0,T+.052*r,-.002*r],rx:.052*r,rz:.053*r,color:o.straw,bw:M},{p:[0,T+.042*r,-.002*r],rx:.056*r,rz:.057*r,color:Xt(o.straw,.9),bw:M},{p:[0,T+.03*r,-.004*r],rx:.098*r,rz:.1*r,color:o.straw,bw:M,fold:{amp:.035,freq:6}},{p:[0,T+.037*r,-.004*r],rx:.104*r,rz:.106*r,color:Xt(o.straw,.82),bw:M,fold:{amp:.04,freq:6}}],10,{rng:s,capEnd:!1}),g.tube([{p:[0,T+.048*r,-.002*r],rx:.054*r,rz:.055*r,color:o.accent,bw:M,surf:"leather"},{p:[0,T+.06*r,-.002*r],rx:.049*r,rz:.05*r,color:o.accent,bw:M}],10,{capStart:!1,capEnd:!1}));if(n.horns){g.use("stone");for(let z of[-1,1])g.tube([{p:[z*.036*r,T+.03*r,.006*r],rx:.011*r,rz:.011*r,color:o.metalDk,bw:M,surf:"stone"},{p:[z*.058*r,T+.072*r,-.01*r],rx:.008*r,rz:.008*r,color:Xt(o.metalDk,1.1),bw:M},{p:[z*.062*r,T+.112*r,-.048*r],rx:.005*r,rz:.005*r,color:o.metalDk,bw:M},{p:[z*.048*r,T+.132*r,-.09*r],rx:.0015*r,rz:.0015*r,color:o.metalDk,bw:M}],5,{rng:s})}g.use("cloth");let N=.036*r*n.bulk,A=[0,-N*.8,N*.13];for(let z of[-1,1]){let E=z<0?"L":"R",U=a["arm"+E][0],G=a["arm"+E][1],Y=n.bareArm,tt=Y?He(o.skin,o.skinDk,.8):o.cloth,st=Y?Xt(o.skinDk,.86):o.clothDk,gt=Y?"skin":"cloth";g.dome(U*.94,G+.004*r,0,N*1.16,N*1.02,N*1.1,o.cloth,m("chest",.4,"clav"+E,.6),{sides:8,stacks:2,bottom:!0,surf:"cloth"}),g.tube([{p:[U,G+.02*r,0],rx:N*1.06,rz:N*1.02,color:o.cloth,bw:m("clav"+E,.5,"arm"+E,.5),sq:.2,surf:"cloth"},{p:x(a["arm"+E],a["fore"+E],.3),rx:N*(Y?1.02:.96),rz:N*(Y?1:.94),color:tt,bw:d("arm"+E),surf:gt},{p:x(a["arm"+E],a["fore"+E],.72),rx:N*.84,rz:N*.82,color:tt,bw:d("arm"+E)},{p:a["fore"+E],rx:N*.76,rz:N*.74,color:st,bw:m("arm"+E,.45,"fore"+E,.55)},{p:x(a["fore"+E],a["hand"+E],.55),rx:N*(Y?.8:.78),rz:N*.76,color:Y?tt:o.leather,bw:d("fore"+E),surf:Y?"skin":"leather"},{p:a["hand"+E],rx:N*.64,rz:N*.6,color:Y?st:o.leather,bw:m("fore"+E,.3,"hand"+E,.7)}],10,{rng:s});let it=n.metalness>.4?He(o.plate,o.leatherDk,.35):o.leatherDk,H=Xt(it,.62),_t=n.metalness>.4?"metal":"leather";g.tube([{p:x(a["fore"+E],a["hand"+E],.5),rx:N*.83,rz:N*.81,color:Xt(it,.8),bw:d("fore"+E),sq:.3,surf:_t},{p:x(a["fore"+E],a["hand"+E],.57),rx:N*.86,rz:N*.84,color:H,bw:d("fore"+E),sq:.3},{p:x(a["fore"+E],a["hand"+E],.82),rx:N*.82,rz:N*.8,color:H,bw:d("fore"+E),sq:.3},{p:x(a["fore"+E],a["hand"+E],.96),rx:N*.7,rz:N*.68,color:Xt(it,.44),bw:m("fore"+E,.5,"hand"+E,.5),sq:.3}],10,{capStart:!1,capEnd:!1}),n.sleeve&&g.tube([{p:x(a["arm"+E],a["fore"+E],.55),rx:N*1.08,rz:N*1.04,color:o.cloth,bw:d("arm"+E),surf:"cloth"},{p:a["fore"+E],rx:N*1.26,rz:N*1.2,color:o.cloth,bw:m("arm"+E,.45,"fore"+E,.55),fold:{amp:.03,freq:5}},{p:x(a["fore"+E],a["hand"+E],.66),rx:N*1.74,rz:N*1.62,color:o.clothDk,bw:d("fore"+E),fold:{amp:.06,freq:5}}],10,{capStart:!1,capEnd:!1,hemJitter:.024*r,rng:s});let ut=Y?tt:n.role==="villager"?He(o.skin,o.skinDk,.55):o.leatherDk,dt=Y||n.role==="villager"?"skin":"leather",q=Eb(g,n,{x:a["hand"+E][0],y:a["hand"+E][1],z:a["hand"+E][2],ar:N},d("hand"+E),ut,dt,!!n.weapon&&E==="R",z);if(E==="R"&&(A=q),g.use("cloth"),n.pauldron){let nt=Xt(n.metalness>.35?o.plate:He(o.leather,o.leatherDk,.62),.78),$=n.metalness>.35?"metal":"leather";g.dome(U*1,G+.006*r,0,N*1.2,N*.5,N*1.12,Xt(nt,.86),m("clav"+E,.5,"arm"+E,.5),{sides:8,stacks:2,bottom:!0,surf:$}),g.tube([{p:[U*1,G+.008*r,0],rx:N*1.18,rz:N*1.1,color:nt,bw:m("clav"+E,.45,"arm"+E,.55),sq:.35,surf:$},{p:[U*1.05,G-.026*r,0],rx:N*1.38,rz:N*1.24,color:nt,bw:d("arm"+E),sq:.45},{p:[U*1.09,G-.04*r,0],rx:N*1.44,rz:N*1.28,color:n.metalness>.35?Xt(He(o.plate,o.trim,.16),.88):o.leatherDk,bw:d("arm"+E),sq:.5},{p:[U*1.1,G-.052*r,0],rx:N*1.32,rz:N*1.18,color:o.metalDk,bw:d("arm"+E),sq:.45}],10,{capStart:!1,capEnd:!1}),g.use("cloth")}}g.use("cloth");let D=He(o.leatherDk,o.clothDk,.45),V=Xt(D,.68);for(let z of[-1,1]){let E=z<0?"L":"R",U=.044*r*n.bulk;g.tube([{p:[a["thigh"+E][0],a["thigh"+E][1]+.02*r,0],rx:U*1.12,rz:U*1.08,color:o.cloth,bw:m("hips",.6,"thigh"+E,.4)},{p:a["thigh"+E],rx:U*1.04,rz:U*1.02,color:o.cloth,bw:d("thigh"+E)},{p:x(a["thigh"+E],a["shin"+E],.55),rx:U*.82,rz:U*.82,color:o.cloth,bw:d("thigh"+E)},{p:a["shin"+E],rx:U*.7,rz:U*.7,color:o.clothDk,bw:m("thigh"+E,.45,"shin"+E,.55)},{p:x(a["shin"+E],a["foot"+E],.5),rx:U*.68,rz:U*.68,color:o.clothDk,bw:d("shin"+E)},{p:[a["foot"+E][0],a["foot"+E][1]+.034*r,0],rx:U*.84,rz:U*.82,color:V,bw:d("shin"+E),surf:"leather"}],8,{rng:s});let G=a["foot"+E][0],Y=a["foot"+E][2],tt=m("foot"+E,.78,"toe"+E,.22);yn(g,[{p:[G,.004*r,Y+U*.62],rx:U*.76,rz:U*1.46,color:Xt(V,.72),bw:tt,sq:.6,surf:"leather"},{p:[G,.016*r,Y+U*.58],rx:U*.84,rz:U*1.52,color:V,bw:tt,sq:.55},{p:[G,.034*r,Y+U*.3],rx:U*.82,rz:U*1.18,color:D,bw:tt,sq:.45},{p:[G,.056*r,Y+U*.04],rx:U*.76,rz:U*.86,color:D,bw:tt,sq:.35},{p:[G,.078*r,Y],rx:U*.74,rz:U*.78,color:Xt(D,.86),bw:tt,sq:.3}],8,{capLo:!0,capHi:!0,capK:.05}),g.use("cloth")}let O=null;if(n.robe){g.use("cloth");let z=a.chest[1]-.02*r,E=n.robeLen?n.robeLen*r:ct(.16*r,.03*r,St(n.cloakLen,0,1)),U=v(z,.16,.008*r).rx,G=p*(n.robeLen?1.5:1.78),Y=[[0,U*1,.014],[.14,U*.94,.018],[.28,U*.82,.022],[.42,ct(U,G,.18),.046],[.6,ct(U,G,.46),.07],[.8,ct(U,G,.76),.092],[.92,ct(U,G,.92),.104],[1,G,.112]],tt=it=>ct(z,E,it),st=n.robeOpen<.999,gt=it=>st?ct(.99,St(n.robeOpen,.2,.99),St((it-.22)/.28,0,1)):1;if(yn(g,Y.slice().reverse().map(([it,H,_t],ut)=>{let dt=gt(it);return{p:[0,tt(it),ct(-.004,-.03,it)*r],rx:H,rz:H*.84,sq:.16,color:it>.86||it<.05?o.clothDk:o.cloth,bw:it<.1?d("chest"):it<.34?m("chest",.4,"cloakA",.6):it<.56?d("cloakA"):it<.74?m("cloakB",.5,"cloakC",.5):it<.94?m("cloakC",.6,"cloakD",.4):d("cloakD"),fold:{amp:_t,freq:it>.5?6:7,phase:it*5.2},arc:dt,from:.75-dt*.5,surf:ut===0?"cloth":void 0}}),12,{tuck:st?.86:0,tuckDim:.45,hem:(.05+n.tatter*.18)*r,rng:s}),O=it=>{let H=St((z-it)/Math.max(1e-5,z-E),0,1),_t=Y[0],ut=Y[Y.length-1];for(let q=0;q<Y.length-1;q++)if(H>=Y[q][0]&&H<=Y[q+1][0]){_t=Y[q],ut=Y[q+1];break}let dt=(H-_t[0])/Math.max(1e-5,ut[0]-_t[0]);return ct(_t[1],ut[1],dt)*(1+ct(_t[2],ut[2],dt))},n.tatter>.5)for(let it=0;it<9;it++){let H=it/9*lo+s()*.3,_t=G*Tt(s,.74,1),ut=Math.min(Tt(s,.05,.13)*r,E-.012*r);g.tube([{p:[Math.cos(H)*_t,E+.035*r,Math.sin(H)*_t*.84],rx:.017*r,rz:.008*r,color:o.clothDk,bw:d("cloakD"),surf:"cloth"},{p:[Math.cos(H)*_t*1.05,E-ut,Math.sin(H)*_t*.9],rx:.005*r,rz:.003*r,color:Xt(o.clothDk,.75),bw:d("cloakD")}],3,{})}}if(n.cloak){g.use("cloth");let z=a.chest[1]+.034*r,E=ct(a.hips[1],.05*r,St(n.cloakLen,0,1)),U=p*1.14,G=p*(n.robe?2:1.68),Y=n.halfCape?.4:.52,tt=.75+n.capeSide*.11,st=(n.halfCape?tt:.74)-Y*.5,gt=[[0,U*.92,.01,o.clothDk,d("chest")],[.2,U*1.02,.028,o.clothDk,m("chest",.55,"cloakA",.45)],[.38,U*.98,.04,o.cloth,d("cloakA")],[.62,ct(U,G,.44),.07,o.cloth,m("cloakB",.55,"cloakC",.45)],[.84,ct(U,G,.78),.09,o.cloth,m("cloakC",.55,"cloakD",.45)],[1,G,.104,o.clothDk,d("cloakD")]],it=(_t,ut,dt)=>{if(!O)return ut;let q=(O(ct(z,E,_t))*.84*(1+dt)+.014*r)/.92;return Math.max(ut,q)},H=(_t,ut,dt,q,nt)=>({p:[0,ct(z,E,_t),ct(-.012,-.052,_t)*r],rx:it(_t,ut,dt),rz:it(_t,ut,dt)*.92,color:q,bw:nt,fold:{amp:dt,freq:_t>.5?4:5,phase:_t*4.6},arc:Y,from:st});yn(g,gt.slice().reverse().map(([_t,ut,dt,q,nt],$)=>({...H(_t,ut,dt,q,nt),surf:$===0?"cloth":void 0})),10,{tuck:.9,tuckDim:.45,hem:(.07+n.tatter*.14)*r,rng:s}),yn(g,[{...H(.56,ct(U,G,.3),.03,o.leatherDk,d("cloakB")),surf:"leather"},H(.5,U*1.05,.022,o.leather,m("cloakA",.4,"cloakB",.6)),H(.44,U*1.02,.02,o.leatherDk,d("cloakA"))].map(_t=>({..._t,rx:_t.rx*1.03,rz:_t.rz*1.03})),10,{tuck:.92,tuckDim:.5}),yn(g,[{p:[0,a.chest[1]-.026*r,-.02*r],rx:p*1.06,rz:p*.94,color:o.leatherDk,bw:d("chest"),sq:.1,surf:"leather",arc:n.halfCape?.44:.62,from:(n.halfCape?tt:.75)-(n.halfCape?.22:.31)},{p:[0,a.chest[1]+.03*r,-.014*r],rx:p*1.02,rz:p*.88,color:o.leather,bw:d("chest"),sq:.15,arc:n.halfCape?.44:.62,from:(n.halfCape?tt:.75)-(n.halfCape?.22:.31)},{p:[0,a.neck[1]+.004*r,-.01*r],rx:p*.78,rz:p*.66,color:o.leather,bw:m("chest",.6,"neck",.4),sq:.2,arc:n.halfCape?.4:.56,from:(n.halfCape?tt:.75)-(n.halfCape?.2:.28)}],12,{tuck:.88,tuckDim:.45});for(let _t of n.halfCape?[n.capeSide]:[-1,1])g.box(_t*p*.52,a.chest[1]+.03*r,-.004*r,_t*p*.52+.02*r,a.chest[1]+.058*r,.03*r,o.accent,d("chest"),{inset:.3,surf:"metal"});g.use("cloth")}if(n.robe&&!n.cloak&&O){g.use("leather");let z=[a.chest[1]-.02*r,a.spine[1],a.hips[1]-.06*r,a.hips[1]-.2*r];g.tube(z.map((E,U)=>({p:[0,E,-(O(E)*.84+.006*r)],rx:.012*r,rz:.006*r,color:U%2?o.leather:o.leatherDk,bw:U<2?d("chest"):d("cloakA"),surf:"leather"})),5,{rng:s})}if(n.tabard||n.apron){g.use("cloth");let z=n.apron&&!n.tabard,E=z?a.spine[1]+.03*r:a.chest[1]+.01*r,U=a.hips[1]-(z?.24:.18)*r,G=He(o.cloth,o.clothLt,.3),Y=z?G:o.cloth,tt=z?G:o.accent,st=(H,_t)=>{let ut=v(H,0,.01*r);return{rx:ut.rx*_t,rz:ut.rz*_t+.016*r}},gt=z?.3:.25,it=[{y:U-.1*r,k:1.02,c:z?Xt(Y,.7):o.clothDk,b:d("hips"),a:gt*.94,f:.03},{y:U,k:1.03,c:z?Xt(Y,.82):Y,b:d("hips"),a:gt,f:.026},{y:a.spine[1]-.02*r,k:1.04,c:z?Xt(Y,.92):Y,b:m("chest",.4,"hips",.6),a:gt,f:.018},{y:E,k:1.03,c:tt,b:d("chest"),a:gt*(z?.82:1),f:.012}];if(z&&it.push({y:E+.048*r,k:1,c:tt,b:d("chest"),a:gt*.6,f:.01}),yn(g,it.map((H,_t)=>{let ut=st(H.y,H.k);return{p:[0,H.y,0],rx:ut.rx,rz:ut.rz,color:H.c,bw:H.b,arc:H.a,from:.25-H.a*.5,fold:{amp:H.f,freq:3,phase:1.1},surf:_t===0?"cloth":void 0}}),12,{tuck:.82,tuckDim:.45,hem:.016*r,rng:s}),z)for(let H of[-1,1]){let _t=H*p*.62,ut=a.clavL[1]-.002*r,dt=a.chest[1]+.01*r,q=a.chest[1]-.012*r,nt=Xt(G,.74);g.tube([{p:[_t*.88,a.spine[1]+.05*r,-(b(a.spine[1]+.05*r,_t*.88)+.008*r)],rx:.0085*r,rz:.0045*r,color:Xt(nt,.8),bw:d("chest"),surf:"cloth"},{p:[_t,dt,-(b(dt,_t)+.008*r)],rx:.0085*r,rz:.0045*r,color:nt,bw:d("chest")},{p:[_t,ut,-.02*r],rx:.0085*r,rz:.005*r,color:nt,bw:d("chest")},{p:[_t,ut,.016*r],rx:.0085*r,rz:.005*r,color:nt,bw:d("chest")},{p:[_t*.88,q,b(q,_t*.88)+.01*r],rx:.0085*r,rz:.0045*r,color:nt,bw:d("chest")},{p:[H*p*.26,E+.04*r,b(E,H*p*.26)+.024*r],rx:.0075*r,rz:.0045*r,color:Xt(nt,.9),bw:d("chest")}],5,{rng:s})}}if(n.chest){let z=n.metalness>.35,E=z?o.plate:He(o.leather,o.clothDk,.55),U=z?"metal":"leather",G=(tt,st,gt)=>{let it=v(tt,.5,gt);return{rx:it.rx*st,rz:it.rz*st}},Y=.009*r;if(n.chest==="cuirass"){let tt=[[a.spine[1]+.03*r,1.02,.18,He(E,o.clothDk,.5)],[a.spine[1]+.07*r,1.05,.34,E],[a.chest[1]+.008*r,1.06,.44,E],[a.clavL[1]-.022*r,1.05,.42,He(E,o.trim,.09)],[a.clavL[1]-.004*r,.98,.28,He(E,o.clothDk,.35)]];yn(g,tt.map(([st,gt,it,H],_t)=>{let ut=G(st,gt,Y);return{p:[0,st,0],rx:ut.rx,rz:ut.rz,color:H,bw:d("chest"),sq:.5,arc:it,from:.25-it*.5,fold:{amp:.05,freq:1,phase:0},surf:_t===0?U:void 0}}),11,{tuck:.86,tuckDim:.5})}else if(n.chest==="harness"){let st=[[a.spine[1]+.058*r,1.03,.16],[a.chest[1]+.004*r,1.05,.22],[a.clavL[1]-.02*r,1.04,.18]];yn(g,st.map(([gt,it,H],_t)=>{let ut=G(gt,it,Y);return{p:[0,gt,0],rx:ut.rx,rz:ut.rz,color:_t===1?E:He(E,o.clothDk,.4),bw:d("chest"),sq:.5,arc:H,from:.25-H*.5-.28*.1,surf:_t===0?U:void 0}}),9,{tuck:.84,tuckDim:.5})}else if(n.chest==="jerkin"){g.use("leather");let tt=n.chestCut;for(let it of tt?[-n.capeSide]:[-1,1]){let H=[[-it*.6,a.chest[1]+.034*r],[-it*.24,a.chest[1]-.01*r],[it*.16,a.spine[1]+.042*r],[it*.52,a.spine[1]+.004*r]];g.tube(H.map(([_t,ut],dt)=>({p:[p*_t,ut,b(ut,p*_t)+.006*r],rx:(tt?.016:.0105)*r,rz:.0045*r,color:dt===0||dt===3?Xt(o.leatherDk,.82):tt?o.leatherDk:He(o.leather,o.leatherDk,.45),bw:d("chest"),up:[0,0,1],surf:dt===0?"leather":void 0})),5,{capStart:!1,capEnd:!1})}let st=a.chest[1]-.004*r,gt=G(st,1.03,Y);g.box(-p*.2,st-.03*r,gt.rz*.86,p*.2,st+.03*r,gt.rz*1.04,He(o.leather,o.clothDk,.3),d("chest"),{inset:.18,chamfer:.3,surf:"leather"})}else if(n.chest==="stole"){g.use("cloth");for(let tt of[-1,1]){let st=[a.clavL[1]-.002*r,a.chest[1]-.01*r,a.spine[1]+.01*r,a.spine[1]-.07*r];g.tube(st.map((gt,it)=>{let H=p*tt*ct(.34,.24,it/3);return{p:[H,gt,b(gt,H)+.01*r],rx:.02*r,rz:.007*r,color:it===3?Xt(o.accent,.8):it===0?Xt(o.accent,.85):o.accent,bw:it<2?d("chest"):m("chest",.4,"hips",.6),up:[0,0,1],surf:it===0?"cloth":void 0}}),6,{capStart:!1,rng:s})}}}if(n.baldric){g.use("leather");let z=[[-.68,a.chest[1]+.036*r],[-.34,a.chest[1]-.014*r],[0,a.spine[1]+.04*r],[.34,a.spine[1]-.01*r],[.66,a.hips[1]+.02*r]];g.tube(z.map(([U,G],Y)=>({p:[p*U,G,b(G,p*U)+.007*r],rx:.014*r,rz:.005*r,color:Y===0||Y===4?o.leatherDk:o.leather,bw:Y<2?d("chest"):Y<4?m("chest",.5,"hips",.5):d("hips"),up:[0,0,1],surf:Y===0?"leather":void 0})),5,{capStart:!1,capEnd:!1});let E=a.spine[1]+.044*r;g.box(-p*.14,E,b(E,0)+.004*r,p*.04,E+.028*r,b(E,0)+.02*r,o.trim,d("chest"),{inset:.25,surf:"metal"})}if(n.pouch){g.use("leather");for(let z of[-1,1]){let E=z*S.rx*1.04,U=a.spine[1]-.014*r;g.box(E-.02*r,U-.048*r,-f*.26,E+.02*r,U,f*.26,o.leather,d("hips"),{inset:.16,chamfer:.26,surf:"leather"}),g.box(E-.022*r,U-.016*r,-f*.28,E+.022*r,U+.006*r,f*.28,o.leatherDk,d("hips"),{inset:.1,chamfer:.3,surf:"leather"})}}if(n.tassets){let z=n.metalness>.35?"metal":"leather",E=n.metalness>.35?o.plate:o.leather;g.use(z);let U=a.spine[1]-.016*r;for(let G of[.28,.88]){let Y=[[U-.13*r,1.2,o.metalDk],[U-.104*r,1.3,Xt(E,.88)],[U-.06*r,1.2,E],[U,1.04,E]];yn(g,Y.map(([tt,st,gt],it)=>{let H=v(tt,.55,.004*r);return{p:[0,tt,0],rx:H.rx*st,rz:H.rz*st*.96,color:gt,bw:d("hips"),sq:.55,arc:.34,from:G,surf:it===0?z:void 0}}),9,{tuck:.84,tuckDim:.5})}}if(n.scabbard){g.use("leather");let z=-S.rx*1.06,E=a.spine[1]-.02*r,G=(n.weapon!=="dagger"?.4:.17)*r;g.tube([{p:[z,E,-f*.1],rx:.022*r,rz:.013*r,color:o.leatherDk,bw:d("hips"),surf:"leather"},{p:[z-.014*r,E-G*.55,-f*.1-G*.24],rx:.019*r,rz:.011*r,color:o.leather,bw:d("hips")},{p:[z-.022*r,E-G,-f*.1-G*.44],rx:.012*r,rz:.008*r,color:o.leatherDk,bw:d("hips")}],5,{rng:s}),g.tube([{p:[z,E-.006*r,-f*.1],rx:.024*r,rz:.015*r,color:o.trim,bw:d("hips"),surf:"metal"},{p:[z-.002*r,E-.03*r,-f*.11],rx:.023*r,rz:.014*r,color:o.trim,bw:d("hips")}],5,{capStart:!1,capEnd:!1})}let K=g.geometry(),F=new Qr(K,$e());F.castShadow=!0,F.receiveShadow=!0,F.frustumCulled=!1;let Z=new to(c);F.add(h.root),F.bind(Z);let Q=null;if(n.role==="wraith"){let z=.0052*r*(n.known?1:.86);Q=new le(Tb(z,.0195*r,.033*r),Ab(n.eyeColor,n.known)),Q.frustumCulled=!1,Q.userData.forgeEmissive=!0,h.head.add(Q)}let P=new Ae;return P.add(F),P.userData.forge={spec:n,bones:h,joints:a,skeleton:Z,mesh:F,eyes:Q,height:r,grip:A,known:n.known},P}function Tb(i,t,e){let n=new as(i,6,4),s=n.attributes.position.array,r=n.index.array,o=s.length/3,a=new Float32Array(s.length*2),l=new Uint16Array(r.length*2);for(let c=0;c<2;c++){let u=c?t:-t;for(let d=0;d<o;d++)a[(c*o+d)*3]=s[d*3]+u,a[(c*o+d)*3+1]=s[d*3+1]*.72,a[(c*o+d)*3+2]=s[d*3+2]+e;for(let d=0;d<r.length;d++)l[c*r.length+d]=r[d]+c*o}n.dispose();let h=new Fe;return h.setAttribute("position",new pe(a,3)),h.setIndex(new pe(l,1)),h.computeBoundingSphere(),h}var Wp=new Map;function Ab(i,t){let e=i+(t?"!":"?"),n=Wp.get(e);return n||(n=new yi({color:new Yt(i),toneMapped:!1}),t||n.color.multiplyScalar(.55),Wp.set(e,n)),n}var Rb=["sword","axe","staff","dagger","spear"];function Cb(i,t=null,e=1){let n=We(i+":wep");t=t||ue(n,Rb);let s=new nn,r=ue(n,Gi),o=He(bi("metalDk",n,.06),bi("metal",n,.06),.6),a=He(o,te(r.metal,.04,n),.5),l=bi("metalDk",n,.06),h=te(ue(n,cn.wood),.12,n),c=bi("leather",n,.1),u=e,d=!1,m=.24,g=.1,x=(_,v,b=!0)=>{let w=-_*.5,S=_*.5;s.use("leather"),s.tube([{p:[0,S,0],rx:v*.94,rz:v*.94,color:c,bw:null,surf:"leather"},{p:[0,ct(S,w,.5),0],rx:v*1.08,rz:v*1.08,color:c},{p:[0,w,0],rx:v*.96,rz:v*.96,color:Xt(c,.86)}],5,{rng:n});for(let T=0;T<4;T++){let L=ct(S-.012*u,w+.012*u,T/3);s.tube([{p:[0,L,0],rx:v*1.14,rz:v*1.14,color:Xt(c,.74),surf:"leather"},{p:[0,L-.01*u,0],rx:v*1.14,rz:v*1.14,color:c}],5,{capStart:!1,capEnd:!1})}b&&s.dome(0,w-.008*u,0,v*1.7,v*1.5,v*1.7,o,null,{sides:6,stacks:2,squash:-1,bottom:!0,surf:"metal"})},f=(_,v,b,w)=>{s.use("metal"),s.tube([{p:[0,_,0],rx:b*.86,rz:w*1.05,color:l,surf:"metal"},{p:[0,_+v*.1,0],rx:b,rz:w,color:o},{p:[0,_+v*.6,0],rx:b*.94,rz:w*.9,color:o},{p:[0,_+v*.86,0],rx:b*.74,rz:w*.7,color:a},{p:[0,_+v,0],rx:b*.05,rz:w*.12,color:a}],3,{rng:n})};if(t==="sword"||t==="dagger"){let _=t==="dagger",v=(_?.085:.115)*u,b=(_?.016:.019)*u,w=v*.5+(_?.014:.02)*u,S=(_?.016:.024)*u,T=(_?.0045:.006)*u;x(v,b),s.use("metal");let L=S*(_?2.1:2.6);s.tube([{p:[-L,w+.018*u,0],rx:.006*u,rz:.009*u,color:l,up:[0,1,0],surf:"metal"},{p:[-L*.5,w-.002*u,0],rx:.0095*u,rz:.014*u,color:o,up:[0,1,0]},{p:[0,w-.008*u,0],rx:.012*u,rz:.019*u,color:o,up:[0,1,0]},{p:[L*.5,w-.002*u,0],rx:.0095*u,rz:.014*u,color:o,up:[0,1,0]},{p:[L,w+.018*u,0],rx:.006*u,rz:.009*u,color:l,up:[0,1,0]}],5,{rng:n}),f(w,(_?.26:.74)*u,S,T),m=_?.3:.24,g=_?.13:.1}else if(t==="axe")d=!0,m=-.12,g=.09,s.use("wood"),s.tube([{p:[0,-.3*u,0],rx:.018*u,rz:.018*u,color:Xt(h,.8),surf:"wood"},{p:[0,.1*u,0],rx:.021*u,rz:.021*u,color:h},{p:[0,.62*u,0],rx:.023*u,rz:.023*u,color:h},{p:[0,.9*u,0],rx:.017*u,rz:.017*u,color:Xt(h,.85)}],6,{rng:n}),s.use("metal"),s.box(-.034*u,.6*u,-.034*u,.04*u,.84*u,.034*u,l,null,{chamfer:.24,surf:"metal"}),s.tube([{p:[.026*u,.716*u,0],rx:.027*u,rz:.112*u,color:l,up:[0,1,0],surf:"metal"},{p:[.104*u,.716*u,0],rx:.02*u,rz:.152*u,color:o,up:[0,1,0]},{p:[.172*u,.716*u,0],rx:.0085*u,rz:.146*u,color:o,up:[0,1,0]},{p:[.206*u,.716*u,0],rx:.0016*u,rz:.12*u,color:a,up:[0,1,0]}],3,{rng:n}),s.tube([{p:[-.03*u,.72*u,0],rx:.014*u,rz:.014*u,color:l,up:[0,1,0],surf:"metal"},{p:[-.082*u,.74*u,0],rx:.004*u,rz:.006*u,color:o,up:[0,1,0]}],5,{rng:n}),x(.2*u,.023*u,!1);else if(t==="spear")d=!0,m=-.05,g=.06,s.use("wood"),s.tube([{p:[0,-.26*u,0],rx:.015*u,rz:.015*u,color:Xt(h,.8),surf:"wood"},{p:[0,.4*u,0],rx:.018*u,rz:.018*u,color:h},{p:[0,1.06*u,0],rx:.016*u,rz:.016*u,color:Xt(h,.9)}],6,{rng:n}),s.use("metal"),s.tube([{p:[0,1.02*u,0],rx:.022*u,rz:.022*u,color:l,surf:"metal"},{p:[0,1.09*u,0],rx:.017*u,rz:.017*u,color:o}],6,{rng:n,capEnd:!1}),f(1.08*u,.3*u,.03*u,.006*u),x(.22*u,.02*u,!1);else{d=!0,m=.07,g=.05,s.use("wood"),s.tube([{p:[0,-.4*u,0],rx:.017*u,rz:.017*u,color:Xt(h,.78),surf:"wood"},{p:[0,-.1*u,0],rx:.023*u,rz:.023*u,color:h},{p:[0,.34*u,0],rx:.02*u,rz:.02*u,color:h},{p:[0,.92*u,0],rx:.026*u,rz:.026*u,color:h}],7,{rng:n});for(let _=0;_<3;_++)s.sphere(0,ct(-.28,.6,_/2)*u,0,.032*u,.026*u,.032*u,Xt(h,.9),null,{sides:6,stacks:4,noise:.36,rng:n,surf:"wood"});s.sphere(0,1*u,0,.048*u,.056*u,.048*u,l,null,{sides:7,stacks:4,noise:.22,rng:n,surf:"metal"}),x(.22*u,.024*u,!1)}let p=new le(s.geometry(),$e());p.castShadow=!0,p.frustumCulled=!1;let y=new Ae;return y.add(p),y.userData.forge={kind:t,seed:i,upright:d,tilt:m,roll:g},y}function Pb(i,t,e="R"){let n=i&&i.userData.forge;if(!n||!t||!n.bones["hand"+e])return null;n.weapon&&n.weapon.parent&&n.weapon.parent.remove(n.weapon);let s=n.grip||[0,-.03*n.height,0],r=t.userData.forge||{},o=e==="R"?1:-1;return t.position.set(s[0],s[1],s[2]),t.rotation.set((r.upright?0:Math.PI)+(r.tilt||0),0,-o*(r.roll||0)),n.bones["hand"+e].add(t),n.weapon=t,t}function Yp(i,t="R"){let e=i&&i.userData.forge;return!e||!e.spec.weapon?null:Pb(i,Cb(e.spec.seed,e.spec.weapon,e.height/1.82),t)}var vA=Object.keys(U0);var N0=["wolf","crawler","horror","carrion"],_e=(i,t,e)=>[ct(i[0],t[0],e),ct(i[1],t[1],e),ct(i[2],t[2],e)];function Lb(i,t){let e=St(t,0,1)*(i.length-1),n=Math.min(i.length-2,Math.floor(e));return _e(i[n],i[n+1],e-n)}var Zp={wolf:{hips:[.74,-.335],spineA:[.752,-.15],spineB:[.78,.03],chest:[.792,.2],neckA:[.832,.27],neckB:[.826,.372],head:[.79,.454],jaw:[.742,.508],tail:[[.736,-.43],[.7,-.528],[.634,-.62],[.552,-.704]],fore:[[.7,.8,.185],[.9,.585,.072],[.98,.318,.216],[1,.112,.178],[1,.014,.24]],hind:[[.78,.7,-.305],[.86,.43,-.404],[.9,.198,-.238],[.92,.074,-.284],[.92,.014,-.222]]},carrion:{hips:[.56,-.322],spineA:[.664,-.15],spineB:[.858,-.014],chest:[.93,.126],neckA:[.836,.238],neckB:[.612,.352],head:[.442,.47],jaw:[.398,.52],tail:[[.528,-.372],[.486,-.444],[.442,-.506],[.396,-.56]],fore:[[.62,.902,.104],[.8,.66,.03],[.86,.368,.152],[.88,.11,.112],[.88,.014,.174]],hind:[[.72,.548,-.3],[.8,.336,-.394],[.84,.152,-.208],[.86,.056,-.25],[.86,.014,-.196]]}},Db=(()=>{let i={hips:"root",spineA:"hips",spineB:"spineA",chest:"spineB",neckA:"chest",neckB:"neckA",head:"neckB",jaw:"head",tailA:"hips",tailB:"tailA",tailC:"tailB",tailD:"tailC"};for(let t of["L","R"])i["scap"+t]="chest",i["humer"+t]="scap"+t,i["radi"+t]="humer"+t,i["fpast"+t]="radi"+t,i["fpaw"+t]="fpast"+t,i["femur"+t]="hips",i["tibia"+t]="femur"+t,i["meta"+t]="tibia"+t,i["rpast"+t]="meta"+t,i["rpaw"+t]="rpast"+t;return i})();function Ib(i){let t=Zp[i.kind]||Zp.wolf,e=i.bodyLen,n=i.hipW,s={root:[0,0,0]};for(let r of["hips","spineA","spineB","chest","neckA","neckB","head","jaw"])s[r]=[0,t[r][0],t[r][1]*e];t.tail.forEach((r,o)=>s["tail"+"ABCD"[o]]=[0,r[0],r[1]*e]);for(let r of[-1,1]){let o=r<0?"L":"R";["scap","humer","radi","fpast","fpaw"].forEach((a,l)=>{let h=t.fore[l];s[a+o]=[r*n*h[0],h[1],h[2]*e]}),["femur","tibia","meta","rpast","rpaw"].forEach((a,l)=>{let h=t.hind[l];s[a+o]=[r*n*h[0],h[1],h[2]*e]})}return s}var kb=[[.205,.09],[.02,0],[-.185,-.11]];function zb(i){let t=i.bodyLen,e=i.hipW,n={root:[0,0,0],hips:[0,.79,-.15*t],spineA:[0,.88,-.02*t],chest:[0,.9,.14*t],neckA:[0,.82,.25*t],head:[0,.69,.352*t],jaw:[0,.61,.42*t],tailA:[0,.818,-.33*t],tailB:[0,.762,-.522*t],tailC:[0,.64,-.682*t]};return kb.forEach(([s,r],o)=>{for(let a of[-1,1]){let l=o+(a<0?"L":"R");n["cox"+l]=[a*e*.86,.842,s*t],n["fem"+l]=[a*e*2.05,1.216,(s+r*.5)*t],n["tib"+l]=[a*e*3,.372,(s+r*1.35)*t],n["toe"+l]=[a*e*3.48,.014,(s+r*1.95)*t]}}),n}var Ub=(()=>{let i={hips:"root",spineA:"hips",chest:"spineA",neckA:"chest",head:"neckA",jaw:"head",tailA:"hips",tailB:"tailA",tailC:"tailB"},t=["chest","spineA","hips"];for(let e=0;e<3;e++)for(let n of["L","R"])i["cox"+e+n]=t[e],i["fem"+e+n]="cox"+e+n,i["tib"+e+n]="fem"+e+n,i["toe"+e+n]="tib"+e+n;return i})();function Nb(i){let t=i.hipW,e={root:[0,0,0],hips:[0,.5,0],spineA:[0,.664,-.03],spineB:[0,.822,-.052],chest:[0,.972,-.02],neckA:[0,.982,.076],neckB:[0,.922,.204],head:[0,.846,.338],jaw:[0,.77,.374]};for(let n of[-1,1]){let s=n<0?"L":"R";e["scap"+s]=[n*t*1.06,1.078,-.058],e["humer"+s]=[n*t*1.26,1.024,-.03],e["radi"+s]=[n*t*1.44,.706,-.152],e["carp"+s]=[n*t*1.02,.494,.208],e["claw"+s]=[n*t*.9,.388,.332],e["femur"+s]=[n*t*.66,.47,.01],e["tibia"+s]=[n*t*.74,.238,-.214],e["meta"+s]=[n*t*.76,.082,.07],e["foot"+s]=[n*t*.76,.012,.216]}return e}var Ob=(()=>{let i={hips:"root",spineA:"hips",spineB:"spineA",chest:"spineB",neckA:"chest",neckB:"neckA",head:"neckB",jaw:"head"};for(let t of["L","R"])i["scap"+t]="chest",i["humer"+t]="scap"+t,i["radi"+t]="humer"+t,i["carp"+t]="radi"+t,i["claw"+t]="carp"+t,i["femur"+t]="hips",i["tibia"+t]="femur"+t,i["meta"+t]="tibia"+t,i["foot"+t]="meta"+t;return i})(),Kp={wolf:{topo:"quad",height:[.84,.96],bodyLen:1.82,hipW:.112,val:1,hide:"bark",flesh:"skin",uv:2.2,cast:[.93,1,1.11],schemes:["ash","slate"],eyes:1,eyeCol:["#c47a2a","#c8862c","#bf6a24"]},crawler:{topo:"hexa",height:[.5,.62],bodyLen:2.25,hipW:.215,val:.82,hide:"metal",flesh:"leather",uv:1,cast:[.97,1,1.04],schemes:["slate","moss"],eyes:3,eyeCol:["#c4923a","#b8862e"]},carrion:{topo:"quad",height:[1.14,1.34],bodyLen:1.06,hipW:.128,val:1,hide:"leather",flesh:"skin",uv:1,cast:[.9,1,1.14],schemes:["bone","ash"],eyes:1,eyeCol:["#c8a03c","#c47a2a"]},horror:{topo:"horror",height:[2.1,2.55],bodyLen:1,hipW:.205,val:.7,hide:"leather",flesh:"skin",uv:1,cast:[.95,.99,1.09],schemes:["dusk","oxblood"],eyes:6,eyeCol:["#c85f2a","#c07030"]}},Fb=[[/wolf|hound|cur\b|pack|fang|jackal|lupine/,"wolf"],[/crawl|spider|scuttl|brood|swarm|chitin|vermin|husk/,"crawler"],[/carrion|crow|vulture|scaveng|rot\b|corpse|glutton|feeder/,"carrion"],[/horror|dread|dusk|gaunt|tall|shade|wraith|terror|hollow|pale/,"horror"]];function Jp(i,t=""){let e=(String(i||"")+" "+String(t||"")).toLowerCase();for(let n of N0)if(e.includes(n))return n;for(let[n,s]of Fb)if(n.test(e))return s;return N0[Vi(e)%N0.length]}function Bb(i,t="wolf",e={}){let n=We(i+":beast"),s=Kp[t]||Kp.wolf,r=ue(n,s.schemes),o=Gi.find(c=>c.name===r)||Gi[0],a=s.val??1,l=s.cast||[1,1,1],h=(c,u,d=1)=>te(c,u,n).map((m,g)=>St(m*a*d*l[g],0,1));return{seed:i,kind:t,rng:n,topo:s.topo,scheme:o.name,height:Tt(n,s.height[0],s.height[1]),bodyLen:s.bodyLen*Tt(n,.94,1.06),hipW:s.hipW*Tt(n,.94,1.08),hide:s.hide,flesh:s.flesh,uv:s.uv??1,tone:{hide:h(o.base,.12),hideDk:h(o.dark,.1,.72),belly:h(o.mid,.12,1.1),bone:h(o.light,.08,.86),maw:te("#180b0e",.1,n)},eyeCount:s.eyes,eyeColor:ue(n,s.eyeCol),...e}}var Hb=1.05,Vb=.15,Gb=1.5;function Wb(i,t){let e=new as(1,7,5),n=e.attributes.position.array,s=e.index.array,r=[],o=[],a=[],l=new Yt(t),h=(d,m,g)=>{let x=r.length/3,f=d[3]*m,p=(d[4]??d[3])*m,y=(d[5]??d[3])*m;for(let _=0;_<n.length;_+=3)r.push(n[_]*f+d[0],n[_+1]*p+d[1],n[_+2]*y+d[2]),o.push(l.r*g,l.g*g,l.b*g);for(let _=0;_<s.length;_++)a.push(s[_]+x)};for(let d of i)h(d,Gb,Vb),h(d,1,Hb);e.dispose();let c=new Fe;c.setAttribute("position",new Me(r,3)),c.setAttribute("color",new Me(o,3)),c.setIndex(a),c.computeVertexNormals();let u=new le(c,new yi({vertexColors:!0,toneMapped:!1,blending:Bi,transparent:!0,depthWrite:!1}));return u.renderOrder=3,u.frustumCulled=!1,u}function $p(i,t="wolf",e={}){let n=Bb(i,t,e),s=n.rng,r=n.tone,o=n.height,a=n.topo,l=a==="quad"?Ib(n):a==="hexa"?zb(n):Nb(n),h=a==="quad"?Db:a==="hexa"?Ub:Ob,c={};for(let P in l)c[P]=[l[P][0]*o,l[P][1]*o,l[P][2]*o];let u=Object.keys(h);u.unshift("root");let d={},m=[];for(let P of u){let z=new Zs;z.name=P,d[P]=z,m.push(z)}for(let P of u){let z=h[P];z&&(d[z].add(d[P]),d[P].position.set(c[P][0]-c[z][0],c[P][1]-c[z][1],c[P][2]-c[z][2]))}d.root.updateMatrixWorld(!0);let g={};m.forEach((P,z)=>g[P.name]=z);let x=(P,z=1)=>[[g[P],z]],f=(P,z,E,U)=>[[g[P],z],[g[E],U]],p=new nn,y=n.hide,_=n.flesh,v=n.uv,b=(P,z)=>[P[0]*z,P[1]*z,P[2]*z],w=b(r.bone,.34),S=b(r.bone,.78),T=We(n.seed+":mot")()*6.3,L=(P,z,E=.15)=>{let U=1+E*(Math.sin(z*9.1+T)*.68+Math.sin(z*23.7-T*1.7)*.32);return[P[0]*U,P[1]*U,P[2]*U]},M=P=>_e(b(P,.34),r.bone,.1),C=[];function k(P,z,E,U,{pad:G=1,claws:Y=0,clawLen:tt=2.6,clawR:st=1,seg:gt=6,surf:it=y,foot:H=_,uv:_t=0}={}){_t=_t||(it===y?v:1.15);let ut=[];for(let $=0;$<P.length;$++){let I=$/(P.length-1),R=P[$],j=P[Math.max(0,$-1)];ut.push({p:c[R],rx:z[$],rz:z[$]*.88,up:[0,0,1],color:L(_e(E,U,I),c[R][1]+I*.3),bw:$===0?x(R):f(j,.42,R,.58),surf:it})}p.tube(ut,gt,{rng:s,uvScale:_t});let dt=P[P.length-1],q=z[z.length-1],nt=c[dt];if(G&&p.sphere(nt[0],nt[1]+q*.35*G,nt[2]+q*.55*G,q*1.5*G,q*1*G,q*2.1*G,M(U),x(dt),{sides:6,stacks:4,noise:.3,rng:s,surf:H}),Y){p.use("stone");let $=Math.max(1,(Y-1)/2);for(let I=0;I<Y;I++){let R=(I-(Y-1)/2)/$;p.tube([{p:[nt[0]+R*q*1.05,nt[1]+q*.42,nt[2]+q*1.6],rx:q*.3*st,rz:q*.3*st,color:w,bw:x(dt),surf:"stone"},{p:[nt[0]+R*q*1.25,nt[1]+q*.1,nt[2]+q*tt],rx:q*.05*st,rz:q*.05*st,color:S,bw:x(dt),surf:"stone"}],4,{rng:s})}p.use(y)}}function N(P,z,E,U,G,Y=0){p.use("stone");let tt=x(G);for(let st=0;st<P;st++){let gt=P===1?.5:st/(P-1),it=_e(z,E,gt),H=.5+Math.sin((.12+gt*.82)*Math.PI)*.7;for(let _t of Y?[-1,1]:[0]){let ut=it[0]+_t*Y;p.tube([{p:[ut,it[1],it[2]],rx:U*.22,rz:U*.22,color:w,bw:tt,surf:"stone"},{p:[ut*1.05,it[1]-U*H,it[2]+U*.16],rx:U*.03,rz:U*.03,color:S,bw:tt,surf:"stone"}],4,{rng:s})}}p.use(y)}let A=(P,z,E,U,G,Y)=>C.push([P,z,E,U,G,Y]);function D(P,z,E,{stand:U=.55,socket:G=1.5,lid:Y=.82,surf:tt=y,shape:st=[.5,.44,1.4]}={}){let gt=Math.hypot(P[0],P[1],P[2])||1,it=[P[0]/gt,P[1]/gt,P[2]/gt],H=[z[0]*it[0],z[1]*it[1],z[2]*it[2]],_t=it[0]/z[0],ut=it[1]/z[1],dt=it[2]/z[2],q=Math.hypot(_t,ut,dt)||1;_t/=q,ut/=q,dt/=q;let[nt,$,I]=st,R=E*Math.min(nt,$)*U,j=E*G*Math.min(nt,$,I)*.62;G&&p.sphere(c.head[0]+H[0]-_t*j,c.head[1]+H[1]-ut*j,c.head[2]+H[2]-dt*j,E*G*nt,E*G*$,E*G*I,r.maw,x("head"),{sides:6,stacks:4,noise:.14,rng:s,surf:tt}),Y&&p.sphere(c.head[0]+H[0]+_t*R*.5,c.head[1]+H[1]+E*$*1.05+ut*R*.5,c.head[2]+H[2]+dt*R*.5,E*nt*1.9*Y,E*$*.86*Y,E*I*1.15*Y,b(r.hideDk,.55),x("head"),{sides:6,stacks:3,noise:.18,rng:s,surf:tt}),A(H[0]+_t*R,H[1]+ut*R,H[2]+dt*R,E*nt,E*$,E*I)}if(a==="quad"){let P=n.kind==="wolf",z=o*(P?.104:.126),E=o*(P?.196:.222),U=[0,c.spineA[1]+E*.1,c.spineA[2]],G=r.hide,Y=r.hideDk,tt=_e(r.hide,r.belly,P?.55:.36),st=n.bodyLen*o,gt=(nt,$)=>[0,c.hips[1]+E*$,c.hips[2]-st*nt],it=[[gt(P?.128:.072,-.2),.3,.26,x("hips"),Y],[gt(P?.098:.055,-.05),.64,.58,x("hips"),Y],[gt(P?.048:.026,.04),.88,.8,x("hips"),_e(Y,G,.45)],[c.hips,.9,.76,x("hips"),_e(Y,G,.7)],[_e(c.hips,U,.55),.71,.59,f("hips",.6,"spineA",.4),G],[U,.66,.56,f("hips",.45,"spineA",.55),G],[_e(U,c.spineB,.5),.82,.76,f("spineA",.5,"spineB",.5),_e(G,tt,.35)],[c.spineB,.94,.92,f("spineA",.35,"spineB",.65),_e(G,tt,.65)],[_e(c.spineB,c.chest,.5),.99,.99,f("spineB",.5,"chest",.5),tt],[c.chest,1,1,x("chest"),tt],[_e(c.chest,c.neckA,.85),.78,.8,f("chest",.6,"neckA",.4),_e(G,tt,.4)]];p.use(y),p.tube(it.map(([nt,$,I,R,j])=>({p:nt,rx:z*$,rz:E*I,color:L(j,nt[2]),bw:R,surf:y})),12,{rng:s,uvScale:v});let H=it.map(([nt,,$])=>[nt[2],nt[1]+E*$]),_t=nt=>{for(let $=0;$<H.length-1;$++){let[I,R]=H[$],[j,ot]=H[$+1];if((nt-I)*(nt-j)<=0)return ct(R,ot,j===I?0:(nt-I)/(j-I))}return nt<H[0][0]?H[0][1]:H[H.length-1][1]};if(P){p.tube([{p:c.neckA,rx:z*.74,rz:E*.62,color:L(r.hide,c.neckA[2]),bw:x("neckA"),surf:y},{p:c.neckB,rx:z*.62,rz:E*.5,color:L(r.hide,c.neckB[2]),bw:f("neckA",.4,"neckB",.6),surf:y},{p:c.head,rx:z*.58,rz:E*.44,color:r.hide,bw:x("head"),surf:y}],8,{rng:s,capEnd:!1,uvScale:v});let nt=z*.7,$=E*.4;p.sphere(0,c.head[1],c.head[2],nt,$*1.24,$*1.1,r.hide,x("head"),{sides:8,stacks:5,noise:.12,rng:s,surf:y});let I=[0,c.head[1]-$*.24,c.head[2]+$*2.4];p.tube([{p:[0,c.head[1]-$*.06,c.head[2]+$*.55],rx:nt*.66,rz:$*.74,color:r.hide,bw:x("head"),surf:_},{p:[0,c.head[1]-$*.17,c.head[2]+$*1.55],rx:nt*.44,rz:$*.52,color:_e(r.hide,r.hideDk,.45),bw:x("head"),surf:_},{p:I,rx:nt*.33,rz:$*.38,color:r.hideDk,bw:x("head"),surf:_}],7,{rng:s,uvScale:.95}),p.sphere(0,I[1]+$*.12,I[2]+$*.1,nt*.24,$*.24,$*.2,b(r.hideDk,.68),x("head"),{sides:6,stacks:3,noise:.1,rng:s,surf:_}),p.tube([{p:[0,c.jaw[1]+$*.18,c.jaw[2]-$*1.1],rx:nt*.48,rz:$*.32,color:r.maw,bw:x("jaw"),surf:_},{p:[0,c.jaw[1]+$*.02,c.jaw[2]+$*1.05],rx:nt*.26,rz:$*.2,color:r.hideDk,bw:x("jaw"),surf:_}],6,{rng:s,uvScale:.95}),N(4,[0,c.head[1]-$*.4,c.head[2]+$*.92],[0,c.head[1]-$*.46,c.head[2]+$*1.62],$*.34,"head",nt*.26);for(let Et of[-1,1])p.sphere(Et*nt*.56,c.head[1]+$*.46,c.head[2]+$*.4,nt*.3,$*.2,$*.36,r.hideDk,x("head"),{sides:5,stacks:3,noise:.12,rng:s,surf:y}),p.tube([{p:[Et*nt*.5,c.head[1]+$*.5,c.head[2]-$*.2],rx:nt*.42,rz:$*.34,up:[0,0,1],color:r.hideDk,bw:x("head"),surf:y},{p:[Et*nt*.7,c.head[1]+$*1.42,c.head[2]-$*.6],rx:nt*.26,rz:$*.2,up:[0,0,1],color:_e(r.hideDk,r.hide,.3),bw:x("head"),surf:_},{p:[Et*nt*.8,c.head[1]+$*2.16,c.head[2]-$*.98],rx:nt*.04,rz:$*.04,up:[0,0,1],color:r.hideDk,bw:x("head"),surf:_}],5,{rng:s,capStart:!1,uvScale:.95});for(let Et of[-1,1])D([Et*1,.44,.66],[nt,$*1.24,$*1.1],$*.25,{shape:[.52,.66,1.3]});H.push([c.neckA[2],c.neckA[1]+E*.62],[c.neckB[2],c.neckB[1]+E*.5]);let R=c.hips[2],j=c.neckB[2],ot=13,rt=Et=>x(Et<.28?"hips":Et<.56?"spineB":Et<.86?"chest":"neckB"),pt=Et=>Math.pow(Math.sin(St(Et,0,1)*Math.PI),.5)*(.24+.76*Et*Et),mt=30,vt=(j-R)/mt,wt=[];for(let Et=0;Et<=mt;Et++){let zt=Et/mt,xt=(Et%2?1:.62)*(Et%3===0?.84:1),Ft=ct(R,j,zt)-(Et%2?vt*.3:0),Zt=E*(.04+pt(zt)*.26)*xt,qt=_t(Ft)-E*.14,Ot=_t(Ft)+Zt;wt.push({p:[0,(qt+Ot)*.5,Ft],rx:z*(.055+.1*xt),rz:(Ot-qt)*.5,color:L(_e(r.hideDk,r.hide,.22),Ft,.22),bw:rt(zt),surf:y})}p.tube(wt,5,{rng:s,capStart:!1,capEnd:!1,uvScale:v})}else{p.sphere(0,c.chest[1]+E*.44,c.chest[2]-E*.06,z*1.06,E*.66,E*1.02,r.hideDk,x("chest"),{sides:8,stacks:5,noise:.24,rng:s,surf:y}),p.tube([{p:_e(c.chest,c.neckA,.55),rx:z*.56,rz:E*.48,color:r.hideDk,bw:x("chest"),surf:y},{p:c.neckA,rx:z*.32,rz:E*.25,color:b(r.hideDk,.92),bw:x("neckA"),surf:_},{p:c.neckB,rx:z*.25,rz:E*.2,color:_e(r.hideDk,r.belly,.34),bw:f("neckA",.4,"neckB",.6),surf:_},{p:c.head,rx:z*.28,rz:E*.22,color:_e(r.hideDk,r.belly,.52),bw:x("head"),surf:_}],7,{rng:s,capEnd:!1,uvScale:1.25});let nt=z*.58,$=E*.42;p.sphere(0,c.head[1],c.head[2],nt,$*1.05,$*1.2,_e(r.hide,r.belly,.3),x("head"),{sides:7,stacks:5,noise:.14,rng:s,surf:_});for(let R of[-1,1])D([R*1,.4,.42],[nt,$*1.05,$*1.2],$*.165,{shape:[.55,.7,1.35],socket:1.6});p.use("stone");let I=(R,j,ot)=>({p:[0,c.head[1]+$*R,c.head[2]+$*j],rx:nt*ot,rz:nt*ot,color:ot<.1?S:r.hideDk,bw:x("head"),surf:"stone"});p.tube([I(.2,.6,.62),I(.1,1.3,.46),I(-.14,1.9,.32),I(-.62,2.16,.2),I(-1.06,2.02,.07)],7,{rng:s,capStart:!1}),p.tube([{p:[0,c.jaw[1]+$*.12,c.jaw[2]-$*.4],rx:nt*.38,rz:nt*.3,up:[0,0,1],color:r.maw,bw:x("jaw"),surf:"stone"},{p:[0,c.jaw[1]-$*.1,c.jaw[2]+$*1.3],rx:nt*.14,rz:nt*.12,up:[0,0,1],color:r.hideDk,bw:x("jaw"),surf:"stone"}],5,{rng:s,capStart:!1}),p.use(y);for(let R of[-1,1]){let j=R*z;for(let ot=0;ot<3;ot++){let rt=ot/2,pt=1+rt*.86,mt=E*(.135-rt*.02),vt=.74+rt*.1;p.tube([{p:[j*vt,c.chest[1]+E*(.16-rt*.36),ct(c.chest[2],c.hips[2],.16)],rx:z*.075,rz:mt*.78,up:[0,0,1],color:r.hideDk,bw:x("chest"),surf:y},{p:[j*(vt+.05),c.chest[1]-E*(.12+rt*.62),ct(c.chest[2],c.hips[2],.6)],rx:z*.058,rz:mt,up:[0,0,1],color:ot%2?r.hideDk:_e(r.hideDk,r.hide,.34),bw:f("chest",.7,"spineB",.3),surf:y},{p:[j*(vt+.09),c.hips[1]-E*(.06+rt*.46),c.hips[2]-E*(.34+rt*.3)*pt],rx:z*.034,rz:mt*.42,up:[0,0,1],color:r.hideDk,bw:f("chest",.45,"spineB",.55),surf:y},{p:[j*(vt+.12),c.hips[1]-E*(.2+rt*.52),c.hips[2]-E*(.66+rt*.46)*pt],rx:z*.008,rz:mt*.08,up:[0,0,1],color:r.hideDk,bw:x("hips"),surf:y}],5,{rng:s,capStart:!1,uvScale:v})}}}let ut=E*(P?.36:.23);p.tube([{p:_e(c.hips,c.tailA,.3),rx:ut*1.34,rz:ut*1.38,color:r.hideDk,bw:x("hips"),surf:y},{p:c.tailA,rx:ut*1.06,rz:ut*1.1,color:L(r.hide,c.tailA[2]),bw:x("tailA"),surf:y},{p:c.tailB,rx:ut*(P?1:.86),rz:ut*(P?1.04:.88),color:L(r.hide,c.tailB[2]),bw:f("tailA",.4,"tailB",.6),surf:y},{p:c.tailC,rx:ut*.68,rz:ut*.7,color:r.hideDk,bw:f("tailB",.4,"tailC",.6),surf:y},{p:c.tailD,rx:ut*.15,rz:ut*.15,color:r.hideDk,bw:x("tailD"),surf:y}],7,{rng:s,capStart:!1,uvScale:v});let dt=z*(P?.86:.68),q=z*(P?1.06:.86);for(let nt of[-1,1]){let $=nt<0?"L":"R",I=P?1:.62;p.sphere(c["scap"+$][0]*(P?.94:1.16),c["scap"+$][1]-E*(P?.04:.22),c["scap"+$][2],z*.5*I,E*.5*I,E*.5*I,P?r.hide:r.hideDk,f("chest",.5,"scap"+$,.5),{sides:6,stacks:4,noise:.14,rng:s,surf:y}),p.sphere(c["femur"+$][0]*.9,c["femur"+$][1]-E*.16,c["femur"+$][2]-E*.06,z*.64*I,E*.6*I,E*.58*I,r.hide,f("hips",.55,"femur"+$,.45),{sides:6,stacks:4,noise:.14,rng:s,surf:y});let R=y;k(["scap"+$,"humer"+$,"radi"+$,"fpast"+$,"fpaw"+$],[dt,dt*.84,dt*.54,dt*.44,dt*.38],r.hide,r.hideDk,{pad:1.25,claws:3,clawLen:1.5,clawR:1.15,surf:R}),k(["femur"+$,"tibia"+$,"meta"+$,"rpast"+$,"rpaw"+$],[q,q*.72,q*.48,q*.4,q*.34],r.hide,r.hideDk,{pad:1.25,claws:3,clawLen:1.5,clawR:1.15,surf:R})}}else if(a==="hexa"){let P=o*.2,z=o*.155;p.use(y);let E=[c.tailC,c.tailB,c.tailA,c.hips,c.spineA,c.chest,c.neckA],U=(st,gt)=>_e(E[st],E[st+1],gt);p.tube([[[0,c.tailC[1]+z*.22,c.tailC[2]-z*1.24],.1,.12,"tailC",r.hideDk,_],[c.tailC,.66,.7,"tailC",r.hideDk,_],[U(0,.5),.34,.38,"tailC",r.hideDk,_],[c.tailB,.94,.98,"tailB",r.hideDk,_],[U(1,.5),.4,.44,"tailB",r.hideDk,_],[c.tailA,1.1,1.08,"tailA",r.hide,y],[c.hips,.36,.4,"hips",r.hide,y],[c.spineA,1.16,1.16,"spineA",r.hide,y],[c.chest,1.2,1.1,"chest",r.hide,y],[c.neckA,.52,.52,"neckA",r.hideDk,y]].map(([st,gt,it,H,_t,ut])=>({p:st,rx:P*gt,rz:z*it,color:L(_t,st[2],.11),bw:x(H),surf:ut})),8,{rng:s,uvScale:v});let G=P*.62,Y=z*.44;p.tube([{p:c.neckA,rx:P*.52,rz:z*.52,color:r.hideDk,bw:x("neckA"),surf:y},{p:_e(c.neckA,c.head,.45),rx:P*.38,rz:z*.36,color:r.hideDk,bw:f("neckA",.5,"head",.5),surf:y},{p:c.head,rx:G*1.95,rz:Y*1.42,color:r.hide,bw:x("head"),surf:y,sq:.55},{p:[0,c.head[1]-Y*.28,c.head[2]+Y*1.4],rx:G*1.34,rz:Y*.84,color:r.hideDk,bw:x("head"),surf:y,sq:.7},{p:[0,c.head[1]-Y*.66,c.head[2]+Y*2.5],rx:G*.34,rz:Y*.26,color:r.hideDk,bw:x("head"),surf:y,sq:.7}],6,{rng:s,uvScale:v});for(let st=0;st<3;st++){let gt=st/2,it=Y*(.3+gt*1.3),H=ct(G*1.95,G*1.34,St(it/(Y*1.4),0,1)),_t=Y*(.46-gt*.46+(st===1?.16:0));for(let ut of[-1,1]){let dt=ut*H*1.1,q=Y*.22*(1-gt*.52);p.sphere(c.head[0]+dt*.84,c.head[1]+_t,c.head[2]+it,q*2.3,q*2,q*2.4,r.maw,x("head"),{sides:5,stacks:3,noise:.18,rng:s,surf:_}),A(dt,_t,it,q*.58,q*.72,q*1.2)}}for(let st=0;st<7;st++){let gt=st/6,it=Lb([c.chest,c.spineA,c.hips,c.tailA,c.tailB,c.tailC],gt),H=x(gt<.36?"spineA":gt<.6?"hips":gt<.82?"tailA":"tailB"),_t=z*(1.05-gt*.55),ut=z*(.3+gt*.3);for(let[dt,q,nt]of[[0,.62,1],[-.62,.42,.62],[.62,.42,.62]])p.tube([{p:[dt*P,it[1]+z*q,it[2]+z*.1],rx:P*.26*nt,rz:z*.3*nt,color:r.hide,bw:H,surf:y},{p:[dt*P*1.9,it[1]+z*q+_t*nt,it[2]+z*.1-ut],rx:P*.012,rz:z*.012,color:r.hideDk,bw:H,surf:y}],6,{rng:s})}p.use("stone");for(let st of[-1,1])p.tube([{p:[st*G*.9,c.jaw[1]+Y*.5,c.jaw[2]-Y*.6],rx:G*.32,rz:G*.32,color:r.hideDk,bw:x("jaw"),surf:"stone"},{p:[st*G*1.58,c.jaw[1]+Y*.05,c.jaw[2]+Y*1.2],rx:G*.21,rz:G*.21,color:r.hideDk,bw:x("jaw"),surf:"stone"},{p:[st*G*.46,c.jaw[1]-Y*.34,c.jaw[2]+Y*2.9],rx:G*.025,rz:G*.025,color:S,bw:x("jaw"),surf:"stone"}],5,{rng:s});p.use(y);let tt=o*.074;for(let st=0;st<3;st++)for(let gt of[-1,1]){let it=st+(gt<0?"L":"R"),H=c["fem"+it];p.sphere(c["cox"+it][0],c["cox"+it][1],c["cox"+it][2],P*.24,z*.26,z*.26,_e(r.maw,r.hideDk,.4),x("cox"+it),{sides:5,stacks:3,noise:.2,rng:s,surf:y}),p.sphere(H[0],H[1],H[2],tt*1.1,tt*1,tt*1,_e(r.maw,r.hideDk,.62),x("fem"+it),{sides:5,stacks:3,noise:.22,rng:s,surf:y}),k(["cox"+it,"fem"+it,"tib"+it,"toe"+it],[tt*1.1,tt*.98,tt*.62,tt*.24],r.hide,r.hideDk,{pad:.55,claws:2,clawLen:2.6,clawR:.9,seg:8,foot:_}),p.use("stone"),p.tube([{p:[H[0]-gt*tt*.2,H[1]+tt*.3,H[2]-tt*.1],rx:tt*.42,rz:tt*.42,color:r.hideDk,bw:x("fem"+it),surf:"stone"},{p:[H[0]+gt*tt*1.35,H[1]+tt*.72,H[2]-tt*1.05],rx:tt*.03,rz:tt*.03,color:S,bw:x("fem"+it),surf:"stone"}],4,{rng:s}),p.use(y)}}else{let P=o*.115;p.use(y),p.tube([{p:[0,c.hips[1]-P*1.05,P*.02],rx:P*.66,rz:P*.5,color:r.hideDk,bw:x("hips"),surf:y},{p:c.hips,rx:P*.82,rz:P*.6,color:r.hide,bw:x("hips"),surf:y},{p:c.spineA,rx:P*.62,rz:P*.44,color:r.hide,bw:f("hips",.4,"spineA",.6),surf:y},{p:c.spineB,rx:P*.8,rz:P*.52,color:r.hide,bw:f("spineA",.4,"spineB",.6),surf:y},{p:c.chest,rx:P*1.14,rz:P*.68,color:r.hide,bw:x("chest"),surf:y},{p:[0,c.chest[1]+P*.54,c.chest[2]-P*.12],rx:P*.92,rz:P*.56,color:r.hideDk,bw:x("chest"),surf:y},{p:[0,c.chest[1]+P*.78,c.chest[2]-P*.2],rx:P*.2,rz:P*.22,color:r.hideDk,bw:x("chest"),surf:y}],10,{rng:s,uvScale:v});let z=[[c.hips[1],.82,.6],[c.spineA[1],.62,.44],[c.spineB[1],.8,.52],[c.chest[1],1.14,.68],[c.chest[1]+P*.54,.92,.56]],E=dt=>{for(let nt=0;nt<z.length-1;nt++){let[$,I,R]=z[nt],[j,ot,rt]=z[nt+1];if((dt-$)*(dt-j)<=0){let pt=j===$?0:(dt-$)/(j-$);return[P*ct(I,ot,pt),P*ct(R,rt,pt)]}}let q=dt<z[0][0]?z[0]:z[z.length-1];return[P*q[1],P*q[2]]};for(let dt=0;dt<6;dt++){let q=dt/5,nt=ct(c.chest[1]+P*.06,c.spineA[1]+P*.16,q),$=P*(.085-q*.02),[I,R]=E(nt),j=(ot,rt)=>[Math.sin(ot)*I*.8,nt-P*rt,Math.cos(ot)*R*.8*-1];for(let ot of[-1,1])p.tube([{p:j(ot*.16,-.02),rx:$*.42,rz:$*.42,color:b(r.hideDk,.72),bw:x("chest"),surf:y},{p:j(ot*.72,.08),rx:$,rz:$*.85,color:b(r.hideDk,.8),bw:x("chest"),surf:y},{p:j(ot*1.42,.26),rx:$*.95,rz:$*.8,color:b(r.hideDk,.86),bw:f("chest",.6,"spineB",.4),surf:y},{p:j(ot*2.2,.46),rx:$*.7,rz:$*.6,color:b(r.hideDk,.8),bw:f("chest",.6,"spineB",.4),surf:y},{p:j(ot*2.86,.58),rx:$*.3,rz:$*.28,color:b(r.hideDk,.7),bw:f("chest",.5,"spineB",.5),surf:y}],4,{rng:s,capStart:!1,capEnd:!1})}let U=c.scapL,G=c.scapR,Y=[[1.06,-.46,.06,.14,.2],[.98,-.2,-.02,.28,.36],[.8,0,-.16,.34,.44],[.44,.14,-.26,.38,.48]];p.tube([...Y.map(([dt,q,nt,$,I])=>({p:[U[0]*dt,U[1]+P*q,U[2]+P*nt],rx:P*$,rz:P*I,color:r.hideDk,bw:f("chest",.45,"scapL",.55),surf:y})),{p:[0,c.chest[1]+P*.22,c.chest[2]-P*.28],rx:P*.4,rz:P*.5,color:b(r.hideDk,.88),bw:x("chest"),surf:y},...Y.slice().reverse().map(([dt,q,nt,$,I])=>({p:[G[0]*dt,G[1]+P*q,G[2]+P*nt],rx:P*$,rz:P*I,color:r.hideDk,bw:f("chest",.45,"scapR",.55),surf:y}))],8,{rng:s,uvScale:.95});for(let dt of[-1,1]){let q=dt<0?"L":"R";p.sphere(c["scap"+q][0]*.98,c["scap"+q][1]-P*.14,c["scap"+q][2]+P*.06,P*.4,P*.46,P*.44,r.hide,f("chest",.4,"scap"+q,.6),{sides:6,stacks:4,noise:.24,rng:s,surf:y})}p.tube([{p:[0,c.chest[1]+P*.16,c.chest[2]-P*.1],rx:P*.74,rz:P*.6,color:r.hideDk,bw:x("chest"),surf:y},{p:_e(c.chest,c.neckA,.7),rx:P*.58,rz:P*.52,color:r.hideDk,bw:f("chest",.6,"neckA",.4),surf:_},{p:c.neckA,rx:P*.52,rz:P*.48,color:r.hideDk,bw:x("neckA"),surf:_},{p:c.neckB,rx:P*.44,rz:P*.42,color:r.hideDk,bw:f("neckA",.4,"neckB",.6),surf:_},{p:c.head,rx:P*.36,rz:P*.35,color:r.hide,bw:x("head"),surf:y}],8,{rng:s,capEnd:!1,uvScale:v});let tt=P*1.16,st=P*.48,gt=P*.58;p.sphere(0,c.head[1],c.head[2],st,gt,tt,_e(r.hideDk,r.hide,.3),x("head"),{sides:8,stacks:6,noise:.11,rng:s,surf:"stone"});let it=dt=>{let q=St(dt/gt,-.96,.96);return tt*Math.sqrt(1-q*q)},H=dt=>c.head[2]+it(dt),_t=P*.09,ut=(dt,q,nt)=>({p:[0,c.head[1]+dt,H(dt)],rx:_t*q,rz:_t*q*.8,up:[0,0,1],color:r.maw,bw:nt,surf:"stone"});p.tube([ut(P*.34,.62,x("head")),ut(P*.04,1,x("head")),ut(-P*.26,.9,x("head")),ut(-P*.52,.5,f("head",.4,"jaw",.6))],5,{rng:s,capStart:!1,capEnd:!1});for(let dt of[-1,1])p.tube([{p:[dt*P*.14,c.head[1]+P*.44,H(P*.44)-_t*.4],rx:P*.085,rz:P*.075,up:[0,0,1],color:_e(r.hideDk,r.hide,.5),bw:x("head"),surf:"stone"},{p:[dt*P*.27,c.head[1]+P*.14,H(P*.14)+_t*1.5],rx:P*.105,rz:P*.09,up:[0,0,1],color:_e(r.hideDk,r.hide,.62),bw:x("head"),surf:"stone"},{p:[dt*P*.34,c.head[1]-P*.22,H(-P*.22)+_t*1.1],rx:P*.075,rz:P*.065,up:[0,0,1],color:_e(r.hideDk,r.hide,.44),bw:x("head"),surf:"stone"},{p:[dt*P*.3,c.head[1]-P*.52,H(-P*.52)-_t*.2],rx:P*.03,rz:P*.028,up:[0,0,1],color:r.hideDk,bw:f("head",.5,"jaw",.5),surf:"stone"}],5,{rng:s,capStart:!1});N(3,[0,c.head[1]-P*.3,H(-P*.3)+_t*.3],[0,c.jaw[1]-P*.2,H(-P*.56)+_t*.2],P*.11,"head",_t*1.4),C.push([0,P*.02,it(P*.02)+_t*.45,P*.03,P*.175,P*.03]),C.push([0,-P*.4,it(-P*.4)+_t*.4,P*.022,P*.06,P*.022]);for(let dt of[-1,1])D([dt*1,.34,.34],[st,gt,tt],P*.085,{shape:[.42,1.05,.5],socket:1.7,lid:.7,surf:"stone"});p.use("stone");for(let dt=0;dt<3;dt++){let q=dt-1,nt=Math.abs(q),$=P*(1.55-nt*.42);p.tube([{p:[q*P*.24,c.head[1]+P*(.4-nt*.1),c.head[2]-P*.44],rx:P*.15,rz:P*.15,color:r.hideDk,bw:x("head"),surf:"stone"},{p:[q*P*.4,c.head[1]+P*(.54-nt*.14),c.head[2]-P*.44-$*.58],rx:P*.07,rz:P*.07,color:r.hideDk,bw:x("head"),surf:"stone"},{p:[q*P*.5,c.head[1]+P*(.44-nt*.18),c.head[2]-P*.44-$],rx:P*.013,rz:P*.013,color:r.bone,bw:x("head"),surf:"stone"}],5,{rng:s})}p.use(y);for(let dt of[-1,1]){let q=dt<0?"L":"R",nt=c["claw"+q];p.sphere((c["scap"+q][0]+c["humer"+q][0])*.5,c["humer"+q][1]+P*.04,(c["scap"+q][2]+c["humer"+q][2])*.5,P*.52,P*.54,P*.5,_e(r.hide,r.hideDk,.3),f("scap"+q,.5,"humer"+q,.5),{sides:6,stacks:4,noise:.2,rng:s,surf:y}),k(["humer"+q,"radi"+q,"carp"+q,"claw"+q],[P*.44,P*.3,P*.21,P*.18],r.hide,r.hideDk,{pad:0}),p.use("stone");for(let $=-1;$<=1;$++)p.tube([{p:[nt[0]+$*P*.12,nt[1]+P*.04,nt[2]+P*.04],rx:P*.095,rz:P*.095,color:r.hide,bw:x("claw"+q),surf:"stone"},{p:[nt[0]+$*P*.26,nt[1]-P*.24,nt[2]+P*.32],rx:P*.062,rz:P*.062,color:r.hideDk,bw:x("claw"+q),surf:"stone"},{p:[nt[0]+$*P*.34,nt[1]-P*.4,nt[2]+P*.66],rx:P*.014,rz:P*.014,color:r.bone,bw:x("claw"+q),surf:"stone"}],4,{rng:s});p.use(y),p.sphere(c["femur"+q][0],c["femur"+q][1]-P*.1,c["femur"+q][2],P*.6,P*.56,P*.56,_e(r.hide,r.hideDk,.3),f("hips",.5,"femur"+q,.5),{sides:6,stacks:4,noise:.2,rng:s,surf:y}),k(["femur"+q,"tibia"+q,"meta"+q,"foot"+q],[P*.54,P*.3,P*.2,P*.17],r.hide,r.hideDk,{pad:1.25,claws:3,clawLen:1.5,clawR:1.6})}}let V=p.geometry(),O=new Qr(V,$e());O.castShadow=!0,O.receiveShadow=!0,O.frustumCulled=!1;let K=new to(m);O.add(d.root),O.bind(K);let F=C.slice();if(!F.length){let P=o*.115,z=P*.072;for(let E=0;E<3;E++)F.push([0,P*(.3-E*.34),P*.62,z*(1-E*.16)])}let Z=Wb(F,n.eyeColor);d.head.add(Z);let Q=new Ae;return Q.add(O),Q.userData.forge={spec:n,bones:d,joints:c,skeleton:K,mesh:O,eyes:Z,height:o,topo:a,kind:n.kind},Q}var jp={attack:{dur:.72,hold:0},hit:{dur:.42,hold:0},die:{dur:1.2,hold:1}},qc=class{constructor(t,e=0){let n=t.userData.forge;this.g=t,this.bones=n.bones,this.h=n.height,this.spec=n.spec,this.topo=n.topo,this.quad=n.topo==="quad",this.hexa=n.topo==="hexa",this.kind=n.kind,this.t=We(String(e)+"t")()*30,this.phase=We(String(e)+"p")()*Math.PI*2,this.speed=0,this.vel=0,this.action=null,this.actionU=0,this._w=new W,this._prevW=null,this.strideLocal=this.h*(this.hexa?.62:this.quad?1.05:1.45),this.tail=[0,0,0,0],this.tailV=[0,0,0,0],this.tailAmp=this.hexa?.35:1,this.limbRoots=this.hexa?[0,1,2].flatMap(s=>["cox"+s+"L","cox"+s+"R"]):["humerL","humerR","femurL","femurR"],this.lastYaw=t.rotation.y,this.lookTarget=null,this.lookYaw=0,this.lookPitch=0,this._v=new W}trigger(t){jp[t]&&this.action!=="die"&&(this.action=t,this.actionU=0)}release(t){this.action===t&&(this.action=null,this.actionU=0)}lookAt(t){this.lookTarget=t}get dead(){return this.action==="die"&&this.actionU>=1}update(t,e=0){t=Math.min(t,.05),this.t+=t,this.g.getWorldPosition(this._w);let n=0;this._prevW?n=Math.hypot(this._w.x-this._prevW.x,this._w.z-this._prevW.z)/Math.max(t,1e-4):this._prevW=new W,this._prevW.copy(this._w),n<60&&(this.vel+=(n-this.vel)*Math.min(1,t*10));let s=this.vel>.06,r=Math.max(e,s?St(this.vel/1.7,0,2):0);this.speed+=(r-this.speed)*Math.min(1,t*9);let o=this.speed,a=(()=>{this.g.updateWorldMatrix(!0,!1);let f=this.g.matrixWorld.elements;return Math.hypot(f[0],f[1],f[2])||1})(),l=s?St(Math.PI*2*this.vel/(this.strideLocal*a),0,20):ct(0,ct(5.2,8.4,St(o-1,0,1)),St(o,0,1));this.phase+=l*t;let h=this.phase,c=St(o,0,2)*.5,u=Math.sin(this.t*1.7)*.012,d=this.bones,m=(f,p,y,_)=>{let v=d[f];v&&v.rotation.set(p||0,y||0,_||0)};if(this.quad){let f=Math.sin(h),p=Math.sin(h+Math.PI),y=b=>b*c,_=b=>Math.max(0,b)*c,v=this.kind==="carrion";m("hips",.02+Math.sin(h*2)*c*.05,Math.sin(h)*c*.04,0),m("spineA",-Math.sin(h*2)*c*.06+u,Math.sin(h)*c*.05,0),m("spineB",Math.sin(h*2)*c*.05+u,-Math.sin(h)*c*.05,0),m("chest",-Math.sin(h*2)*c*.04,0,0),m("neckA",(v?.2:.1)-c*.12+(v?Math.sin(h)*c*.2:0),Math.sin(h)*c*.03,0),m("neckB",(v?.14:.06)-c*.06-(v?Math.sin(h)*c*.14:0),0,0),m("head",(v?-.26:-.12)+c*.1+Math.sin(h*2)*c*.03+Math.sin(this.t*.55)*.04,Math.sin(this.t*(v?.7:.33))*(v?.2:.1),0),m("jaw",.04+Math.max(0,Math.sin(this.t*.7))*.12*(1-c),0,0);for(let b of[-1,1]){let w=b<0?"L":"R",S=b<0?f:p,T=b<0?p:f;m("scap"+w,y(S*.22),0,0),m("humer"+w,y(S*.62)-c*.06,0,0),m("radi"+w,-_(-S)*.85-c*.18,0,0),m("fpast"+w,_(S)*.55+c*.12,0,0),m("fpaw"+w,-c*.1,0,0),m("femur"+w,y(T*.58)-c*.04,0,0),m("tibia"+w,-_(T)*.7-c*.3,0,0),m("meta"+w,_(-T)*.72+c*.34,0,0),m("rpast"+w,-c*.18,0,0),m("rpaw"+w,0,0,0)}d.root.position.y=Math.abs(Math.sin(h))*c*.035*this.h}else if(this.hexa){m("hips",.02+Math.sin(h*2)*c*.03+u,0,0),m("spineA",-Math.sin(h*2)*c*.04+u,Math.sin(h)*c*.04,0),m("chest",Math.sin(h*2)*c*.03,-Math.sin(h)*c*.05,0),m("neckA",.06,Math.sin(this.t*.5)*.1,0),m("head",-.06+Math.sin(this.t*1.1)*.03,Math.sin(this.t*.42)*.14,0),m("jaw",Math.max(0,Math.sin(this.t*1.4))*.16,0,0);for(let f=0;f<3;f++)for(let p of[-1,1]){let y=f+(p<0?"L":"R"),_=(f+(p<0?0:1))%2?Math.PI:0,v=Math.sin(h+_),b=Math.max(0,Math.sin(h+_));m("cox"+y,0,v*c*.42,0),m("fem"+y,0,0,-p*(b*c*.5-c*.1)),m("tib"+y,0,0,p*b*c*.36),m("toe"+y,0,0,-p*c*.1)}d.root.position.y=Math.abs(Math.sin(h*2))*c*.022*this.h}else{let f=Math.sin(h),p=Math.sin(h+Math.PI);m("hips",.06+Math.sin(h*2)*c*.05,Math.sin(h)*c*.1,0),m("spineA",.1+u,-Math.sin(h)*c*.06,0),m("spineB",.11+u*1.5,-Math.sin(h)*c*.08,0),m("chest",.1,Math.sin(h)*c*.05,0),m("neckA",-.1,0,Math.sin(this.t*.6)*.05),m("neckB",-.06,Math.sin(this.t*.4)*.1,0),m("head",.12+Math.sin(this.t*.9)*.06,Math.sin(this.t*.33)*.2,0),m("jaw",.06+Math.max(0,Math.sin(this.t*.55))*.34,0,0);for(let y of[-1,1]){let _=y<0?"L":"R",v=y<0?f:p;m("scap"+_,0,0,y*.06),m("humer"+_,-v*c*.42-.1+Math.sin(this.t*.7+y)*.04,0,y*.13),m("radi"+_,-.26-Math.abs(v)*c*.26,0,0),m("carp"+_,.16,0,0),m("claw"+_,.1+Math.sin(this.t*1.3+y*2)*.06,0,0),m("femur"+_,v*c*1.05-c*.1,0,0),m("tibia"+_,Math.max(0,v)*c*1.3+c*.3,0,0),m("meta"+_,-Math.max(0,v)*c*.9-c*.2,0,0),m("foot"+_,-c*.12,0,0)}d.root.position.y=Math.abs(Math.sin(h))*c*.045*this.h}if(this.action){let f=jp[this.action];this.actionU=St(this.actionU+t/f.dur,0,1);let p=this.actionU,y=f.hold?Re(St(p*3,0,1)):Re(St(Math.min(p*6,(1-p)*6,1),0,1)),_=(v,b,w,S)=>{let T=d[v];T&&(T.rotation.x+=(b||0)*y,T.rotation.y+=(w||0)*y,T.rotation.z+=(S||0)*y)};if(this.action==="attack"){let v=Math.sin(St(p,0,1)*Math.PI);_("neckA",-.55*v),_("neckB",-.35*v),_("head",.45*v),_("jaw",1.05*v),_("chest",-.3*v),_("spineB",-.22*v),_("hips",.18*v),d.root.position.z=v*.24*this.h}else if(this.action==="hit"){let v=Math.sin(St(p,0,1)*Math.PI);_("chest",.34*v),_("neckA",.42*v),_("head",.3*v),_("spineA",.24*v),_("hips",-.18*v)}else{let v=Re(p);_("hips",-.7*v,0,.9*v),_("spineA",-.4*v,0,.5*v),_("chest",-.3*v,0,.4*v),_("neckA",.5*v),_("head",.6*v);for(let b of this.limbRoots)_(b,.8*v,0,this.hexa?.5*v:0);d.root.position.y-=v*this.h*(this.quad?.28:this.hexa?.16:.42)}!f.hold&&this.actionU>=1&&(this.action=null,d.root.position.z=0)}else d.root.position.z=0;if(this.lookTarget&&!this.dead){let f=d.head;f.updateWorldMatrix(!0,!1);let p=this._v.setFromMatrixPosition(f.matrixWorld),y=this.lookTarget.x-p.x,_=this.lookTarget.y-p.y,v=this.lookTarget.z-p.z,b=Math.atan2(y,v)-this.g.rotation.y;for(;b>Math.PI;)b-=Math.PI*2;for(;b<-Math.PI;)b+=Math.PI*2;let w=-Math.atan2(_,Math.hypot(y,v));this.lookYaw+=(St(b,-1.1,1.1)-this.lookYaw)*Math.min(1,t*5),this.lookPitch+=(St(w,-.5,.5)-this.lookPitch)*Math.min(1,t*5),d.head.rotation.y+=this.lookYaw*.6,d.head.rotation.x+=this.lookPitch*.66,d.neckB&&(d.neckB.rotation.y+=this.lookYaw*.3,d.neckB.rotation.x+=this.lookPitch*.26),d.neckA&&(d.neckA.rotation.y+=this.lookYaw*.2,d.neckA.rotation.x+=this.lookPitch*.18)}else if(this.lookYaw||this.lookPitch){let f=1-Math.min(1,t*4);this.lookYaw*=f,this.lookPitch*=f,d.head.rotation.y+=this.lookYaw*.6,d.head.rotation.x+=this.lookPitch*.66}let g=this.g.rotation.y,x=g-this.lastYaw;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;this.lastYaw=g;for(let f=0;f<4;f++){let p=40-f*6,y=2*Math.sqrt(p)*.5,_=(Math.sin(this.t*(1.4+f*.2)+f*.8)*(.05+this.speed*.06)-this.speed*.05)*this.tailAmp;this.tailV[f]+=(-(this.tail[f]-_)*p-this.tailV[f]*y)*t,this.tail[f]+=this.tailV[f]*t;let v=this.bones["tail"+"ABCD"[f]];v&&(v.rotation.x=this.tail[f],v.rotation.y=St(-x*6,-.4,.4)*(.3+f*.2)*this.tailAmp)}}};var O0=[0,0,0];function F0(i,t,e){if(!(e<=0))for(let n in t){let s=t[n],r=i[n]||(i[n]=[0,0,0]);r[0]+=s[0]*e,r[1]+=s[1]*e,r[2]+=s[2]*e}}function qb(i,t,e){let n=Math.sin,s=Math.cos,r=n(i),o=n(i+Math.PI),a=h=>Math.max(0,-h),l=.06+t*.2;return{root:[0,0,0],hips:[t*.05,n(i)*t*.16,s(i*2)*t*.045],spine:[l*.35,-n(i)*t*.09,0],chest:[l*.45,-n(i)*t*.13,0],neck:[-l*.5,0,0],head:[-l*.35+n(i*2)*t*.03,n(i)*t*.05,0],thighL:[r*t*.92-t*.1,0,0],thighR:[o*t*.92-t*.1,0,0],shinL:[-a(r*1.15-.25)*t*1.35,0,0],shinR:[-a(o*1.15-.25)*t*1.35,0,0],footL:[St(-r*t*.45+t*.18,-.55,.6),0,0],footR:[St(-o*t*.45+t*.18,-.55,.6),0,0],clavL:[0,0,-t*.06],clavR:[0,0,t*.06],armL:[o*t*.68-l*.5,0,t*.1],armR:[r*t*.68-l*.5,0,-t*.1],foreL:[-Math.abs(o)*t*.42-t*.22,0,0],foreR:[-Math.abs(r)*t*.42-t*.22,0,0]}}function Xb(i,t,e){let n=Math.sin(i*1.35+t),s=Math.sin(i*.42+t*1.7),r=Math.sin(i*.23+t*.6);return{hips:[.012+n*.006,s*.045,s*.03],spine:[.02+n*.014,-s*.02,-s*.014],chest:[.028+n*.024,-s*.026,0],neck:[-.03-n*.012,r*.1,0],head:[-.02+r*.05,r*.16,s*.02],clavL:[0,0,-.05-n*.02],clavR:[0,0,.05+n*.02],armL:[-.05+n*.02,0,.1*e+s*.02],armR:[-.05+n*.02,0,-.1*e-s*.02],foreL:[-.26-n*.03,0,.05],foreR:[-.26-n*.03,0,-.05],thighL:[.02,0,s*.02],thighR:[.02,0,s*.02],shinL:[-.05,0,0],shinR:[-.05,0,0]}}var Yb={smooth:Re,in:i=>i*i,out:i=>i*(2-i),lin:i=>i},Si={attack:{dur:.7,hold:0,contact:.3,keys:[[0,{}],[.14,{chest:[-.2,.6,-.06],spine:[-.12,.34,0],neck:[.06,-.16,0],head:[.04,-.26,0],clavR:[0,-.18,.24],armR:[-2.05,.3,-.5],foreR:[-1.25,0,0],clavL:[0,.1,-.1],armL:[-.34,0,.36],foreL:[-.82,0,0],hips:[-.05,.26,0],thighR:[-.26,0,-.05],shinR:[-.24,0,0],thighL:[.16,0,.06],shinL:[-.18,0,0],footR:[.18,0,0]},"out"],[.3,{chest:[.24,-.62,.04],spine:[.2,-.4,0],neck:[-.06,.18,0],head:[.12,.1,0],clavR:[0,.2,-.2],armR:[.28,-.34,.34],foreR:[-.34,0,0],clavL:[0,-.06,.08],armL:[-.62,0,.5],foreL:[-1,0,0],hips:[.08,-.3,0],thighL:[.5,0,.06],shinL:[-.62,0,0],thighR:[-.34,0,-.06],shinR:[-.1,0,0],footL:[.2,0,0]},"in"],[.42,{chest:[.42,-.86,.1],spine:[.3,-.54,.06],neck:[-.1,.24,0],head:[.22,.16,0],clavR:[0,.26,-.1],armR:[.86,-.24,.52],foreR:[-.2,0,0],armL:[-.48,0,.62],foreL:[-1.1,0,0],hips:[.14,-.4,.04],thighL:[.62,0,.1],shinL:[-.78,0,0],thighR:[-.44,0,-.08]},"out"],[.62,{chest:[.1,-.3,.02],spine:[.06,-.16,0],head:[.06,.02,0],clavR:[0,.06,.04],armR:[-.28,-.06,.1],foreR:[-.92,0,0],armL:[-.3,0,.34],foreL:[-.72,0,0],hips:[.04,-.14,0],thighL:[.28,0,.04],shinL:[-.34,0,0],thighR:[-.14,0,0]},"lin"],[.8,{chest:[-.07,.15,0],spine:[-.04,.09,0],head:[-.03,-.07,0],armR:[-.46,.06,-.1],foreR:[-.6,0,0],armL:[-.22,0,.2],foreL:[-.44,0,0],hips:[.02,.09,0],thighR:[.1,0,0],shinR:[-.14,0,0]},"out"],[1,{}]]},attack_heavy:{dur:.98,hold:0,contact:.44,keys:[[0,{}],[.2,{chest:[-.24,.14,0],spine:[-.15,.09,0],neck:[.14,0,0],head:[-.16,.06,0],clavR:[0,-.12,.28],clavL:[0,.12,-.28],armR:[-2.35,.14,-.3],foreR:[-1.15,0,0],armL:[-2.15,-.14,.34],foreL:[-1.3,0,0],hips:[-.06,.09,0],thighR:[-.22,0,-.06],shinR:[-.3,0,0],footR:[.14,0,0],thighL:[.16,0,.06],shinL:[-.22,0,0]},"out"],[.44,{chest:[.3,-.16,0],spine:[.24,-.1,0],neck:[-.14,0,0],head:[.2,-.04,0],clavR:[0,.1,-.14],clavL:[0,-.1,.14],armR:[.34,-.16,.26],foreR:[-.3,0,0],armL:[.24,.16,-.22],foreL:[-.4,0,0],hips:[.1,-.1,0],thighL:[.4,0,.07],shinL:[-.4,0,0],footL:[.06,0,0],thighR:[-.34,0,-.07],shinR:[-.16,0,0],footR:[.22,0,0]},"in"],[.56,{chest:[.51,-.12,.05],spine:[.37,-.08,.04],neck:[-.22,0,0],head:[.34,-.06,0],clavR:[0,.12,-.1],clavL:[0,-.12,.1],armR:[1,-.12,.34],foreR:[-.18,0,0],armL:[.86,.12,-.28],foreL:[-.26,0,0],hips:[.17,-.08,0],thighL:[.46,0,.09],shinL:[-.48,0,0],footL:[.1,0,0],thighR:[-.4,0,-.08],shinR:[-.12,0,0],footR:[.26,0,0]},"out"],[.74,{chest:[.13,.1,-.06],spine:[.08,.06,-.04],neck:[-.06,0,0],head:[.16,.08,0],armR:[-.16,0,.18],foreR:[-1.05,0,0],armL:[-.22,0,-.16],foreL:[-1.15,0,0],hips:[.05,.06,-.04],thighL:[.3,0,.06],shinL:[-.34,0,0],thighR:[-.2,0,0],shinR:[-.1,0,0]},"lin"],[.9,{chest:[-.09,.2,-.1],spine:[-.05,.12,-.06],head:[-.06,.1,0],clavR:[0,0,.14],armR:[-.58,.08,-.14],foreR:[-.78,0,0],armL:[-.36,0,.24],foreL:[-.6,0,0],hips:[.02,.12,-.05],thighL:[.12,0,0],thighR:[-.06,0,0],shinR:[-.1,0,0]},"out"],[1,{}]]},attack_thrust:{dur:.62,hold:0,contact:.26,keys:[[0,{}],[.12,{chest:[-.1,.3,0],spine:[-.06,.18,0],head:[.02,-.14,0],clavR:[0,-.14,.1],armR:[-.8,.2,-.16],foreR:[-1.7,0,0],armL:[-.25,0,.26],foreL:[-.7,0,0],hips:[-.06,.16,0],thighR:[-.2,0,0],shinR:[-.34,0,0],footR:[.06,0,0],thighL:[.14,0,0],shinL:[-.2,0,0]},"out"],[.26,{chest:[.24,-.24,0],spine:[.2,-.16,0],neck:[-.12,0,0],head:[.16,.06,0],clavR:[0,.22,-.1],armR:[-1.8,-.18,.1],foreR:[0,0,0],armL:[-.2,0,-.42],foreL:[-.3,0,0],hips:[.12,-.2,0],thighL:[.52,0,.08],shinL:[-.5,0,0],footL:[.06,0,0],thighR:[-.3,0,-.06],shinR:[-.14,0,0],footR:[.1,0,0]},"in"],[.36,{chest:[.28,-.3,0],spine:[.22,-.2,0],neck:[-.14,0,0],head:[.2,.08,0],clavR:[0,.26,-.12],armR:[-1.99,-.2,.12],foreR:[.04,0,0],armL:[-.16,0,-.5],foreL:[-.24,0,0],hips:[.14,-.24,0],thighL:[.58,0,.08],shinL:[-.52,0,0],footL:[.08,0,0],thighR:[-.34,0,-.06],shinR:[-.16,0,0],footR:[.14,0,0]},"out"],[.56,{chest:[.06,-.06,0],spine:[.04,-.04,0],head:[.04,0,0],armR:[-1.1,-.06,.04],foreR:[-1,0,0],armL:[-.26,0,.16],foreL:[-.56,0,0],hips:[.04,-.06,0],thighL:[.34,0,.04],shinL:[-.26,0,0],thighR:[-.16,0,0]},"lin"],[.8,{chest:[-.05,.12,0],spine:[-.03,.07,0],head:[-.03,-.05,0],armR:[-.6,.05,-.08],foreR:[-.7,0,0],armL:[-.2,0,.18],foreL:[-.42,0,0],hips:[.02,.07,0],thighR:[.09,0,0]},"out"],[1,{}]]},hit:{dur:.46,hold:0,contact:.06,keys:[[0,{}],[.1,{chest:[-.58,.12,0],spine:[-.34,.07,0],neck:[-.34,0,0],head:[-.4,.14,0],clavL:[0,0,.16],clavR:[0,0,-.14],armL:[-.6,0,.62],armR:[-.54,0,-.54],foreL:[-.9,0,0],foreR:[-.86,0,0],hips:[-.2,0,0],thighL:[.26,0,.05],thighR:[.12,0,0],shinL:[-.36,0,0]},"in"],[.22,{chest:[.26,-.1,-.1],spine:[.18,-.06,-.06],neck:[.2,0,0],head:[.3,-.08,0],clavL:[0,.08,.06],armL:[-.34,0,.3],armR:[-.26,0,-.22],foreL:[-1.05,0,0],foreR:[-.6,0,0],hips:[.16,-.05,-.05],thighL:[.4,0,.06],shinL:[-.52,0,0],thighR:[.06,0,0]},"out"],[.4,{chest:[-.14,.06,-.06],spine:[-.08,.04,-.04],neck:[-.06,0,0],head:[-.1,.06,0],armL:[-.26,0,.34],armR:[-.12,0,-.1],foreL:[-.62,0,0],foreR:[-.34,0,0],hips:[-.06,.04,-.03],thighL:[.22,0,.04],shinL:[-.28,0,0]},"lin"],[.66,{chest:[.08,-.04,.04],spine:[.05,0,.02],head:[.06,-.04,0],armL:[-.16,0,.14],armR:[-.22,0,-.18],foreL:[-.34,0,0],foreR:[-.44,0,0],hips:[.04,0,.03],thighR:[.12,0,0],shinR:[-.16,0,0]},"out"],[1,{}]]},hit_hard:{dur:.66,hold:0,contact:.05,keys:[[0,{}],[.09,{chest:[-.8,.18,.06],spine:[-.48,.1,0],neck:[-.46,0,0],head:[-.56,.2,0],clavL:[0,0,.22],clavR:[0,0,-.2],armL:[-.86,0,.8],armR:[-.78,0,-.7],foreL:[-1,0,0],foreR:[-.94,0,0],hips:[-.3,0,.05],thighL:[.34,0,.06],thighR:[.18,0,0],shinL:[-.44,0,0]},"in"],[.22,{chest:[-.34,.3,.12],spine:[-.2,.18,.07],neck:[-.1,0,0],head:[-.22,.28,0],armL:[-.66,0,.66],armR:[-.44,0,-.42],foreL:[-.8,0,0],foreR:[-.7,0,0],hips:[-.14,.22,.08],thighR:[-.62,0,-.1],shinR:[-.3,0,0],thighL:[.3,0,.08],shinL:[-.24,0,0],footR:[.34,0,0]},"out"],[.38,{chest:[.2,.2,.06],spine:[.14,.12,.04],head:[.14,.16,0],clavL:[0,0,.12],armL:[-.5,0,.72],armR:[-.4,0,-.62],foreL:[-.52,0,0],foreR:[-.46,0,0],hips:[.16,.14,.04],thighR:[-.2,0,-.06],thighL:[.44,0,.06],shinL:[-.36,0,0]},"out"],[.58,{chest:[.48,.1,-.05],spine:[.34,.06,-.03],neck:[-.14,0,0],head:[.26,.06,0],armL:[-.9,.24,.34],foreL:[-1.35,0,0],armR:[-.3,0,-.24],foreR:[-.56,0,0],hips:[.24,.06,-.03],thighL:[.3,0,.04],shinL:[-.3,0,0]},"lin"],[.8,{chest:[.14,-.06,0],spine:[.1,-.04,0],head:[-.1,-.05,0],armL:[-.52,.12,.26],foreL:[-.86,0,0],armR:[-.22,0,-.18],foreR:[-.4,0,0],hips:[.08,-.04,0],thighR:[.1,0,0]},"out"],[1,{}]]},block:{dur:.42,hold:0,contact:.05,resume:"guard",keys:[[0,{chest:[.16,.34,0],spine:[.12,.2,0],head:[-.05,-.22,0],clavL:[0,-.1,.16],armL:[-1.1,.3,.55],foreL:[-1.45,0,0],armR:[-.72,-.2,-.3],foreR:[-1.3,0,0],hips:[.05,.22,0],thighL:[.2,0,.08],thighR:[-.14,0,-.06],shinL:[-.34,0,0],shinR:[-.26,0,0]}],[.11,{chest:[-.22,.44,0],spine:[-.14,.26,0],neck:[-.16,0,0],head:[-.26,-.16,0],clavL:[0,-.02,.3],armL:[-1.46,.44,.34],foreL:[-1.9,0,0],armR:[-1,-.26,-.2],foreR:[-1.7,0,0],hips:[-.14,.3,0],thighL:[.1,0,.1],thighR:[-.4,0,-.08],shinL:[-.2,0,0],shinR:[-.44,0,0],footR:[.28,0,0]},"in"],[.26,{chest:[.34,.24,0],spine:[.25,.15,0],head:[.06,-.28,0],clavL:[0,-.18,.08],armL:[-.86,.2,.72],foreL:[-1.14,0,0],armR:[-.54,-.15,-.38],foreR:[-1.02,0,0],hips:[.18,.15,0],thighL:[.32,0,.06],thighR:[-.02,0,-.04],shinL:[-.44,0,0],shinR:[-.14,0,0]},"out"],[.44,{chest:[.02,.4,0],spine:[.02,.24,0],head:[-.14,-.16,0],clavL:[0,-.04,.22],armL:[-1.3,.38,.42],foreL:[-1.66,0,0],armR:[-.88,-.24,-.22],foreR:[-1.5,0,0],hips:[-.04,.28,0],thighL:[.12,0,.09],thighR:[-.24,0,-.07],shinL:[-.26,0,0],shinR:[-.36,0,0]},"lin"],[.7,{chest:[.24,.31,0],spine:[.18,.19,0],head:[.01,-.25,0],clavL:[0,-.13,.14],armL:[-.99,.26,.62],foreL:[-1.33,0,0],armR:[-.64,-.17,-.34],foreR:[-1.2,0,0],hips:[.1,.19,0],thighL:[.25,0,.07],thighR:[-.09,0,-.05],shinL:[-.39,0,0],shinR:[-.2,0,0]},"out"],[1,{chest:[.16,.34,0],spine:[.12,.2,0],head:[-.05,-.22,0],clavL:[0,-.1,.16],armL:[-1.1,.3,.55],foreL:[-1.45,0,0],armR:[-.72,-.2,-.3],foreR:[-1.3,0,0],hips:[.05,.22,0],thighL:[.2,0,.08],thighR:[-.14,0,-.06],shinL:[-.34,0,0],shinR:[-.26,0,0]},"out"]]},die:{dur:1.3,hold:1,contact:.62,keys:[[0,{}],[.16,{chest:[-.62,.12,0],neck:[-.46,0,0],head:[-.42,0,0],hips:[-.26,0,0],armL:[-.72,0,.62],armR:[-.66,0,-.56],thighL:[.32,0,0],shinL:[-.46,0,0]},"in"],[.38,{chest:[.1,.18,.06],spine:[.12,.09,.04],neck:[-.1,0,0],head:[-.05,.06,0],hips:[.14,.09,0],thighL:[.7,0,.08],thighR:[.5,0,-.06],shinL:[-.8,0,0],shinR:[-.62,0,0],armL:[-.2,0,.9],armR:[-.16,0,-.84],foreL:[-.3,0,0],foreR:[-.26,0,0]},"lin"],[.62,{chest:[.98,.22,.14],spine:[.72,.12,.08],neck:[.34,0,0],head:[.52,.1,0],hips:[.74,.12,0],thighL:[1.34,0,.16],thighR:[1.12,0,-.12],shinL:[-1.5,0,0],shinR:[-1.28,0,0],armL:[.52,0,.94],armR:[.46,0,-.88],foreL:[-.78,0,0],foreR:[-.7,0,0]},"in"],[.76,{chest:[.84,.26,.11],spine:[.62,.14,.07],neck:[.2,0,0],head:[.34,.12,0],hips:[.66,.13,0],thighL:[1.22,0,.18],thighR:[1.02,0,-.14],shinL:[-1.34,0,0],shinR:[-1.14,0,0],armL:[.4,0,1.02],armR:[.34,0,-.94],foreL:[-.56,0,0],foreR:[-.5,0,0]},"out"],[1,{chest:[.95,.24,.15],spine:[.7,.12,.09],neck:[.3,0,0],head:[.6,.1,0],hips:[.72,.12,0],thighL:[1.3,0,.14],thighR:[1.1,0,-.1],shinL:[-1.45,0,0],shinR:[-1.25,0,0],armL:[.45,0,.88],armR:[.4,0,-.82],foreL:[-.7,0,0],foreR:[-.62,0,0]},"out"]]},guard:{dur:.3,hold:1,contact:null,keys:[[0,{}],[1,{chest:[.16,.34,0],spine:[.12,.2,0],head:[-.05,-.22,0],clavL:[0,-.1,.16],armL:[-1.1,.3,.55],foreL:[-1.45,0,0],armR:[-.72,-.2,-.3],foreR:[-1.3,0,0],hips:[.05,.22,0],thighL:[.2,0,.08],thighR:[-.14,0,-.06],shinL:[-.34,0,0],shinR:[-.26,0,0]}]]}},Zb=Object.keys(Si).filter(i=>Si[i].hold);function Kb(i,t,e){let n=i.keys,s=0;for(;s<n.length-2&&t>n[s+1][0];)s++;let[r,o]=n[s],[a,l,h]=n[s+1],c=(Yb[h]||Re)(St((t-r)/Math.max(1e-4,a-r),0,1));for(let u in e)delete e[u];for(let u in o)e[u]=[ct(o[u][0],(l[u]||O0)[0],c),ct(o[u][1],(l[u]||O0)[1],c),ct(o[u][2],(l[u]||O0)[2],c)];for(let u in l)u in e||(e[u]=[ct(0,l[u][0],c),ct(0,l[u][1],c),ct(0,l[u][2],c)]);return e}var na=class{constructor(t,e=0){let n=t.userData.forge;this.g=t,this.bones=n.bones,this.h=n.height,this.spec=n.spec,this.t=We(e||n.spec.seed)()*40,this.ph0=Vi(String(e||n.spec.seed))%628/100,this.phase=We(String(e)+"p")()*Math.PI*2,this.speed=0,this.speedT=0,this.action=null,this.actionU=0,this.rate=1,this.resume=null,this._pose={},this._written={},this._prev={},this._blend=1,this.shk=0,this.shkV=0,this.shkX=0,this.shkZ=1,this.cloak=[0,0,0,0],this.cloakV=[0,0,0,0],this.lastYaw=t.rotation.y,this.turn=0,this.baseY=0,this._w=new W,this._prevW=null,this.vel=0,this.strideLocal=.45*this.h*2*Math.sin(.46),this.lookTarget=null,this.lookYaw=0,this.lookPitch=0}worldScale(){this.g.updateWorldMatrix(!0,!1);let t=this.g.matrixWorld.elements;return Math.hypot(t[0],t[1],t[2])||1}trigger(t,{rate:e=1,resume:n=void 0}={}){let s=Si[t];return!s||this.action==="die"?!1:(this._crossFade(),this.action=t,this.actionU=0,this.rate=St(e,.5,2),this.resume=n!==void 0?n:s.resume||null,!0)}_crossFade(){for(let t in this._prev)delete this._prev[t];for(let t in this._written)this._prev[t]=this._written[t].slice();this._blend=0}release(t){this.resume===t&&(this.resume=null),this.action===t&&(this.action=null,this.actionU=0,this.resume=null,this._crossFade())}releaseAll(){for(let t of Zb)this.release(t);this.resume=null}actionInfo(t){let e=Si[t];return e?{dur:e.dur,contact:e.contact??null,hold:!!e.hold,resume:e.resume||null}:null}has(t){return!!Si[t]}get actionPhase(){return this.action?{name:this.action,u:this.actionU,contact:Si[this.action].contact??null}:null}shock(t,e=0,n=-1){let s=St(t,0,3);this.shkV=St(this.shkV+s*28,-56,56);let r=Math.hypot(e,n)||1;this.shkX=e/r,this.shkZ=n/r}get dead(){return this.action==="die"&&this.actionU>=1}update(t,e=0){t=Math.min(t,.05),this.t+=t,this.g.getWorldPosition(this._w);let n=0;this._prevW?n=Math.hypot(this._w.x-this._prevW.x,this._w.z-this._prevW.z)/Math.max(t,1e-4):this._prevW=new W,this._prevW.copy(this._w),this.action?this.vel*=1-Math.min(1,t*9):n<40&&(this.vel+=(n-this.vel)*Math.min(1,t*10));let s=this.vel>.06,r=s?St(this.vel/1.45,0,2):0,o=Math.max(e,r);this.speedT=o,this.speed+=(o-this.speed)*Math.min(1,t*9);let a=this.speed,l=this.strideLocal*this.worldScale(),h=ct(0,ct(6.4,9.6,St(a-1,0,1)),St(a,0,1)),c=s&&l>1e-4?St(Math.PI*2*this.vel/l,0,18):h;this.phase+=c*t;let u={},d=this.spec.bulk,m=St(1-a,0,1),g=St(a,0,1);if(F0(u,Xb(this.t,this.ph0,d),m),g>.001&&F0(u,qb(this.phase,ct(.55,1,St(a-1,0,1))*(2-.35*d)*.55,a),g),this._blend<1){this._blend=Math.min(1,this._blend+t/.1);let w=Re(this._blend);for(let S in this._prev){let T=this._prev[S],L=u[S]||(u[S]=[0,0,0]);L[0]=ct(T[0],L[0],w),L[1]=ct(T[1],L[1],w),L[2]=ct(T[2],L[2],w)}}let x=0;if(this.action){let w=Si[this.action];this.actionU=St(this.actionU+t*this.rate/w.dur,0,1),x=w.hold||this.resume?Re(St(this.actionU*3,0,1)):Re(St(Math.min(this.actionU*6,(1-this.actionU)*6,1),0,1));let S=Kb(w,this.actionU,this._pose);for(let T in u)u[T][0]*=1-x,u[T][1]*=1-x,u[T][2]*=1-x;if(F0(u,S,x),!w.hold&&this.actionU>=1){let T=this.resume;this.action=null,T&&Si[T]&&(this.trigger(T),this.actionU=1)}}let f=g*Math.abs(Math.sin(this.phase))*.022*this.h*ct(.6,1.25,St(a-1,0,1)),p=0;if(this.action==="die"){let w=this.actionU,S=Si.die.contact,T=Re(St(w/S,0,1)),L=w>S?Math.max(0,Math.sin(St((w-S)/.22,0,1)*Math.PI))*.09:0;p=(T+L)*.3*this.h}this.bones.root.position.y=f-p;let y=this.g.rotation.y,_=y-this.lastYaw;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;this.lastYaw=y,this.turn+=(_/Math.max(t,.001)-this.turn)*Math.min(1,t*8);let v=g*ct(.1,.3,St(a-1,0,1))+(this.action&&this.action.startsWith("attack")?x*.22:0)+Math.abs(this.shk)*.2;for(let w=0;w<4;w++){let S=46-w*7,T=2*Math.sqrt(S)*.55,L=-v*(.5+w*.32)+Math.sin(this.t*(1.1+w*.17)+w)*.018*(.4+g);this.cloakV[w]+=(-(this.cloak[w]-L)*S-this.cloakV[w]*T)*t,this.cloak[w]+=this.cloakV[w]*t;let M=this.bones["cloak"+"ABCD"[w]];M&&(M.rotation.x=this.cloak[w],M.rotation.z=St(-this.turn*.05,-.35,.35)*(.4+w*.25))}for(let w in this.bones){if(w==="root"||w.startsWith("cloak"))continue;let S=this.bones[w],T=u[w];T?S.rotation.set(T[0],T[1],T[2]):S.rotation.set(0,0,0);let L=this._written[w]||(this._written[w]=[0,0,0]);L[0]=S.rotation.x,L[1]=S.rotation.y,L[2]=S.rotation.z}let b=u.root;if(b&&this.bones.root.rotation.set(b[0],b[1],b[2]),this.shk>4e-4||Math.abs(this.shkV)>.004){let S=2*Math.sqrt(240)*.62;this.shkV+=(-this.shk*240-this.shkV*S)*t,this.shk+=this.shkV*t;let T=this.shkZ*this.shk,L=this.shkX*this.shk,M=(C,k,N,A)=>{let D=this.bones[C];D&&(D.rotation.x+=k,D.rotation.y+=N,D.rotation.z+=A)};M("hips",T*.14,0,L*.1),M("spine",T*.2,0,L*.14),M("chest",T*.28,L*.1,L*.18),M("neck",T*.22,0,L*.14),M("head",T*.34,L*.16,L*.2)}else this.shk=0,this.shkV=0;if(this.lookTarget&&!this.dead){let w=this.bones.head;w.updateWorldMatrix(!0,!1);let S=new W().setFromMatrixPosition(w.matrixWorld),T=this.lookTarget.clone().sub(S),L=this.g.rotation.y+(u.hips?u.hips[1]:0)+(u.chest?u.chest[1]:0),M=Math.atan2(T.x,T.z)-L;for(;M>Math.PI;)M-=Math.PI*2;for(;M<-Math.PI;)M+=Math.PI*2;let C=-Math.atan2(T.y,Math.hypot(T.x,T.z)),k=St(M,-1.05,1.05),N=St(C,-.5,.45);this.lookYaw+=(k-this.lookYaw)*Math.min(1,t*5),this.lookPitch+=(N-this.lookPitch)*Math.min(1,t*5),this.bones.head.rotation.y+=this.lookYaw*.62,this.bones.head.rotation.x+=this.lookPitch*.7,this.bones.neck&&(this.bones.neck.rotation.y+=this.lookYaw*.3,this.bones.neck.rotation.x+=this.lookPitch*.28),this.bones.chest&&(this.bones.chest.rotation.y+=this.lookYaw*.14)}else(this.lookYaw||this.lookPitch)&&(this.lookYaw*=1-Math.min(1,t*4),this.lookPitch*=1-Math.min(1,t*4))}lookAt(t){this.lookTarget=t}},TA=Object.keys(Si);function Xc(i){let e=new Float32Array(4096);for(let n=0;n<4096;n++)e[n]=i();return(n,s)=>{let r=(n%64+64)%64,o=(s%64+64)%64,a=Math.floor(r),l=Math.floor(o),h=Re(r-a),c=Re(o-l),u=(a+1)%64,d=(l+1)%64;return ct(ct(e[l*64+a],e[l*64+u],h),ct(e[d*64+a],e[d*64+u],h),c)}}var jb=(i,t)=>Math.pow(i*i*i*i+t*t*t*t,.25),Pn=(i,t,e)=>[ct(i[0],t[0],e),ct(i[1],t[1],e),ct(i[2],t[2],e)];function Jb(i){let t=Math.max(4,Math.round(i*.155)&-4),e=Math.max(2,Math.round(i*.14)&-2),n=[];if(t+e>=i*.45){for(let s=0;s<=i;s++)n.push(s);return n}for(let s=0;s<=t;s+=4)n.push(s);for(let s=t+2;s<=t+e;s+=2)n.push(s);for(let s=t+e+1;s<=i-t-e-1;s++)n.push(s);for(let s=i-t-e;s<=i-t-2;s+=2)n.push(s);for(let s=i-t;s<=i;s+=4)n.push(s);return n}var er=(i,t)=>Re(St((i/t-3.4)/2.4,0,1)),$b=(i,t)=>Re(St((i/t-1.3)/1.2,0,1)),Yc=(i,t)=>Re(St((i/t-1.75)/1.15,0,1)),Zc=(i,t)=>Re(St((i/t-2.2)/1.6,0,1)),Kc=(i,t,e)=>{let n=Math.max(4e-4,Math.pow(2.2*e/t,2)),s=Math.sqrt(n);return 1-(Math.sqrt(i*i+n)-s)/(Math.sqrt(1+n)-s)},bn=[],sa=[];{let i=0,t=4;for(;i+t*1.55<205;)i+=t,bn.push(+i.toFixed(2)),t=i<94?5:Math.min(15,t*1.42);bn.push(+(i+(205-i)/2).toFixed(2)),bn.push(205);for(let e of bn)sa.push(Re(St(e/120,0,1)));sa[sa.length-1]=1}var ho=[],nr=[];for(let i=0;i<bn.length;i++){let t=i?bn[i-1]:0;ho.push(bn[i]-t),nr.push((t+bn[i])/2)}function Qb(i){if(i<=nr[0])return ho[0];for(let t=1;t<nr.length;t++)if(i<=nr[t])return ct(ho[t-1],ho[t],(i-nr[t-1])/(nr[t]-nr[t-1]));return ho[ho.length-1]}var ia=null;function tw(){if(ia)return ia;let i=$e();ia=i.slice();for(let t of["stone","cobble"]){let e=i[Mi[t]].clone();e.envMapIntensity=.46,e.name="forge_ground_"+t,ia[Mi[t]]=e}return ia}function ew(i,{half:t,TN:e,cell:n,rBand:s}){let r=i.p,o=i.c,a=i.uv,l=r.length/3,h=Qs.filter(y=>i.groups[y]&&i.groups[y].length),c=new Float32Array(l*3);for(let y of h){let _=i.groups[y];for(let v=0;v<_.length;v+=3){let b=_[v]*3,w=_[v+1]*3,S=_[v+2]*3,T=r[S]-r[w],L=r[S+1]-r[w+1],M=r[S+2]-r[w+2],C=r[b]-r[w],k=r[b+1]-r[w+1],N=r[b+2]-r[w+2],A=L*N-M*k,D=M*C-T*N,V=T*k-L*C;c[b]+=A,c[b+1]+=D,c[b+2]+=V,c[w]+=A,c[w+1]+=D,c[w+2]+=V,c[S]+=A,c[S+1]+=D,c[S+2]+=V}}for(let y=0;y<l*3;y+=3){let _=Math.hypot(c[y],c[y+1],c[y+2])||1;c[y]/=_,c[y+1]/=_,c[y+2]/=_}let u=e*e,d=8,m=(y,_)=>{if(Math.abs(y)<t&&Math.abs(_)<t){let w=Math.min(e-1,Math.floor((y+t)/n));return Math.min(e-1,Math.floor((_+t)/n))*e+w}let v=Math.atan2(_,y)+Math.PI,b=Math.min(d-1,Math.floor(v/(Math.PI*2)*d));return u+(Math.hypot(y,_)>s?d:0)+b},g=new Map;for(let y of h){let _=i.groups[y];for(let v=0;v<_.length;v+=3){let b=_[v]*3,w=_[v+1]*3,S=_[v+2]*3,T=m((r[b]+r[w]+r[S])/3,(r[b+2]+r[w+2]+r[S+2])/3),L=g.get(T);L||g.set(T,L={}),(L[y]||(L[y]=[])).push(_[v],_[v+1],_[v+2])}}let x=new Int32Array(l).fill(-1),f=[],p=[];for(let y of g.values()){let _=[],v=[],b=[],w=[],S=[],T=[];for(let M of Qs){let C=y[M];if(C){T.push({start:S.length,count:C.length,mat:Mi[M]});for(let k of C){let N=x[k];N<0&&(N=x[k]=_.length/3,f.push(k),_.push(r[k*3],r[k*3+1],r[k*3+2]),v.push(o[k*3],o[k*3+1],o[k*3+2]),b.push(a[k*2],a[k*2+1]),w.push(c[k*3],c[k*3+1],c[k*3+2])),S.push(N)}}}for(let M of f)x[M]=-1;f.length=0;let L=new Fe;L.setAttribute("position",new Me(_,3)),L.setAttribute("normal",new Me(w,3)),L.setAttribute("uv",new Me(b,2)),L.setAttribute("color",new Me(v,3)),L.setIndex(S);for(let M of T)L.addGroup(M.start,M.count,M.mat);L.computeBoundingSphere(),p.push(L)}return p}function Qp(i,{size:t=90,res:e=150,roadHalf:n=3.4,roadAxis:s="z",roads:r=null,tiles:o=6,coreRelief:a=.22,flat:l=null,macro:h=1,apron:c=!0}={}){let u=We(i+":ground"),d=Xc(u),m=Xc(u),g=Xc(u),x=Xc(u),f=(ft,bt,Mt)=>ft(bt,Mt)*2-1,p=new nn;p.use("stone"),l===null&&(l=t*.45);let y=te("#4f4130",0),_=te("#2f281d",0),v=te("#6a6860",0),b=te("#53504a",0),w=te("#33482a",0),S=te("#6b5c2f",0),T=te("#57575c",0),L=te("#3a3a3e",0),M=te("#4a4738",0),C=te("#212327",0),k=te("#58503c",0),N=te("#2a2d34",0),A=te("#75653a",0),D=t/e,V=t/2,O=ft=>Re(St((1.55-ft/D)/.5,0,1)),K=Jb(e),F=K.length,Z=new Float32Array(F);for(let ft=0;ft<F;ft++)Z[ft]=-V+K[ft]*D;let Q=Math.max(4,Math.round(e*.155)&-4),P=Math.max(2,Math.round(e*.14)&-2),z=Q+P<e*.45,E=V-Q*D,U=V-(Q+P)*D,G=4*(F-1),Y=ft=>z?D*(1+Re(St((ft-U+6*D)/(6*D),0,1))+2*Re(St((ft-E+8*D)/(8*D),0,1))):D,tt=(ft,bt)=>{let Mt=Y(Math.max(Math.abs(ft),Math.abs(bt))),It=Math.hypot(ft,bt),$t=It-V;return $t>0&&(Mt=Math.max(Mt,Math.max(Qb($t),Math.PI*2*It/G)*Re(St($t/7,0,1)))),Mt},st=(ft,bt)=>{if(!r)return{a:Math.abs(s==="z"?ft:bt),track:0};let Mt=1/0,It=6,$t=0;for(let ne of r){let ae=ne.a[0],Gt=ne.a[1],xe=ne.b[0]-ae,Ee=ne.b[1]-Gt,De=xe*xe+Ee*Ee||1,B=Math.sqrt(De),et=ft-ae,at=bt-Gt,ht=(et*xe+at*Ee)/De,lt=ht<0?0:ht>1?1:ht,At=Math.hypot(et-xe*lt,at-Ee*lt);if(At<Mt&&(Mt=At,It=ne.w),ht>1){let Dt=Math.abs(at*xe-et*Ee)/B,Wt=St(1-(ht-1)*B/130,0,1),jt=Math.exp(-(Dt*Dt)/7.5)*Wt*Wt;jt>$t&&($t=jt)}}return{a:Mt*(n/(It/2)),track:$t}};function gt(ft,bt,Mt){let It=st(ft,bt),$t=It.a+f(g,ft*.16,bt*.16)*.62+f(x,ft*.55,bt*.55)*.18*Yc(1.8,Mt),ne=1-Re(St(($t-n*.72)/(n*.55),0,1)),ae=Math.exp(-Math.pow(($t-n*.46)/.3,2))*ne*O(Mt),Gt=$t-n*2-f(m,ft*.1,bt*.1)*.85;return{a:$t,onRoad:ne,rut:ae,braid:Math.exp(-(Gt*Gt)/.62)*(1-ne),track:It.track*St(.7+f(g,ft*.05,bt*.05)*.55,0,1.25)*(1-ne)}}function it(ft,bt,Mt){let It=jb(ft,bt);if(h<=0||It<=l)return 0;let $t=Math.min(90,Math.max(16,8*Mt))+(f(m,ft*.0055+7,bt*.0055-3)*.5+.5)*34,ne=Re(St((It-l)/$t,0,1)),ae=f(d,ft*.0118,bt*.0118)*.58*$b(85,Mt)+f(m,ft*.03,bt*.03)*.28*er(33,Mt)+f(g,ft*.075,bt*.075)*.14*er(13,Mt),Gt=Kc(f(x,ft*.013+31,bt*.013-17),77,Mt),xe=Kc(f(d,ft*.029+5,bt*.029+9),34,Mt),Ee=Kc(f(g,ft*.042-13,bt*.042+21),24,Mt),De=Kc(f(m,ft*.07+41,bt*.07-29),14,Mt),B=Re(St((It-76)/24,0,1))*(1-Re(St((It-118)/34,0,1))*.72),et=Re(St((It-86)/33,0,1))*(1-Re(St((It-184)/60,0,1))*.86),at=St(B*.38+et,0,1.05),ht=St(B*.66+et,0,1.1);return h*ne*(ae*(5+at*17)+(Gt*Gt-.3)*(2.4+ht*46)*Zc(77,Mt)+(xe*xe-.32)*(1.3+ht*22)*Zc(34,Mt)+(Ee*Ee-.33)*(.55+ht*16)*Zc(24,Mt)+(De*De-.34)*(ht*9)*Zc(14,Mt))}function H(ft,bt,Mt,It){let $t=f(d,ft*.03,bt*.03)*.64*er(33,It)+f(m,ft*.086,bt*.086)*.24*er(11.6,It)+f(g,ft*.22,bt*.22)*.12*er(4.55,It)+f(x,ft*.31+61,bt*.31-44)*.34*er(3.2,It),ne=(1-Mt.onRoad)*(.055+f(m,ft*.3+40,bt*.3)*.075*er(3.3,It));return $t*a*(.55+.45*(1-Mt.onRoad))-Mt.rut*.075-Mt.braid*.05-Mt.track*.075+ne*(1-Mt.braid)}let _t=(ft,bt)=>{let Mt=tt(ft,bt);return it(ft,bt,Mt)+H(ft,bt,gt(ft,bt,Mt),Mt)},ut=(ft,bt,Mt)=>Re(St((ft-bt)/Mt,0,1)),dt=.058,q=.115,nt=.265,$=.435,I=.15,R=.024,j=(ft,bt)=>d(ft*R+91,bt*R-37)*.7+m(ft*dt+13,bt*dt-5)*.3+(x(ft*I,bt*I)-.5)*.34+(m(ft*nt,bt*nt)-.5)*.17,ot=(ft,bt)=>f(d,ft*.055+3,bt*.055-8)*16+f(g,ft*.155-5,bt*.155+2)*1.9,rt=.42,pt=(ft,bt)=>{let Mt=(ot(ft+rt,bt)-ot(ft-rt,bt))/(2*rt),It=(ot(ft,bt+rt)-ot(ft,bt-rt))/(2*rt);return[ft+It+f(m,ft*.265+17,bt*.265-6)*.14,bt-Mt+f(x,ft*.265-11,bt*.265+8)*.14]},mt=(ft,bt,Mt)=>ut(St(Mt.onRoad*1.15-Mt.rut*.25,0,1),.34,.3)*(.55+.45*ut(m(ft*nt,bt*nt)*.6+x(ft*I,bt*I)*.4,.3,.34)),vt=(ft,bt,Mt,It,$t)=>St(ut(g(ft*.085+17,bt*.085-9)*.66+d(ft*.19,bt*.19)*.34,.56,.11)*(1-It)*(1-ut($t,.5,.1)*.42)+It*(1-It)*2.4+Mt.track*.55*(1-It),0,1),wt=(ft,bt,Mt)=>ut(ft,.5,.075)*(1-Mt.braid*.85)*(1-Mt.track*.92)*St(1-bt*3.2,0,1),Et=(ft,bt,Mt,It,$t,ne)=>Yc(5,ne)*ut(x(ft*.155+53,bt*.155-71)*.62+d(ft*.105-19,bt*.105+33)*.38,.585,.06)*St(1-It*9,0,1)*St(.35+Mt.rut*1.5+Mt.track*.5+St(-$t*6,0,1)*.8,0,1);function zt(ft,bt,Mt,It,$t,ne,ae,Gt,xe,Ee,De,B){let et=m(ft*dt+13,bt*dt-5),at=g(ft*q,bt*q),ht=Yc(3.8,B),lt=Yc(2.3,B),At=.5+(m(ft*nt,bt*nt)-.5)*ht,Dt=.5+(d(ft*$+7,bt*$-3)-.5)*lt,Wt=ut(at*.64+et*.36+(At-.5)*.18,.52,.09),jt=Pn(_,y,ut(at*.55+et*.45+(At-.5)*.2,.47,.11)),Nt=Pn(jt,Pn(w,S,Wt),xe),ee=.9+at*.14+(At-.5)*.1;Nt=[Nt[0]*ee,Nt[1]*ee,Nt[2]*ee];let se=ut(At*.7+at*.3,.58,.075);se>.002&&(Nt=Pn(Nt,At>.66?T:_,se*.92));let Ie=ut(Dt*.74+At*.26,.545,.055)*lt;Ie>.002&&(Nt=Pn(Nt,Dt>.5?_:M,Ie*.62)),Gt>.002&&(Nt=Pn(Nt,At>.5?M:_,Gt*.72)),ae>.002&&(Nt=Pn(Nt,ut(At*.55+at*.45,.52,.16)>.5?v:b,ae),Nt=Pn(Nt,_,ae*(1-ae)*4*.38));let Qe=ut($t,.34,.36);Qe>.002&&(Nt=Pn(Nt,At>.5?T:L,Qe*.85));let Ne=St(It/26,0,1);if(Ne>.004){Nt=Pn(Nt,Pn(N,A,ut(et*.58+at*.42,.54,.07)),Ne*.86);let re=Ne*ut($t,.3,.15);re>.004&&(Nt=Pn(Nt,At>.52?T:N,re*.9))}if(De>.004){let re=De*(1-De)*4;Nt=Pn(Nt,k,re*.22),Nt=Pn(Nt,C,ut(De,.3,.34)*.78)}let ye=(1-ne.rut*.26-ne.track*.14)*Ee*(.84+At*.34)*(.88+et*.26)*(.9+Dt*.22*lt);return[Nt[0]*ye,Nt[1]*ye,Nt[2]*ye]}let xt=F*F,Ft=new Float32Array(xt),Zt=new Float32Array(xt),qt=new Float32Array(xt),Ot=new Float32Array(xt),Lt=new Float32Array(xt),Qt=new Float32Array(xt),J=new Float32Array(xt),Ct=new Float32Array(xt);for(let ft=0;ft<F;ft++)for(let bt=0;bt<F;bt++){let Mt=Z[bt],It=Z[ft],$t=ft*F+bt,ne=tt(Mt,It);qt[$t]=ne;let ae=gt(Mt,It,ne),Gt=H(Mt,It,ae,ne);Zt[$t]=Gt,Ft[$t]=it(Mt,It,ne)+Gt,Ot[$t]=ae.a,Lt[$t]=ae.onRoad,Qt[$t]=ae.rut,J[$t]=ae.braid,Ct[$t]=ae.track}let Ut=2.9,Jt=new Int32Array(F);for(let ft=0;ft<F;ft++){let bt=ft;for(;bt+1<F&&Z[bt+1]-Z[ft]<Ut;)bt++;Jt[ft]=Math.max(1,bt-ft)}let X=ft=>{let bt=Math.max(0,ft-Jt[ft]),Mt=Math.min(F-1,ft+Jt[ft]);return[bt,Mt,Math.max(.001,Z[Mt]-Z[bt])]},Pt=(ft,bt)=>{let[Mt,It,$t]=X(ft),[ne,ae,Gt]=X(bt),xe=(Ft[bt*F+It]-Ft[bt*F+Mt])/$t,Ee=(Ft[ae*F+ft]-Ft[ne*F+ft])/Gt;return Math.hypot(xe,Ee)},Rt=new Float32Array(xt);{let ft=Math.max(.3,a/.9),bt=new Int32Array(F);for(let Mt=0;Mt<F;Mt++){let It=Mt;for(;It+1<F&&Z[It+1]-Z[Mt]<8.5;)It++;bt[Mt]=Math.max(1,It-Mt)}for(let Mt=0;Mt<F;Mt++)for(let It=0;It<F;It++){let $t=Mt*F+It,ne=Jt[It],ae=Jt[Mt],Gt=Ft[$t]-.25*(Ft[Mt*F+Math.max(0,It-ne)]+Ft[Mt*F+Math.min(F-1,It+ne)]+Ft[Math.max(0,Mt-ae)*F+It]+Ft[Math.min(F-1,Mt+ae)*F+It]),xe=bt[It],Ee=bt[Mt],De=Ft[$t]-.25*(Ft[Mt*F+Math.max(0,It-xe)]+Ft[Mt*F+Math.min(F-1,It+xe)]+Ft[Math.max(0,Mt-Ee)*F+It]+Ft[Math.min(F-1,Mt+Ee)*F+It]);Rt[$t]=St(1+St(Gt/(.16*ft),-1.3,1)*.27+St(De/(1.25*ft),-1.3,1)*.17,.52,1.2)}}let Vt=new Int32Array(xt),Kt=new Float32Array(xt),ce=new Float32Array(xt),fe=new Float32Array(xt);for(let ft=0;ft<F;ft++)for(let bt=0;bt<F;bt++){let Mt=ft*F+bt,It=Z[bt],$t=Z[ft],ne=qt[Mt],ae={a:Ot[Mt],onRoad:Lt[Mt],rut:Qt[Mt],braid:J[Mt],track:Ct[Mt]},Gt=j(It,$t),xe=Pt(bt,ft);Kt[Mt]=mt(It,$t,ae),ce[Mt]=vt(It,$t,ae,Kt[Mt],Gt),fe[Mt]=wt(Gt,xe,ae);let Ee=Et(It,$t,ae,xe,Zt[Mt],ne),De=pt(It,$t);Vt[Mt]=p.vert(It,Ft[Mt],$t,zt(It,$t,Zt[Mt],Ft[Mt]-Zt[Mt],xe,ae,Kt[Mt],ce[Mt],fe[Mt],Rt[Mt],Ee,ne),null,De[0],De[1])}let Se=(ft,bt,Mt,It,$t)=>{let ne=Math.min(.22,1/Math.max(4.5,6*$t)),ae=(x(ft*ne+61,bt*ne-17)-.5)*.34;return Mt*1.15+It*1.1>.52+ae?"cobble":"stone"};for(let ft=0;ft<F-1;ft++)for(let bt=0;bt<F-1;bt++){let Mt=ft*F+bt,It=Mt+1,$t=Mt+F+1,ne=Mt+F,ae=(Z[bt]+Z[bt+1])*.5,Gt=(Z[ft]+Z[ft+1])*.5,xe=(Kt[Mt]+Kt[It]+Kt[$t]+Kt[ne])*.25,Ee=(ce[Mt]+ce[It]+ce[$t]+ce[ne])*.25;p.use(Se(ae,Gt,xe,Ee,Math.max(qt[Mt],qt[$t]))),p.quad(Vt[Mt],Vt[ne],Vt[$t],Vt[It])}if(c){let ft=[];for(let Gt=0;Gt<F-1;Gt++)ft.push(Gt);for(let Gt=0;Gt<F-1;Gt++)ft.push(Gt*F+(F-1));for(let Gt=F-1;Gt>0;Gt--)ft.push((F-1)*F+Gt);for(let Gt=F-1;Gt>0;Gt--)ft.push(Gt*F);let bt=ft.map(Gt=>{let xe=Gt%F,Ee=(Gt-xe)/F,De=Z[xe],B=Z[Ee];return{sr:Math.hypot(De,B)||1,th:Math.atan2(B,De)}}),Mt=Math.PI*2;for(let Gt=1;Gt<bt.length;Gt++)for(;bt[Gt].th<bt[Gt-1].th;)bt[Gt].th+=Mt;let It=bt[0].th,$t=ft.map(Gt=>Vt[Gt]),ne=ft.map(Gt=>[Kt[Gt],ce[Gt]]),ae=ft.map(Gt=>{let xe=Gt%F,Ee=(Gt-xe)/F;return[Z[xe],Z[Ee]]});for(let Gt=0;Gt<bn.length;Gt++){let xe=new Array(ft.length),Ee=new Array(ft.length),De=new Array(ft.length),B=new Array(ft.length);p.use("stone");for(let et=0;et<ft.length;et++){let at=bt[et],ht=ct(at.sr+bn[Gt],V+bn[Gt],sa[Gt]),lt=ct(at.th,It+Mt*et/ft.length,sa[Gt]),At=Math.cos(lt)*ht,Dt=Math.sin(lt)*ht,Wt=tt(At,Dt),jt=Math.max(3,Wt*.7),Nt=it(At,Dt,Wt),ee=it(At+jt,Dt,Wt),se=it(At-jt,Dt,Wt),Ie=it(At,Dt+jt,Wt),Qe=it(At,Dt-jt,Wt),Ne=Math.hypot((ee-Nt)/jt,(Ie-Nt)/jt),qn=St(1+St((Nt-.25*(ee+se+Ie+Qe))/(.2*jt*jt),-1.6,1)*.2,.58,1.16),ye=gt(At,Dt,Wt),re=H(At,Dt,ye,Wt),xr=j(At,Dt),Ue=mt(At,Dt,ye),ui=vt(At,Dt,ye,Ue,xr),Da=wt(xr,Ne,ye),ji=pt(At,Dt);xe[et]=p.vert(At,Nt+re,Dt,zt(At,Dt,re,Nt,Ne,ye,Ue,ui,Da,qn,0,Wt),null,ji[0],ji[1]),Ee[et]=[Ue,ui],De[et]=[At,Dt],B[et]=Wt}for(let et=0;et<ft.length;et++){let at=(et+1)%ft.length,ht=ne[et],lt=ne[at],At=Ee[at],Dt=Ee[et],Wt=(ht[0]+lt[0]+At[0]+Dt[0])*.25,jt=(ht[1]+lt[1]+At[1]+Dt[1])*.25,Nt=(ae[et][0]+ae[at][0]+De[at][0]+De[et][0])*.25,ee=(ae[et][1]+ae[at][1]+De[at][1]+De[et][1])*.25;p.use(Se(Nt,ee,Wt,jt,B[et])),p.quad($t[et],$t[at],xe[at],xe[et])}$t=xe,ne=Ee,ae=De}}let Xe=new Ae,ge=tw(),Ve=Math.max(1,Math.round(o));for(let ft of ew(p,{half:V,TN:Ve,cell:t/Ve,rBand:V+bn[Math.floor(bn.length/2)]})){let bt=new le(ft,ge);bt.receiveShadow=!0,bt.name="__ground",Xe.add(bt)}return Xe.userData.heightAt=_t,Xe.userData.forge={size:t,flat:l,reach:c?V+bn[bn.length-1]:V*Math.SQRT2},Xe}var B0={house:{w:[4.2,6],d:[4,5.6],storeys:[1,2],jetty:.75,chimney:.8,sign:0,awning:.15,lantern:.35},tavern:{w:[6.4,8.4],d:[5.2,6.8],storeys:[2,2],jetty:.9,chimney:1,sign:1,awning:.6,lantern:1},forge:{w:[5.4,6.8],d:[4.8,6],storeys:[1,1],jetty:0,chimney:1,sign:.6,awning:.85,lantern:.7},store:{w:[4.8,6.4],d:[4.4,5.6],storeys:[1,2],jetty:.6,chimney:.5,sign:.9,awning:.8,lantern:.6},tower:{w:[3.6,4.4],d:[3.6,4.4],storeys:[3,4],jetty:0,chimney:.3,sign:0,awning:0,lantern:.5}},tm={house:{daub:["#97682d","#8d6029","#a2743a","#8a6530"],timber:["#4a351a","#513a1f","#442f16"],roof:["#574125","#4e3a20","#5f482a"],stone:["#63532c","#5b4c28","#574926"],schemes:["ash","olive","moss","bone"],stoneProb:.35,allStone:!1,paint:.44,pitch:1,storey:1,stack:1,course:.3},tavern:{daub:["#b0813a","#a67734","#b98c46"],timber:["#4d3620","#553d24","#452f1a"],roof:["#684123","#5e3a1f","#71492a"],stone:["#67562e","#5d5029"],schemes:["rust","oxblood","bone"],stoneProb:.3,allStone:!1,paint:.62,pitch:.94,storey:1.09,stack:1.25,course:.27},forge:{daub:["#614116","#573b16","#6b4a1e"],timber:["#3b2914","#412e19"],roof:["#392816","#312213","#412f1c"],stone:["#5f502a","#544623","#66552e"],schemes:["ash","rust"],stoneProb:.85,allStone:!1,paint:.5,pitch:.82,storey:1.06,stack:1.55,course:.26},store:{daub:["#a67a38","#9d7233","#b08343"],timber:["#4e381d","#553f24"],roof:["#533f26","#5a4529","#4b3821"],stone:["#69582f","#5e5029"],schemes:["olive","bone","moss","rust"],stoneProb:.3,allStone:!1,paint:.58,pitch:1.02,storey:1,stack:1,course:.3},tower:{daub:["#7a5c2c","#826542"],timber:["#452e16","#4b3420"],roof:["#222c33","#1e272d","#283239"],stone:["#726035","#66562e","#6d5c32"],schemes:["slate","ash","dusk"],stoneProb:1,allStone:!0,paint:.4,pitch:1.35,storey:.95,stack:1,course:.25}},nw={tavern:1,store:.85,house:.35,forge:.2,tower:0},oa=i=>.2126*i[0]+.7152*i[1]+.0722*i[2],jc=i=>[i[0]/Math.max(i[1],1e-6),i[0]/Math.max(i[2],1e-6)];function Jc(i,t,e){let n=i/(.2126*e+.7152*e/t+.0722);return[e*n,e*n/t,n]}var em={stone:[1.3,1.9],stoneLit:[1.34,1.62],timber:[1.56,2.05],roof:[1.62,2.3]},rm=1.14,aa=(i,t,e=1)=>Jc(oa(i)*e,em[t][0],em[t][1]),$c=i=>aa(i,"stone",rm),V0=i=>aa(i,"stoneLit",rm),G0=i=>aa(i,"timber"),iw=i=>jc(i)[1]>1.5?aa(i,"roof"):i,sw=(i,t)=>{let[e,n]=jc(i);return Jc(Math.min(oa(i),oa(t)*1.02),St(e,1.45,2.1),St(n,1.9,2.9))},ra=(i,t)=>{let e=St((2.05-t)/1.75,0,1);if(e<=.001)return i;let[n,s]=jc(i);return Jc(oa(i),n*(1+e*.16),s*(1+e*.45))},nm=[1.5,1.8],im=[2.15,2.85],rw=[{v:1.6,rg:.95,rb:.92},{v:1,rg:1,rb:1},{v:.78,rg:1.08,rb:1.06},{v:.58,rg:1.02,rb:.98},{v:.42,rg:1.12,rb:1.1}],sm=[1,0,1,2,1,3,1,2,4,0];function ow(i,t){let[e,n]=jc(i),s=St(e,nm[0],nm[1])*(1+(t()-.5)*.07),r=St(n,im[0],im[1])*(1+(t()-.5)*.1),o=oa(i);return rw.map(a=>Jc(o*a.v*(1+(t()-.5)*.1),s*a.rg,r*a.rb*(1+(t()-.5)*.08)))}var aw=(i,t)=>{let e=Gi.filter(n=>i.includes(n.name));return ue(t,e.length?e:Gi)},cw="stone",om=2.2,H0=1.5,lw=1.2;function am(i,t="house",e={}){let n=We(i),s=B0[t]||B0.house,r=tm[t]||tm.house,o=e.w??Tt(n,s.w[0],s.w[1]),a=e.d??Tt(n,s.d[0],s.d[1]),l=e.storeys??Math.round(Tt(n,s.storeys[0],s.storeys[1]+.49)),h=Tt(n,2.35,2.7)*r.storey,c=Tt(n,.26,.55),u=n()<s.jetty?Tt(n,.22,.42):0,d=.24,m=Tt(n,.38,.62),g=Tt(n,.78,1.05)*r.pitch,x=$c(te(ue(n,r.stone),.1,n)),f=[x[0]*.56,x[1]*.53,x[2]*.47],p=aa(te(ue(n,r.timber),.12,n),"timber"),y=q=>{let nt=.84+Math.abs(q)*7%5*.08;return[p[0]*nt,p[1]*nt,p[2]*nt]},_=te(ue(n,r.daub),.1,n),v=ow(_,n),b=Math.floor(n()*10),w=q=>v[sm[(Math.abs(q)*7+b)%sm.length]],S=iw(te(ue(n,r.roof),.1,n)),T=te(ue(n,cn.metalDk),.08,n),L=aw(r.schemes,n),M=te(L.accent,.1,n),C=q=>[ct(p[0],M[0],q)*1.04,ct(p[1],M[1],q)*1.02,ct(p[2],M[2],q)],k=C(r.paint),N=r.allStone||n()<r.stoneProb,A=new nn,D=new Ae;if(A.use("stone"),A.box(-o/2-.1,0,-a/2-.1,o/2+.1,c*.62,a/2+.1,ra(f,.1),null,{chamfer:.1}),A.box(-o/2-.06,c*.58,-a/2-.06,o/2+.06,c,a/2+.06,ra(x,c),null,{chamfer:.16}),N&&!r.allStone){let q=c+h-.14;for(let nt of[-1,1])for(let $ of[-1,1])for(let I=0;I*.34<q-c;I++){let R=c+I*.34,j=Math.min(.34,q-R)-.02;if(j<.08)break;let ot=I%2===0,rt=.9+(I*5+(nt+1)+($+1)*2)%4*.055,pt=ra([x[0]*rt,x[1]*rt,x[2]*rt],R+j*.5);A.box(nt>0?o/2-(ot?.52:.3):-o/2-.03,R,$>0?a/2-(ot?.3:.52):-a/2-.03,nt>0?o/2+.03:-o/2+(ot?.52:.3),R+j,$>0?a/2+.03:-a/2+(ot?.3:.52),pt,null,{chamfer:.13})}}let V=[],O=c;for(let q=0;q<l;q++){let nt=q===0?0:u,$=o/2+nt,I=a/2+nt,R=O+h,j=r.allStone||q===0&&N;if(nt>0){A.use("wood"),A.box(-$,O-.1,-I,$,O+.16,I,p,null,{chamfer:.18});let rt=Math.max(2,Math.round(o/1.7));for(let pt=0;pt<rt;pt++){let mt=ct(-o/2+.35,o/2-.35,rt===1?.5:pt/(rt-1));for(let vt of[-1,1])for(let wt=0;wt<3;wt++){let Et=wt/3,zt=a/2+nt*(1-Et);A.box(mt-.1,O-.12-Et*.34,vt*zt-.09,mt+.1,O-.02-Et*.3,vt*zt+.09,p,null,{chamfer:.2})}}}let ot=[];if(q===0)ot.push({x0:-1.06/2,x1:1.06/2,y0:0,y1:2.02,kind:"door"}),o>5&&(ot.push({x0:-o/2+.5,x1:-o/2+1.55,y0:.92,y1:1.92,kind:"window"}),ot.push({x0:o/2-1.55,x1:o/2-.5,y0:.92,y1:1.92,kind:"window"}));else{let rt=o>6?3:2;for(let pt=0;pt<rt;pt++){let mt=ct(-o/2+.95,o/2-.95,rt===1?.5:pt/(rt-1));ot.push({x0:mt-.46,x1:mt+.46,y0:.62,y1:1.66,kind:"window"})}}ot.sort((rt,pt)=>rt.x0-pt.x0);for(let rt of[0,1,2,3]){let pt=rt===0?ot:rt===2?q>0||n()<.5?[{x0:-.46,x1:.46,y0:.72,y1:1.62,kind:"window"}]:[]:n()<.55?[{x0:-.42,x1:.42,y0:.8,y1:1.6,kind:"window"}]:[];dw(A,{face:rt,hw:$,hd:I,y0:O,h,t:d,ops:pt,isStone:j,stone:x,stoneDk:f,timber:p,beam:y,daubTone:w,iron:T,rng:n,glow:V,accent:k,storey:q})}r.allStone?(A.use("stone"),A.box(-$-.06,R-.22,-I-.06,$+.06,R,I+.06,[f[0]*.8,f[1]*.8,f[2]*.82],null,{chamfer:.3})):(A.use("wood"),A.box(-$-.05,R-.14,-I-.05,$+.05,R,I+.05,p,null,{chamfer:.22})),O=R}let K=o/2+u+m,F=a/2+u+m,Z=O+K*g;A.use("stone");let Q=Math.hypot(K,Z-O),P=Math.max(10,Math.round(Q/r.course));for(let q of[-1,1]){for(let nt=0;nt<P;nt++){let $=.34/P,I=Math.max(0,nt/P-$),R=(nt+1)/P,j=q*ct(K,0,I),ot=ct(O,Z,I),rt=q*ct(K,0,R),pt=ct(O,Z,R),mt=Math.max(2,Math.round(F*2/2.9));for(let vt=0;vt<mt;vt++){let wt=ct(-F,F,vt/mt),Et=ct(-F,F,(vt+1)/mt),zt=.78+(nt*7+vt*11+(q>0?3:0))%5*.11,xt=[S[0]*zt,S[1]*zt,S[2]*zt];A.slab([j,ot,wt],[j,ot,Et],[rt,pt,Et],[rt,pt,wt],.07+nt%2*.014,xt,null,{uvScale:lw})}}A.use("wood"),A.box(Math.min(q*K,q*K-q*.14),O-.22,-F-.02,Math.max(q*K,q*K-q*.14),O+.05,F+.02,p,null,{chamfer:.14}),A.use("stone")}A.use("wood"),A.box(-.19,Z-.06,-F-.15,.19,Z+.15,F+.15,p,null,{chamfer:.3});{let q=Math.hypot(K,Z-O)||1,nt=(Z-O)/q,$=K/q,I=[-.03,.014,.032];for(let R of[-1,1])for(let j of[-1,1])for(let rt=0;rt<3;rt++){let pt=rt/3,mt=(rt+1)/3+(rt<2?.006:0),vt=I[(rt*2+(j>0?1:0))%3],wt=j*ct(K,0,pt),Et=j*ct(K,0,mt),zt=ct(O-.05,Z-.05,pt),xt=ct(O-.05,Z-.05,mt),Ft=R*F,Zt=R*(F+.11);A.slab([wt,zt,Ft],[wt+j*vt*nt,zt+vt*$,Zt],[Et+j*vt*nt,xt+vt*$,Zt],[Et,xt,Ft],.13,y(rt*3+(j>0?1:5)+(R>0?0:2)),null,{surf:"wood"})}}let z=q=>ct(O,Z,1-Math.abs(q)/K),E=q=>K*(1-(q-O)/Math.max(.01,Z-O)),U=a/2+u,G=o/2+u,Y=.012,tt=q=>z(q)-Y,st=Math.max(3,Math.round(G/.82)),gt=!r.allStone&&n()<(nw[t]??.3),it=!r.allStone&&n()<.45;for(let q of[-1,1]){let nt=q*(U-.128),$=q*(U-.0075);if(r.allStone)fw(A,{sz:q,y0:O,yTop:tt(0),hw2:G,rakeX:E,zp:nt,stone:x,stoneDk:f,rng:n});else{let R=q*(U-.038);for(let j of[-1,1])for(let ot=0;ot<st;ot++){let rt=G*ot/st,pt=G*(ot+1)/st,mt=Math.min(j*rt,j*pt),vt=Math.max(j*rt,j*pt),wt=q>0?mt:vt,Et=q>0?vt:mt,zt=tt(wt),xt=tt(Et),Ft=Math.min(zt,xt)-O>1.35?2:1;for(let Zt=0;Zt<Ft;Zt++){let qt=Zt/Ft,Ot=(Zt+1)/Ft,Lt=ot*3+Zt*2+(j>0?1:7),Qt=w(Lt),J=1+(n()-.5)*.11,Ct=[Qt[0]*J,Qt[1]*J*.995,Qt[2]*J*.985];cm(A,[wt,ct(O,zt,qt),R],[Et,ct(O,xt,qt),R],[Et,ct(O,xt,Ot),R],[wt,ct(O,zt,Ot),R],Ct,om*(1+(Lt*5%3-1)*.11),Lt*37%23*.135,Lt*17%19*.142)}}}let I=(R,j,ot,rt,pt,mt)=>{let vt=ot-R,wt=rt-j,Et=Math.hypot(vt,wt)||1,zt=-wt/Et*pt,xt=vt/Et*pt,Ft=y(mt),Zt=q*pt*(.34+Math.abs(mt)*5%3*.09);for(let qt of[-1,1]){let Ot=[R+qt*zt,j+qt*xt,$],Lt=[R,j,$+Zt],Qt=[ot,rt,$+Zt],J=[ot+qt*zt,rt+qt*xt,$];qt*q>0?A.slab(Ot,Lt,Qt,J,.16,Ft,null,{surf:"wood"}):A.slab(Ot,J,Qt,Lt,.16,Ft,null,{surf:"wood"})}};if(!r.allStone){let R=tt(0),j=ct(O,R,.44),ot=Math.max(.4,Math.min(G,E(j+.12))-.03),rt=Math.min(.46,G*.2),pt=Math.min(j-.13,O+1.42);I(-G,O+.09,G,O+.09,.1,1);for(let mt=1;mt<st;mt++)for(let vt of[-1,1]){let wt=vt*G*mt/st,Et=tt(Math.abs(wt)+.075)-.035;Et>O+.28&&I(wt,O,wt,Et,.062,mt*3+(vt>0?2:5))}if(I(-ot,j,ot,j,.105,4),it){for(let mt of[-1,1])I(mt*G*.34,O,mt*G*.34,j,.09,mt>0?6:9);I(0,j,0,tt(.12)-.04,.12,3),hw(A,{sz:q,gz:U,cx:0,w:rt,y0:O+.52,y1:pt,timber:p,iron:T})}else I(0,O,0,tt(.135)-.045,.135,3);for(let mt of[-1,1])for(let vt of[.56,.86]){let wt=ct(j,R,vt);I(mt*.13,j+.02,mt*Math.max(.28,E(wt)-.06),wt,vt<.7?.062:.046,mt>0?vt<.7?7:2:vt<.7?0:8)}for(let mt of[-1,1]){let vt=mt*(G-.14),wt=mt*Math.max(rt+.22,G*.34),Et=Math.min(j-.06,tt(Math.abs(wt))-.1);Et>O+.6&&I(vt,O+.16,wt,Et,.06,mt>0?5:11)}if(gt&&!it){let mt=G/st;for(let vt of[-1,1]){let wt=vt*(mt*.3),Et=vt*Math.min(G-.16,mt*1.75),zt=O+.22,xt=Math.min(j-.1,tt(Math.abs(Et))-.12);xt-zt>.55&&(I(wt,zt,Et,xt,.04,10),I(wt,xt,Et,zt,.04,12))}}}}if(it&&!r.allStone){let q=ct(O,tt(0),.8),nt=U+Tt(n,.85,1.1);A.use("wood"),A.box(-.085,q,U-.55,.085,q+.16,nt,p,null,{chamfer:.26}),A.box(-.13,q-.2,nt-.2,.13,q+.02,nt-.02,[p[0]*.82,p[1]*.8,p[2]*.8],null,{chamfer:.3}),A.use("metal"),A.box(-.022,q-.44,nt-.13,.022,q-.18,nt-.09,T,null,{chamfer:.3})}if(n()<s.chimney){let q=(n()<.5?-1:1)*(o/2-Tt(n,.5,1)),nt=(n()<.5?-1:1)*(a/2-Tt(n,.6,1.2)),$=Z+Tt(n,.35,.9)*r.stack,I=.42*Math.min(r.stack,1.3);A.use("stone"),A.box(q-I,O-.4,nt-I*.86,q+I,$,nt+I*.86,x,null,{chamfer:.1}),A.box(q-I-.1,$,nt-I*.86-.1,q+I+.1,$+.17,nt+I*.86+.1,f,null,{chamfer:.2}),D.userData.smoke=[q,$+.2,nt]}let H=a/2+u,_t=0;if(n()<s.awning){let q=Math.min(o*.44,1.35),nt=Tt(n,.9,1.2),$=2.3,I=.44;_t=q+.1;let R=t==="forge",j=a/2+nt,ot=$-I;A.use("wood");for(let mt of[-1,1])A.box(mt*q-.075,0,j-.135,mt*q+.075,ot+.06,j+.015,p,null,{chamfer:.2}),A.slab([mt*q,ot-.3,j-.06],[mt*q,ot-.3,j+.02],[mt*q,ot-.02,a/2+.1],[mt*q,ot-.02,a/2+.02],.07,p,null,{surf:"wood"});A.box(-q-.1,ot,j-.1,q+.1,ot+.13,j+.03,p,null,{chamfer:.18}),A.box(-q-.1,$,a/2-.02,q+.1,$+.13,a/2+.1,p,null,{chamfer:.18});let rt=sw(R?[S[0]*.94,S[1]*.94,S[2]*.96]:[ct(p[0],M[0],.38),ct(p[1],M[1],.36),ct(p[2],M[2],.34)],S),pt=R?3:5;for(let mt=0;mt<pt;mt++){let vt=ct(-q-.1,q+.1,mt/pt),wt=ct(-q-.1,q+.1,(mt+1)/pt),Et=(1-mt%2*.19)*(.9+(mt*5+pt)%4*.055);for(let zt=0;zt<2;zt++){let xt=zt/2,Ft=(zt+1)/2,Zt=ct(a/2+.03,j+.03,xt),qt=ct(a/2+.03,j+.03,Ft),Ot=ct($,ot,xt),Lt=ct($,ot,Ft),Qt=Et*(.74+Ft*.3)*(1-(mt*3+zt)%3*.045);A.slab([vt,Ot,Zt],[wt,Ot,Zt],[wt,Lt,qt],[vt,Lt,qt],.075,[rt[0]*Qt,rt[1]*Qt,rt[2]*Qt],null,{surf:R?"wood":"leather"})}}A.slab([-q-.1,ot,j+.04],[q+.1,ot,j+.04],[q+.1,ot-.19,j+.01],[-q-.1,ot-.19,j+.01],.055,[rt[0]*.78,rt[1]*.76,rt[2]*.74],null,{surf:R?"wood":"leather"});for(let mt of[-1,1])A.slab([mt*(q+.1),$,a/2+.03],[mt*(q+.1),ot,j+.03],[mt*(q+.1),ot-.22,j+.03],[mt*(q+.1),$-.3,a/2+.03],.05,p,null,{surf:"wood"})}if(n()<s.sign){let q=(o/2-Tt(n,.62,1))*(n()<.5?-1:1);A.use("metal"),A.box(q-.05,2.35,H+.02,q+.05,2.45,H+.86,T,null,{chamfer:.3}),A.box(q-.03,2.05,H+.8,q+.03,2.4,H+.86,T,null,{chamfer:.3}),A.use("wood"),A.box(q-.44,1.42,H+.76,q+.44,2.08,H+.87,p,null,{chamfer:.12});let nt=C(r.paint*.72);for(let $=0;$<3;$++){let I=(.82+$%2*.14)*(1-$*.05);A.box(q-.33,ct(1.53,1.97,$/3),H+.83,q+.33,ct(1.53,1.97,($+1)/3),H+.885,[nt[0]*I,nt[1]*I,nt[2]*I],null,{chamfer:.16})}uw(A,t,q,1.75,H+.885,T,p)}if(n()<s.lantern){let q=Math.max(.7,_t+.34),nt=Math.max(q+.1,Math.min(o/2-.24,q+.5)),$=Tt(n,q,nt)*(n()<.5?-1:1);A.use("metal"),A.box($-.03,2.12,H+.02,$+.03,2.2,H+.34,T,null,{chamfer:.3}),A.box($-.11,1.8,H+.22,$+.11,2.14,H+.44,T,null,{chamfer:.22}),V.push([$,1.96,H+.33,1])}let ut=A.geometry(),dt=new le(ut,$e());return dt.castShadow=!0,dt.receiveShadow=!0,D.add(dt),D.userData.forge={seed:i,kind:t,W:o,D:a,storeys:l,height:Z,glow:V,roof:{eaveY:O,rw:K,rd:F,ridge:Z}},D}function cm(i,t,e,n,s,r,o,a,l){i.use(cw);let h=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])*o,c=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2])*o,u=i.vert(t[0],t[1],t[2],r,null,a,l),d=i.vert(e[0],e[1],e[2],r,null,a+h,l),m=i.vert(n[0],n[1],n[2],r,null,a+h,l+c),g=i.vert(s[0],s[1],s[2],r,null,a,l+c);i.quad(u,d,m,g)}function hw(i,t){let{sz:e,gz:n,cx:s,w:r,y0:o,y1:a,timber:l,iron:h}=t;if(a-o<.45)return;let c=(v,b)=>[Math.min(e*(n+v),e*(n+b)),Math.max(e*(n+v),e*(n+b))],u=[l[0]*.72,l[1]*.7,l[2]*.72];i.use("wood");let[d,m]=c(-.02,.055);for(let v=0;v<2;v++){let b=ct(s-r,s+r,v/2)+.016,w=ct(s-r,s+r,(v+1)/2)-.016,S=.9+v*.12;i.box(b,o+.02,d,w,a-.02,m,[u[0]*S,u[1]*S,u[2]*S],null,{chamfer:.06})}let[g,x]=c(-.1,.075);for(let v of[-1,1])i.box(s+v*r-.055,o-.02,g,s+v*r+.055,a+.1,x,l,null,{chamfer:.22});i.box(s-r-.06,a,g,s+r+.06,a+.11,x,l,null,{chamfer:.22});let[f,p]=c(-.1,.15);i.box(s-r-.09,o-.11,f,s+r+.09,o,p,l,null,{chamfer:.22}),i.use("metal");let[y,_]=c(.03,.075);for(let v of[.24,.76]){let b=ct(o,a,v);i.box(s-r+.03,b-.032,y,s+r-.03,b+.032,_,h,null,{chamfer:.3})}i.box(s-.035,ct(o,a,.46),y,s+.035,ct(o,a,.58),_,h,null,{chamfer:.3})}function uw(i,t,e,n,s,r,o){i.use("metal");let a=(l,h,c,u)=>i.box(e+l,h,s,e+c,u,s+.045,r,null,{chamfer:.24});t==="tavern"?(a(-.11,n-.15,.07,n+.13),a(.07,n-.06,.16,n+.03),a(-.13,n+.13,.09,n+.18)):t==="forge"?(a(-.16,n+.02,.16,n+.14),a(-.04,n-.17,.04,n+.04)):(a(-.17,n-.13,.17,n-.02),a(-.13,n+.01,.13,n+.12),a(-.03,n-.16,.03,n+.15)),i.use("wood")}function fw(i,t){let{sz:e,y0:n,yTop:s,hw2:r,rakeX:o,zp:a,stone:l,rng:h}=t;i.use("stone");let c=Math.max(3,Math.round((s-n)/.52)),u=(s-n)/c;for(let d=0;d<c;d++){let m=n+d*u,g=m+u,x=Math.max(.03,Math.min(r,o(m))),f=Math.max(.02,Math.min(r,o(g))),p=(b,w,S,T,L)=>{let M=e>0?b:w,C=e>0?w:b;i.slab([ct(-x,x,M),m,S],[ct(-x,x,C),m,S],[ct(-f,f,C),g,S],[ct(-f,f,M),g,S],T,L,null,{surf:"stone",uvScale:H0})};p(0,1,a,.2,[l[0]*.48,l[1]*.48,l[2]*.51]);let y=Math.max(2,Math.round(x*2/1.05)),_=d%2?.5/y:0,v=.03/(x*2);for(let b=-1;b<=y;b++){let w=St((b+_)/y+v,0,1),S=St((b+1+_)/y-v,0,1);if(S-w<.05)continue;let T=(d*5+b*11)%7/6-.5,L=.72+(d*7+b*13)%8*.082;p(w,S,a+e*((d+b)%4===0?.075:.11),.062,[l[0]*L*(1+T*.16),l[1]*L*(1+T*.02),l[2]*L*(1-T*.14)])}}if(h()<.7){let d=ct(n,s,.34);i.box(-.09,d,Math.min(a-e*.15,a+e*.15),.09,d+.52,Math.max(a-e*.15,a+e*.15),[.02,.02,.024],null,{chamfer:.05})}}function dw(i,t){let{face:e,hw:n,hd:s,y0:r,h:o,t:a,ops:l,isStone:h,stone:c,stoneDk:u,timber:d,beam:m,daubTone:g,iron:x,rng:f,glow:p,accent:y,storey:_}=t,v=[{u:[1,0,0],n:[0,0,1],half:n,off:s},{u:[0,0,-1],n:[1,0,0],half:s,off:n},{u:[-1,0,0],n:[0,0,-1],half:n,off:s},{u:[0,0,1],n:[-1,0,0],half:s,off:n}][e],b=(D,V,O)=>[v.u[0]*D+v.n[0]*(v.off+O),V,v.u[2]*D+v.n[2]*(v.off+O)],w=(D,V)=>{let O=St(1-Math.max(0,1.6-V)*.3,.55,1);return[D[0]*O,D[1]*O*.99,D[2]*O*.96]},S=(D,V,O,K,F,Z,Q,P,z)=>i.slab(b(D,O,F),b(V,O,F),b(V,K,F),b(D,K,F),Z,Q,null,{surf:P,uvScale:z}),T=v.half/Math.max(1,Math.round(v.half)),L=(D,V,O,K,F=0)=>{let Z=Math.floor((D+v.half)/T+1e-4),Q=Math.ceil((V+v.half)/T-1e-4);for(let P=Z;P<Q;P++){let z=Math.max(D,-v.half+P*T),E=Math.min(V,-v.half+(P+1)*T);if(E-z<.05)continue;let U=P*3+e*5+_*4,G=g(U),Y=(1+(f()-.5)*.09)*(1-F*.14),tt=ra(w(G,(O+K)*.5),(O+K)*.5),st=Math.abs(U);cm(i,b(z,O,-.038),b(E,O,-.038),b(E,K,-.038),b(z,K,-.038),[tt[0]*Y,tt[1]*Y*.995,tt[2]*Y*.985],om*(1+(st*5%3-1)*.11),st*37%23*.135,st*17%19*.142)}},C=h?(D,V,O,K)=>{i.use("stone");let F=ra(w(c,(O+K)*.5),(O+K)*.5);S(D,V,O,K,-.14,.22,[F[0]*.5,F[1]*.5,F[2]*.53],"stone",H0);let Z=V-D,Q=K-O;if(Z<.13||Q<.12)return;let P=Math.max(1,Math.round(Q/.52)),z=Q/P,E=Math.max(1,Math.round(Z/Math.min(1.35,Math.max(.34,Z*.62)))),U=Math.min(.03,Z/(E*6)),G=Math.min(.03,z*.1);for(let Y=0;Y<P;Y++){let tt=Y%2?.5/E:0;for(let st=-1;st<=E;st++){let gt=St(ct(D,V,(st+tt)/E)+U,D,V),it=St(ct(D,V,(st+1+tt)/E)-U,D,V);if(it-gt<.055)continue;let H=(Y*5+st*11+e*7)%7/6-.5,_t=.72+(Y*7+st*13+e*3)%8*.082,ut=[F[0]*_t*(1+H*.16),F[1]*_t*(1+H*.02),F[2]*_t*(1-H*.14)],dt=(Y*3+st*5+e)%5===0?.03:.058;S(gt,it,O+Y*z+G,O+(Y+1)*z-G,-.029,dt,ut,"stone",H0)}}}:(D,V,O,K,F)=>L(D,V,O,K,F),k=[...l].sort((D,V)=>D.x0-V.x0),N=[],A=-v.half;for(let D of k)D.x0>A&&(C(A,D.x0,r,r+o),N.push([A,D.x0])),D.y0>0&&C(D.x0,D.x1,r,r+D.y0),D.y1<o&&C(D.x0,D.x1,r+D.y1,r+o,1),A=D.x1;if(A<v.half&&(C(A,v.half,r,r+o),N.push([A,v.half])),!h){i.use("wood");let D=.085,V=.3,O=(Q,P,z)=>{let E=b(Q-P,0,0),U=b(Q+P,0,D);i.box(Math.min(E[0],U[0]),r,Math.min(E[2],U[2]),Math.max(E[0],U[0]),r+o,Math.max(E[2],U[2]),m(z),null,{chamfer:V})},K=(Q,P,z)=>{let E=b(-v.half,0,0),U=b(v.half,0,D);i.box(Math.min(E[0],U[0]),Q,Math.min(E[2],U[2]),Math.max(E[0],U[0]),P,Math.max(E[2],U[2]),m(z),null,{chamfer:V})};K(r,r+.16,e*2+1),K(r+o-.18,r+o,e*2+4),O(-v.half+.09,.09,e+3),O(v.half-.09,.09,e+6);let F=Math.max(1,Math.round(v.half));for(let Q=1;Q<F*2;Q++){let P=-v.half+Q/(F*2)*v.half*2;k.some(z=>P>z.x0-.16&&P<z.x1+.16)||O(P,.07,Q*3+e+_*2)}let Z=.085;for(let[Q,P]of N){if(P-Q<1.15)continue;let z=(Q+P)*.5>=0,E=z?Q+.14:P-.14-Z,U=z?P-.24-Z:Q+.24,G=r+.15,Y=r+o-.2;i.slab(b(E,G,.03),b(E+Z,G,.03),b(U+Z,Y,.03),b(U,Y,.03),.085,m(e*5+2),null,{surf:"wood"})}}for(let D of k){let V=(D.x0+D.x1)/2;i.use("wood");let O=(Z,Q,P,z,E,U)=>{let G=b(Z,0,E),Y=b(Q,0,U);i.box(Math.min(G[0],Y[0]),P,Math.min(G[2],Y[2]),Math.max(G[0],Y[0]),z,Math.max(G[2],Y[2]),d,null,{chamfer:.2})},K=h?r+D.y0:r,F=h?r+D.y1+.1:r+o;if(O(D.x0-.1,D.x0+.02,K,F,-.02,.09),O(D.x1-.02,D.x1+.1,K,F,-.02,.09),O(D.x0-.1,D.x1+.1,r+D.y1,r+D.y1+.13,-.02,.11),D.y0>.2&&O(D.x0-.13,D.x1+.13,r+D.y0-.11,r+D.y0,-.02,.14),D.kind==="door"){let Z=[d[0]*1.22,d[1]*1.16,d[2]*1.1],Q=4,P=D.x1-D.x0-.06;for(let U=0;U<Q;U++){let G=b(D.x0+.03+P*(U/Q)+.008,0,-.1),Y=b(D.x0+.03+P*((U+1)/Q)-.008,0,-.025-U%2*.012),tt=.86+U*5%4*.075;i.box(Math.min(G[0],Y[0]),r+.02,Math.min(G[2],Y[2]),Math.max(G[0],Y[0]),r+D.y1-.03,Math.max(G[2],Y[2]),[Z[0]*tt,Z[1]*tt,Z[2]*tt],null,{chamfer:.1})}for(let U of[.26,.74]){let G=b(D.x0+.05,0,-.115),Y=b(D.x1-.05,0,-.1),tt=r+D.y1*U;i.box(Math.min(G[0],Y[0]),tt,Math.min(G[2],Y[2]),Math.max(G[0],Y[0]),tt+.1,Math.max(G[2],Y[2]),[d[0]*.82,d[1]*.8,d[2]*.8],null,{chamfer:.22})}i.use("metal");for(let U of[.42,1.52]){let G=b(D.x0+.04,0,-.125),Y=b(D.x0+.62,0,-.105);i.box(Math.min(G[0],Y[0]),r+U,Math.min(G[2],Y[2]),Math.max(G[0],Y[0]),r+U+.09,Math.max(G[2],Y[2]),x,null,{chamfer:.3})}let z=b(D.x1-.2,0,-.135),E=b(D.x1-.1,0,-.11);i.box(Math.min(z[0],E[0]),r+1,Math.min(z[2],E[2]),Math.max(z[0],E[0]),r+1.13,Math.max(z[2],E[2]),x,null,{chamfer:.42})}else{i.use("leather");let Z=b(D.x0+.02,0,-.2),Q=b(D.x1-.02,0,-.17);i.box(Math.min(Z[0],Q[0]),r+D.y0+.02,Math.min(Z[2],Q[2]),Math.max(Z[0],Q[0]),r+D.y1-.02,Math.max(Z[2],Q[2]),[.055,.062,.075],null,{chamfer:.03}),i.use("metal");let P=D.x1-D.x0>.8?2:1;for(let U=1;U<=P;U++){let G=ct(D.x0,D.x1,U/(P+1)),Y=b(G-.022,0,-.21),tt=b(G+.022,0,-.15);i.box(Math.min(Y[0],tt[0]),r+D.y0+.02,Math.min(Y[2],tt[2]),Math.max(Y[0],tt[0]),r+D.y1-.02,Math.max(Y[2],tt[2]),x,null,{chamfer:.3})}let z=b(D.x0,0,-.21),E=b(D.x1,0,-.15);for(let U of[.34,.68]){let G=r+ct(D.y0,D.y1,U);i.box(Math.min(z[0],E[0]),G-.02,Math.min(z[2],E[2]),Math.max(z[0],E[0]),G+.02,Math.max(z[2],E[2]),x,null,{chamfer:.3})}if(f()<.55){let U=b(V,0,-.075);p.push([U[0],r+(D.y0+D.y1)/2,U[2],.55])}if(_>0&&f()<.5){i.use("wood");let U=b(D.x1+.1,0,.02),G=b(D.x1+.16,0,.46);i.box(Math.min(U[0],G[0]),r+D.y0,Math.min(U[2],G[2]),Math.max(U[0],G[0]),r+D.y1,Math.max(U[2],G[2]),y,null,{chamfer:.08});let Y=[y[0]*.62,y[1]*.6,y[2]*.58];for(let tt of[.15,.78]){let st=b(D.x1+.16,0,.05),gt=b(D.x1+.2,0,.43),it=r+ct(D.y0,D.y1,tt);i.box(Math.min(st[0],gt[0]),it,Math.min(st[2],gt[2]),Math.max(st[0],gt[0]),it+.09,Math.max(st[2],gt[2]),Y,null,{chamfer:.3})}}}}}function lm(i,t=null){let e=We(i);t=t||ue(e,["barrel","crate","woodpile","sack","trough"]);let n=new nn,s=te(ue(e,cn.wood),.12,e),r=te(ue(e,cn.woodDk),.1,e),o=te(ue(e,cn.metalDk),.08,e);if(t==="barrel"){let h=Tt(e,.62,.86),c=Tt(e,.24,.32);n.use("wood"),n.tube([{p:[0,0,0],rx:c*.86,rz:c*.86,color:r},{p:[0,h*.3,0],rx:c,rz:c,color:s},{p:[0,h*.7,0],rx:c,rz:c,color:s},{p:[0,h,0],rx:c*.86,rz:c*.86,color:r}],12,{rng:e}),n.use("metal");for(let u of[.18,.52,.86])n.tube([{p:[0,h*u-.03,0],rx:c*1.03,rz:c*1.03,color:o},{p:[0,h*u+.03,0],rx:c*1.03,rz:c*1.03,color:o}],12,{capStart:!1,capEnd:!1})}else if(t==="crate"){let h=Tt(e,.42,.66);n.use("wood"),n.box(-h/2,0,-h/2,h/2,h,h/2,s,null,{chamfer:.08});for(let c of[-1,1])for(let u of[.14,h-.14])n.box(-h/2-.015,u-.035,c*h/2-.015,h/2+.015,u+.035,c*h/2+.015,r,null,{chamfer:.25})}else if(t==="woodpile"){n.use("wood");let h=3,c=4;for(let u=0;u<h;u++)for(let d=0;d<c-u;d++){let m=Tt(e,.055,.085);n.tube([{p:[(d-(c-u-1)/2)*.19+u*.09,m+u*.17,-.34],rx:m,rz:m,color:u%2?s:r,up:[0,1,0]},{p:[(d-(c-u-1)/2)*.19+u*.09,m+u*.17,.34],rx:m,rz:m,color:u%2?s:r,up:[0,1,0]}],8,{rng:e})}}else if(t==="sack"){n.use("cloth");let h=Tt(e,.42,.6),c=Tt(e,.18,.26);n.tube([{p:[0,0,0],rx:c*.9,rz:c*.9,color:s,fold:{amp:.06,freq:5}},{p:[0,h*.45,0],rx:c*1.1,rz:c*1.05,color:s,fold:{amp:.08,freq:5}},{p:[0,h*.86,0],rx:c*.62,rz:c*.6,color:s,fold:{amp:.1,freq:5}},{p:[0,h,0],rx:c*.3,rz:c*.3,color:r,fold:{amp:.12,freq:5}}],11,{rng:e})}else{n.use("wood");let h=Tt(e,.9,1.3),c=Tt(e,.36,.5),u=Tt(e,.3,.42);n.box(-h/2,0,-c/2,h/2,u,c/2,s,null,{chamfer:.1}),n.box(-h/2+.07,u-.05,-c/2+.07,h/2-.07,u,c/2-.07,[.04,.05,.055],null,{chamfer:.05})}let a=new le(n.geometry(),$e());a.castShadow=!0,a.receiveShadow=!0;let l=new Ae;return l.add(a),l.rotation.y=e()*Math.PI*2,l}var IA=Object.keys(B0);var pw=["#4a3c2c","#3e3226","#544435","#362b20","#5a4832"],mw=["#8a8175","#7c7367","#958c7f","#6e675c"],gw=["#6d5427","#7a5b2b","#5c4722","#84632f","#634b23"],hm=["#3c4a2e","#455336","#334027","#4e5c3b","#3a472c"],xw=["#2e3b2b","#26331f","#35422e","#293725","#313e28"],_w=["#584c3d","#655645","#4a4034"],W0={oak:{h:[6.5,10.5],lean:.1,splits:3,depth:3,canopy:1,dead:.1,taper:.62},pine:{h:[8,14],lean:.05,splits:0,depth:1,canopy:.55,dead:.05,taper:.34},birch:{h:[6,9],lean:.16,splits:2,depth:3,canopy:.72,dead:.12,taper:.5},dead:{h:[5,8.5],lean:.22,splits:3,depth:3,canopy:0,dead:1,taper:.55},shrub:{h:[.9,1.8],lean:.2,splits:2,depth:2,canopy:1.55,dead:.1,taper:.6,dense:!0}};function um(i,t=null,e={}){let n=We(i);t=t||ue(n,["oak","oak","pine","birch","dead","oak"]);let s=W0[t]||W0.oak,r=e.height??Tt(n,s.h[0],s.h[1]),o=n()<s.dead,a=!!s.dense,l=te(ue(n,t==="birch"?mw:pw),.14,n),h=o?_w:t==="pine"?xw:n()<.18?gw:hm,c=te(ue(n,h),.16,n),u=te(ue(n,h),.16,n),d=te(ue(n,hm),.16,n),m=n()*Math.PI*2,g=Math.cos(m),x=Math.sin(m),f=new nn,p=[];function y(S,T,L,M,C,k,N,A,D){let V=Math.max(2,4-D),O=[],K=S,F=T,Z=L,Q=M,P=C,z=k;for(let G=0;G<=V;G++){let Y=G/V;if(O.push({p:[K,F,Z],rx:A*ct(1,s.taper,Y),rz:A*ct(1,s.taper,Y),color:[l[0]*(1-Y*.12),l[1]*(1-Y*.12),l[2]*(1-Y*.12)],surf:"bark"}),G===V)break;let tt=N/V;K+=Q*tt,F+=P*tt,Z+=z*tt,P-=.1*(1-D*.2),Q+=(n()-.5)*.34,z+=(n()-.5)*.34;let st=Math.hypot(Q,P,z)||1;Q/=st,P/=st,z/=st}f.tube(O,Math.max(4,8-D*2),{rng:n,capEnd:D>=s.depth-1});let E=O[O.length-1];if(D>=1&&(p.push({p:O[Math.max(1,V-1)].p,r:A*.55,inner:!0}),V>=3)){let G=O[V-1].p,Y=O[V].p;p.push({p:[(G[0]+Y[0])/2,(G[1]+Y[1])/2,(G[2]+Y[2])/2],r:A*.44,inner:!0})}if(D>=s.depth-1){p.push({p:E.p,r:A});return}let U=(D<2?3:2)+(n()<.45?1:0);for(let G=0;G<U;G++){let Y=G/U*Math.PI*2+n()*1.4,tt=Tt(n,.42,.78)*(t==="pine"?1:1.22),st=Math.cos(Y)*tt+g*.18,gt=Math.sin(Y)*tt+x*.18,it=n()<.34?Tt(n,1.1,1.9):Tt(n,.28,.78);st+=Q*.5,it+=P*.5,gt+=z*.5;let H=Math.hypot(st,it,gt)||1;y(E.p[0],E.p[1],E.p[2],st/H,it/H,gt/H,N*Tt(n,.52,.7),A*Tt(n,.52,.66),D+1)}}let _=r*(t==="pine"?.03:.045)*Tt(n,.9,1.15);f.use("bark");for(let S=0;S<5;S++){let T=S/5*Math.PI*2+n();f.tube([{p:[Math.cos(T)*_*2,0,Math.sin(T)*_*2],rx:_*.44,rz:_*.44,color:l,surf:"bark"},{p:[Math.cos(T)*_*.7,_*1.5,Math.sin(T)*_*.7],rx:_*.52,rz:_*.52,color:l,surf:"bark"}],6,{rng:n})}let v=s.lean;if(t!=="pine"&&y(0,0,0,Tt(n,-v,v),1,Tt(n,-v,v),r*.46,_,0),t==="pine"){let S=r*1.02,T=6,L=[],M=0,C=0,k=0,N=Tt(n,-v,v)*.5,A=Tt(n,-v,v)*.5;for(let z=0;z<=T;z++){let E=z/T;L.push({p:[M,C,k],rx:_*ct(1,.16,E),rz:_*ct(1,.16,E),color:[l[0]*(1-E*.16),l[1]*(1-E*.16),l[2]*(1-E*.16)],surf:"bark"}),M+=N*(S/T),C+=S/T,k+=A*(S/T),N+=(n()-.5)*.035,A+=(n()-.5)*.035}f.use("bark"),f.tube(L,7,{rng:n});let D=z=>{let E=St(z/S,0,1)*T,U=Math.min(T-1,Math.floor(E)),G=E-U;return[ct(L[U].p[0],L[U+1].p[0],G),ct(L[U].p[2],L[U+1].p[2],G)]};f.use("foliage");let V=Math.round(Tt(n,10,13)),O=r*.13,K=r*.97,F=(K-O)/(V-1),Z=[],Q=[];for(let z=0;z<V;z++){let E=z/(V-1);Z.push(ct(O,K,E)+Tt(n,-.2,.2)*F),Q.push(ct(r*.3,r*.055,Math.pow(E,.8))*Tt(n,.92,1.1))}for(let z=1;z<V;z++)Z[z]=Math.max(Z[z],Z[z-1]+F*.55);let P=[0,1,0];for(let z=0;z<V;z++){let E=z/(V-1),U=Z[z],G=Q[z],[Y,tt]=D(U),st=.74+.28*E,gt=c.map(q=>q*st),it=u.map(q=>q*st*Tt(n,.86,1.06)),H=z+1<V?Z[z+1]+Q[z+1]*.22:U+F*1.1,_t=it.map(q=>q*.78);f.tube([{p:[Y,U-G*.3,tt],rx:G*.16,rz:G*.16,color:_t,surf:"foliage",fold:{amp:.3,freq:6,phase:n()*6}},{p:[Y,ct(U,H,.55),tt],rx:G*.1,rz:G*.1,color:_t,surf:"foliage",fold:{amp:.28,freq:6,phase:n()*6}},{p:[Y,H,tt],rx:G*.035,rz:G*.035,color:gt,surf:"foliage"}],5,{rng:n,capStart:!1});let ut=22+Math.floor(n()*9),dt=n()*Math.PI*2;for(let q=0;q<ut;q++){let nt=dt+q/ut*Math.PI*2+Tt(n,-.22,.22),$=Math.cos(nt),I=Math.sin(nt),R=U+Tt(n,-.3,.24)*F,j=G*Tt(n,.42,1.24),ot=n()*6,rt=Tt(n,-.22,.34)*j,pt=j*Tt(n,.24,.7),mt=G*Tt(n,.036,.062),vt=(wt,Et)=>({p:[Y+$*j*wt,R+rt*wt-pt*wt*wt,tt+I*j*wt],rx:Et,rz:Et*.62,up:P,color:wt<.5?it:gt,surf:"foliage",fold:{amp:.52,freq:3,phase:ot}});f.tube([vt(.1,mt*.42),vt(.45,mt),vt(.8,mt*.88),vt(1,mt*.2)],3,{rng:n,capStart:!1,capEnd:!1})}}}else if(s.canopy>0&&!o){if(a)for(let M=0;M<4;M++){let C=M/4*Math.PI*2+n();p.push({p:[Math.cos(C)*_*2.4,r*(.06+n()*.14),Math.sin(C)*_*2.4],r:_*.5,inner:!0})}let S=1/0,T=-1/0;for(let M of p)M.p[1]<S&&(S=M.p[1]),M.p[1]>T&&(T=M.p[1]);let L=Math.max(.001,T-S);for(let M of p){let C=St((M.p[1]-S)/L,0,1);if(!a&&n()<(M.inner?.3:.14)+.24*(1-C))continue;let k=(a?2:M.inner?1:2)+(n()<(M.inner?.4:.45)?1:0);for(let N=0;N<k;N++){let A=n()*Math.PI*2,D=Tt(n,.55,1.45)*r*(M.inner?.055:.082)*s.canopy,V=M.p[0]+Math.cos(A)*D+g*D*.45,O=M.p[1]+Tt(n,-1.95,.85)*r*.055*(a?1.5:1),K=M.p[2]+Math.sin(A)*D+x*D*.45,F=2+(n()<(M.inner?.45:.75)?1:0)+(a?1:0);f.tube([{p:M.p,rx:M.r*.6,rz:M.r*.6,color:l,surf:"bark"},{p:[V,O,K],rx:M.r*.22,rz:M.r*.22,color:l,surf:"bark"}],4,{rng:n,capStart:!1,capEnd:!1}),f.use("foliage");for(let Z=0;Z<F;Z++){let Q=ct(.34,1.06,(Z+.5)/F),P=ct(M.p[0],V,Q),z=ct(M.p[1],O,Q),E=ct(M.p[2],K,Q),U=r*s.canopy*(M.inner?.78:1)*(n()<.35?Tt(n,.015,.028):Tt(n,.029,.05)),G=U*.85,Y=P+Tt(n,-G,G),tt=E+Tt(n,-G,G),st=z+U*.18+Tt(n,-G*.6,G*.9);a&&(st=Math.max(U*.55,st));let gt=St((Y*g+tt*x)/(r*.3)*.5+.5,0,1),it=St(.56+C*.38+gt*.22+Tt(n,-.1,.1),.5,1.06),H=n()<.22?d:n()<.5?c:u;f.sphere(Y,st,tt,U*Tt(n,1,1.45),U*Tt(n,.48,.78),U*Tt(n,1,1.45),[H[0]*it,H[1]*it,H[2]*it],null,{sides:5,stacks:2,noise:.78,rng:n,surf:"foliage"})}}}}let b=new le(f.geometry(),$e());b.castShadow=!0,b.receiveShadow=!0;let w=new Ae;return w.add(b),w.rotation.y=n()*Math.PI*2,w.userData.forge={species:t,height:r,radius:_},w}function yw(i,t,e,n,s,r,o,a){for(let l=0,h=2+(a()<.55?1:0);l<h;l++){let c=a()*2-1,u=Tt(a,-.35,.4),d=a()*2-1,m=Math.hypot(c,u,d)||1;c/=m,u/=m,d/=m;let g=o*Tt(a,.38,.66),x=o*.045;for(let f=t;f<e;f++){let p=i.p[f*3]-n,y=i.p[f*3+1]-s,_=i.p[f*3+2]-r,v=p*c+y*u+_*d-g;if(v<=0)continue;let b=x*Math.sin(p*9.1+_*6.3)*Math.cos(y*7.7-p*4.1);i.p[f*3]-=c*(v-b),i.p[f*3+1]-=u*(v-b),i.p[f*3+2]-=d*(v-b)}}}function fm(i,t={}){let e=We(i),n=new nn,s=te(ue(e,[cn.stoneDk[0],cn.stoneDk[1],cn.stone[1],cn.stone[3]]),.16,e),r=1+Math.floor(e()*3),o=t.size??Tt(e,.5,1.6);for(let h=0;h<r;h++){let c=o*Tt(e,.45,1),u=Tt(e,-o,o)*.5,d=Tt(e,-o,o)*.5,m=c*Tt(e,.02,.2),g=n.count,x=Tt(e,.84,1.12);n.sphere(u,m,d,c,c*Tt(e,.62,.9),c*Tt(e,.8,1.2),[s[0]*x,s[1]*x,s[2]*x],null,{sides:9,stacks:5,noise:.4,rng:e,surf:"stone"});let f=n.count;yw(n,g,f,u,m,d,c,e);let p=c*.26;for(let y=g;y<f;y++){let _=n.p[y*3+1];if(_<p){let w=St(1-_/p,0,1),S=1+w*.18,T=1-w*.5;n.p[y*3]=u+(n.p[y*3]-u)*S,n.p[y*3+2]=d+(n.p[y*3+2]-d)*S,n.p[y*3+1]=_-w*w*c*.3,n.c[y*3]*=T,n.c[y*3+1]*=T,n.c[y*3+2]*=T}let v=St((_-m)/(c*.9)*.5+.5,0,1),b=.9+v*.12;n.c[y*3]*=b*1.005,n.c[y*3+1]*=b,n.c[y*3+2]*=b*.995}}let a=new le(n.geometry({wear:.26}),$e());a.castShadow=!0,a.receiveShadow=!0;let l=new Ae;return l.add(a),l.rotation.y=e()*Math.PI*2,l}var NA=Object.keys(W0);var mm=["#625934","#544c2c","#6d623b","#5d5431"],gm=["#3e381f","#372f1b"],xm=["#4a351a","#443019","#513a1f","#3f2d16"],vw=["house","house","house","house","store","store","house","tavern","forge","tower"],Mw={tower:2,tavern:2,forge:2},bw=[["tavern","tavern"],["inn","tavern"],["alehouse","tavern"],["hall","tavern"],["forge","forge"],["smith","forge"],["kiln","forge"],["mill","forge"],["market","store"],["store","store"],["shop","store"],["stall","store"],["granary","store"],["temple","tower"],["church","tower"],["shrine","tower"],["chapel","tower"],["watch","tower"],["tower","tower"],["keep","tower"],["gate","tower"],["house","house"],["home","house"],["hut","house"],["cottage","house"],["croft","house"]],ww=[["square","square"],["plaza","square"],["commons","square"],["green","square"],["yard","square"],["well","well"],["fountain","well"],["cistern","well"],["spring","well"],["gate","gate"],["road","gate"],["bridge","gate"],["crossroad","gate"],["ford","gate"],["wall","gate"]],_m=i=>String(i.id||"").toLowerCase().replace(/^place:/,"")+" "+String(i.name||"").toLowerCase();function Sw(i){let t=_m(i);for(let[e,n]of ww)if(t.includes(e))return n;return"building"}function Ew(i){let t=_m(i);for(let[e,n]of bw)if(t.includes(e))return n;return["house","store","house","tavern"][Vi(t)%4]}function ym(i,t,e,n){let s=n[0]-e[0],r=n[1]-e[1],o=i-e[0],a=t-e[1],l=s*s+r*r||1,h=St((o*s+a*r)/l,0,1),c=e[0]+s*h,u=e[1]+r*h;return{d:Math.hypot(i-c,t-u),t:h,cx:c,cz:u}}function dm(i,t,e){let n={d:1/0,w:6};for(let s of e){let r=ym(i,t,s.a,s.b);r.d<n.d&&(n={d:r.d,w:s.w,cx:r.cx,cz:r.cz})}return n}var Qc={house:{w:[4.2,6],d:[4,5.6],civic:0},store:{w:[4.8,6.4],d:[4.4,5.6],civic:1},forge:{w:[5.4,6.8],d:[4.8,6],civic:1},tavern:{w:[6.4,8.4],d:[5.2,6.8],civic:1},tower:{w:[3.6,4.4],d:[3.6,4.4],civic:1}},pm=i=>Qc[i].w[1]*Qc[i].d[1];function Tw(i){let t=i.map(o=>Array.isArray(o.coords)&&o.coords.length>=2?[+o.coords[0],+o.coords[1]]:null),e=t.filter(Boolean);if(!e.length)return i.map((o,a)=>[Math.cos(a*2.399)*.7,a/Math.max(1,i.length-1)*2-1]);let n=0,s=0;for(let o of e)n+=o[0],s+=o[1];n/=e.length,s/=e.length;let r=0;for(let o of e)r=Math.max(r,Math.abs(o[0]-n),Math.abs(o[1]-s));return r=r||1,t.map((o,a)=>o?[(o[0]-n)/r,(o[1]-s)/r]:[Math.cos(a*2.399)*.8,Math.sin(a*2.399)*.8])}function vm(i,t){let e=We(i+":gate:spec"),n=2.5,s=t*.34,r=Tt(e,7,8.6),o=Tt(e,6.4,9);return{H:r,TW:n,opening:s,WW:o,WH:r*.46,WT:1.05,halfX:s+n+o+.32,halfZ:n/2+1.9}}function Mm(i,{length:t=70,mainWidth:e=7.2,places:n=[],maxBuildings:s=30}={}){let r=We(i+":town"),o=[{a:[0,-t/2],b:[0,t/2],w:e,main:!0}],a={c:[Tt(r,-1.5,1.5),Tt(r,-t*.1,t*.06)],r:Tt(r,8,10.5)},l=[-t*Tt(r,.28,.34),t*Tt(r,.2,.28)];for(let k of l){let N=Tt(r,15,21);o.push({a:[-N,k],b:[N,k],w:Tt(r,4.4,5.6)})}let h={z:t/2-3,w:e+3.6};Object.assign(h,vm(i,h.w));let c=(k,N,A)=>Math.abs(k)<h.halfX+1+A*.7&&Math.abs(N-h.z)<h.halfZ+2.2+A*.7,u=[],d=(k,N,A)=>{if(Math.hypot(k-a.c[0],N-a.c[1])<a.r+A*.75||c(k,N,A))return!1;for(let D of o)if(ym(k,N,D.a,D.b).d<D.w/2+A*.8)return!1;for(let D of u)if(Math.hypot(k-D.x,N-D.z)<A+D.rad+.7)return!1;return!0},m=[];for(let k of o){let N=k.a[0],A=k.a[1],D=k.b[0],V=k.b[1],O=Math.hypot(D-N,V-A),K=(D-N)/O,F=(V-A)/O,Z=-F,Q=K;for(let P of[-1,1])for(let z=2.4;z<O-3;z+=1.5){let E=Math.hypot(N+K*z-a.c[0],A+F*z-a.c[1]);m.push({road:k,side:P,t:z,ax:N,az:A,dx:K,dz:F,nx:Z,nz:Q,prom:(k.main?1:0)+1.6/(1+Math.max(0,E-a.r)*.2)})}}let g=new Array(m.length).fill(!1),x=(k,N,A)=>{let D=k.road.w/2+A+N/2;return[k.ax+k.dx*k.t+k.nx*k.side*D,k.az+k.dz*k.t+k.nz*k.side*D]},f=(k,N,A,D,V)=>{let[O,K]=x(k,A,D),F=(N+A)/4;if(!d(O,K,F))return!1;u.push({...V,x:O,z:K,yaw:Math.atan2(-k.nx*k.side,-k.nz*k.side),w:N,d:A,rad:F,road:k.road.main?"main":"lane"});for(let Z=0;Z<m.length;Z++){let Q=m[Z];g[Z]||Q.road!==k.road||Q.side!==k.side||Math.abs(Q.t-k.t)<N*.6+1&&(g[Z]=!0)}return!0},p=Tw(n),y=Math.max(18,t*.42),_=[],v={square:null,well:null,gate:null},b={},w=[];n.forEach((k,N)=>{let A=k.role||Sw(k);if(A!=="building"){v[A]?b[k.id]=A:v[A]=k.id,_.push(k.id);return}w.push({p:k,n:p[N],kind:k.kind||Ew(k)})}),w.sort((k,N)=>pm(N.kind)-pm(k.kind));for(let k of w){let N=Qc[k.kind],A=Tt(r,N.w[0],N.w[1]),D=Tt(r,N.d[0],N.d[1]),V=k.n[0]*22,O=k.n[1]*y,K=[];for(let Q=0;Q<m.length;Q++){if(g[Q])continue;let[P,z]=x(m[Q],D,1.1);K.push([Math.hypot(P-V,z-O)-m[Q].prom*(1.8+1.8*N.civic),Q])}K.sort((Q,P)=>Q[0]-P[0]);let F={kind:k.kind,id:k.p.id,name:k.p.name,named:!0},Z=!1;for(let Q of[1.1,2.6,4.4]){for(let[,P]of K)if(f(m[P],A,D,Q,F)){Z=!0;break}if(Z)break}if(!Z){let Q=Vi(k.p.id)%628/100;for(let P=0;P<60&&!Z;P++){let z=Q+P*.31,E=24+P*.55,U=Math.cos(z)*E,G=Math.sin(z)*E*1.2,Y=(A+D)/4;if(!d(U,G,Y))continue;let tt=dm(U,G,o);u.push({...F,x:U,z:G,yaw:Math.atan2(tt.cx-U,tt.cz-G),w:A,d:D,rad:Y,road:"lane"}),Z=!0}}Z&&_.push(k.p.id)}let S={};for(let k of u)S[k.kind]=(S[k.kind]||0)+1;for(let k=0;k<m.length&&u.length<s;k++){if(g[k])continue;let N=ue(r,vw);(S[N]||0)>=(Mw[N]??99)&&(N="house");let A=Qc[N],D=Tt(r,A.w[0],A.w[1]),V=Tt(r,A.d[0],A.d[1]);for(let O of[Tt(r,.5,1.9),3.1,5])if(f(m[k],D,V,O,{kind:N})){S[N]=(S[N]||0)+1;break}}let T=[];for(let k of u){if(r()>.55)continue;let N=1+Math.floor(r()*2);for(let A=0;A<N;A++){let D=Tt(r,-k.w*.4,k.w*.4),V=k.d/2+Tt(r,.35,.75);T.push({x:k.x+Math.sin(k.yaw)*V+Math.cos(k.yaw)*D,z:k.z+Math.cos(k.yaw)*V-Math.sin(k.yaw)*D})}}let L=[];for(let k=0;k<90&&L.length<26;k++){let N=Tt(r,-34,34),A=Tt(r,-t/2-6,t/2+6),D=dm(N,A,o);D.d<D.w/2+2.2||c(N,A,1.6)||Math.hypot(N-a.c[0],A-a.c[1])<a.r+2||u.some(V=>Math.hypot(N-V.x,A-V.z)<V.rad+2.4)||L.some(V=>Math.hypot(N-V.x,A-V.z)<3.4)||L.push({x:N,z:A})}let M=r()*Math.PI*2,C=[a.c[0]+Math.cos(M)*a.r*.4,a.c[1]+Math.sin(M)*a.r*.4];return{seed:i,roads:o,square:a,gate:h,wellAt:C,landmarks:v,alias:b,buildings:u,props:T,trees:L,length:t,spawn:[a.c[0],a.c[1]-a.r*.45],anchored:_,unplaced:n.filter(k=>!_.includes(k.id)).map(k=>k.id)}}function Aw(i){let t=We(i+":well"),e=new nn,n=$c(te(ue(t,mm),.14,t)),s=$c(te(ue(t,gm),.1,t)),r=G0(te(ue(t,xm),.12,t)),o=[r[0]*.7,r[1]*.68,r[2]*.66],a=te(ue(t,cn.metalDk),.08,t),l=Tt(t,1.05,1.35);e.use("stone"),e.tube([{p:[0,0,0],rx:l*1.1,rz:l*1.1,color:s,surf:"stone"},{p:[0,.16,0],rx:l*1.04,rz:l*1.04,color:n,surf:"stone"},{p:[0,.72,0],rx:l,rz:l,color:n,surf:"stone"},{p:[0,.86,0],rx:l*1.07,rz:l*1.07,color:s,surf:"stone"}],16,{rng:t,capStart:!1,capEnd:!1}),e.tube([{p:[0,.84,0],rx:l*.8,rz:l*.8,color:[.02,.02,.025],surf:"stone"},{p:[0,-1.4,0],rx:l*.72,rz:l*.72,color:[.01,.01,.012],surf:"stone"}],16,{capStart:!1}),e.use("wood");for(let u of[-1,1])e.box(u*l*.82-.075,.8,-.075,u*l*.82+.075,2.05,.075,r,null,{chamfer:.2});for(let u of[-1,1])for(let m=0;m<6;m++){let g=Math.max(0,m/6-.06),x=(m+1)/6,f=u*ct(l*.95,0,g),p=u*ct(l*.95,0,x),y=ct(2.02,2.46,g),_=ct(2.02,2.46,x);for(let v=0;v<3;v++){let b=ct(-l*1.25,l*1.25,v/3),w=ct(-l*1.25,l*1.25,(v+1)/3),S=.78+(m*7+v*11+(u>0?3:0))%5*.11,T=[r[0]*S,r[1]*S,r[2]*S],L=[b,y,f],M=[w,y,f],C=[w,_,p],k=[b,_,p];u>0?e.slab(L,M,C,k,.055,T,null,{surf:"wood"}):e.slab(L,k,C,M,.055,T,null,{surf:"wood"})}}e.box(-l*1.3,2.43,-.075,l*1.3,2.55,.075,o,null,{chamfer:.3}),e.tube([{p:[-l*.8,1.72,0],rx:.075,rz:.075,color:r,up:[0,1,0],surf:"wood"},{p:[l*.8,1.72,0],rx:.075,rz:.075,color:r,up:[0,1,0],surf:"wood"}],8,{rng:t}),e.use("metal"),e.box(-.02,.95,-.02,.02,1.7,.02,a,null,{chamfer:.3}),e.box(-.17,.74,-.17,.17,.98,.17,a,null,{chamfer:.14});let h=new le(e.geometry(),$e());h.castShadow=!0,h.receiveShadow=!0;let c=new Ae;return c.add(h),c.rotation.y=t()*Math.PI*2,c}function Rw(i,t=10){let e=We(i+":gate"),n=new nn,s=V0(te(ue(e,mm),.12,e)),r=V0(te(ue(e,gm),.1,e)),o=G0(te(ue(e,xm),.12,e)),a=te(ue(e,cn.metalDk),.08,e),{H:l,TW:h,opening:c,WW:u,WH:d,WT:m}=vm(i,t);n.use("stone");for(let w of[-1,1]){let S=w*(c+h/2),T=.07;n.box(S-h/2+T,0,-h/2+T,S+h/2-T,l,h/2-T,r,null,{chamfer:.02});let L=.4;for(let M=0;M*L<l;M++){let C=M*L,k=Math.min(L,l-C)-.022;if(k<.12)break;for(let N of[0,1,2,3]){let A=N%2===0,D=N<2?1:-1,V=2+(M+N)%2,O=(M%2?.5:0)/V;for(let K=-1;K<=V;K++){let F=St((K+O)/V,0,1),Z=St((K+1+O)/V,0,1);if(Z-F<.06)continue;let Q=.018,P=ct(-h/2,h/2,F)+Q,z=ct(-h/2,h/2,Z)-Q,E=.86+(M*7+K*13+N*3)%5*.07,U=[s[0]*E,s[1]*E,s[2]*E],G=h/2-((M+K)%3===0?.012:0);A?n.box(S+P,C,D*(G-.02)-(D>0?0:T*1.2),S+z,C+k,D*G+(D>0?T*1.2:0)*0,U,null,{chamfer:.14}):n.box(S+D*(G-.02)-(D>0,0),C,P,S+D*G,C+k,z,U,null,{chamfer:.14})}}}n.box(S-h/2-.22,l,-h/2-.22,S+h/2+.22,l+.28,h/2+.22,s,null,{chamfer:.18});for(let M=0;M<5;M++){let C=(M+.5)/5,k=ct(S-h/2-.18,S+h/2+.18,C);n.box(k-.2,l+.28,-h/2-.18,k+.2,l+.95,h/2+.18,r,null,{chamfer:.12})}}let g=l*.44,x=c,f=13,p=(w,S)=>[-Math.cos(w)*S,g+Math.sin(w)*S,0];for(let w=0;w<f;w++){let S=w/f*Math.PI,T=(w+1)/f*Math.PI,L=.012,M=x,C=x+.62,k=p(S+L,M),N=p(T-L,M),A=p(T-L,C),D=p(S+L,C),V=Math.abs(w-(f-1)/2)<.6;n.slab([k[0],k[1],-h/2],[N[0],N[1],-h/2],[N[0],N[1],h/2],[k[0],k[1],h/2],.02,s,null,{surf:"stone"}),n.slab([k[0],k[1],0],[N[0],N[1],0],[A[0],A[1],0],[D[0],D[1],0],h+(V?.22:0),w%2?s:r,null,{surf:"stone"})}let y=g+x+.62;for(let w=0;w<10;w++){let S=w/10,T=(w+1)/10,L=ct(g,y,S),M=ct(g,y,T),C=Math.asin(St((M-g)/x,-1,1)),k=Math.cos(C)*(x+.62);for(let N of[-1,1])n.box(Math.min(N*k,N*(c+h)),L,-h/2,Math.max(N*k,N*(c+h)),M,h/2,w%2?s:r,null,{chamfer:.05})}n.box(-c-h,y,-h/2-.12,c+h,Math.max(y+.5,l),h/2+.12,s,null,{chamfer:.05}),n.use("wood");let _=g+x*.55;for(let w of[-1,1])for(let T=0;T<6;T++){let L=T/6+.006,M=(T+1)/6-.006,C=[ct(w*c*.98,w*c*.3,L),0,ct(-h/2+.1,-h/2-1.7,L)],k=[ct(w*c*.98,w*c*.3,M),0,ct(-h/2+.1,-h/2-1.7,M)],N=.88+T%3*.08;n.slab([C[0],0,C[2]],[k[0],0,k[2]],[k[0],_,k[2]],[C[0],_,C[2]],.2+T%2*.03,[o[0]*N,o[1]*N,o[2]*N],null,{surf:"wood"})}n.use("metal");for(let w of[-1,1])for(let S of[_*.2,_*.62])n.box(Math.min(w*c*.96,w*c*.36),S,-h/2-1.8,Math.max(w*c*.96,w*c*.36),S+.16,-h/2+.2,a,null,{chamfer:.3});n.use("stone");for(let w of[-1,1]){let S=w*(c+h),T=S+w*u;n.box(Math.min(S,T),0,-m/2+.07,Math.max(S,T),d,m/2-.07,r,null,{chamfer:.03});let L=Math.max(3,Math.round(d/.44)),M=d/L,C=Math.max(2,Math.round(u/1.2));for(let k=0;k<L;k++){let N=k%2?.5/C:0;for(let A=-1;A<=C;A++){let D=St((A+N)/C,0,1),V=St((A+1+N)/C,0,1);if(V-D<.07)continue;let O=.82+(k*7+A*13)%6*.076,K=[s[0]*O,s[1]*O,s[2]*O],F=ct(S,T,D),Z=ct(S,T,V);for(let Q of[-1,1])n.box(Math.min(F,Z)+.028,k*M+.028,Q*(m/2-.06),Math.max(F,Z)-.028,(k+1)*M-.028,Q*(m/2+.02),K,null,{chamfer:.16})}}n.box(Math.min(S,T)-.1,d,-m/2-.14,Math.max(S,T)+.1,d+.22,m/2+.14,s,null,{chamfer:.22});for(let k=0;k<Math.round(u/1.5);k++){let N=(k+.5)/Math.round(u/1.5),A=ct(S,T,N);n.box(A-.32,d+.22,-m/2-.1,A+.32,d+.22+.62*(1-N*.55),m/2+.1,r,null,{chamfer:.12})}}let v=new le(n.geometry(),$e());v.castShadow=!0,v.receiveShadow=!0;let b=new Ae;return b.add(v),b}function bm(i,t,{props:e=!0,nature:n=!0}={}){let s=new Ae,r=[],o=[],a={},l=new W(0,1,0),h=x=>x.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)});for(let x=0;x<t.buildings.length;x++){let f=t.buildings[x],p=am(i+":"+(f.id||"b"+x),f.kind,{w:f.w,d:f.d});p.position.set(f.x,0,f.z),p.rotation.y=f.yaw,h(p),s.add(p);let y=[];for(let _ of p.userData.forge.glow){let v=new W(_[0],_[1],_[2]).applyAxisAngle(l,f.yaw);r.push([f.x+v.x,v.y,f.z+v.z,_[3]]);let b={bx:f.x,bz:f.z,lx:v.x,ly:v.y,lz:v.z,s:_[3]};o.push(b),y.push(b)}f.id&&(a[f.id]={id:f.id,name:f.name,kind:f.kind,group:p,glow:y,x:f.x,z:f.z,yaw:f.yaw,height:p.userData.forge.height,w:f.w,d:f.d,yard:[f.x+Math.sin(f.yaw)*(f.d/2+2.6),f.z+Math.cos(f.yaw)*(f.d/2+2.6)]})}let c=t.wellAt||t.square.c,u=Aw(i);u.position.set(c[0],0,c[1]),h(u),s.add(u);let d=Rw(i,t.gate.w);d.position.set(0,0,t.gate.z),h(d),s.add(d);let m=t.landmarks||{},g=(x,f,p,y,_,v,b,w=1)=>{x&&(v||(v=new Ae,v.position.set(p,0,y),s.add(v)),a[x]={id:x,name:x,kind:f,group:v,glow:[],x:p,z:y,yaw:0,height:_,w:b*2,d:b*2,yard:[p,y+b*w]})};g(m.square,"square",t.square.c[0],t.square.c[1],1.8,null,t.square.r*.6),g(m.well,"well",c[0],c[1],2.6,u,2.6),g(m.gate,"gate",0,t.gate.z,8.4,d,5,-1);for(let x in t.alias||{}){let f=a[m[t.alias[x]]];f&&(a[x]={...f,id:x,name:x})}if((t.unplaced||[]).forEach((x,f)=>{if(a[x])return;let p=Vi(x)%628/100,y=t.square.r*.72;g(x,"square",t.square.c[0]+Math.cos(p)*y,t.square.c[1]+Math.sin(p)*y,1.8,null,2.4)}),e&&t.props.forEach((x,f)=>{let p=lm(i+":pp"+f);p.position.set(x.x,0,x.z),h(p),s.add(p)}),n){t.trees.forEach((x,f)=>{let p=um(i+":tt"+f);p.position.set(x.x,0,x.z),h(p),s.add(p)});for(let x=0;x<10;x++){let f=fm(i+":rk"+x,{size:.4+x%3*.25}),p=t.trees[x*2%Math.max(1,t.trees.length)];if(!p)break;f.position.set(p.x+1.8,0,p.z-1.4),h(f),s.add(f)}}return{group:s,lights:r,glowSites:o,places:a,well:u,gate:d,layout:t,roads:t.roads,spawn:t.spawn,unplaced:(t.unplaced||[]).filter(x=>!a[x])}}var Cw=performance.now();window.__boot={};var Es=i=>{window.__boot[i]=+(performance.now()-Cw).toFixed(1)},me=i=>document.getElementById(i),wm=i=>{let t=document.createElement("div");return t.textContent=i??"",t.innerHTML};function rf(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var ml={predawn:{skyTop:"#16315c",skyBot:"#8d8f9c",fog:1581359,fogNear:70,fogFar:330,hemiI:.2,sun:11452384,sunI:1.25,fill:8033471,fillI:.18,back:13081214,backI:.22,ibl:{top:"#22365c",horizon:"#6c6a72",ground:"#1b1a1e",sun:"#e6d3c4"},charKey:.09,charRim:.058,charSpec:3,exp:6.6,lamp:1.05,glow:.62,pool:.78,haze:.3,charFloor:.0014,night:.55,cloud:.5},morning:{skyTop:"#6d97d6",skyBot:"#ffd9ae",fog:12170424,fogNear:70,fogFar:420,hemiI:.62,sun:16766886,sunI:5.2,fill:11124966,fillI:.42,back:16759178,backI:.4,ibl:{top:"#8fb0e0",horizon:"#f0cfa8",ground:"#6b5a48",sun:"#fff0d2"},charKey:.2,charRim:.05,charSpec:2,exp:4.2,lamp:0,glow:0,pool:0,haze:.4,charFloor:.0013,night:0,cloud:.5},calm:{skyTop:"#101627",skyBot:"#3c332a",fog:131587,fogNear:22,fogFar:165,hemiI:.256,sun:16761976,sunI:3.55,fill:8822980,fillI:.289,back:12619602,backI:.386,ibl:{top:"#171c2e",horizon:"#463726",ground:"#1b1611",sun:"#ffdcb8"},charKey:.152,charRim:.05,charSpec:2.6,exp:5.7,lamp:.42,glow:.45,pool:.34,haze:.3,charFloor:.0013,night:0,cloud:.74},strained:{skyTop:"#0e1424",skyBot:"#362e26",fog:131587,fogNear:19,fogFar:150,hemiI:.22,sun:16234872,sunI:3.3,fill:8689332,fillI:.282,back:11961420,backI:.346,ibl:{top:"#141a2a",horizon:"#413324",ground:"#181410",sun:"#ffd2a4"},charKey:.15,charRim:.052,charSpec:2.6,exp:5.57,lamp:.48,glow:.55,pool:.4,haze:.26,charFloor:.0014,night:.08,cloud:.8},fraying:{skyTop:"#0b1020",skyBot:"#2e2720",fog:131588,fogNear:16,fogFar:132,hemiI:.177,sun:15246440,sunI:2.84,fill:7768234,fillI:.265,back:10384192,backI:.318,ibl:{top:"#111628",horizon:"#382b1e",ground:"#151109",sun:"#f7c496"},charKey:.146,charRim:.054,charSpec:2.6,exp:5.21,lamp:.6,glow:.67,pool:.5,haze:.24,charFloor:.0016,night:.32,cloud:.86},dark:{skyTop:"#0b1330",skyBot:"#28324f",fog:131846,fogNear:15,fogFar:120,hemiI:.09,sun:10335474,sunI:.98,fill:7241900,fillI:.107,back:6974080,backI:.124,ibl:{top:"#0c1020",horizon:"#1e2029",ground:"#0d0c0f",sun:"#c8d4ff"},charKey:.058,charRim:.058,charSpec:3.4,exp:7.4,lamp:1.3,glow:.78,pool:.98,haze:.16,charFloor:.0013,night:1,cloud:.01}},pr=me("scene"),we=new Xo({canvas:pr,antialias:!1,powerPreference:"high-performance"});we.setPixelRatio(Math.min(Math.round(devicePixelRatio*4)/4,1.5));we.shadowMap.enabled=!0;we.shadowMap.type=Lc;we.outputColorSpace=Oe;we.toneMapping=pi;we.toneMappingExposure=1.28;var Ye=new Ys,Ht=new mn(50,innerWidth/innerHeight,.1,400);Ht.position.set(0,26,30);var ve=new Nc(Ht,pr),Pw=3.4,Lw=30,Sm=7.7,Em=1.3;ve.enableDamping=!0;ve.dampingFactor=.085;ve.minDistance=Pw;ve.maxDistance=Lw;ve.minPolarAngle=.5;ve.maxPolarAngle=Math.PI*.48;ve.rotateSpeed=.85;ve.zoomSpeed=.9;ve.enablePan=!1;var vs=1.15,Dw=.62,Iw=15,kw=3.4,zw=3,of=.5,Rl=1.75,gs=1.05,Tm=1.4,Uw=5,Nw=.55,q0=.26,Su=.45,X0=.34,Am=2.8,Rm=2,Ow=11,Fw=3,Bw=2.2,Hw=800,Vw=.66,Cm=.95,Eu=3.2,Pm=.26,Gw=.11,Ww=!0,Ti=0,mo=0,af=0,Ln=0,Jn=0,Tu=0,gl=0,da=0,pa=0,qw=0,Y0=0,Z0=0,go=0,xo=0,En=0,K0=!1,xl=0,_l=0,yl=vs,bo=new W,mr=new W(44,21,-20);Es("modulesReady");var j0={};function Fg(i,t){return j0[i]||(j0[i]=Vp(we,{sunDir:mr.toArray(),...t}).env),j0[i]}Fg("calm",ml.calm.ibl);Es("envProbe");var cf=Gp({sunDir:mr.toArray(),sunSize:.13});Ye.add(cf);cf.renderOrder=1;var vl=new Rc(16777215,4210736,.45);Ye.add(vl);var rn=new no(16777215,1);Ye.add(rn);var Cl=new no(16777215,.45);Ye.add(Cl);Cl.position.set(-32,16,30);var Pl=new no(16777215,.3);Ye.add(Pl);Pl.position.set(-30,7,-26);var Au=[16,24,36,56],Ms=Au[0];rn.position.copy(mr);rn.castShadow=!0;rn.shadow.mapSize.set(2048,2048);rn.shadow.bias=-18e-5;rn.shadow.normalBias=.017;rn.shadow.radius=3;var Lm=mr.length();function Bg(i){let t=rn.shadow.camera;t.left=t.bottom=-i,t.right=t.top=i,t.near=Math.max(1,Lm-i*1.5-16),t.far=Lm+i*1.5+24,t.updateProjectionMatrix()}Bg(Ms);rn.shadow.autoUpdate=!1;Ye.add(rn.target);var Ru=new W,Cu=new W,Pu=new W,tl=new W;new he().lookAt(mr,new W,new W(0,1,0)).extractBasis(Ru,Cu,Pu);function Xw(){let i=Ht.position.distanceTo(ve.target),t=Au[0];for(let a of Au)i*1.15>a&&(t=a);t!==Ms&&(Ms=t,Bg(t));let e=tl.set(0,0,0);yt?e.copy(yt.position).add(ve.target).multiplyScalar(.5):e.copy(ve.target);let n=Ms*2/rn.shadow.mapSize.x,s=Math.round(e.dot(Ru)/n)*n,r=Math.round(e.dot(Cu)/n)*n,o=e.dot(Pu);tl.copy(Ru).multiplyScalar(s).addScaledVector(Cu,r).addScaledVector(Pu,o),rn.target.position.copy(tl),rn.position.copy(tl).add(mr)}var Pi=[],Yi=[],Yw=4,Dm=20,J0=34,Im=3,Hg=1.5,$0=0,ur=null,Ml=new Set,km=new W(1e9,0,0),el=new W,Ll=16754784,Dl=14;for(let i=0;i<Yw;i++){let t=new Pc(Ll,0,Dl,2);Ye.add(t),Yi.push({L:t,i:-1,amp:0,k:0,flash:0,flashT:0,flashDur:1})}var t3=new W;function Zw(i,t,e,n){let s=Yi[0];for(let r of Yi)if(!(r.flashT>0)){if(r.i<0){s=r;break}s.i>=0&&kl(r.i)>kl(s.i)&&(s=r)}s.i=-1,s.k=0,s.flashDur=.15+.06*n,s.flashT=s.flashDur,s.flash=2.8+1.6*n,s.L.color.setRGB(1,.63,.36),s.L.distance=8,s.L.position.set(i,t,e)}var Il=new Be({transparent:!0,blending:Bi,depthWrite:!1,fog:!1,uniforms:{uTint:{value:new Yt().setRGB(1,.47,.19)},uGain:{value:2},uPool:{value:.34},uPxK:{value:900}},vertexShader:`
    attribute vec2 aCorner; attribute float aAmp; attribute float aSize; attribute float aKind;
    attribute float aLod;
    uniform float uPxK; varying vec2 vC; varying float vA; varying float vPx; varying float vK;
    varying float vL;
    void main(){
      vC = aCorner; vA = aAmp; vK = aKind; vL = aLod;
      vec4 c = modelViewMatrix * vec4(position, 1.0);
      vPx = aSize * uPxK / max(-c.z, 0.5);       // the CORE lobe's height in SCREEN pixels
      gl_Position = projectionMatrix * c;
    }`,fragmentShader:`
    uniform vec3 uTint; uniform float uGain, uPool;
    varying vec2 vC; varying float vA; varying float vPx; varying float vK;
    varying float vL;
    void main(){
      float d = min(1.0, length(vC) * 2.0);
      float k = 1.0 - d;
      // The wall quad is 1.9x taller than it is wide and hangs BELOW its marker (see buildGlowMesh), so
      // the core has to be measured in a frame that undoes that or every pane glows as a tall smear.
      // Undone to 1.45:1, not to 1:1 \u2014 a window IS taller than it is wide, and shaping the core by the
      // opening instead of by a radius is what stops a rectangular pane reading as a circular orb
      // pasted over it. Mostly Chebyshev distance (a rounded rectangle), slightly radial for the corners.
      vec2 cc = vec2(vC.x, (vC.y - 0.22) * 1.31);
      float rc = min(1.0, mix(max(abs(cc.x), abs(cc.y)), length(cc), 0.30) * 2.0 / 0.34);
      // The core is the only part that clips, and past ~40 m it covers 3 px \u2014 so a window that should
      // read as a warm pane read as a white firefly instead, all over the wide framing.
      // Fade the CORE by projected size and keep the halo: distant windows stay lit, just soft.
      // 1.15, not 1.85: at the old peak the core washed out its own mullions and iron frame, which is
      // the difference between a room with a fire in it and a bloom sprite.
      float core = pow(1.0 - rc, 2.4) * 1.15 * smoothstep(2.0, 9.0, vPx);   // the pane itself
      // The spill is not decoration: it is the only thing making the ~90 sites no PointLight is serving
      // read as lit, and it has to reach the ground the lamp is lighting or the wall goes black between
      // the fixture and its own pool \u2014 measured as an orb and a smear with a band of nothing between.
      float spill = pow(k, 1.35) * 0.44;          // light landing on the wall around it
      // The POOL: the same lamp's light landing on the road, in the ground plane. A bounded pool of real
      // PointLights can serve four sites; there are ninety, and the measured verdict on the other
      // eighty-six was that no light source in any framing put anything on the ground. This is the same
      // approximation the wall spill already is, applied to the one other surface a lamp obviously
      // lights. No core, and no edge \u2014 a hard rim would read as a disc painted on the cobble.
      float pool = pow(k, 2.1) * 1.05;
      // A promoted site has a REAL PointLight doing the wash and the pool, and drawing the decal at full
      // strength on top of it is why three identical lanterns on one wall rendered as a blown 60 px disc
      // and two 12 px dots. The decal is the light's STAND-IN, so it crossfades out as the light ramps
      // in and the tier boundary has nothing left to show. Not all the way to zero: the point is that
      // promoted and unpromoted land at the same amplitude, not that promotion swaps one for the other.
      spill *= 1.0 - 0.72 * vL;
      pool  *= 1.0 - 0.78 * vL;
      gl_FragColor = vec4(uTint * mix((core + spill) * uGain, pool * uPool, vK) * vA, 1.0);
    }`}),Kw=2.6,jw=1.9,Jw=.22;function $w(i,t,e,n,s){let r=Math.cos(e),o=Math.sin(e),a=i*r-t*o,l=i*o+t*r,h=0,c=0,u;return Math.abs(a)/Math.max(n,.01)>Math.abs(l)/Math.max(s,.01)?(h=a<0?-1:1,u=Math.abs(a)-n):(c=l<0?-1:1,u=Math.abs(l)-s),[h*r+c*o,-h*o+c*r,Math.max(.14,.26-u)]}function Qw(i,t,e,n,s,r,o,a,l){let[h,c,u]=$w(e,s,o,a,l);Pi.push({x:i+e,y:n,z:t+s,s:r,nx:h,nz:c,p:u})}function tS(){if(!Pi.length)return;let i=Pi.length,t=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],e=i*2,n=new Float32Array(e*12),s=new Float32Array(e*8),r=new Float32Array(e*4),o=new Float32Array(e*4),a=new Float32Array(e*4),l=new Float32Array(e*4),h=e*4>65536?new Uint32Array(e*6):new Uint16Array(e*6),c=(m,g,x,f,p)=>{let y=m*4,_=m*6;for(let v=0;v<4;v++){let b=y+v;s[b*2]=t[v][0],s[b*2+1]=t[v][1],r[b]=x,o[b]=f,a[b]=g}p?(h[_]=y,h[_+1]=y+2,h[_+2]=y+1,h[_+3]=y,h[_+4]=y+3,h[_+5]=y+2):(h[_]=y,h[_+1]=y+1,h[_+2]=y+2,h[_+3]=y,h[_+4]=y+2,h[_+5]=y+3)};for(let m=0;m<i;m++){let g=Pi[m],x=g.nz,f=-g.nx,p=Kw*(.52+.7*g.s),y=p*jw,_=g.x+g.nx*g.p,v=g.z+g.nz*g.p,b=g.y-Jw*y;c(m*2,0,g.s,y*.26,!1);for(let C=0;C<4;C++){let k=m*8+C,N=t[C][0]*p,A=t[C][1]*y;n[k*3]=_+x*N,n[k*3+1]=b+A,n[k*3+2]=v+f*N}let w=g.x+g.nx*(g.p+.55),S=g.z+g.nz*(g.p+.55),T=Pe(w,S),L=1.25+1.45*g.s,M=g.s/(1+Math.max(0,g.y-T-1.4)*.52);c(m*2+1,1,M,L*2,!0);for(let C=0;C<4;C++){let k=m*8+4+C,N=t[C][0]*L*2,A=t[C][1]*L*2,D=w+N,V=S+A;n[k*3]=D,n[k*3+1]=Pe(D,V)+.055,n[k*3+2]=V}}let u=new Fe;u.setAttribute("position",new pe(n,3)),u.setAttribute("aCorner",new pe(s,2)),u.setAttribute("aAmp",new pe(r,1)),u.setAttribute("aSize",new pe(o,1)),u.setAttribute("aKind",new pe(a,1)),ur=new pe(l,1),ur.setUsage(kc),u.setAttribute("aLod",ur),u.setIndex(new pe(h,1)),u.computeBoundingSphere();let d=new le(u,Il);d.raycast=()=>{},d.renderOrder=5,Ts.add(d)}function kl(i){let t=Pi[i],e=Ht.position;return Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)}function Q0(i){let t=kl(i);if(t>=J0)return 0;if(t<=Dm)return 1;let e=(J0-t)/(J0-Dm);return e*e*(3-2*e)}function eS(i,t){if(Ht.position.distanceToSquared(km)>25&&(t=!0),$0-=i,t||$0<=0){$0=.2,km.copy(Ht.position);let e=new Set;for(let r of Yi)r.flashT>0||(r.i>=0&&(t||Q0(r.i)<=0&&r.k<=.002)&&(r.i=-1),r.i>=0&&e.add(r.i));let n=[];for(let r=0;r<Pi.length;r++)!e.has(r)&&Q0(r)>0&&n.push(r);Ht.getWorldDirection(el);let s=r=>{let o=Pi[r],a=Ht.position,l=Math.max(kl(r),.01),h=((o.x-a.x)*el.x+(o.y-a.y)*el.y+(o.z-a.z)*el.z)/l;return l/(.45+o.s)*(h>-.15?1:4)};n.sort((r,o)=>s(r)-s(o));for(let r of Yi){if(r.flashT>0||r.i>=0||!n.length)continue;r.i=n.shift(),r.k=0;let o=Pi[r.i],a=o.p+.55;r.L.position.set(o.x+o.nx*a,o.y,o.z+o.nz*a),r.amp=o.s,r.L.color.setHex(Ll),r.L.distance=Dl}}for(let e of Yi){if(e.flashT>0){e.flashT-=i;let s=Math.max(0,e.flashT)/e.flashDur;e.L.intensity=e.flash*s*s,e.flashT<=0&&(e.L.color.setHex(Ll),e.L.distance=Dl,e.L.intensity=0,e.k=0);continue}let n=e.i<0?0:Q0(e.i);e.k=t?n:e.k+Math.max(-i*Im,Math.min(i*Im,n-e.k)),e.L.intensity=e.k*e.amp*Hg}nS()}function nS(){if(!ur)return;let i=ur.array,t=!1;for(let n of Yi)if(!(n.i<0||n.flashT>0)){if(Math.abs(i[n.i*8]-n.k)>.004){for(let s=0;s<8;s++)i[n.i*8+s]=n.k;t=!0}Ml.add(n.i)}let e=Yi.filter(n=>n.i>=0&&n.flashT<=0).map(n=>n.i);for(let n of Array.from(Ml))if(!e.includes(n)){if(i[n*8]!==0){for(let s=0;s<8;s++)i[n*8+s]=0;t=!0}Ml.delete(n)}t&&(ur.needsUpdate=!0)}var Hn=new Ae;Hn.name="__ground";Ye.add(Hn);var Vg=74;function iS(i,t){Ye.remove(Hn),Hn=Qp(String(i||"hollow"),{size:150,res:210,roadHalf:3.4,roads:t,coreRelief:.9,flat:34}),Hn.name="__ground",Ye.add(Hn),Hn.traverse(e=>{e.isMesh&&(e.userData.terrain=!0)}),Vg=Hn.userData.forge&&Hn.userData.forge.reach||74,ma=null}var ma=null;function sS(){if(ma)return ma;let i=0,t=0,e=0,n=0;if(Hn.traverse(r=>{if(r.isMesh)for(let o of Array.isArray(r.material)?r.material:[r.material])o&&o.color&&/ground/.test(o.name||"")&&(i+=o.color.r,t+=o.color.g,e+=o.color.b,n++)}),!n)return ma=[1,.93,.84];let s=Math.max(.001,.2126*i/n+.7152*t/n+.0722*e/n);return ma=[i/n/s,t/n/s,e/n/s]}function Pe(i,t){return Hn.userData.heightAt?Hn.userData.heightAt(i,t):0}var Ts=new Ae;Ye.add(Ts);var wa=new Ae;Ye.add(wa);var rS=new Be({transparent:!0,blending:rc,depthWrite:!1,fog:!1,uniforms:{uK:{value:.62}},vertexShader:`attribute vec2 aC; attribute float aAmp; varying vec2 vC; varying float vA;
    void main(){ vC = aC; vA = aAmp; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float uK; varying vec2 vC; varying float vA;
    void main(){
      // Darkest under the body's mass and reaching zero inside the quad. The exponent is what stops it
      // reading as a painted disc \u2014 a linear ramp has a visible rim \u2014 but it also decides the REACH, and
      // at 1.9 the darkening was spent inside the half-metre the body itself hides from a third-person
      // camera: measured, the ground only cleared the boot at 0.5 m and read as unoccluded there.
      float k = pow(max(0.0, 1.0 - min(1.0, length(vC) * 2.0)), 1.45);
      gl_FragColor = vec4(vec3(1.0 - uK * k * vA), 1.0);
    }`}),ci=null,fs=0,zm=2,zl=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];function Gg(i){if(ci&&i*zm<=fs)return;fs=Math.max(24,(i+8)*zm),ci&&(ci.geometry.dispose(),Ye.remove(ci));let t=new Float32Array(fs*8),e=new Uint16Array(fs*6);for(let s=0;s<fs;s++){let r=s*4,o=s*6;for(let a=0;a<4;a++){let l=r+a;t[l*2]=zl[a][0],t[l*2+1]=zl[a][1]}e[o]=r,e[o+1]=r+2,e[o+2]=r+1,e[o+3]=r,e[o+4]=r+3,e[o+5]=r+2}let n=new Fe;n.setAttribute("position",new pe(new Float32Array(fs*12),3)),n.setAttribute("aC",new pe(t,2)),n.setAttribute("aAmp",new pe(new Float32Array(fs*4),1)),n.setIndex(new pe(e,1)),n.boundingSphere=new Kn(new W,1e4),ci=new le(n,rS),ci.frustumCulled=!1,ci.raycast=()=>{},ci.renderOrder=3,Ye.add(ci)}var ca=[],tu=new W,eu=new W;function oS(i){if(i.userData.feet===void 0){let t=i.userData.forgeAnim&&i.userData.forgeAnim.bones;i.userData.feet=t&&t.footL&&t.footR?[t.footL,t.footR]:null}return i.userData.feet}function aS(){ca.length=0,yt&&ca.push(yt);for(let o in be)ca.push(be[o].grp);Gg(ca.length);let i=ci.geometry.attributes.position,t=ci.geometry.attributes.aAmp,e=i.array,n=t.array,s=0,r=(o,a,l,h)=>{for(let c=0;c<4;c++){let u=s*4+c,d=o+zl[c][0]*l*2,m=a+zl[c][1]*l*2;e[u*3]=d,e[u*3+1]=Pe(d,m)+.04,e[u*3+2]=m,n[u]=h}s++};for(let o of ca){let a=Pe(o.position.x,o.position.z),l=o.userData.h||2.1,h=(o.userData.dead?.5:1)*Math.max(0,1-Math.max(0,o.position.y-a)/(l*.99)),c=h>0?oS(o):null,u=!1;if(c){let d=.31*l;u=!0,c[0].getWorldPosition(tu);let m=tu.x,g=tu.z;c[1].getWorldPosition(eu);let x=eu.x,f=eu.z;for(let[p,y]of[[m,g],[x,f]])if(Math.hypot(p-o.position.x,y-o.position.z)>l*.7){u=!1;break}if(u){let p=.62+.38*Math.min(1,Math.hypot(m-x,g-f)/(d*1.15));r(m,g,d,h*p),r(x,f,d,h*p)}}if(!u){let d=.45*l;r(o.position.x,o.position.z,d,h)}}for(;s<fs;s++){let o=s*4;n[o]=n[o+1]=n[o+2]=n[o+3]=0}i.needsUpdate=!0,t.needsUpdate=!0}Gg(0);var Ei=168,Um=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],Nm=new Be({transparent:!0,blending:Bi,depthWrite:!1,fog:!1,side:gn,uniforms:{uNow:{value:0}},vertexShader:`
    attribute vec2 aC; attribute vec3 aVel; attribute vec4 aP; attribute vec3 aQ; attribute vec3 aTint;
    uniform float uNow; varying float vA; varying vec2 vC; varying vec3 vT;
    void main(){
      vC = aC; vT = aTint;
      float age = uNow - aP.x;
      float u = age / max(aP.y, 1e-3);
      if(age < 0.0 || u > 1.0){ vA = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      vA = pow(1.0 - u, 1.8);
      // analytic ballistics: exponential drag + gravity, so the CPU uploads a burst once and never
      // touches it again \u2014 a hundred sparks cost one uniform a frame
      float k = (1.0 - exp(-aQ.y * age)) / max(aQ.y, 1e-3);
      vec3 wp = position + aVel * k;
      wp.y -= 0.5 * aQ.x * age * age;
      vec4 mv = modelViewMatrix * vec4(wp, 1.0);
      // billboard oriented ALONG the particle's own screen velocity: a spark is a streak, and a dot
      // reads as a firefly however hot it is
      vec3 vv = (modelViewMatrix * vec4(aVel, 0.0)).xyz;
      vec2 d = length(vv.xy) > 1e-4 ? normalize(vv.xy) : vec2(0.0, 1.0);
      float s = max(0.0, aP.z * (1.0 + aP.w * u));
      float stretch = 1.0 + aQ.z * clamp(length(vv) * 0.10, 0.0, 3.0) * (1.0 - u);
      mv.xy += (d * aC.y * s * stretch) + (vec2(-d.y, d.x) * aC.x * s);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    varying float vA; varying vec2 vC; varying vec3 vT;
    void main(){
      float r = length(vC) * 2.0;
      if(r > 1.0 || vA <= 0.0) discard;
      float f = pow(1.0 - r, 2.2);
      gl_FragColor = vec4(vT * (f * vA), 1.0);
    }`}),As=(()=>{let i=new Fe,t=new Float32Array(Ei*8),e=new Uint16Array(Ei*6);for(let f=0;f<Ei;f++){let p=f*4,y=f*6;for(let _=0;_<4;_++)t[(p+_)*2]=Um[_][0],t[(p+_)*2+1]=Um[_][1];e[y]=p,e[y+1]=p+1,e[y+2]=p+2,e[y+3]=p,e[y+4]=p+2,e[y+5]=p+3}let n={position:new pe(new Float32Array(Ei*12),3),aVel:new pe(new Float32Array(Ei*12),3),aP:new pe(new Float32Array(Ei*16),4),aQ:new pe(new Float32Array(Ei*12),3),aTint:new pe(new Float32Array(Ei*12),3)};i.setAttribute("aC",new pe(t,2));for(let f in n)n[f].setUsage(kc),i.setAttribute(f,n[f]);i.setIndex(new pe(e,1)),i.boundingSphere=new Kn(new W,1e4);let s=new le(i,Nm);s.frustumCulled=!1,s.raycast=()=>{},s.renderOrder=6,Ye.add(s);let r=0,o=0,a=-1,l=!1,h=(f,p,y,_,v,b,w,S,T,L,M,C,k)=>{let N=r;r=(r+1)%Ei;let A=N*4;l=!0,a=Math.max(a,o+w);for(let D=0;D<4;D++){let V=A+D;n.position.array[V*3]=f,n.position.array[V*3+1]=p,n.position.array[V*3+2]=y,n.aVel.array[V*3]=_,n.aVel.array[V*3+1]=v,n.aVel.array[V*3+2]=b,n.aP.array[V*4]=o,n.aP.array[V*4+1]=w,n.aP.array[V*4+2]=S,n.aP.array[V*4+3]=T,n.aQ.array[V*3]=L,n.aQ.array[V*3+1]=M,n.aQ.array[V*3+2]=C,n.aTint.array[V*3]=k[0],n.aTint.array[V*3+1]=k[1],n.aTint.array[V*3+2]=k[2]}},c=[2.1,1.42,.66],u=[.6,.1,.09],d=[3.4,2.95,2.2],m=[.115,.065,.032],g=[2.5,2.9,3.4],x=(f,p,y,_,v,b,w,S)=>{let T=S?-.55:.55;for(let L=0;L<5;L++){let M=L/5*Math.PI*2+o*3.7,C=1+1.8*Math.random();h(f+Math.cos(M)*.085,p+Math.sin(M*1.7)*.055,y+Math.sin(M)*.085,(_*T+Math.cos(M)*.95)*C,(.45+Math.random()*.9)*C*.5,(v*T+Math.sin(M)*.95)*C,.072+.048*Math.random(),Math.max(.128,.068+.05*Math.min(b,2)),-.45,2.2,5.5,1.5,w)}h(f,p,y,_*.5,.25,v*.5,.155,.3+.2*Math.min(b,2),.85,1,4,0,m)};return{hit(f,p,y,_,v,b=1,w=0,S=null){let T=Math.round(5+5*Math.min(b,2)),L=Math.hypot(_,v)||1;_/=L,v/=L,x(f,p,y,_,v,b,d,!1);for(let k=0;k<T;k++){let N=k/T*Math.PI*2+o*7.1,A=3.4+6.2*Math.random()*b,D=_*.7+Math.cos(N)*.78,V=v*.7+Math.sin(N)*.78;h(f,p,y,D*A,(.3+Math.random()*1.6)*A*.4,V*A,.11+Math.random()*.15,.032+.026*Math.random(),-.8,9,3,5,c)}if(w>0)for(let k=0;k<Math.round(2+3*w);k++){let N=Math.random()*Math.PI*2;h(f,p,y,_*1.6+Math.cos(N)*1.1,.9+Math.random()*1.1,v*1.6+Math.sin(N)*1.1,.28+Math.random()*.18,.026,.35,6.4,1.4,1.6,u)}let M=S?S.x:f,C=S?S.z:y;this.dust(M,Pe(M,C)+.05,C,.45+.3*b,4)},dust(f,p,y,_=1,v=5){let b=sS(),w=.05+.016*Math.min(_,2),S=[b[0]*w,b[1]*w,b[2]*w];for(let T=0;T<v+2;T++){let L=T/(v+2)*Math.PI*2+Math.random()*1.1,M=(.9+1.7*Math.random())*_;h(f+Math.cos(L)*.1*Math.random(),p+.02*Math.random(),y+Math.sin(L)*.1*Math.random(),Math.cos(L)*M,.55+Math.random()*.85,Math.sin(L)*M,.3+Math.random()*.26,.048+.042*Math.random(),1.05,.9,2.9,1.7,S)}},bleed(f,p,y,_,v,b=1){let w=Math.round(4+4*Math.min(b,2)),S=Math.hypot(_,v)||1;_/=S,v/=S;for(let T=0;T<w;T++){let L=T/w*Math.PI*2+o*3.1;h(f+Math.cos(L)*.05,p+.04*Math.random()-.02,y+Math.sin(L)*.05,_*1.1+Math.cos(L)*.9,.35+Math.random()*.75,v*1.1+Math.sin(L)*.9,.34+Math.random()*.22,.024+.018*Math.random(),.55,5.6,1.5,1.8,u)}},parry(f,p,y,_,v,b=1){let w=Math.round(6+5*Math.min(b,2)),S=Math.hypot(_,v)||1;_/=S,v/=S,x(f,p,y,_,v,b,g,!0);for(let T=0;T<w;T++){let L=T/w*Math.PI*2+o*5.3,M=4.2+6*Math.random();h(f,p,y,(-_*.55+Math.cos(L)*.9)*M,(.8+Math.random()*1.2)*M*.34,(-v*.55+Math.sin(L)*.9)*M,.1+Math.random()*.12,.03+.024*Math.random(),-.85,9.5,3.4,5.6,c)}},tick(f){if(o+=f,Nm.uniforms.uNow.value=o,l){for(let p in n)n[p].needsUpdate=!0;l=!1}return s.visible=o<a,s.visible},reset(){r=0,a=-1,n.aP.array.fill(0),l=!0,s.visible=!1},warmMeshes(){return[s]},live(){let f=0,p=n.aP.array;for(let y=0;y<Ei;y++)p[y*16]+p[y*16+1]>o&&p[y*16+1]>0&&f++;return f}}})(),nu=new W,ir=new W,Lu=new W,Du=null,Iu=!1,cS=.12;function lf(i,t,e,n){let s=i.userData.h||2.1;if(Du=null,Iu=!1,e.set(i.position.x,i.position.y+s*.55,i.position.z),n){let r=x1(i,n,Lu);if(r!==null)return Du=r,Iu=!0,e.copy(n).lerp(Lu,r>1e-4?Math.min(1,cS/r):1);ir.copy(n).sub(e);let o=Math.sin(i.rotation.y),a=Math.cos(i.rotation.y),l=ir.x*a-ir.z*o,h=ir.x*o+ir.z*a,c=Math.hypot(l/Math.max(.28,aT(i)),ir.y/(s*.5),h/Math.max(.28,ba(i)));return e.addScaledVector(ir,c>1?1/c:1)}return t&&(nu.set(t.position.x-i.position.x,0,t.position.z-i.position.z),nu.lengthSq()>1e-6&&e.addScaledVector(nu.normalize(),s*.2)),e}var hs=14,lS=new Be({transparent:!0,blending:Bi,depthWrite:!1,side:gn,fog:!1,uniforms:{uK:{value:1},uPeak:{value:.1},uTint:{value:new Yt().setRGB(.7,.8,1)}},vertexShader:`attribute vec2 aUV; varying vec2 vUV;
    void main(){ vUV = aUV; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uK, uPeak; uniform vec3 uTint; varying vec2 vUV;
    void main(){
      // Both falloffs must reach ZERO at their edge. With a 0.25 floor on the inner edge the ribbon had a
      // hard straight boundary and read as a pale card lying against the cloak \u2014 measured 225/255 in a
      // frame whose p95 was 76. A smear has no border.
      float head = pow(vUV.x, 3.0);
      float edge = pow(vUV.y, 2.2);
      gl_FragColor = vec4(uTint * (head * edge * uK * uPeak), 1.0);
    }`}),bs=(()=>{let i=[];for(let o=0;o<3;o++){let a=new Fe,l=(hs+1)*2,h=new Float32Array(l*2),c=new Uint16Array(hs*6);for(let d=0;d<=hs;d++){let m=d/hs;if(h[d*2*2]=m,h[d*2*2+1]=0,h[(d*2+1)*2]=m,h[(d*2+1)*2+1]=1,d<hs){let g=d*6,x=d*2;c[g]=x,c[g+1]=x+1,c[g+2]=x+3,c[g+3]=x,c[g+4]=x+3,c[g+5]=x+2}}a.setAttribute("position",new pe(new Float32Array(l*3),3).setUsage(kc)),a.setAttribute("aUV",new pe(h,2)),a.setIndex(new pe(c,1)),a.boundingSphere=new Kn(new W,1e4);let u=new le(a,lS.clone());u.frustumCulled=!1,u.raycast=()=>{},u.renderOrder=6,u.visible=!1,Ye.add(u),i.push({mesh:u,geo:a,anim:null,weapon:null,tip:null,k:0,hot:!1,arc:0,ring:[]})}let t=new W,e=new W,n=new W,s=.55;function r(o){let a=o.children.find(u=>u.isMesh);if(!a)return null;a.geometry.boundingBox||a.geometry.computeBoundingBox();let l=a.geometry.boundingBox,h=null,c=-1;for(let u of[l.min.x,l.max.x])for(let d of[l.min.y,l.max.y])for(let m of[l.min.z,l.max.z]){let g=u*u+d*d+m*m;g>c&&(c=g,h=[u,d,m])}return new W(h[0]*.94,h[1]*.94,h[2]*.94)}return{arm(o){let a=o.userData.body,l=a&&a.userData.forge,h=l&&l.weapon;if(!h)return!1;let c=o.userData.forgeAnim;if(!c||!c.actionInfo)return!1;let u=i.find(d=>d.anim===c)||i.find(d=>d.k<=.001&&!d.anim);return u||(u=i.reduce((d,m)=>d.k<=m.k?d:m)),u.anim=c,u.weapon=h,u.tip=r(h),u.ring.length=0,u.k=0,u.hot=!1,u.arc=0,!!u.tip},tick(o){let a=0;for(let l of i){if(!l.anim){l.mesh.visible=!1;continue}let h=l.anim.actionPhase,c=!!(h&&h.name.startsWith("attack")&&h.contact!==null&&l.tip&&l.weapon.parent);if(c&&h.u>h.contact*.45&&h.u<h.contact+.26){l.weapon.updateWorldMatrix(!0,!1),n.copy(l.tip).multiplyScalar(s).applyMatrix4(l.weapon.matrixWorld),e.copy(l.tip).applyMatrix4(l.weapon.matrixWorld);let x=l.ring,f=x.length;for((f?Math.hypot(e.x-x[f-3],e.y-x[f-2],e.z-x[f-1]):0)>.5&&(l.ring.length=0),l.ring.push(n.x,n.y,n.z,e.x,e.y,e.z);l.ring.length>(hs+1)*6;)l.ring.splice(0,6);l.k=Math.min(1,l.k+o*14),l.hot=!0}else if(c&&!l.hot){l.mesh.visible=!1;continue}else if(l.k-=o*4.2,l.k<=0){l.k=0,l.arc=0,l.mesh.visible=!1,l.anim=null,l.weapon=null,l.ring.length=0;continue}let d=l.ring,m=d.length/6;l.arc=0;for(let x=1;x<m;x++)l.arc+=Math.hypot(d[x*6+3]-d[(x-1)*6+3],d[x*6+4]-d[(x-1)*6+4],d[x*6+5]-d[(x-1)*6+5]);if(m<4||l.arc<.35){l.mesh.visible=!1;continue}let g=l.geo.attributes.position.array;for(let x=0;x<=hs;x++){let f=x/hs*(m-1),p=Math.min(m-1,Math.floor(f)),y=f-p,_=p*6,v=Math.min(m-1,p+1)*6;for(let b=0;b<2;b++)for(let w=0;w<3;w++)g[(x*2+b)*3+w]=d[_+b*3+w]+(d[v+b*3+w]-d[_+b*3+w])*y}l.geo.attributes.position.needsUpdate=!0,l.mesh.material.uniforms.uK.value=l.k*Math.min(1,(l.arc-.35)/.55),l.mesh.visible=!0,a++}return a},tipWorld(o,a){let l=o.userData.forgeAnim;if(!l)return null;let h=i.find(c=>c.anim===l&&c.tip&&c.weapon&&c.weapon.parent);return h?(h.weapon.updateWorldMatrix(!0,!1),a.copy(h.tip).applyMatrix4(h.weapon.matrixWorld)):null},reset(){for(let o of i)o.anim=null,o.weapon=null,o.k=0,o.arc=0,o.ring.length=0,o.mesh.visible=!1},warmMeshes(){return i.map(o=>o.mesh)},live(){return i.filter(o=>o.mesh.visible).length},debug(){return i.map(o=>({armed:!!o.anim,tip:!!o.tip,k:+o.k.toFixed(2),arc:+o.arc.toFixed(2),samples:o.ring.length/6,vis:o.mesh.visible,ph:o.anim&&o.anim.actionPhase}))}}})();we.info.autoReset=!1;var Wg="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ku=class extends Nn{constructor(t,e,n){super(),this.needsSwap=!1;let s={type:xi,depthBuffer:!1,stencilBuffer:!1};this.rtA=new _n(1,1,s),this.rtB=new _n(1,1,s),this.spread=n;let r={blending:zn,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:Wg};this.cut=new Be({...r,uniforms:{tDiffuse:{value:null},uThresh:{value:e},uTexel:{value:new Bt}},fragmentShader:`uniform sampler2D tDiffuse; uniform float uThresh; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec3 c = ( texture2D(tDiffuse, vUv + uTexel).rgb + texture2D(tDiffuse, vUv - uTexel).rgb
                   + texture2D(tDiffuse, vUv + vec2(uTexel.x, -uTexel.y)).rgb
                   + texture2D(tDiffuse, vUv + vec2(-uTexel.x, uTexel.y)).rgb ) * 0.25;
          float l = max(c.r, max(c.g, c.b));
          gl_FragColor = vec4(c * smoothstep(uThresh, uThresh + 0.45, l), 1.0); }`}),this.blur=new Be({...r,uniforms:{tDiffuse:{value:null},uDir:{value:new Bt}},fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
        void main(){
          vec4 s = texture2D(tDiffuse, vUv) * 0.2270270;
          s += (texture2D(tDiffuse, vUv + uDir*1.3846154) + texture2D(tDiffuse, vUv - uDir*1.3846154)) * 0.3162162;
          s += (texture2D(tDiffuse, vUv + uDir*3.2307692) + texture2D(tDiffuse, vUv - uDir*3.2307692)) * 0.0702703;
          gl_FragColor = s; }`}),this.strength=t,this.quad=new cs(null)}get texture(){return this.rtA.texture}setSize(t,e){let n=Math.max(1,Math.round(t/11)),s=Math.max(1,Math.round(e/11));this.rtA.setSize(n,s),this.rtB.setSize(n,s),this.cut.uniforms.uTexel.value.set(.5/n,.5/s)}render(t,e,n){let s=(a,l)=>{this.quad.material=a,t.setRenderTarget(l),this.quad.render(t)},{width:r,height:o}=this.rtA;this.cut.uniforms.tDiffuse.value=n.texture,s(this.cut,this.rtA);for(let a=0;a<2;a++){let l=this.spread*(1+a*2.2);this.blur.uniforms.tDiffuse.value=this.rtA.texture,this.blur.uniforms.uDir.value.set(l/r,0),s(this.blur,this.rtB),this.blur.uniforms.tDiffuse.value=this.rtB.texture,this.blur.uniforms.uDir.value.set(0,l/o),s(this.blur,this.rtA)}}},Om=4,zu=class extends Nn{constructor(t){super(),this.needsSwap=!1,this.camera=t;let e={type:xi,depthBuffer:!1,stencilBuffer:!1,format:xn};this.rtA=new _n(1,1,e),this.rtB=new _n(1,1,e);let n={blending:zn,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:Wg};this.ao=new Be({...n,uniforms:{tDepth:{value:null},uProjInv:{value:new he},uProj:{value:new Bt},uTexel:{value:new Bt},uRadius:{value:1.55},uBias:{value:.05},uStrength:{value:4.75}},fragmentShader:`
        uniform sampler2D tDepth; uniform mat4 uProjInv; uniform vec2 uProj, uTexel;
        uniform float uRadius, uBias, uStrength;
        varying vec2 vUv;
        vec3 vpos(vec2 uv, float d){
          vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
          return v.xyz / v.w;
        }
        float dep(vec2 uv){ return texture2D(tDepth, uv).x; }
        void main(){
          float d = dep(vUv);
          if(d >= 0.99995){ gl_FragColor = vec4(1.0); return; }   // sky: no surface to occlude
          vec3 P = vpos(vUv, d);
          // Normal from the CLOSER of each neighbour pair. Taking a fixed pair puts a false plane
          // across every silhouette, which paints a dark rim on the sky side of every roofline.
          vec2 e = uTexel * 1.5;
          float dr = dep(vUv + vec2(e.x,0.0)), dl = dep(vUv - vec2(e.x,0.0));
          float du = dep(vUv + vec2(0.0,e.y)), dd = dep(vUv - vec2(0.0,e.y));
          vec3 X = (dr < dl) ? vpos(vUv + vec2(e.x,0.0), dr) - P : P - vpos(vUv - vec2(e.x,0.0), dl);
          vec3 Y = (du < dd) ? vpos(vUv + vec2(0.0,e.y), du) - P : P - vpos(vUv - vec2(0.0,e.y), dd);
          vec3 N = normalize(cross(X, Y));
          if(N.z < 0.0) N = -N;
          // world radius -> screen radius, clamped: a surface right against the lens otherwise spreads
          // the kernel over half the frame and the fetches fall out of cache
          // Clamped at BOTH ends. The upper bound stops a surface against the lens spreading the
          // kernel over half the frame (the fetches fall out of cache); the lower bound is why distant
          // geometry gets any occlusion at all \u2014 a 1.15 m world radius is sub-texel past ~60 m, so the
          // far half of a wide framing had no contact darkness whatsoever.
          vec2 rUV = clamp(uRadius * uProj * 0.5 / max(-P.z, 0.05), uTexel * 2.6, vec2(0.075));
          // TWO scales out of the same eight taps. One ring can resolve contact OR ambient occlusion,
          // never both, and this one was spending all eight on the ambient scale: at conversation depth
          // the whole kernel sat between 0.18 m and 0.59 m of the shaded point, so a boot standing ON
          // cobble got occlusion 60 px out and none at the sole. Even taps now ring a contact radius and
          // odd taps the broad one \u2014 same fetch count, same cost, both frequencies present.
          vec2 rIn = max(rUV * 0.30, uTexel * 1.35);
          float rot = fract(sin(dot(vUv, vec2(91.37, 47.13))) * 43758.5453);
          float ca = cos(rot * 6.2831853), sa = sin(rot * 6.2831853);
          mat2 R = mat2(ca, sa, -sa, ca);
          float occ = 0.0;
          for(int i = 0; i < 8; i++){
            // 8-point spiral: golden-angle turns, radius ramping, so the taps neither ring nor clump
            float fi = float(i);
            float a = fi * 2.39996323;
            vec2 o = vec2(cos(a), sin(a)) * (0.30 + 0.70 * fi / 7.0);
            vec2 suv = vUv + R * o * (mod(fi, 2.0) < 0.5 ? rIn : rUV);
            float sd = dep(suv);
            if(sd >= 0.99995) continue;
            vec3 dv = vpos(suv, sd) - P;
            float l = length(dv);
            float nl = dot(N, dv) / max(l, 1e-4);
            occ += clamp(nl - uBias, 0.0, 1.0) * (uRadius*uRadius / (uRadius*uRadius + l*l));
          }
          gl_FragColor = vec4(clamp(1.0 - uStrength * occ * 0.125, 0.0, 1.0));
        }`}),this.blur=new Be({...n,uniforms:{tDiffuse:{value:null},uDir:{value:new Bt}},fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
        void main(){
          float s = ( texture2D(tDiffuse, vUv + uDir).r + texture2D(tDiffuse, vUv - uDir).r
                    + texture2D(tDiffuse, vUv + vec2(uDir.x, -uDir.y)).r
                    + texture2D(tDiffuse, vUv + vec2(-uDir.x, uDir.y)).r ) * 0.25;
          gl_FragColor = vec4(s); }`}),this.quad=new cs(null)}get texture(){return this.rtB.texture}setSize(t,e){let n=Math.max(1,Math.round(t/Om)),s=Math.max(1,Math.round(e/Om));this.rtA.setSize(n,s),this.rtB.setSize(n,s),this.ao.uniforms.uTexel.value.set(1/n,1/s)}render(t,e,n){let s=n.depthTexture;if(!s){this.enabled=!1,this.noDepth=!0,console.warn("AOPass: no depth texture on the read buffer \u2014 AO disabled");return}let r=(h,c)=>{this.quad.material=h,t.setRenderTarget(c),this.quad.render(t)},o=this.camera.projectionMatrix.elements;this.ao.uniforms.tDepth.value=s,this.ao.uniforms.uProjInv.value.copy(this.camera.projectionMatrixInverse),this.ao.uniforms.uProj.value.set(o[0],o[5]),r(this.ao,this.rtA);let{width:a,height:l}=this.rtA;this.blur.uniforms.tDiffuse.value=this.rtA.texture,this.blur.uniforms.uDir.value.set(.8/a,.8/l),r(this.blur,this.rtB)}},Uu=class extends Nn{constructor(t,e){super(),this.needsSwap=!1,this.glow=t,this.ao=e;let n={};Te.getTransfer(we.outputColorSpace)===ke&&(n.SRGB_TRANSFER=""),this.material=new Tc({defines:n,uniforms:{tDiffuse:{value:null},tGlow:{value:null},uGlowStrength:{value:0},tAO:{value:null},toneMappingExposure:{value:1},uVignette:{value:.27},uContrast:{value:1.09},uSat:{value:1.16},uAO:{value:1},uAOFloor:{value:.042},uAOLo:{value:.235},uAOHi:{value:.74},uTexel:{value:new Bt}},vertexShader:`precision highp float;
        attribute vec3 position; attribute vec2 uv; varying vec2 vUv;
        void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        uniform sampler2D tDiffuse, tGlow, tAO;
        uniform float uGlowStrength, toneMappingExposure, uVignette, uContrast, uSat, uAO;
        uniform float uAOFloor, uAOLo, uAOHi;
        uniform vec2 uTexel;
        #include <colorspace_pars_fragment>
        varying vec2 vUv;
        float lum(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
        vec3 tone(vec3 c){
          c = max(c, vec3(0.0)) * toneMappingExposure;
          float p = max(c.r, max(c.g, c.b));
          float t = 1.0 - exp(-p);
          // Exponent uContrast at black, exactly 1.0 at white. A fixed point at 1 is the whole trick:
          // a plain pivot gamma with enough toe to reach black also drives the top stop past 1.0, and a
          // hearth core then clips to paper white \u2014 the one place in the frame hue must survive.
          float tc = pow(max(t, 1e-6), 1.0 + (uContrast - 1.0) * (1.0 - t));
          vec3 o = c * (tc / max(p, 1e-5));
          t = tc;
          // A toe pulls the darks toward the achromatic axis, so the register bleeds out of the frame
          // even though the shoulder preserves hue: the ratios survive, the CHROMA does not. Put it back
          // here rather than in the light, so exposure and palette stay independently tunable \u2014 but ramp
          // it in over the bottom stop. A constant boost applied where the signal is two or three code
          // values turns the cobble's warm mortar into red speckle across every shadow in the frame.
          o = max(vec3(0.0), mix(vec3(lum(o)), o, mix(1.0, uSat, smoothstep(0.004, 0.10, t))));
          // Highlights have to bleach toward white as they clip, and this is not a stylistic nicety: the
          // glow tint is (1.0, 0.47, 0.19), so once R pins at 255 the luma of a PURE amber highlight is
          // 0.2126*255 + 0.7152*180 + 0.0722*121 = 191.7 and no amount of extra light can raise it. The
          // brightest pixel in a frame whose hottest object is a hearth was therefore stuck at 191.7 \u2014
          // measured bit-identical across three different glow gains. A hot core reading white with amber
          // fringes is also how a real flame photographs; the roll-off below the onset stays pure amber.
          return mix(o, vec3(t), smoothstep(1.20, 4.00, p) * 0.34);
        }
        void main(){
          vec3 m  = texture2D(tDiffuse, vUv).rgb;
          vec3 nw = texture2D(tDiffuse, vUv + vec2(-uTexel.x, -uTexel.y)).rgb;
          vec3 ne = texture2D(tDiffuse, vUv + vec2( uTexel.x, -uTexel.y)).rgb;
          vec3 sw = texture2D(tDiffuse, vUv + vec2(-uTexel.x,  uTexel.y)).rgb;
          vec3 se = texture2D(tDiffuse, vUv + vec2( uTexel.x,  uTexel.y)).rgb;
          // edge-ness from local CONTRAST RATIO, not absolute difference, so a dark roofline against a
          // dim sky gets the same treatment as a lit one against the sun
          float lm = lum(m), l0 = lum(nw), l1 = lum(ne), l2 = lum(sw), l3 = lum(se);
          float mx = max(lm, max(max(l0,l1), max(l2,l3)));
          float mn = min(lm, min(min(l0,l1), min(l2,l3)));
          float e = smoothstep(0.10, 0.55, (mx - mn) / (mx + 0.015));
          // Resolve ALONG the edge, not across it. The isotropic 5-tap this used to be softened a
          // stepped roofline and the flat wall under it by the same amount, which is why distant edges
          // still measured stepped: two more taps down the edge tangent (from the diagonal gradient)
          // halve the step and leave detail running the other way alone. Two fetches, no extra bind.
          //
          // This pass is the most expensive single item in the whole frame \u2014 measured 4.14 ms of an
          // 18.3 ms wide framing at 1080p, essentially all of it BANDWIDTH (nine taps of a half-float
          // target is 72 bytes a pixel, 150 MB a frame). Gating the two tangent taps behind e > 0.0
          // is bit-identical (mix(m, soft, 0.0) is m) and was measured at 0.0 ms: this world's local
          // contrast clears the edge threshold nearly everywhere, so the branch is taken anyway. Left
          // ungated deliberately \u2014 the five mandatory taps are the floor here, not the two.
          vec2 tang = vec2((l2 + l3) - (l0 + l1), (l0 + l2) - (l1 + l3));
          float tl = length(tang);
          vec2 dv = (tl > 1e-5 ? tang / tl : vec2(0.0)) * uTexel * 1.6;
          vec3 ta = texture2D(tDiffuse, vUv + dv).rgb, tb = texture2D(tDiffuse, vUv - dv).rgb;
          vec3 soft = (m * 2.0 + ta + tb + (nw + ne + sw + se) * 0.5) * (1.0 / 6.0);
          vec3 c = mix(m, soft, e * 0.85);
          // Occlusion, before the glow is added. Post cannot separate ambient from direct, so the
          // strength is backed off where the pixel is already bright: a sunlit wall must not pick up
          // dirt, and a hearth core must not be dimmed by the sill it is sitting in.
          if(uAO > 0.0){
            float ao = mix(uAOFloor, 1.0, smoothstep(uAOLo, uAOHi, texture2D(tAO, vUv).r));
            c *= mix(ao, 1.0, smoothstep(0.45, 1.90, lum(c) * toneMappingExposure));
          }
          c += texture2D(tGlow, vUv).rgb * uGlowStrength;
          // Vignette in the GRADE: applied to scene radiance, so the corners fall through the toe and
          // keep their hue instead of being flooded with flat DOM black the capture never saw.
          vec2 q = vUv - vec2(0.5, 0.56);
          c *= 1.0 - uVignette * smoothstep(0.30, 0.95, dot(q, q) * 2.9);
          gl_FragColor = vec4(tone(c), 1.0);
          #ifdef SRGB_TRANSFER
            gl_FragColor = sRGBTransferOETF(gl_FragColor);
          #endif
        }`}),this.quad=new cs(this.material)}setSize(t,e){this.material.uniforms.uTexel.value.set(1/t,1/e)}render(t,e,n){let s=this.material.uniforms,r=this.glow.enabled;s.tDiffuse.value=n.texture,s.tGlow.value=r?this.glow.texture:null,s.uGlowStrength.value=r?this.glow.strength:0,s.toneMappingExposure.value=t.toneMappingExposure;let o=this.ao&&this.ao.enabled;s.tAO.value=o?this.ao.texture:null,s.uAO.value=o?this._ao:0,t.setRenderTarget(this.renderToScreen?null:e),this.quad.render(t)}},Zi=new Bc(we);Zi.addPass(new Hc(Ye,Ht));Zi.readBuffer.depthTexture=new $r(1,1);var Ul=new zu(Ht);Zi.addPass(Ul);var Nl=new ku(.88,.4,.62);Zi.addPass(Nl);var Ol=new Uu(Nl,Ul);Ol._ao=Ol.material.uniforms.uAO.value;Zi.addPass(Ol);var qg=matchMedia("(pointer: coarse)").matches,hS=qg?[1,.8,.6]:[1,.85,.7],uS=Math.min(Math.round(devicePixelRatio*4)/4,1.5);function fS(i,t,e){let n=Object.assign({budget:18.18,win:30,down:.2,severe:.8,hitch:100,dwell:600,dwellMax:4800,slack:1.25,periodMin:3,periodMax:25,periodWin:120},e||{}),s=i.length-1,r=0,o=0,a=0,l=0,h=n.dwell,c=!1,u=0,d=s,m=1/0,g=1/0,x=0,f=0,p=[];function y(){let w=Math.min(m,g);return w>=n.periodMin&&w<=n.periodMax?Math.max(n.budget,w*n.slack):n.budget}function _(w,S,T){w=Math.max(0,Math.min(s,w));let L=w!==r;return r=w,o=0,a=0,l=0,L&&(p.length<64&&p.push({frame:T,scale:i[w],why:S}),f++,t(i[w],w)),L}function v(){c=!1,u=0,d=s,h=n.dwell,o=0,a=0,l=0}function b(w,S){if(!(w>0)||w>n.hitch||(w<m&&(m=w),++x>=n.periodWin&&(g=m,m=1/0,x=0),a++,w>y()?(o++,l=0):l++,a<n.win))return;let T=o/a;if(o=0,a=0,T>=n.down&&r<s){let L=T>=n.severe;c&&(c=!1,u=r+1,h=Math.min(n.dwellMax,h*2)),!L&&r>=d&&(d=s),_(L?s:Math.min(r+1,d),L?"severe":"miss",S);return}T===0&&l>=h&&(d=Math.min(d,r),c=!1,r>u?(c=!0,_(r-1,"probe",S)):l=0)}return{sample:b,scene:v,set:w=>_(w,"forced",-1),rung:()=>r,scale:()=>i[r],state:()=>({scale:i[r],rung:r,proven:d,ceiling:u,probing:c,dwell:h,periodMs:Math.min(m,g)===1/0?null:+Math.min(m,g).toFixed(2),missMs:+y().toFixed(2),changes:f,log:p.slice()})}}function hf(){let i=uS*uf.scale();we.setPixelRatio(i),we.setSize(innerWidth,innerHeight),Zi.setPixelRatio(i),Zi.setSize(innerWidth,innerHeight),Ht.aspect=innerWidth/innerHeight,Ht.updateProjectionMatrix(),Il.uniforms.uPxK.value=.5*innerHeight*i*Ht.projectionMatrix.elements[5]}var uf=fS(hS,()=>hf(),qg?{hitch:400,budget:30,dwell:120}:{}),dS=!1,Fm=0,Bm="";addEventListener("resize",hf);hf();function pS(i){dS||uf.sample(i,Vn)}var Li=[],Xg=!0,mS=Math.min(2,Math.max(1,Math.round(devicePixelRatio||1)));function gS(){return 2/(innerHeight*Ht.projectionMatrix.elements[5])}var Sa=new Ys,xS=!0,Hm={place:{fade:[19.5,25],base:.62},char:{fade:[20,24.5],base:.95}},bl=14,us=4,_S=11,yS=13.5,vS={warm:"warm toward you",wary:"wary of you",aware:"has heard of you",stranger:""},MS={warm:"#d3b681",wary:"#c79a8e",aware:"#a49d8b"};function bS(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var iu=9,Vm=5;function wS(i){let t=i.userData,e=t.cv,n=e.getContext("2d"),s=mS,r=t.role==="char"?SS(t):t.lines;n.setTransform(1,0,0,1,0,0);let o=0,a=Vm*2;for(let d of r)n.font=d.f,o=Math.max(o,n.measureText(d.t).width),a+=d.px*1.34;o=Math.ceil(o+iu*2),a=Math.ceil(a);let l=Math.max(2,Math.round(o*s)),h=Math.max(2,Math.round(a*s)),c=e.width!==l||e.height!==h;e.width=l,e.height=h,n.setTransform(s,0,0,s,0,0),n.fillStyle=t.focus?"rgba(26,21,13,.76)":"rgba(10,9,7,.52)",bS(n,.5,.5,o-1,a-1,7),n.fill(),t.focus&&(n.fillStyle="rgba(185,138,74,.9)",n.fillRect(iu,a-2.6,o-iu*2,1.2)),n.textAlign="center",n.textBaseline="top";let u=Vm;for(let d of r)n.font=d.f,n.fillStyle="rgba(0,0,0,.62)",n.fillText(d.t,o/2+.8,u+1.1),n.fillStyle=d.c,n.fillText(d.t,o/2,u),u+=d.px*1.34;if(c){i.material.map.dispose();let d=new os(e);d.colorSpace=Oe,i.material.map=d,i.material.needsUpdate=!0}else i.material.map.needsUpdate=!0;t.w=o,t.h=a,Yg(i),Zg(i)}function Yg(i){let t=gS();i.scale.set(i.userData.w*t,i.userData.h*t,1)}function Zg(i){let t=i.userData;i.center.set(.5-(t.dx||0)/Math.max(1,t.w),-(bl-(t.dy||0))/Math.max(1,t.h))}addEventListener("resize",()=>{for(let i of Li)Yg(i)});function SS(i){let t=[{t:i.name+(i.hostile?"  \u2694":""),px:15,f:"600 14px Piazzolla, Georgia, serif",c:i.hostile?"#efa79c":i.known?"#f2ead6":"#c3bba7"}];if(i.detail&&!i.hostile){let e=vS[i.regard]||"";e&&t.push({t:e,px:12,f:"italic 12px Georgia, serif",c:MS[i.regard]||"#a49d8b"})}return t}function Kg(i,t){let e=document.createElement("canvas");e.width=e.height=2;let n=new os(e);n.colorSpace=Oe;let s=new Sc(new Yo({map:n,depthTest:!1,depthWrite:!1,transparent:!0,sizeAttenuation:!1,opacity:0}));return s.center.set(.5,0),s.visible=!1,Object.assign(s.userData,{role:i,cv:e,key:"",want:0,cur:0,w:2,h:2,dx:0,dy:0,focus:!1,detail:!1,box:null,fade:Hm[i].fade,base:Hm[i].base},t),Sa.add(s),Li.push(s),s}function jg(i){let t=Li.indexOf(i);t<0||(Li.splice(t,1),i.material.map&&i.material.map.dispose(),i.material.dispose(),Sa.remove(i))}function ES(i){let t=i.userData;t.grp?i.position.set(t.grp.position.x,t.grp.position.y+(t.grp.userData.labelY||2.4),t.grp.position.z):t.anchor&&i.position.copy(t.anchor)}function TS(i,t,e,n,s){return Kg("place",{placeId:t,anchor:new W(e,n,s),lines:[{t:i,px:13.5,f:"600 14px Piazzolla, Georgia, serif",c:"#e6dcc4"}]})}function AS(i,t){return Kg("char",{grp:t,id:i.id,name:i.name,regard:i.regard||"stranger",known:i.known!==!1,hostile:!!i.hostile})}var nl=new W,uo=new W,su=[],il=[];function Gm(i,t,e,n){uo.set(i-Ht.position.x,t-Ht.position.y,e-Ht.position.z);let s=uo.length();if(s<.8)return!0;uo.divideScalar(s);let r=Vl,o=c1(Ht.position.x,Ht.position.y,Ht.position.z,uo.x,uo.y,uo.z,s-.3,n);return Vl=r,o>=s-.31}function RS(i){return yt?Math.hypot(i.x-yt.position.x,i.z-yt.position.z):1/0}function CS(){il.length=0,su.length=0;for(let i of Li){let t=i.userData;if(t.want=0,t.box=null,!Xg||t.placeId&&t.placeId===Wn||t.grp&&!t.grp.parent)continue;t.focus=!!(t.grp&&(Wl&&Wl.id===t.id||ql&&ql.id===t.id));let e=Math.min(i.position.distanceTo(Ht.position),RS(i.position)),n=t.fade,s=t.focus?t.base:t.base*(1-Math.min(1,Math.max(0,(e-n[0])/(n[1]-n[0]))));s<=.01||il.push({sp:i,u:t,d:e,a:s})}il.sort((i,t)=>i.d-t.d);for(let i of il){let t=i.u;if(nl.copy(i.sp.position).project(Ht),nl.z>1)continue;let e=(nl.x*.5+.5)*innerWidth,n=(1-(nl.y*.5+.5))*innerHeight;if(e<-t.w||e>innerWidth+t.w||n<-(t.h+bl)||n>innerHeight+t.h)continue;t.grp&&(t.detail=i.d<(t.detail?yS:_S));let s=t.role==="char"?[t.name,t.regard,t.known,t.hostile,t.detail,t.focus].join("|"):"s";if(s!==t.key&&(t.key=s,wS(i.sp)),t.grp?!Gm(t.grp.position.x,t.grp.position.y+(t.grp.userData.h||2.1)*.62,t.grp.position.z,t.grp):!Gm(i.sp.position.x,i.sp.position.y,i.sp.position.z,null))continue;let r=0,o=0,a=e-t.w/2,l=e+t.w/2,h=n-bl-t.h,c=n-bl;a<us?r=us-a:l>innerWidth-us&&(r=innerWidth-us-l),h<us?o=us-h:c>innerHeight-us&&(o=innerHeight-us-c);let u=[a+r-3,h+o-3,l+r+3,c+o+3],d=!1;for(let m of su)if(u[0]<m[2]&&u[2]>m[0]&&u[1]<m[3]&&u[3]>m[1]){d=!0;break}d||((r!==t.dx||o!==t.dy)&&(t.dx=r,t.dy=o,Zg(i.sp)),t.box=u,su.push(u),t.want=i.a)}}var ru=0,ou=!0;function PS(i){for(let e of Li)ES(e);ru-=i,(ou||ru<=0)&&(ru=.1,CS());let t=ou;ou=!1;for(let e of Li){let n=e.userData;if(t?n.cur=n.want:n.cur+=Math.max(-i*6,Math.min(i*6,n.want-n.cur)),n.cur<=.006){e.visible=!1;continue}e.visible=!0,e.material.opacity=n.cur}}var LS={wren:"rogue",corin:"brute",bram:"mage",aria:"rogue",maeve:"mage",tam:"knight",pell:"knight",merta:"villager",bell:"mage"},Wm=["villager","villager","rogue","knight","mage","brute"];function Nu(i){return(i||"").toLowerCase().replace(/^the\s+/,"").split(/[\s'’]/)[0]}function DS(i,t){if(t)return"wraith";let e=Nu(i);return LS[e]||Wm[rf(e)%Wm.length]}var _o={uCharKey:{value:new Yt(0,0,0)},uCharSpec:{value:0},uCharRim:{value:new Yt(0,0,0)},uCharKeyD:{value:new W(-.42,.44,1).normalize()}},ff=$e().map(i=>{let t=i.clone();return t.name=i.name+"_char",t.envMapIntensity=i.envMapIntensity*1.25,t.onBeforeCompile=e=>{Object.assign(e.uniforms,_o),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCharKey, uCharRim, uCharKeyD; uniform float uCharSpec;`).replace("#include <opaque_fragment>",`
        {
          vec3 cN = normalize(normal), cV = geometryViewDir, cL = normalize(uCharKeyD);
          float cKd = max(dot(cN, cL), 0.0);
          outgoingLight += uCharKey * material.diffuseColor * cKd;
          float cSp = pow(max(dot(cN, normalize(cL + cV)), 0.0), 2.0 + 110.0 * (1.0 - material.roughness));
          outgoingLight += uCharKey * material.specularColor * (cSp * uCharSpec);
          float cF = pow(clamp(1.0 - dot(cN, cV), 0.0, 1.0), 3.4);
          outgoingLight += uCharRim * (cF * (0.30 + 0.70 * cKd));
        }
        #include <opaque_fragment>`)},t});Es("matsReady");function IS(i){let t=i.charFloor,e=n=>{!n||!n.emissive||(n.emissive.setRGB(t,t*.96,t*.92),n.userData.baseEm=[t,t*.96,t*.92])};for(let n of ff)e(n);for(let n of $g)(n.userData.body||n).traverse(s=>{s.isMesh&&(Array.isArray(s.material)?s.material.forEach(e):e(s.material))})}function kS(i){_o.uCharKey.value.setHex(i.fill).lerp(XS,.62),Hl(_o.uCharKey.value).multiplyScalar(i.charKey),_o.uCharRim.value.setHex(i.back),Hl(_o.uCharRim.value).multiplyScalar(i.charRim),_o.uCharSpec.value=i.charSpec}function Jg(i,t,e=2.1,{id:n=null,known:s=!0}={}){let r=new Ae,o=Nu(i)+":"+(t?"h":"n"),a=t?Jp(n||i,i):null,l=a?$p(o,a):Xp(o,DS(i,!1),{known:s}),h=l.userData.forge;a||Yp(l);let c=a?1:e/Math.max(.01,h.height);l.scale.setScalar(c),l.traverse(g=>{g.isMesh&&(g.userData.forgeEmissive||g.material&&g.material.isMeshBasicMaterial||(g.castShadow=!0,g.material=ff,g.geometry.boundingSphere&&(g.geometry.boundingSphere.radius*=1.8),g.frustumCulled=!0))}),r.add(l);let u=new Un().setFromObject(l),d=isFinite(u.max.y)?u.max.y:e,m=a?d:e;return r.userData.body=l,r.userData.model=l,r.userData.h=m,r.userData.labelY=d,r.userData.forgeAnim=new(a?qc:na)(l,Nu(i)+(t?"h":"n")),r.userData.phase=rf(i||"x")%628/100,r}var zS={idle:1,walk:1,run:1};function Ki(i,t,e){let n=i.userData.forgeAnim;if(!n)return!1;if(zS[t])return n.release("guard"),i.userData.locomotion=t,!0;let s=n instanceof na?t:t in Ro?Ro[t]:t;return s?(n.trigger(s,e),!0):!1}function US(i){let t=i&&i.userData.forgeAnim;t&&(t.releaseAll?t.releaseAll():(t.release("die"),t.release("hit"),t.release("attack")),t.release("die"),t.release("guard"),i.userData.dead=!1,i.userData.locomotion="idle",i.userData.fx&&(i.position.copy(i.userData.fx.home),i.userData.fx=null),i.rotation.z=0,Fl(i,_f))}function NS(){return Jg("wren",!1,2.2)}var OS=!0;function FS(i,t,e){if(!i)return;let n=e*.075,s=e*.1,r=1-s,o=r+t.r*s,a=r+t.g*s,l=r+t.b*s,h=1/Math.max(.2126*o+.7152*a+.0722*l,.001);o*=h,a*=h,l*=h;let c=d=>{if(!d||!d.emissive)return;let m=d.userData.baseEm,g=d.userData.baseCol;d.emissive.setRGB((m?m[0]:0)+t.r*n,(m?m[1]:0)+t.g*n,(m?m[2]:0)+t.b*n),e<=0&&g?d.color.setRGB(g[0],g[1],g[2]):d.color.setRGB(o,a,l)},u=d=>{d.isMesh&&(Array.isArray(d.material)?d.material.forEach(c):c(d.material))};i.isMesh?u(i):i.traverse(u)}var $g=new Set,Qg=[],qm=i=>{let t=i.clone();return t.onBeforeCompile=i.onBeforeCompile,t.userData.baseCol=[t.color.r,t.color.g,t.color.b],Qg.push(t),t};function BS(i){i.userData.ownMats||(i.userData.ownMats=!0,(i.userData.body||i).traverse(t=>{t.isMesh&&(t.material=Array.isArray(t.material)?t.material.map(qm):qm(t.material))}),$g.add(i))}function Fl(i,t,e=0){e<=0&&!i.userData.ownMats||(e>0&&BS(i),FS(i.userData.body,t,e))}function Xm(i,t){let e=i.userData.forgeAnim;if(!e)return;let n=i===yt&&!i.userData.dead&&!i.userData.fx&&JS()?.8:0;e.update(t,n)}var Ea=null,ws={},Ta={},Ou={},Ym=[],Aa=[],yo=[],Rs=[],Bl=null,HS=null,be={},yt=null,Wn=null,Fu=null,au=!1,sl="calm",VS=null,wl=null,Ri=!1,cu=!1,Sl=null,qe={};function GS(i){let t=performance.now();ws={},Ta={},Ou={},Ym=[],Aa=[],yo=[],Rs=[],xa.length=0,Ts.clear();for(let a=Li.length-1;a>=0;a--)Li[a].userData.role==="place"&&jg(Li[a]);Pi.length=0,ur=null,Ml.clear();for(let a of Yi)a.i=-1,a.amp=0,a.k=0,a.flashT=0,a.L.intensity=0,a.L.color.setHex(Ll),a.L.distance=Dl;let e=String(i.seed||"w"),n=Mm(e,{places:i.places});HS=n;let s=bm(e,n);iS(i.seed,n.roads);for(let a of s.group.children)a.position.y=Pe(a.position.x,a.position.z);Ts.add(s.group);let r=new Map;for(let a=0;a<n.buildings.length;a++){let l=n.buildings[a];Ym.push({x:l.x,z:l.z,r:l.rad});let h=s.group.children[a],c=h&&h.userData.forge&&Math.abs(h.position.x-l.x)<.01&&Math.abs(h.position.z-l.z)<.01?Pe(l.x,l.z)+h.userData.forge.height:9;Aa.push({x:l.x,z:l.z,hw:l.w/2,hd:l.d/2,c:Math.cos(l.yaw),s:Math.sin(l.yaw),h:c}),r.set(Math.round(l.x*100)+","+Math.round(l.z*100),l)}n.wellAt&&yo.push({x:n.wellAt[0],z:n.wellAt[1],r:1.35,h:2.6});for(let a of n.trees||[])yo.push({x:a.x,z:a.z,r:.52,h:2.2});cE(s),qT();for(let a of Rs){if(!(a.g.userData.forge&&a.g.userData.forge.species))continue;let l=Pe(a.x,a.z),h=.52;for(let u=a.lo;u<=a.hi;u++){let d=hi+(u+.5)*Ci-l;d<.4||d>1.8||(h=Math.max(h,Math.min(a.bands[u*3],a.bands[u*3+1],a.bands[u*3+2])))}let c=yo.find(u=>Math.hypot(u.x-a.x,u.z-a.z)<.05);c&&(c.r=Math.min(1.8,h))}for(let a of s.glowSites){let l=r.get(Math.round(a.bx*100)+","+Math.round(a.bz*100));Qw(a.bx,a.bz,a.lx,a.ly+Pe(a.bx,a.bz),a.lz,a.s,l?l.yaw:0,l?l.w/2:3,l?l.d/2:3)}Bl=new W(n.spawn[0],0,n.spawn[1]);let o=new Map;for(let a of i.places){let l=s.places[a.id];if(!l)continue;let h=Math.round(l.x*10)+","+Math.round(l.z*10),c=o.get(h)||0;o.set(h,c+1);let u=l.x,d=l.z,m=l.group,g=l.height,x=l.yard;if(c){let f=Math.atan2(l.z,l.x)+(c-1)*.9;u=l.x+Math.cos(f)*14,d=l.z+Math.sin(f)*14,m=new Ae,m.position.set(u,Pe(u,d),d),s.group.add(m),g=1.8,x=[u,d+2.4]}ws[a.id]=new W(u,Pe(u,d),d),Ta[a.id]=new W(x[0],Pe(x[0],x[1]),x[1]),Ou[a.id]=m,m.userData.placeId=a.id,m.traverse(f=>{f.isMesh&&(f.userData.pickPlace=!0)}),TS(a.name,a.id,u,Pe(u,d)+g+.8,d)}tS(),Fu=i.seed,window.__boot.glowSites=Pi.length,window.__boot.layoutMs=+(performance.now()-t).toFixed(1),Es("layoutDone")}function df(i){let t=Ta[i];if(t)return t.clone();let e=ws[i];return e?new W(e.x,Pe(e.x,e.z+5.2),e.z+5.2):Bl?Bl.clone():null}function Zm(i,t){let e=Ta[i]||ws[i]||new W,n=t*2.39996+rf(i)%6,s=1.15+t*.62,r=e.x+Math.cos(n)*s,o=e.z+Math.sin(n)*s;return new W(r,Pe(r,o),o)}var WS=new Yt,qS=new Yt,XS=new Yt(1,1,1);function Km(i,t,e){return WS.setStyle(i).lerp(qS.setStyle(t),e)}function Hl(i){let t=.2126*i.r+.7152*i.g+.0722*i.b;return t>1e-5?i.multiplyScalar(1/t):i}function YS(i,t){Ye.fog=new bc(i.fog,i.fogNear,i.fogFar);let e=cf.material.uniforms;if(e.uZenith.value.setStyle(i.skyTop),e.uHorizon.value.setStyle(i.skyBot),e.uNadir.value.setHex(i.fog),e.uHaze.value.setHex(i.sun).multiplyScalar(i.haze),e.uSun.value.setHex(i.sun),e.uNight.value=i.night,e.uCloud.value=i.cloud,e.uSunDir.value.copy(mr).normalize(),vl.color.copy(Hl(Km(i.skyTop,i.ibl.horizon,.25))),vl.groundColor.copy(Hl(Km(i.ibl.ground,i.ibl.horizon,.45))),vl.intensity=i.hemiI,rn.color.setHex(i.sun),rn.intensity=i.sunI,Cl.color.setHex(i.fill),Cl.intensity=i.fillI,Pl.color.setHex(i.back),Pl.intensity=i.backI,t&&i.ibl){let n=Fg(t,i.ibl);Gc(n,$e()),Gc(n,ff),Gc(n,Qg)}Il.uniforms.uGain.value=i.glow,Il.uniforms.uPool.value=i.pool,IS(i),kS(i),Hg=i.lamp,we.toneMappingExposure=i.exp||1.3}function t1(i){if(!i||i.error)return;Wn=i.you&&i.you.place,(Fu===null||i.seed!==Fu||Object.keys(Ou).length!==(i.places||[]).length)&&(GS(i),au=!1),sl=i.mood&&i.mood.band||"calm",YS(ml[sl]||ml.calm,ml[sl]?sl:"calm"),me("place").textContent=e1(Wn)||"\u2026";let t=i.mood&&i.mood.phrase||"";if(me("mood").textContent=t,Sl!==null&&t&&t!==Sl){let r=me("mood");r.classList.remove("shift"),r.offsetWidth,r.classList.add("shift")}Sl=t;let e={},n=new Set;for(let r of i.characters||[]){n.add(r.id);let o=e[r.place]=e[r.place]||0;e[r.place]++;let a=be[r.id];if(!a){let h=Jg(r.name,r.hostile,r.hostile?2.7:2.1,{id:r.id,known:r.known!==!1});h.userData.plate=AS(r,h),h.userData.npcId=r.id,h.userData.hostile=r.hostile,h.userData.name=r.name,h.traverse(c=>{c.isMesh&&(c.userData.npcId=r.id)}),wa.add(h),a=be[r.id]={grp:h},h.position.copy(Zm(r.place,o))}a.grp.userData.target=Zm(r.place,o),a.grp.userData.hostile=r.hostile,a.grp.userData.place=r.place;let l=a.grp.userData.plate;l&&Object.assign(l.userData,{regard:r.regard||"stranger",known:r.known!==!1,hostile:!!r.hostile,name:r.name})}for(let r of Object.keys(be))if(!n.has(r)){let o=be[r].grp;o.userData.plate&&jg(o.userData.plate),wa.remove(o),delete be[r]}for(let r of(i.feed||[]).slice().reverse())PT(r);i.intro&&DT(i.intro);let s=(i.characters||[]).filter(r=>r.hostile);if(me("fightbtn").style.display=s.length?"":"none",s.length&&!cu&&(cu=!0,Co("A threat is here \u2014 press F or click it to fight.")),s.length||(cu=!1),!au&&yt&&(ws[Wn]||Bl)){let r=df(Wn);r&&yt.position.copy(r),PE(),au=!0}}function e1(i){return dr[i]||""}var dr={};function ZS(i){dr={};for(let t of i.places||[])dr[t.id]=t.name}async function n1(i){try{let t=await(i||(await fetch("/world/town")).json());ZS(t),t1(t)}catch{me("loading").textContent="the world is unreachable."}}var jm=new so,lu=new Bt,xs=null;pr.addEventListener("pointerdown",i=>{xs=[i.clientX,i.clientY]});pr.addEventListener("pointermove",i=>{xs&&Math.hypot(i.clientX-xs[0],i.clientY-xs[1])>6&&(af=performance.now(),Ef("look"))});pr.addEventListener("wheel",()=>{af=performance.now(),Ef("look")},{passive:!0});pr.addEventListener("contextmenu",i=>i.preventDefault());pr.addEventListener("pointerup",i=>{if(!xs)return;let t=Math.hypot(i.clientX-xs[0],i.clientY-xs[1]);if(xs=null,t>6||!yt||La())return;lu.x=i.clientX/innerWidth*2-1,lu.y=-(i.clientY/innerHeight)*2+1,jm.setFromCamera(lu,Ht);let e=jm.intersectObjects([wa,Ts,Hn],!0);for(let n of e){let s=n.object,r=null,o=null;for(;s;)s.userData&&(r=r||s.userData.npcId,o=o||s.userData.placeId),s=s.parent;if(r){Jm(n.point);return}if(o){Cs=null,i1(o);return}Jm(n.point);return}});var Cs=null;function Jm(i){yt&&(yt.userData.target=new W(i.x,0,i.z),yt.userData.arriveGo=null,yt.userData.stall=0,Cs=null,s1(i))}function i1(i){let t=df(i);!t||!yt||(yt.userData.target=t,yt.userData.arriveGo=i!==Wn?i:null,yt.userData.stall=0,s1(t),Co("\u2192 "+(dr[i]||"there")))}var Bn=null;function s1(i){Bn||(Bn=new le(new Ec(.34,.52,28),new yi({color:13150570,transparent:!0,opacity:.5,fog:!1,blending:Bi,depthWrite:!1,side:gn})),Bn.rotation.x=-Math.PI/2,Bn.renderOrder=6,Bn.raycast=()=>{},Ye.add(Bn)),Bn.position.set(i.x,Pe(i.x,i.z)+.06,i.z),Bn.userData.t=0}function KS(i){if(!Bn)return;let t=!!(yt&&yt.userData.target);if(Bn.visible=t,!t)return;let e=Bn.userData.t+=i,n=Math.sin(e*5);Bn.material.opacity=.42+.22*n,Bn.scale.setScalar(1+.07*n)}var pf=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"],jS=i=>!!i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable);function JS(){for(let i of pf)if(qe[i])return!0;return!1}function r1(){for(let i of pf)qe[i]=!1;qe.shift=!1}addEventListener("keydown",i=>{if(jS(i.target))return;let t=i.key.toLowerCase();if(t==="escape"){parent.postMessage({leave:!0},"*");return}if(!La()){if(t==="shift"){qe.shift=!0;return}pf.includes(t)&&(qe[t]=!0,i.preventDefault(),Ef("move"))}});addEventListener("keyup",i=>{qe[i.key.toLowerCase()]=!1});addEventListener("blur",r1);var sn={walk:1.45,run:2.52,stride:.88,accel:12,brake:17,turn:13};function $S(){let i=yt&&yt.userData.forgeAnim;!i||!i.strideLocal||(sn.stride=i.strideLocal*i.worldScale(),sn.run=Math.min(2.9,18*sn.stride/(Math.PI*2)),sn.walk=Math.min(1.45,sn.run*.6))}var wo=null,QS=!0;function o1(){wo=Math.atan2(Ht.position.x-ve.target.x,Ht.position.z-ve.target.z)}var sr=new W,$m=new W,jn=new W,tE=new W(0,1,0);function eE(){let i=0,t=0;if((qe.w||qe.arrowup)&&(t-=1),(qe.s||qe.arrowdown)&&(t+=1),(qe.a||qe.arrowleft)&&(i-=1),(qe.d||qe.arrowright)&&(i+=1),!i&&!t)return null;if(wo!==null&&QS)sr.set(-Math.sin(wo),0,-Math.cos(wo));else{if(Ht.getWorldDirection(sr),sr.y=0,sr.lengthSq()<1e-6)return null;sr.normalize()}return $m.crossVectors(sr,tE).normalize(),jn.set(0,0,0).addScaledVector(sr,-t).addScaledVector($m,i).normalize()}function nE(i){let t=yt.userData,e=yt.position,n=t.v||(t.v=new W),s=eE();s&&(t.target=null,t.arriveGo=null,t.stall=0,Cs=null);let r=0;if(s)r=qe.shift?sn.run:sn.walk,jn.copy(s);else if(t.target){jn.set(t.target.x-e.x,0,t.target.z-e.z);let a=jn.length();if(a>1e-4){jn.divideScalar(a),r=(a>5?sn.run:sn.walk)*Math.min(1,a/1.1);let l=a>1?aE(e.x,e.z,jn.x,jn.z,t):null;l&&(jn.x=l[0],jn.z=l[1])}a<.3&&(n.lengthSq()<.2||a<.12)?(sE(),r=0):(t.stall=n.length()<.22?(t.stall||0)+i:0,t.stall>1.4&&(t.target=null,t.arriveGo=null,t.stall=0,Cs=null))}jn.multiplyScalar(r);let o=Math.min(1,i*(r>n.length()?sn.accel:sn.brake)/Math.max(sn.run,.01)*2.2);if(n.x+=(jn.x-n.x)*o,n.z+=(jn.z-n.z)*o,n.lengthSq()<1e-4&&n.set(0,0,0),e.x+=n.x*i,e.z+=n.z*i,t.speed=Math.hypot(n.x,n.z),t.speed>.06){let a=Math.atan2(n.x,n.z)-yt.rotation.y;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;yt.rotation.y+=a*Math.min(1,i*sn.turn)}}function Qm(){let i=yt.userData;i.speed=0,i.v&&i.v.set(0,0,0)}var Bu=new W;function iE(i){let t=yt.userData,e=t.v;!e||i<=1e-6||(e.x=(yt.position.x-Bu.x)/i,e.z=(yt.position.z-Bu.z)/i,t.speed=Math.hypot(e.x,e.z))}function sE(){let i=yt.userData,t=i.arriveGo,e=Cs;i.target=null,i.arriveGo=null,i.stall=0,Cs=null,i.v&&i.v.set(0,0,0);let n=t?jl(t):Promise.resolve();e&&n.then(()=>{let s=be[e.id];s&&yt.position.distanceTo(s.grp.position)<6.5&&OE(e.id,e.name,e.hostile)})}var mf=.4;function a1(i,t){for(let s=0;s<3;s++){let r=!1;for(let o of Aa){let a=i.x-o.x,l=i.z-o.z,h=a*o.c-l*o.s,c=a*o.s+l*o.c,u=o.hw+t,d=o.hd+t,m=u-Math.abs(h),g=d-Math.abs(c);m<=0||g<=0||(m<g?h=h<0?-u:u:c=c<0?-d:d,i.x=o.x+h*o.c+c*o.s,i.z=o.z-h*o.s+c*o.c,r=!0)}for(let o of yo){let a=i.x-o.x,l=i.z-o.z,h=Math.hypot(a,l),c=o.r+t;h<1e-4||h>=c||(i.x=o.x+a/h*c,i.z=o.z+l/h*c,r=!0)}if(!r)break}if(i===yt.position&&!me("fight").classList.contains("open"))for(let s in be){let r=be[s].grp;if(r.userData.dead)continue;let o=i.x-r.position.x,a=i.z-r.position.z,l=Math.hypot(o,a),h=t+.42;l<1e-4||l>=h||(i.x=r.position.x+o/l*h,i.z=r.position.z+a/l*h)}let e=Vg-4,n=Math.hypot(i.x,i.z);if(n>e){let s=e/n;i.x*=s,i.z*=s,yt.userData.v&&yt.userData.v.multiplyScalar(.4)}}var _a=mf-.06;function ga(i,t){for(let e of Aa){let n=i-e.x,s=t-e.z;if(Math.abs(n*e.c-s*e.s)<e.hw+_a&&Math.abs(n*e.s+s*e.c)<e.hd+_a)return!0}for(let e of yo)if(Math.hypot(i-e.x,t-e.z)<e.r+_a)return!0;return!1}function rE(i,t,e,n,s){for(let r=.5;r<=s+.001;r+=.5){let o=i+e*r,a=t+n*r;for(let l of Aa){let h=o-l.x,c=a-l.z;if(Math.abs(h*l.c-c*l.s)<l.hw+_a&&Math.abs(h*l.s+c*l.c)<l.hd+_a)return l}}return null}var oE=[.5,-.5,1,-1,1.5,-1.5,2.1,-2.1];function aE(i,t,e,n,s){s.steerFor!==s.target&&(s.steer=null,s.steerFor=s.target);let r=rE(i,t,e,n,2.5);if(!r)return s.steer=null,null;if(s.steer&&!ga(i+s.steer[0]*.9,t+s.steer[1]*.9))return s.steer;let o=i-r.x,a=t-r.z,l=o*r.c-a*r.s,h=o*r.s+a*r.c,c=e*r.c-n*r.s,u=e*r.s+n*r.c,d,m;Math.abs(l)/r.hw>Math.abs(h)/r.hd?(d=0,m=(Math.abs(u)>.25?Math.sign(u):Math.sign(h))||1):(d=(Math.abs(c)>.25?Math.sign(c):Math.sign(l))||1,m=0);for(let g of[1,-1]){let x=d*g*r.c+m*g*r.s,f=-(d*g)*r.s+m*g*r.c;if(!ga(i+x*.9,t+f*.9))return s.steer=[x,f]}for(let g of oE){let x=Math.cos(g),f=Math.sin(g),p=e*x+n*f,y=-e*f+n*x;if(!ga(i+p*.9,t+y*.9)&&!ga(i+p*1.8,t+y*1.8))return s.steer=[p,y]}return s.steer=null,null}var Ke=new W,fo=new W,po=new W,tg=new W,Ra=null;function Pa(){if(!Ra||!me("fight").classList.contains("open"))return null;let i=be[Ra];return i&&!i.grp.userData.dead?i.grp:null}var Ci=.7,hi=-3,li=26,wn=new Float32Array(li*2),Sn=new Float32Array(li*2),Wi=new Float32Array(li*2),rr=new Float32Array(li*2),Hu=[];function cE(i){Rs=[],Hu=[],Ts.updateMatrixWorld(!0);let t=new Un;for(let e of i.group.children){t.setFromObject(e),isFinite(t.min.x)&&Hu.push({g:e,x:(t.min.x+t.max.x)*.5,z:(t.min.z+t.max.z)*.5,r:Math.hypot(t.max.x-t.min.x,t.max.z-t.min.z)*.5+.3});let n=e===i.gate?2:1;wn.fill(1e9),Sn.fill(-1e9),Wi.fill(0),rr.fill(0);let s=Math.cos(e.rotation.y),r=Math.sin(e.rotation.y),o=e.position.x,a=e.position.z;e.traverse(l=>{let h=l.isMesh&&l.geometry&&l.geometry.attributes.position;if(!h)return;let c=h.isInterleavedBufferAttribute,u=c?h.data.array:h.array,d=c?h.data.stride:h.itemSize,m=c?h.offset:0,g=l.matrixWorld.elements;for(let x=0,f=m;x<h.count;x++,f+=d){let p=u[f],y=u[f+1],_=u[f+2],v=(g[1]*p+g[5]*y+g[9]*_+g[13]-hi)/Ci|0;if(v<0||v>=li)continue;let b=g[0]*p+g[4]*y+g[8]*_+g[12]-o,w=g[2]*p+g[6]*y+g[10]*_+g[14]-a,S=b*s-w*r,T=Math.abs(b*r+w*s),L=n===2&&S<0?v+li:v;S<wn[L]&&(wn[L]=S),S>Sn[L]&&(Sn[L]=S),T>Wi[L]&&(Wi[L]=T);let M=Math.hypot(S,T);M>rr[L]&&(rr[L]=M)}});for(let l=0;l<n;l++){let h=l*li,c=1e9,u=-1e9,d=-1,m=-1;for(let _=0;_<li;_++){let v=h+_;wn[v]>Sn[v]||(d<0&&(d=_),m=_,wn[v]<c&&(c=wn[v]),Sn[v]>u&&(u=Sn[v]))}if(c>u)continue;for(let _=d+1;_<m;_++){if(wn[h+_]<=Sn[h+_])continue;let v=_-1;for(;wn[h+v]>Sn[h+v];)v--;let b=_+1;for(;wn[h+b]>Sn[h+b];)b++;let w=(_-v)/(b-v),S=h+v,T=h+b,L=h+_;wn[L]=wn[S]+(wn[T]-wn[S])*w,Sn[L]=Sn[S]+(Sn[T]-Sn[S])*w,Wi[L]=Math.max(Wi[S],Wi[T]),rr[L]=Math.max(rr[S],rr[T])}let g=n===2?(c+u)*.5:0,x=new Float32Array(li*3),f=li,p=-1,y=0;for(let _=0;_<li;_++){let v=h+_;if(wn[v]>Sn[v])continue;let b=Math.max(Math.abs(Sn[v]-g),Math.abs(wn[v]-g));x[_*3]=b,x[_*3+1]=Wi[v],x[_*3+2]=n===2?Math.hypot(b,Wi[v]):rr[v];let w=Math.min(x[_*3+2],Math.hypot(b,Wi[v]));w>y&&(y=w),_<f&&(f=_),_>p&&(p=_)}p<f||y<.35||Rs.push({x:o+g*s,z:a-g*r,c:s,s:r,bands:x,lo:f,hi:p,r:y,g:e})}}}function lE(i,t,e,n=of){for(let s of Rs){let r=i-s.x,o=e-s.z;if(r*r+o*o>(s.r+n)*(s.r+n))continue;let a=Math.floor((t-hi)/Ci);if(a<s.lo||a>s.hi)continue;let l=Math.abs(r*s.c-o*s.s),h=Math.abs(r*s.s+o*s.c);if(l<s.bands[a*3]+n&&h<s.bands[a*3+1]+n&&Math.hypot(l,h)<s.bands[a*3+2]+n)return!0}return!1}var ya=0;function eg(i,t,e,n,s,r,o,a,l,h,c,u){let d=0,m=u;for(let x=0;x<3;x++){let f=x===0?i:x===1?t:e,p=x===0?n:x===1?s:r,y=x===1?h:x===0?-o:-a,_=x===1?c:x===0?o:a;if(p>-1e-6&&p<1e-6){if(f<y||f>_)return-1;continue}let v=(y-f)/p,b=(_-f)/p;if(v>b){let w=v;v=b,b=w}if(v>d&&(d=v),b<m&&(m=b),d>m)return-1}let g=n*n+r*r;if(g<1e-9){if(i*i+e*e>l*l)return-1}else{let x=i*n+e*r,f=i*i+e*e-l*l,p=x*x-g*f;if(p<0)return-1;let y=Math.sqrt(p),_=(-x-y)/g,v=(-x+y)/g;if(_>d&&(d=_),v<m&&(m=v),d>m)return-1}return ya=m,d}function Vu(i,t,e,n,s,r,o,a,l,h){let c=0,u=h,d=n*n+r*r;if(d<1e-9){if(i*i+e*e>o*o)return-1}else{let m=i*n+e*r,g=i*i+e*e-o*o,x=m*m-d*g;if(x<0)return-1;let f=Math.sqrt(x),p=(-m-f)/d,y=(-m+f)/d;if(p>c&&(c=p),y<u&&(u=y),c>u)return-1}if(s>-1e-6&&s<1e-6){if(t<a||t>l)return-1}else{let m=(a-t)/s,g=(l-t)/s;if(m>g){let x=m;m=g,g=x}if(m>c&&(c=m),g<u&&(u=g),c>u)return-1}return ya=u,c}var Vl=1/0;function c1(i,t,e,n,s,r,o,a){let l=o,h=1/0,c=u=>{u<0||(u>1e-4?u<l&&(l=u):ya>Rl+Su&&ya<h&&(h=ya))};for(let u of Rs){if(!u.g.visible)continue;let d=i-u.x,m=e-u.z;if(Vu(d,t,m,n,s,r,u.r+of,hi+u.lo*Ci,hi+(u.hi+1)*Ci,o)<0)continue;let g=d*u.c-m*u.s,x=d*u.s+m*u.c,f=n*u.c-r*u.s,p=n*u.s+r*u.c;for(let y=u.lo;y<=u.hi;y++){let _=u.bands[y*3],v=u.bands[y*3+1],b=u.bands[y*3+2];if(b<=0)continue;let w=y===u.lo?hi:hi+y*Ci,S=hi+(y+1)*Ci,T=eg(g,t,x,f,s,p,_+q0,v+q0,b+q0,w,S,o);T<0||(T>1e-4?c(T):c(eg(g,t,x,f,s,p,_-X0,v-X0,b-X0,w,S,o)))}}for(let u in be){let d=be[u].grp;d!==a&&c(Vu(i-d.position.x,t,e-d.position.z,n,s,r,.44,d.position.y-.2,d.position.y+(d.userData.dead?.7:(d.userData.h||2.1)*.92),o))}return Vl=h,l}function va(i,t,e,n,s){let r=Math.cos(e),o=c1(i.x,i.y,i.z,Math.sin(t)*r,Math.sin(e),Math.cos(t)*r,n+Su,s);return Math.max(0,Math.min(n,Math.min(o,Vl)-Su))}var hE=8,uE=8,ng=new WeakMap,rl=new Int32Array(128);function ig(i){return i?i.side===gn?1:i.side===en?2:0:0}function fE(i,t){let e=i.attributes.position;if(!e||e.isInterleavedBufferAttribute||e.itemSize!==3||i.morphAttributes&&i.morphAttributes.position)return null;let n=i.index?i.index.array:null,s=n?n.length:e.count,r=i.drawRange;if(r.start!==0||r.count!==1/0&&r.count<s)return null;let o=s/3|0;if(!o)return null;let a=e.array,l=new Int32Array(o),h=new Float32Array(o*6),c=new Float32Array(o*3);for(let f=0;f<o;f++){l[f]=f;let p=(n?n[f*3]:f*3)*3,y=(n?n[f*3+1]:f*3+1)*3,_=(n?n[f*3+2]:f*3+2)*3;for(let v=0;v<3;v++){let b=a[p+v],w=a[y+v],S=a[_+v];h[f*6+v]=Math.min(b,w,S),h[f*6+3+v]=Math.max(b,w,S),c[f*3+v]=(b+w+S)/3}}let u=new Uint8Array(o);if(Array.isArray(t)&&i.groups.length)for(let f of i.groups){let p=ig(t[f.materialIndex]);for(let y=f.start/3|0,_=Math.min(o,(f.start+f.count)/3|0);y<_;y++)u[y]=p}else u.fill(ig(Array.isArray(t)?t[0]:t));let d=[],m=[],g=(f,p)=>{let y=1e30,_=1e30,v=1e30,b=-1e30,w=-1e30,S=-1e30;for(let T=f;T<f+p;T++){let L=l[T]*6;h[L]<y&&(y=h[L]),h[L+1]<_&&(_=h[L+1]),h[L+2]<v&&(v=h[L+2]),h[L+3]>b&&(b=h[L+3]),h[L+4]>w&&(w=h[L+4]),h[L+5]>S&&(S=h[L+5])}return d.push(y,_,v,b,w,S),m.push(f,p,-1),m.length/3-1},x=[g(0,o)];for(;x.length;){let f=x.pop(),p=m[f*3],y=m[f*3+1];if(y<=uE)continue;let _=1e30,v=1e30,b=1e30,w=-1e30,S=-1e30,T=-1e30;for(let F=p;F<p+y;F++){let Z=l[F]*3;c[Z]<_&&(_=c[Z]),c[Z]>w&&(w=c[Z]),c[Z+1]<v&&(v=c[Z+1]),c[Z+1]>S&&(S=c[Z+1]),c[Z+2]<b&&(b=c[Z+2]),c[Z+2]>T&&(T=c[Z+2])}let L=w-_,M=S-v,C=T-b,k=L>=M&&L>=C?0:M>=C?1:2,N=k===0?(_+w)*.5:k===1?(v+S)*.5:(b+T)*.5,A=p,D=p+y-1;for(;A<=D;)if(c[l[A]*3+k]<N)A++;else{let F=l[A];l[A]=l[D],l[D]=F,D--}let V=A-p;(V===0||V===y)&&(V=y>>1);let O=g(p,V),K=g(p+V,y-V);m[f*3+2]=O,x.push(O,K)}return{tri:l,P:a,I:n,side:u,nb:new Float32Array(d),ni:new Int32Array(m),mats:t}}function dE(i){let t=i.geometry;if(!t)return null;let e=ng.get(t);return(e===void 0||e&&e.mats!==i.material)&&(e=fE(t,i.material),ng.set(t,e)),e}function pE(i,t,e,n,s,r,o,a,l){let h=i.nb,c=i.ni,u=i.tri,d=i.P,m=i.I,g=i.side,x=1/(Math.abs(s)<1e-12?s<0?-1e-12:1e-12:s),f=1/(Math.abs(r)<1e-12?r<0?-1e-12:1e-12:r),p=1/(Math.abs(o)<1e-12?o<0?-1e-12:1e-12:o),y=0;for(rl[y++]=0;y;){let _=rl[--y],v=_*6,b=a,w=l,S=(h[v]-t)*x,T=(h[v+3]-t)*x;if(S>T){let M=S;S=T,T=M}if(S>b&&(b=S),T<w&&(w=T),S=(h[v+1]-e)*f,T=(h[v+4]-e)*f,S>T){let M=S;S=T,T=M}if(S>b&&(b=S),T<w&&(w=T),S=(h[v+2]-n)*p,T=(h[v+5]-n)*p,S>T){let M=S;S=T,T=M}if(S>b&&(b=S),T<w&&(w=T),b>w)continue;let L=c[_*3+2];if(L>=0){rl[y++]=L,rl[y++]=L+1;continue}for(let M=c[_*3],C=M+c[_*3+1];M<C;M++){let k=u[M],N=g[k],A=(m?m[k*3]:k*3)*3,D=(m?m[k*3+1]:k*3+1)*3,V=(m?m[k*3+2]:k*3+2)*3;if(N===2){let j=A;A=D,D=j}let O=d[D]-d[A],K=d[D+1]-d[A+1],F=d[D+2]-d[A+2],Z=d[V]-d[A],Q=d[V+1]-d[A+1],P=d[V+2]-d[A+2],z=K*P-F*Q,E=F*Z-O*P,U=O*Q-K*Z,G=s*z+r*E+o*U,Y;if(G>0){if(N!==1)continue;Y=1}else if(G<0)Y=-1,G=-G;else continue;let tt=t-d[A],st=e-d[A+1],gt=n-d[A+2],it=st*P-gt*Q,H=gt*Z-tt*P,_t=tt*Q-st*Z,ut=Y*(s*it+r*H+o*_t);if(ut<0)continue;let dt=K*gt-F*st,q=F*tt-O*gt,nt=O*st-K*tt,$=Y*(s*dt+r*q+o*nt);if($<0||ut+$>G)continue;let I=-Y*(tt*z+st*E+gt*U);if(I<0)continue;let R=I/G;if(R>=a&&R<=l)return!0}}return!1}var hu=new he,ol=new W;function mE(i,t,e,n,s){let r=dE(i);if(!r)return ha.set(t,e),ha.near=n,ha.far=s,ha.camera=Ht,ha.intersectObject(i,!1).length>0;hu.copy(i.matrixWorld).invert();let o=hu.elements,a=o[0]*e.x+o[4]*e.y+o[8]*e.z,l=o[1]*e.x+o[5]*e.y+o[9]*e.z,h=o[2]*e.x+o[6]*e.y+o[10]*e.z,c=Math.hypot(a,l,h)||1;return a/=c,l/=c,h/=c,ol.copy(t).applyMatrix4(hu),pE(r,ol.x,ol.y,ol.z,a,l,h,n*c,s*c)}function gE(i,t,e,n,s,r){for(let o of i){let a=!1;if(o.traverse(l=>{a||!l.visible||l===r||l.isMesh&&l.material&&mE(l,t,e,n,s)&&(a=!0)}),a)return!0}return!1}var la=[],or=new W,al=new W;function l1(i,t,e,n,s){or.set(t,e,n),la.length=0;for(let o of Hu){if(!o.g.visible)continue;let a=i.x-o.x,l=i.z-o.z,h=or.x-i.x,c=or.z-i.z,u=h*h+c*c,d=u>1e-6?Math.max(0,Math.min(1,-(a*h+l*c)/u)):0,m=a+h*d,g=l+c*d;if(m*m+g*g<(o.r+.7)*(o.r+.7)&&(la.push(o.g),la.length>=hE))break}if(!la.length)return!1;al.set(i.x-or.x,i.y-or.y,i.z-or.z);let r=al.length();return r<.5?!1:(al.divideScalar(r),gE(la,or,al,.02,r-.3,s))}var xE=[.34,-.34,.68,-.68,1.05,-1.05,1.45,-1.45,1.9,-1.9,2.4,-2.4,2.9,-2.9],_E=[.26,.58,.95,-.2,-.4];function yE(i,t,e,n,s){let r=va(i,t+Ln,e+Jn,n,s);if(r>n-.06)return{yaw:Ln,pitch:Jn,clear:r,primary:r,ok:!0};let o={yaw:Ln,pitch:Jn,clear:r,primary:r,s:r+.9,ok:r>=gs},a=[];for(let l of xE){let h=va(i,t+l,e,n,s),c=h-.85*Math.abs(l)+(Math.abs(l-Ln)<.25?.9:0);a.push([c,l]),c>o.s&&(o={yaw:l,pitch:0,clear:h,primary:r,s:c,ok:h>=gs})}if(o.clear<n*.62){a.sort((l,h)=>h[0]-l[0]);for(let l=0;l<3&&l<a.length;l++)for(let h of _E){let c=a[l][1],u=Math.max(.05,Math.min(1.3,e+h)),d=n*(1-.4*Math.max(0,h)),m=va(i,t+c,u,d,s),g=m-.85*Math.abs(c)-(h>0?1.5*h:.9*-h);g>o.s&&(o={yaw:c,pitch:u-e,clear:m,primary:r,s:g,ok:m>=gs})}}return o}var h1=.2,Gu=new W,So=[];function vo(i,t,e,n){let s=Math.cos(e);return Gu.set(i.x+Math.sin(t)*s*n,i.y+Math.sin(e)*n,i.z+Math.cos(t)*s*n)}function vE(i,t,e,n){n.length=0;let s=Math.floor((t-hi)/Ci);for(let r of Rs){if(s<r.lo||s>r.hi)continue;let o=i-r.x,a=e-r.z;if(o*o+a*a>r.r*r.r)continue;let l=Math.abs(o*r.c-a*r.s),h=Math.abs(o*r.s+a*r.c);l<r.bands[s*3]&&h<r.bands[s*3+1]&&Math.hypot(l,h)<r.bands[s*3+2]&&n.push(r)}return n}var xa=[],ME=[],Gn=new W;function u1(i){for(let e=xa.length-1;e>=0;e--){let n=xa[e],s=Gn.x-n.x,r=Gn.z-n.z;Ai&&i.includes(n)&&s*s+r*r<(n.r+1)*(n.r+1)||(n.g.visible=!0,xa.splice(e,1))}if(!Ai)return;let t=Math.floor((Gn.y-hi)/Ci);for(let e of i){if(!(e.g.userData.forge&&e.g.userData.forge.species)||t<e.lo||t>e.hi||!e.g.visible)continue;let n=Gn.x-e.x,s=Gn.z-e.z;if(n*n+s*s>e.r*e.r)continue;let r=Math.abs(n*e.c-s*e.s),o=Math.abs(n*e.s+s*e.c);r<e.bands[t*3]&&o<e.bands[t*3+1]&&Math.hypot(r,o)<e.bands[t*3+2]&&(e.g.visible=!1,xa.push(e))}}var sg=2.6;function Kl(i,t,e,n,s,r){let o=Math.floor((t-hi)/Ci),a=!r||(i-r.x)*(i-r.x)+(e-r.z)*(e-r.z)<sg*sg;for(let l of Rs){if(o<l.lo||o>l.hi||a&&n.includes(l))continue;let h=i-l.x,c=e-l.z;if(h*h+c*c>(l.r+s)*(l.r+s))continue;let u=Math.abs(h*l.c-c*l.s),d=Math.abs(h*l.s+c*l.c);if(u<l.bands[o*3]+s&&d<l.bands[o*3+1]+s&&Math.hypot(u,d)<l.bands[o*3+2]+s)return!0}return!1}var Ai=!0,Ca=new W;function rg(){return Kl(Gn.x,Gn.y,Gn.z,So,of,Ca)}function gf(i,t=So){return Kl(i.x,i.y,i.z,t,h1,Ca)}function og(i,t,e,n){return gf(vo(i,t,e,n))}var bE=.3;function f1(i,t){for(let e=1;e<=6;e++){let n=e/7,s=i.x+(t.x-i.x)*n,r=i.y+(t.y-i.y)*n,o=i.z+(t.z-i.z)*n;if(r<Pe(s,o)+bE)return!0}return!1}function d1(i,t,e){let n=t.x-i.x,s=t.y-i.y,r=t.z-i.z,o=Math.hypot(n,s,r);if(o<.4)return!1;let a=n/o,l=s/o,h=r/o;for(let c in be){let u=be[c].grp;if(u===e||!u.visible)continue;let d=Vu(i.x-u.position.x,i.y,i.z-u.position.z,a,l,h,.44,u.position.y-.2,u.position.y+(u.userData.dead?.7:(u.userData.h||2.1)*.92),o);if(d>.25&&d<o-.2)return!0}return!1}function Gl(i,t,e){return l1(i,t.x,t.y,t.z,e)||d1(i,t,e)||f1(i,t)}var El=-1;function uu(i){return El<0&&(El=Ai&&En>0&&Gl(ps,Gn,i)?1:0),El===1}var ps=new W,wE=[0,.34,-.34,.68,-.68,1.05,-1.05,1.45,-1.45,1.9,-1.9,2.4,-2.4,2.9,-2.9],ag=[0,.34,-.26,.7],SE=4,EE=8,Wu=32,cg=1.6,qu=9,TE=20,AE=2.8,RE=25,lg=4,fu=wE.slice(),cl=[0,0,0];function CE(i,t,e,n,s,r=Wu){let o=null,a=null,l=null,h=null,c=0,u=0,d=1e9,m=0,g=0;fu.sort((x,f)=>Math.abs(x-Ln)-Math.abs(f-Ln));for(let x of ag){let f=Math.max(-.3,Math.min(1.3,e+x)),p=n*(1-.35*Math.max(0,x)),y=x===ag[0]?fu.length:EE;m=0;for(let _ of fu){if(m>=y||g>=r)break;let v=t+_,b=Math.max(Rl,Math.min(p,va(i,v,f,p,s))),w=0;En>Rl&&En<p-.06&&(cl[w++]=En),cl[w++]=p,b<p-.06&&Math.abs(b-En)>.06&&(cl[w++]=b);for(let S=0;S<w;S++){let T=cl[S];if(m>=y||g>=r)break;let L=vo(i,v,f,T);if(Kl(L.x,L.y,L.z,So,0,Ca))continue;let M=gf(L);if(m++,g++,Gl(ps,L,s)){!M&&!o&&(o={yaw:_,pitch:f-e,d:T,clear:!1});continue}if(!M){let C=L.distanceTo(Gn);if(T>=SE&&C<=qu)return{yaw:_,pitch:f-e,d:T,clear:!0};T>u&&(u=T,l={yaw:_,pitch:f-e,d:T,clear:!0,tv:C}),C<d&&(d=C,h={yaw:_,pitch:f-e,d:T,clear:!0,tv:C});continue}T>c&&(c=T,a={yaw:_,pitch:f-e,d:T,clear:!0})}}}return l&&l.tv>qu&&h?h:l||a||o}var e3=new W,n3=new so,i3=new W,ha=new so,s3=new W;var r3=new Un,o3=new W,a3=new W;function PE(){if(!yt)return;let i=yt.position,t=yt.rotation.y,e=Math.sin(Em)*Sm;ve.target.set(i.x,i.y+vs,i.z),Ht.position.set(i.x-Math.sin(t)*e,i.y+vs+Math.cos(Em)*Sm,i.z-Math.cos(t)*e),yt.userData.camAnchor&&yt.userData.camAnchor.copy(i),bo.set(0,0,0),Ti=0,mo=0,Ln=0,Jn=0,Tu=0,gl=0,da=0,pa=0,go=0,xo=0,En=0,xl=0,_l=0,yl=vs,ve.update(),o1()}function LE(i){let t=yt.userData.camAnchor;if(!t)return;let e=yt.userData,n=Pa(),s=yt.position.x,r=yt.position.z,o=Iw,a=vs;if(n)s+=(n.position.x-s)*.5,r+=(n.position.z-r)*.5,o=zw,a=Math.max(vs,.52*Math.max(e.h||2.2,n.userData.h||2.1));else if(e.speed>.25&&e.v){let h=Dw*Math.min(1,e.speed/sn.run)/e.speed,c=s+e.v.x*h,u=r+e.v.z*h;ga(c,u)||(s=c,r=u)}t.x+=(s-t.x)*Math.min(1,i*o),t.z+=(r-t.z)*Math.min(1,i*o),t.y+=(yt.position.y-t.y)*Math.min(1,i*kw),yl+=(a-yl)*Math.min(1,i*Eu);let l=t.y+yl;Ht.position.x+=t.x-ve.target.x,Ht.position.y+=l-ve.target.y,Ht.position.z+=t.z-ve.target.z,ve.target.set(t.x,l,t.z)}function DE(i,t){if(t-af<Hw)return;let e=yt.userData,n=Pa(),s,r;if(n&&yt.position.distanceTo(n.position)>.5){let c=Math.atan2(yt.position.x-n.position.x,yt.position.z-n.position.z);Ke.copy(Ht.position).sub(ve.target);let u=c-Math.atan2(Ke.x,Ke.z);for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;s=c+(u>0?-Cm:Cm),r=.8}else{if(n)return;{if((e.speed||0)<.3)return;let c=qe.a||qe.arrowleft||qe.d||qe.arrowright,u=(qe.w||qe.arrowup)&&!(qe.s||qe.arrowdown);if(c||!(u||e.target))return;s=yt.rotation.y+Math.PI,r=Math.min(1,e.speed/sn.walk)}}Ke.copy(Ht.position).sub(ve.target);let o=s-Math.atan2(Ke.x,Ke.z);for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;if(Math.abs(o)<.004)return;let a=Math.sign(o)*Math.min(Math.abs(o),Bw*r*i),l=Math.cos(a),h=Math.sin(a);Ht.position.set(ve.target.x+Ke.x*l+Ke.z*h,Ht.position.y,ve.target.z-Ke.x*h+Ke.z*l)}function IE(i){let t=Math.hypot(i.position.x-yt.position.x,i.position.z-yt.position.z),e=i.userData.h||2.1,n=Math.max(yt.userData.h||2.2,e),s=Math.max(0,Math.min(1,(e-1.9)/1.3)),r=Pm+(Gw-Pm)*s,o=Math.tan(Ht.fov*Math.PI/360),a=Math.max((n*1.1+t*Math.sin(r))/(2*o*Vw),(t*.85+n*.55)/(2*o*Ht.aspect*.8));return{r:Math.max(3.4,Math.min(9.5,a)),elev:r}}function kE(i,t=i){let e=ve.target;po.copy(Ht.position).sub(e);let n=po.length()||1;po.divideScalar(n);let s=Math.atan2(po.x,po.z),r=Math.asin(Math.max(-1,Math.min(1,po.y)));wo=s;let o=Pa(),a=0;!o&&(yt.userData.speed||0)>sn.walk*1.05&&(a=.9);let l=o?IE(o):null;xl+=((l?l.r-n:0)-xl)*Math.min(1,i*Eu),_l+=((l?l.elev-r:0)-_l)*Math.min(1,i*Eu);let h=r+_l,c=n+a+xl,u=lE(e.x,e.y,e.z)?tg.set(yt.position.x,yt.position.y+vs,yt.position.z):tg.copy(e);vE(u.x,u.y,u.z,So),Ca.copy(u),El=-1,ps.set(yt.position.x,yt.position.y+vs,yt.position.z),u1(So);let d=yE(u,s,h,c,o);Tu=d.ok?0:Tu+1,qw=d.clear;let m=K0=d.primary<gs;m&&Ai&&(!uu(o)||vo(u,s+d.yaw,h+d.pitch,Math.min(n,c)).distanceTo(Gn)>qu)&&(m=K0=!1),m?(Ln=d.yaw,Jn=d.pitch):(Ln+=Math.max(-Am*i,Math.min(Am*i,d.yaw-Ln)),Jn+=Math.max(-Rm*i,Math.min(Rm*i,d.pitch-Jn)));let g=s+Ln,x=h+Jn,f=c*(1-.4*Math.max(0,Jn)),p=Math.max(gs,Math.min(f,va(u,g,x,f,o)))-n,y=!Ai||p<Ti&&(rg()||uu(o))?Tm:lg*i;Ti=p<Ti?Math.max(p,Ti-y):Ti+(p-Ti)*Math.min(1,i*Uw),xo=Math.max(0,xo-i*Fw);let v=Math.max(gs,n+Ti-xo),b=!0,w=!1;for(let k=0;k<4;k++){let N=vo(u,g,x,v);if(!l1(ps,N.x,N.y,N.z,o)){b=Ai&&(gf(N)||d1(ps,N,o)||f1(ps,N));break}let A=Math.max(gs,v-Math.max(.5,v*.3));if(A>=v-.01||Ai&&og(u,g,x,A))break;v=A}if(da=v<AE?da+1:0,pa>0&&pa--,Ai&&(b||da>6&&!pa)){let k=null,N=!1;if(go>0){let A=s+Y0,D=h+Z0;!og(u,A,D,go)&&!Gl(ps,Gu,o)&&(k={yaw:Y0,pitch:Z0,d:go,clear:!0},N=!0)}if(k||(k=CE(u,s,h,Math.max(Rl+.6,c),o,gl>=3?Wu*2:Wu)),!N&&!b&&!(k&&k.d>v+.8)&&(k=null,pa=TE,da=0),k){let A=k.yaw,D=k.pitch,V=k.d;if(En>0&&V>En+cg){let K=En+cg,F=vo(u,s+A,h+D,K);Kl(F.x,F.y,F.z,So,h1,Ca)||(V=K)}let O=b||En<=0;if(!O){let K=vo(u,s+A,h+D,V).distanceTo(Gn),F=RE*i;if(K>F){let Z=F/K;A=Ln+(A-Ln)*Z,D=Jn+(D-Jn)*Z,V=En+(V-En)*Z}}g=s+A,x=h+D,v=V,w=!0,Ln=A,Jn=D,Ti=v-n,xo=0,m=K0=O,b=!k.clear,k.clear?(Y0=k.yaw,Z0=k.pitch,go=k.d):go=0}}gl=b?gl+1:0,!m&&!w&&En>0&&(v=Math.max(v,Math.max(gs,En-(!Ai||rg()||uu(o)?Tm:lg*i)))),En=v,xo=Math.max(0,n+Ti-v);let T=Math.cos(x);Ke.set(u.x+Math.sin(g)*T*v-Ht.position.x,u.y+Math.sin(x)*v-Ht.position.y,u.z+Math.cos(g)*T*v-Ht.position.z);let L=Pe(e.x+Ke.x,e.z+Ke.z),M=Math.max(0,L+Nw-(Ht.position.y+Ke.y));mo=m?M:mo+Math.sign(M-mo)*Math.min(Ow*i,Math.abs(M-mo));let C=mo;if(Ai&&C>.05){let k=Ht.position.x+Ke.x,N=Ht.position.y+Ke.y,A=Ht.position.z+Ke.z;for(let D=0;D<2&&C>.05&&Gl(ps,Gu.set(k,N+C,A),o);D++)C*=.4;C<=.05&&(C=0)}if(Ke.y+=C,Ht.position.add(Ke),Ht.lookAt(e),bo.copy(Ke),Gn.copy(Ht.position),fr>5e-4&&(ll+=t*34,fo.set(Math.sin(ll*1.7),Math.sin(ll*2.3)*.73,Math.cos(ll*1.9)).multiplyScalar(fr*.3),Ht.position.add(fo),bo.add(fo),fr*=1-Math.min(1,t*7.5)),lr!==0||Math.abs(ms)>.004){let N=2*Math.sqrt(520)*.55;ms+=(-lr*520-ms*N)*t,lr+=ms*t,Math.abs(lr)<4e-4&&Math.abs(ms)<.004?(lr=0,ms=0):(fo.copy(p1).multiplyScalar(lr),Ht.position.add(fo),bo.add(fo))}}function zE(i,t,e=i){if(!yt){ve.update();return}let n=yt.userData.camAnchor;if(!Ww){if(n)if(me("fight").classList.contains("open")||yt.userData.fx)n.copy(yt.position);else{let s=yt.position.x-n.x,r=yt.position.y-n.y,o=yt.position.z-n.z;(s||r||o)&&(Ht.position.x+=s,Ht.position.y+=r,Ht.position.z+=o,ve.target.x+=s,ve.target.y+=r,ve.target.z+=o,n.copy(yt.position))}wo=null,u1(ME),fr>0&&(fr*=1-Math.min(1,e*7.5)),lr=0,ms=0,ve.update();return}Ht.position.sub(bo),bo.set(0,0,0),LE(i),DE(i,t),ve.update(),kE(i,e)}var du=null;function UE(){if(Ri||!yt||Ea||du&&yt.position.distanceTo(du)<1.2)return;let i=null,t=3.2;for(let e in ws){if(e===Wn)continue;let n=Ta[e]||ws[e],s=Math.min(yt.position.distanceTo(n),yt.position.distanceTo(ws[e]));s<t&&(t=s,i=e)}if(i){du=yt.position.clone();let e=dr[i];jl(i).then(()=>{e&&Co("you step into "+e)})}}var Wl=null,ql=null;function hg(i){if(!yt)return null;let t=null,e=i?7:4.4;for(let n in be){let s=be[n];if(!!s.grp.userData.hostile!==i||i&&s.grp.userData.dead)continue;let r=yt.position.distanceTo(s.grp.position);r<e&&(e=r,t={id:n,name:s.grp.userData.name})}return t}function NE(){if(Ri||La()){Wl=ql=null;return}Wl=hg(!1),ql=hg(!0)}async function OE(i,t,e){let n=be[i];if(!n||Ri)return;let s=t||n.grp.userData.name||"them",r=n.grp.userData.place;if(r&&r!==Wn&&dr[r]){let o=df(r);if(o&&yt&&yt.position.distanceTo(o)>9){Cs={id:i,name:s,hostile:e},i1(r);return}await jl(r),Co("you step over to "+dr[r])}e?AT(i):openConverse(i,s)}async function jl(i){Wn=i,parent.postMessage({place:i},"*")}var pu={strike:"A measured blow \u2014 reliable, moderate damage.",heavy_blow:"A big wind-up: heavy damage, but you're exposed after.",lunge:"Dart past the line to reach a back-rank foe.",rending_strike:"A cruel cut that leaves a bleeding wound.",guard:"Brace \u2014 cut the damage you take this round.",mend:"Tend a wound \u2014 recover some health.",flee:"Break off and run; your footing decides if it works."},FE={allies_won:"the day is yours",foes_won:"you are overcome",stalemate:"both sides broke off, bloodied",all_fled:"the fight scattered"};function ug(i){return be[i]&&be[i].grp||yt}var Ma=0,fr=0,ll=0,lr=0,ms=0,p1=new W,ln=new W,Ao=new W;function Xu(i=1,t=null,e=null,n=null,s=1){Ma=Math.max(Ma,s*Math.min(.12,.045+.03*i)),fr=Math.max(fr,.11*i),e&&(p1.copy(e).setY(.3).normalize(),ms+=3.6*i);let r=n||t&&lf(t,null,ln);r&&Zw(r.x,r.y,r.z,i)}var xf=()=>Ea?Ea.t*1e3:performance.now();function Ss(i,t,e={}){i.userData.fx={type:t,t0:xf(),dur:e.dur||420,home:i.position.clone(),...e}}var _f=new Yt(0,0,0),BE=new Yt(1,.66,.45),HE=new Yt(1,.86,.58),m1=new Yt(.66,.8,1),VE=i=>{let t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)};function fg(i,t){let e=i.userData.fx;if(!e)return;let n=Math.min(1,(t-e.t0)/e.dur);if(i.position.copy(e.home),e.push){let s=e.peak?n<e.peak?VE(n/e.peak):Math.pow(1-(n-e.peak)/(1-e.peak),1.5):Math.min(1,n*5)*Math.pow(1-n,1.6);i.position.addScaledVector(e.push,e.amp*s)}if(e.flashK){let s=Math.max(0,1-(t-e.t0)/(e.flashDur||110));Fl(i,e.flashCol||BE,e.flashK*s*s)}n>=1&&(e.keep||i.position.copy(e.home),i.rotation.z=0,Fl(i,_f),i.userData.fx=null)}var GE={heavy_blow:"attack_heavy",lunge:"attack_thrust"},WE={heavy_blow:1.85,rending_strike:1.15,lunge:.95,strike:1},qE={dagger:1.3,sword:1,spear:.96,staff:.9,axe:.8},Ro={attack_heavy:"attack",attack_thrust:"attack",hit_hard:"hit",block:"hit",guard:null},XE={attack:{dur:.72,contact:.5,hold:!1},hit:{dur:.42,contact:.5,hold:!1},die:{dur:1.2,contact:.7,hold:!0}};function g1(i){let t=i.userData.body&&i.userData.body.userData.forge,e=t&&t.weapon;return e&&e.userData.forge&&e.userData.forge.kind||null}function gr(i,t){let e=i.userData.forgeAnim;return e?e.actionInfo?e.actionInfo(t)||null:XE[t in Ro?Ro[t]:t]||null:null}function yf(i,t,e){return e.set(t.position.x-i.position.x,0,t.position.z-i.position.z),e.lengthSq()<1e-6&&e.set(0,0,1),e.normalize()}var YE=(i,t)=>Math.min(2.4,Math.max(.55,t*(.62+Math.min(1.15,(i.amount||5)/12))*(i.outcome==="crit"?1.45:1)));function ZE(i,t=new Set){let e=i||[],n=[],s=0,r=new Set(t);for(let o of e){let a=s;n.push(a);let l=o.outcome,h=o.actor&&ug(o.actor),c=o.target&&ug(o.target);if((l==="hit"||l==="crit"||l==="miss")&&h&&c&&h!==c){let d=WE[o.action]??1,m=GE[o.action]||"attack",g=qE[g1(h)]??1.15,x=gr(h,m),f=x?x.dur/g*1e3:700,p=x&&x.contact!==null?x.dur*x.contact/g*1e3:200,y=r.has(o.target),_=YE(o,d);ds(a,()=>{yT(h,c,m,g,o.action),gT(h,c,l,_,y,x)}),s=a+Math.max(360,Math.min(f*.8,p+300))}else l==="defeated"&&c?(ds(a,()=>MT(c)),s+=460):l==="status"&&c?(ds(a,()=>bT(c,h)),s+=260):l==="defend"&&h?(r.add(o.actor),ds(a,()=>wT(h)),s+=360):l==="heal"&&h?(ds(a,()=>ST(h,c||h)),s+=380):l==="stun"&&h?(ds(a,()=>ET(h)),s+=420):(l==="flee_ok"||l==="flee_fail")&&h?(ds(a,()=>TT(h,l==="flee_ok")),s+=440):s+=300}return{times:n,total:s}}var Yu=[];var Mo=[];function ds(i,t){if(Ea){Mo.push({at:xf()+i,fn:t});return}Yu.push(setTimeout(()=>{t()},i))}function KE(){if(!Mo.length)return;let i=xf(),t=Mo.filter(e=>e.at<=i);if(t.length){Mo=Mo.filter(e=>e.at>i);for(let e of t)e.fn()}}function jE(){for(let i of Yu)clearTimeout(i);Yu=[],Mo=[],qi.length=0,tf=null,Xi=null,L1=null,yt&&(yt.userData.setb=null);for(let i in be)be[i].grp.userData.setb=null}function vf(){jE(),US(yt);for(let i in be){let t=be[i].grp;if(t.userData.dead)continue;let e=t.userData.forgeAnim;e&&(e.release("guard"),e.release("block")),t.userData.fx&&(t.position.copy(t.userData.fx.home),t.userData.fx=null),t.rotation.z=0,Fl(t,_f)}}var JE=1400;function $E(i){let t=i.userData;if(t.cloud!==void 0)return t.cloud;let e=[];if((t.body||i).traverse(o=>{o.isSkinnedMesh&&o.geometry&&o.geometry.attributes.skinIndex&&e.push(o)}),!e.length)return t.cloud=null;let n=0;for(let o of e)n+=o.geometry.attributes.position.count;let s=Math.max(1,Math.ceil(n/JE)),r=[];for(let o of e){let a=o.geometry.attributes.position,l=o.geometry.attributes.skinIndex,h=o.geometry.attributes.skinWeight,c=Math.ceil(a.count/s),u=new Float32Array(c*3),d=new Uint16Array(c*4),m=new Float32Array(c*4),g=0;for(let x=0;x<a.count&&g<c;x+=s,g++){u[g*3]=a.getX(x),u[g*3+1]=a.getY(x),u[g*3+2]=a.getZ(x);for(let f=0;f<4;f++)d[g*4+f]=l.getComponent(x,f),m[g*4+f]=h.getComponent(x,f)}r.push({mesh:o,n:g,bind:u,bi:d,bw:m,out:new Float32Array(g*3)})}return t.cloud=r}var dg=new he,mu=[];function Mf(i,t){let e=$E(i);if(!e)return null;if(!t&&i.userData.cloudAt===Vn)return e;i.userData.cloudAt=t?-1:Vn,i.updateWorldMatrix(!0,!0);for(let n of e){let s=n.mesh,r=s.skeleton;if(!r)continue;dg.multiplyMatrices(s.matrixWorld,s.bindMatrixInverse);for(let u=0;u<r.bones.length;u++){let d=mu[u]||(mu[u]=new he);d.multiplyMatrices(r.bones[u].matrixWorld,r.boneInverses[u]),d.premultiply(dg),d.multiply(s.bindMatrix)}let{n:o,bind:a,bi:l,bw:h,out:c}=n;for(let u=0;u<o;u++){let d=0,m=0,g=0,x=a[u*3],f=a[u*3+1],p=a[u*3+2];for(let y=0;y<4;y++){let _=h[u*4+y];if(!_)continue;let v=mu[l[u*4+y]];if(!v)continue;let b=v.elements;d+=_*(b[0]*x+b[4]*f+b[8]*p+b[12]),m+=_*(b[1]*x+b[5]*f+b[9]*p+b[13]),g+=_*(b[2]*x+b[6]*f+b[10]*p+b[14])}c[u*3]=d,c[u*3+1]=m,c[u*3+2]=g}}return e}function x1(i,t,e){let n=Mf(i);if(!n)return null;let s=1/0,r=0,o=0,a=0;for(let l of n){let h=l.out;for(let c=0;c<l.n;c++){let u=h[c*3]-t.x,d=h[c*3+1]-t.y,m=h[c*3+2]-t.z,g=u*u+d*d+m*m;g<s&&(s=g,r=h[c*3],o=h[c*3+1],a=h[c*3+2])}}return isFinite(s)?(e&&e.set(r,o,a),Math.sqrt(s)):null}var QE=.15*.15;function gu(i,t,e,n){let s=Mf(i);if(!s)return null;let r=1/0,o=0,a=0,l=0,h=0,c=1/0,u=0,d=0,m=0,g=0;for(let x of s){let f=x.out;for(let p=0;p<x.n;p++){let y=f[p*3]-t.x,_=f[p*3+1]-t.y,v=f[p*3+2]-t.z,b=y*e.x+_*e.y+v*e.z;if(b<=0)continue;let w=y*y+_*_+v*v-b*b;w<c&&(c=w,u=b,d=f[p*3],m=f[p*3+1],g=f[p*3+2]),w<=QE&&b<r&&(r=b,h=w,o=f[p*3],a=f[p*3+1],l=f[p*3+2])}}return isFinite(r)?(n&&n.set(o,a,l),[r,Math.sqrt(Math.max(0,h))]):isFinite(c)?(n&&n.set(d,m,g),[u,Math.sqrt(Math.max(0,c))]):null}var tT=.85;function eT(i){let t=i.userData;if(t.tips!==void 0)return t.tips;let e=[];(t.body||i).traverse(o=>{o.isSkinnedMesh&&o.geometry&&o.geometry.attributes.skinIndex&&e.push(o)});let n={},s=new W,r=new he;for(let o of e){let a=o.skeleton;if(!a)continue;let l=new Set;for(let m=0;m<a.bones.length;m++)R1.includes(a.bones[m].name)&&l.add(m);if(!l.size)continue;let h=[];for(let m of l)r.copy(a.boneInverses[m]).invert(),h[m]=new W().setFromMatrixPosition(r);let c=o.geometry.attributes.position,u=o.geometry.attributes.skinIndex,d=o.geometry.attributes.skinWeight;for(let m=0;m<c.count;m++){let g=-1,x=0;for(let y=0;y<4;y++){let _=d.getComponent(m,y);_>x&&(x=_,g=u.getComponent(m,y))}if(x<tT||!l.has(g))continue;s.set(c.getX(m),c.getY(m),c.getZ(m)).applyMatrix4(o.bindMatrix);let f=s.distanceTo(h[g]),p=a.bones[g].name;(!n[p]||f>n[p].d)&&(r.copy(a.boneInverses[g]),n[p]={d:+f.toFixed(3),mesh:o,bone:a.bones[g],off:s.clone().applyMatrix4(r)})}}return t.tips=Object.keys(n).length?n:null}var pg=new he;function nT(i,t){return i.mesh.updateWorldMatrix(!0,!1),i.bone.updateWorldMatrix(!0,!1),pg.multiplyMatrices(i.mesh.matrixWorld,i.mesh.bindMatrixInverse).multiply(i.bone.matrixWorld),t.copy(i.off).applyMatrix4(pg)}var _1=.22,Dn=24,y1=-1e9,Zu=-1e8,iT=.85,Xl=.04;function v1(i,t,e,n,s,r){let o=Mf(i,e);if(!o)return null;for(let x=0;x<Dn;x++)t[x]=y1;let a=i.position.x,l=i.position.y,h=i.position.z,c=s!==void 0,u=Math.sin(i.rotation.y),d=Math.cos(i.rotation.y),m=n?Math.cos(n):1,g=n?Math.sin(n):0;for(let x of o){let f=x.out;for(let p=0;p<x.n;p++){let y=f[p*3]-a,_=f[p*3+1]-l,v=f[p*3+2]-h,b;if(c)b=y*s+v*r;else{let S=y*u+v*d;b=g?Math.max(S,S*m+Math.abs(y*d-v*u)*g):S}let w=_<=0?0:Math.min(Dn-1,_/_1|0);b>t[w]&&(t[w]=b)}}return t}var Jl=(i,t)=>Math.round((i.position.y-t.position.y)/_1);function $l(i,t,e){let n=null;for(let s=0;s<Dn;s++)if(!(i[s]<=Zu))for(let r=Math.max(0,s+e-1),o=Math.min(Dn-1,s+e+1);r<=o;r++){if(t[r]<=Zu)continue;let a=i[s]+t[r];(n===null||a>n)&&(n=a)}return n}var M1=new Float32Array(Dn),sT=new Float32Array(Dn),b1=new Float32Array(Dn),c3=new Float32Array(Dn),l3=new Float32Array(Dn),mg=new WeakMap;function Yl(i){let t=mg.get(i);t||(t={b:new Float32Array(Dn),at:-999,ok:!1},mg.set(i,t));let e=i.userData.forgeAnim;if((!e||!e.action||(gr(i,e.action)||{}).hold||!t.ok)&&Vn-t.at>=3){let s=v1(i,M1,!1,0);if(s){let r=.004*Math.min(30,Math.max(1,Vn-t.at));for(let o=0;o<Dn;o++)t.b[o]=t.ok&&t.b[o]>Zu?Math.max(s[o],t.b[o]-r):s[o];t.ok=!0,t.at=Vn}}return t.ok?t.b:null}function w1(i,t){return Ql(i,t)===null?null:(i.userData.swingB||{})[t]||null}function Ku(i,t){let e=Yl(i);if(!e)return null;let n=i.userData.forgeAnim,s=n&&n.action,r=s?(i.userData.swingB||{})[s]:null;if(!r)return e;for(let o=0;o<Dn;o++)t[o]=Math.max(e[o],r[o]);return t}function S1(i,t,e,n){let s=w1(i,e),r=Ku(t,b1);if(s&&r){let a=$l(s,r,Jl(i,t));if(a!==null)return n-a-Xl}let o=(i.userData.swingF||{})[e];return o===void 0?null:n-Math.max(ba(t),bf(t))-o-Ju}var rT=5,gg=2.4,xg=.3,_s=.7,ju=-.2,Ju=.06,E1=.13,xu=new W,_u=new W,Eo=new W,_g=new he,yu=new Un,yg=new he;function $u(i){let t=i.userData;if(t.bindF!==void 0)return t.bindF;i.updateWorldMatrix(!0,!0),yg.copy(i.matrixWorld).invert();let e=0,n=!1;return i.traverse(s=>{!s.isMesh||!s.geometry||(s.geometry.boundingBox||s.geometry.computeBoundingBox(),_g.copy(yg).multiply(s.matrixWorld),yu.copy(s.geometry.boundingBox).applyMatrix4(_g),isFinite(yu.max.z)&&(e=Math.max(e,yu.max.z),n=!0))}),t.bindF=n?e:0}function bf(i){let t=i.userData.forgeAnim,e=t&&t.bones;if(!e)return $u(i);i.updateWorldMatrix(!1,!0);let n=Math.sin(i.rotation.y),s=Math.cos(i.rotation.y),r=0,o=0;for(let a in e){let l=e[a];if(!l)continue;Eo.setFromMatrixPosition(l.matrixWorld);let h=(Eo.x-i.position.x)*n+(Eo.z-i.position.z)*s;h>r&&(r=h),a==="root"&&(o=h)}return Math.max(r+E1,$u(i)+Math.max(0,o))}function oT(i){let t=i.userData.forgeAnim,e=t&&t.bones;if(!e)return Math.max(.3,(i.userData.h||2.1)*.16);i.updateWorldMatrix(!1,!0);let n=Math.sin(i.rotation.y),s=Math.cos(i.rotation.y),r=0;for(let o in e){let a=e[o];if(!a)continue;Eo.setFromMatrixPosition(a.matrixWorld);let l=Eo.x-i.position.x,h=Eo.z-i.position.z;r=Math.max(r,Math.abs(l*s-h*n))}return r+E1}function vg(i){let t=i.userData.forgeAnim;if(!t||!t.bones||t.action&&!(gr(i,t.action)||{}).hold)return;let e=i.userData;e.frontR=Math.max(bf(i),(e.frontR||0)-.004),e.sideR=Math.max(oT(i),(e.sideR||0)-.004)}function ba(i){return i.userData.frontR||Math.max(.4,$u(i),(i.userData.h||2.1)*.24)}function aT(i){return i.userData.sideR||Math.max(.3,(i.userData.h||2.1)*.16)}function wf(i){let t=new Set;for(let e of["attack","attack_heavy","attack_thrust"]){let n=i.userData.forgeAnim,s=n&&n.actionInfo?e:e in Ro?Ro[e]:e;s&&gr(i,e)&&t.add(s)}return[...t]}var Mg=new W,bg=new W;function Ql(i,t){let e=i.userData,n=e.forgeAnim;if(!n)return 0;let s=e.poseR||(e.poseR={});if(s[t]!==void 0)return s[t];if(n.action||qi.length||bs.live()||T1&&Qu<=0)return null;Qu--;let r=performance.now(),o=gr(i,t),a=e.fx,l={action:n.action,u0:n.actionU,rate:n.rate,loco:e.locomotion};e.fx=null;let h=bs.arm(i);Ki(i,t,{rate:1}),Mg.set(i.position.x,i.position.y+(e.h||2.1)*.55,i.position.z),bg.set(Math.sin(i.rotation.y),0,Math.cos(i.rotation.y));let c=o&&o.dur?o.dur:.7,u=72,d=Math.sin(i.rotation.y),m=Math.cos(i.rotation.y),g=new Float32Array(u*4),x=new Float32Array(Dn);x.fill(y1);let f=0,p=0,y=0,_=0,v=0;for(let b=0;b<u;b++){n.update(c/u,0);let w=C1(i,Mg,bg,h),S=(ys.x-i.position.x)*m-(ys.z-i.position.z)*d,T=Math.hypot(Math.max(0,w),S);if(g[b*4]=n.action?n.actionU:1,g[b*4+1]=S,g[b*4+2]=Math.max(0,w),g[b*4+3]=ys.y-i.position.y,T>f&&(f=T,p=n.action?n.actionU:1,_=ys.y-i.position.y,v=S),b%3===0){y=Math.max(y,bf(i));let L=v1(i,M1,!0,iT);if(L)for(let M=0;M<Dn;M++)L[M]>x[M]&&(x[M]=L[M])}}return(e.swingB||(e.swingB={}))[t]=x,(e.strikePath||(e.strikePath={}))[t]=g,n.release&&n.release(t),n.action=l.action,n.actionU=l.u0,l.rate!==void 0&&(n.rate=l.rate),e.locomotion=l.loco,e.fx=a,h&&bs.reset(),n.update(1e-4,0),(e.poseAt||(e.poseAt={}))[t]=+p.toFixed(3),(e.swingF||(e.swingF={}))[t]=+y.toFixed(3),(e.strikeY||(e.strikeY={}))[t]=+_.toFixed(3),(e.strikeX||(e.strikeX={}))[t]=+v.toFixed(3),cT+=performance.now()-r,s[t]=+f.toFixed(3)}var cT=0,Qu=1,T1=!1,lT=0,hT=0;function wg(i){let t=0;for(let e of wf(i)){if(Ql(i,e)===null)return null;t=Math.max(t,(i.userData.swingF||{})[e]||0)}return t||null}function Sg(i){let t=1/0;for(let e of wf(i)){let n=Ql(i,e);if(n===null)return null;t=Math.min(t,n)}return t===1/0?null:t}function Eg(i,t){let e=Yl(t);if(!e)return null;let n=Jl(i,t),s=null;for(let r of wf(i)){let o=w1(i,r);if(!o)continue;let a=$l(o,e,n);a!==null&&(s===null||a>s)&&(s=a)}return s}function uT(i,t){let e=ba(i),n=ba(t),s=wg(i),r=wg(t),o=Sg(i),a=Sg(t),l=Yl(i),h=Yl(t),c=l&&h?$l(l,h,Jl(i,t)):null,u=l&&h?Eg(i,t):null,d=l&&h?Eg(t,i):null,m;c!==null?(m=c+xg,u!==null&&(m=Math.max(m,u+Xl)),d!==null&&(m=Math.max(m,d+Xl))):(m=e+n+xg,s!==null&&(m=Math.max(m,s+n+Ju)),r!==null&&(m=Math.max(m,r+e+Ju)));let g=(_,v)=>{let b=_.userData.setb,w=b&&Object.keys(b);return w&&w.length?Math.min(...w.map(S=>b[S])):ba(v)},x=o===null?1/0:o+g(i,t)+_s,f=a===null?1/0:a+g(t,i)+_s,p=Math.min(x,f),y=Math.max(1.1,Math.min(3.6,m));return{gap:y,lo:m,hi:p,hiA:x,hiB:f,canA:x>=y,canB:f>=y,bands:c!==null,need:[u===null?null:+u.toFixed(3),d===null?null:+d.toFixed(3)],rest:c===null?null:+c.toFixed(3),front:[+e.toFixed(3),+n.toFixed(3)],swing:[s,r]}}var ai=new W,ua=new W,hl=new W,Fn=new W;function A1(i,t,e){let n=Ql(i,e);if(n===null)return null;let s=performance.now(),r=i.userData,o=(r.strikePath||{})[e],a=(r.swingF||{})[e];Fn.set(t.position.x-i.position.x,0,t.position.z-i.position.z);let l=Math.hypot(Fn.x,Fn.z);if(l<1e-4)return null;Fn.multiplyScalar(1/l);let h=S1(i,t,e,l),c=Math.min(_s,h===null?_s:h),u=-1,d=1/0,m=0,g=o?o.length/4:0,x=[];for(let A=0;A<g;A++)Math.hypot(o[A*4+2],o[A*4+1])>=n*.9&&x.push(A);let f=5,p=[];for(let A=0;A<Math.min(f,x.length);A++)p.push(x[x.length===1?0:Math.round(A*(x.length-1)/Math.max(1,Math.min(f,x.length)-1))]);for(let A of p){let D=o[A*4+1],V=o[A*4+2],O=Math.hypot(V,D);ua.set(i.position.x,i.position.y+o[A*4+3],i.position.z);for(let K=-1;K<=1;K++){let F=K*.14;if(F){let z=Math.cos(F),E=Math.sin(F);ai.set(Fn.x*z+Fn.z*E,0,-Fn.x*E+Fn.z*z)}else ai.copy(Fn);let Z=gu(t,ua,ai,null);if(!Z)continue;let Q=Math.max(ju,Math.min(c,Z[0]-O)),P=Math.hypot(Math.max(0,Z[0]-O-Q),Z[1]);P<d&&(d=P,u=A,m=F)}}let y=u>=0?o[u*4+3]:(r.strikeY||{})[e]??(r.h||2.1)*.55,_=u>=0?o[u*4+1]:(r.strikeX||{})[e]||0,v=u>=0?Math.hypot(o[u*4+2],_):n,b=u>=0?o[u*4]:(r.poseAt||{})[e]??null,w=Math.atan2(_,Math.max(.3,v));ua.set(i.position.x,i.position.y+y,i.position.z);{let A=Math.cos(m),D=Math.sin(m);ai.set(Fn.x*A+Fn.z*D,0,-Fn.x*D+Fn.z*A)}let S=gu(t,ua,ai,hl),T=l,L=null;for(let A=0;A<2&&S;A++){T=S[0],L=S[1];let D=hl.x-i.position.x,V=hl.z-i.position.z,O=Math.hypot(D,V);if(O<1e-4)break;ai.set(D/O,0,V/O),S=gu(t,ua,ai,hl)}let M=T-v,C=h===null?_s:h,k=Math.max(ju,Math.min(_s,M,C));(r.setb||(r.setb={}))[e]=+(l-T).toFixed(3);let N=Math.atan2(ai.x,ai.z)-Math.atan2(t.position.x-i.position.x,t.position.z-i.position.z);for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;return N=Math.max(-.35,Math.min(.35,N)),lT+=performance.now()-s,hT++,{amp:k,r:v,y,th:w,perp:L,sf:a,bearOff:N,u:b,res:+d.toFixed(3),dir:[ai.x,ai.z],setback:l-T,want:+M.toFixed(3),room:+C.toFixed(3),short:+Math.max(0,M-k).toFixed(3)}}function Tg(i,t,e){if(!i||i.userData.dead)return;let n=i.userData.forgeAnim;if(n&&n.action&&/^attack/.test(n.action))return;let r=Math.atan2(t.position.x-i.position.x,t.position.z-i.position.z)-i.rotation.y;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;Math.abs(r)<.004||(i.rotation.y+=Math.sign(r)*Math.min(Math.abs(r),rT*e))}var tf=null;function fT(i){let t=Pa();if(!t||!yt||yt.userData.dead||t.userData.dead)return;t.userData.target=null,Tg(yt,t,i),Tg(t,yt,i),vg(yt),vg(t),tf=uT(yt,t);let e=yt.position.distanceTo(t.position),n=tf.gap,s=Ku(yt,sT),r=Ku(t,b1),o=s&&r?$l(s,r,Jl(yt,t)):null,a=o===null?0:Math.max(0,o+Xl*.5-e);if(e<.001||a<=0&&Math.abs(e-n)<.02)return;let l=f=>{let p=f.userData.forgeAnim;return!!(p&&p.action&&/^attack/.test(p.action))},h=[yt,t].filter(f=>!f.userData.dead&&!l(f)),c=h.find(f=>!f.userData.fx)||h[0]||null;if(!c)return;let u=(c===yt?1:-1)*(a>0||e<n?1:-1),d=a>0?Math.max(a,Math.min(Math.abs(n-e),gg*i)):Math.min(Math.abs(n-e),gg*i);xu.set(yt.position.x-t.position.x,0,yt.position.z-t.position.z).normalize().multiplyScalar(u*d),_u.copy(c.position);let m=c.position.x+xu.x,g=c.position.z+xu.z;c.position.set(m,Pe(m,g),g),a1(c.position,mf),c.position.y=Pe(c.position.x,c.position.z);let x=c.userData.fx;x&&(x.home.x+=c.position.x-_u.x,x.home.z+=c.position.z-_u.z,x.home.y=Pe(x.home.x,x.home.z))}var R1=["handR","handL","jaw","clawL","clawR"],hr=new W,dT=new W,ys=new W,qi=[],ul=new W,Tl=new W;function pT(i,t,e,n){let s=i.userData.h||2.1;e.set(i.position.x,i.position.y+s*.55,i.position.z),n.set(t.position.x-i.position.x,0,t.position.z-i.position.z),n.lengthSq()<1e-6?n.set(0,0,1):n.normalize()}function C1(i,t,e,n){let s=-1/0,r=()=>{let l=dT.copy(hr).sub(t).dot(e);l>s&&(s=l,ys.copy(hr),Tl.copy(ul))};if(n&&bs.tipWorld(i,hr))return ul.copy(hr),r(),s;let o=i.userData.forgeAnim&&i.userData.forgeAnim.bones,a=eT(i);if(o)for(let l of R1){let h=o[l];h&&(h.updateWorldMatrix(!0,!1),ul.setFromMatrixPosition(h.matrixWorld),a&&a[l]?nT(a[l],hr):hr.copy(ul),r())}return s===-1/0?0:s}var mT=i=>!!bs.tipWorld(i,hr);function gT(i,t,e,n,s,r){for(let m=qi.length-1;m>=0;m--)qi[m].actor===i&&P1(qi.splice(m,1)[0]);let o=r&&r.contact!==null?r.contact:.35,a=i.userData.forgeAnim,l=i.userData.fx&&i.userData.fx.solve,h=l&&l.u||(i.userData.poseAt||{})[a?a.action:""],c=Math.min(o*.55,h?h*.85:1),u=Math.max(Math.min(.92,o+.28),h?Math.min(.95,h+.1):0),d={actor:i,target:t,outcome:e,power:n,blocking:s,clip:a?a.action:null,tip:mT(i),early:c,late:u,r0:null,rmax:0,u:0,uPrev:0,hasP:!1,peakU:h>c&&h<u?h:null,O:new W,D:new W,pMax:new W,bMax:new W};pT(i,t,d.O,d.D),qi.push(d)}function P1(i){vT(i.actor,i.target,i.outcome,i.power,i.blocking,i.hasP?i.pMax:null,i.hasP?i.bMax:null)}var xT=null;function _T(){for(let i=qi.length-1;i>=0;i--){let t=qi[i],e=t.actor.userData.forgeAnim;t.uPrev=t.u,t.u=e&&e.action===t.clip?e.actionU:1;let n=t.actor.userData.fx;if(n&&n.solve&&t.u>=t.early*.85){let h=A1(t.actor,t.target,t.clip);h&&(n.solve=h,h.u&&t.u<h.u&&(n.peak=h.u,t.peakU=h.u))}let s=n&&n.solve;if(s&&t.u<t.late&&!t.target.userData.dead){let h=t.target.position.x-n.home.x,c=t.target.position.z-n.home.z,u=Math.hypot(h,c);if(u>1e-4){let d=u-s.setback-s.r,m=S1(t.actor,t.target,t.clip,u);n.amp=Math.max(ju,Math.min(_s,d,m===null?_s:m));let g=Math.atan2(h,c)+s.bearOff;n.push.set(Math.sin(g),0,Math.cos(g)),t.actor.rotation.y=g-Math.max(-.5,Math.min(.5,s.th))}}let r=C1(t.actor,t.O,t.D,t.tip);t.u>=t.early&&(t.r0===null?(t.r0=r,t.rmax=r,t.pMax.copy(ys),t.bMax.copy(Tl),t.hasP=!0):r>t.rmax&&(t.rmax=r,t.pMax.copy(ys),t.bMax.copy(Tl)));let o=t.r0!==null&&t.rmax-t.r0>=.05,a=t.r0!==null&&r<t.rmax-.015,l=t.peakU!==null&&t.u+Math.max(0,t.u-t.uPrev)*.5>=t.peakU;(t.u>=t.late||l||t.u>=t.early&&o&&a)&&((t.rmax>0||t.r0!==null)&&(t.pMax.copy(ys),t.bMax.copy(Tl),t.hasP=!0),xT={clip:t.clip,u:+t.u.toFixed(3),reach:+r.toFixed(3),tip:t.tip,max:+t.rmax.toFixed(3),from:t.r0===null?null:+t.r0.toFixed(3),outcome:t.outcome,blocked:!!t.blocking,bound:t.u>=t.late},qi.splice(i,1),P1(t))}}function yT(i,t,e,n,s){let r=yf(i,t,Ao),o=A1(i,t,e),a=gr(i,e);if(o)r.set(o.dir[0],0,o.dir[1]),i.rotation.y=Math.atan2(r.x,r.z)-Math.max(-.5,Math.min(.5,o.th));else{let h=(i.userData.strikeX||{})[e]||0;i.rotation.y=Math.atan2(r.x,r.z)-Math.max(-.5,Math.min(.5,Math.atan2(h,1)))}Ki(i,e,{rate:n}),bs.arm(i);let l=o&&o.u||(i.userData.poseAt||{})[e];Ss(i,"attack",{dur:a?a.dur/n*1e3:620,push:r.clone(),amp:o?o.amp:s==="attack_thrust"?.46:.34,peak:l||(a&&a.contact!==null?a.contact:.35),solve:o||null}),L1={clip:e,amp:+(o?o.amp:0).toFixed(3),want:o?o.want:null,pose:o?+o.r.toFixed(3):null,at:o?o.u:null,room:o?o.room:null,short:o?o.short:null,perp:o?+o.perp.toFixed(3):null,setback:o?+o.setback.toFixed(3):null,strikeY:o?+o.y.toFixed(3):null},UT(g1(i),s==="heavy_blow"?1.45:1)}var L1=null,Xi=null;var vu=[];function vT(i,t,e,n,s,r,o){let a=yf(i,t,Ao).clone();lf(t,i,ln,r);let l=Du,h=Iu?Lu.clone():null,c=o?x1(t,o,null):null;if(Xi={at:ln.clone(),strike:r?r.clone():null,outcome:e,blocked:!!s,who:i,target:t,gap:l,surf:h,bone:c},vu.push({who:i===yt?"you":"foe",to:t===yt?"you":"foe",clip:(i.userData.forgeAnim||{}).action||null,outcome:e,blocked:!!s,pull:l==null?null:+l.toFixed(3),bone:c===null?null:+c.toFixed(3),steel:!!r}),vu.length>80&&vu.shift(),e==="miss"){let u=new W(-a.z,0,a.x);Ss(t,"miss",{dur:420,push:u,amp:.44}),To(t,.35,u),Tf();return}if(s){Ki(t,"block"),As.parry(ln.x,ln.y,ln.z,a.x,a.z,n),To(t,n*.55,a),Ss(t,"hit",{dur:300,push:a,amp:.1*n,flashK:.3,flashDur:90,flashCol:m1}),Xu(n*.6,t,a,ln),NT();return}Ki(t,n>1.7?"hit_hard":"hit"),As.hit(ln.x,ln.y,ln.z,a.x,a.z,n,e==="crit"?1:.45,i.userData.fx&&i.userData.fx.home||i.position),To(t,n,a),Ss(t,"hit",{dur:420,push:a,amp:.1+.11*n,flashK:.55,flashDur:110}),Xu(n,t,a,ln),N1(n)}function MT(i){Ki(i,"die"),i!==yt&&(i.userData.dead=!0);let t=gr(i,"die"),e=t&&t.contact!==null?t.dur*t.contact*1e3:700;ds(e,()=>{As.dust(i.position.x,Pe(i.position.x,i.position.z)+.06,i.position.z,1.5,8),Xu(.9,i,null,ln.set(i.position.x,Pe(i.position.x,i.position.z)+.55,i.position.z),.18),Xi&&Xi.target===i&&(Xi=null),HT()}),BT()}function bT(i,t){let e=(t?yf(t,i,Ao):Ao.set(0,0,-1)).clone();Xi&&Xi.target===i&&Xi.at?ln.copy(Xi.at):lf(i,t,ln),As.bleed(ln.x,ln.y,ln.z,e.x,e.z,1),To(i,.5,e),N1(.4)}function wT(i){Ki(i,"guard"),Ss(i,"hit",{dur:240,flashK:.26,flashDur:150,flashCol:m1}),OT()}function ST(i,t){Ki(i,"guard"),Ss(t,"hit",{dur:420,flashK:.34,flashDur:260,flashCol:HE});let e=t.userData.h||2.1;As.dust(t.position.x,t.position.y+e*.35,t.position.z,.5,4),FT()}function ET(i){Ki(i,"hit"),To(i,.7,Ao.set(0,0,-1)),Tf()}function TT(i,t){let e=Pa(),n=Ao.set(i.position.x-(e?e.position.x:i.position.x),0,i.position.z-(e?e.position.z:i.position.z-1));n.lengthSq()<1e-6&&n.set(0,0,-1),n.normalize(),t?(i.rotation.y=Math.atan2(n.x,n.z),Ss(i,"flee",{dur:700,push:n.clone(),amp:2.2,peak:1,keep:!0}),As.dust(i.position.x,Pe(i.position.x,i.position.z)+.05,i.position.z,.8,5)):(Ki(i,"hit"),Ss(i,"miss",{dur:480,push:n.clone(),amp:.55,peak:.35}),To(i,.9,n.clone().negate())),Tf()}var ar=new W;function To(i,t,e){let n=i.userData.forgeAnim;if(!n||!n.shock)return;if(ar.copy(e).setY(0),ar.lengthSq()<1e-6){n.shock(t,0,-1);return}ar.normalize();let s=Math.cos(i.rotation.y),r=Math.sin(i.rotation.y);n.shock(t,ar.x*s-ar.z*r,ar.x*r+ar.z*s)}async function AT(i){if(!Ri){Ri=!0,vf();try{let t=await(await fetch("/world/fight?foe="+encodeURIComponent(i),{method:"POST"})).json();if(!t.ok){Co(t.message||"nothing to fight here");return}wl=t,Ra=i,ef=[],me("ftxt").innerHTML="",D1(t),z1("fight")}finally{Ri=!1}}}function Ag(i){return i.length<2?i[0]||"":i.slice(0,-1).join(", ")+" and "+i[i.length-1]}function RT(i){let t=i.pips||{total:5,filled:0},e="";for(let n=0;n<t.total;n++)e+=`<span class="pip${n<t.filled?" on":""}"></span>`;return`<div class="pips">${e}</div>`}function D1(i){let t=i.order||[],e=t[0],n=i.combatants||[],s=n.filter(u=>u.side==="foes").map(u=>u.name),r=n.filter(u=>u.side!=="foes"&&be[u.id]).map(u=>u.name),o=s.length?Ag(s):"An encounter";s.length&&r.length&&(o+=" \u2014 "+Ag(r)+(r.length>1?" stand":" stands")+" with you"),me("fight-who").textContent=o,me("turnorder").innerHTML=t.length?"Turn order: "+t.map((u,d)=>d===0?`<b>${wm(u)}</b>`:wm(u)).join(" \u2192 "):"";let a=me("fighters");a.innerHTML="";for(let u of i.combatants||[]){let d=document.createElement("div");d.className="ftr"+(u.side==="foes"?" foe":"")+(u.down?" down":"")+(u.name===e&&!i.done?" turn":""),d.innerHTML=`<div class="fn"></div>${RT(u)}<div class="fv"></div><div class="fs"></div><div class="fi"></div>`,d.querySelector(".fn").textContent=u.name,d.querySelector(".fv").textContent=u.vit+(u.down?" \u2014 down":""),d.querySelector(".fs").textContent=(u.statuses||[]).map(m=>m.name).join(", "),d.querySelector(".fi").textContent=u.intent?"\u25B8 "+u.intent:"",a.appendChild(d)}let l=me("abilities");l.innerHTML="";let h=(i.foe_ids||[])[0];if(i.done){let u=document.createElement("button");u.className="btn primary",u.textContent="Done \u2014 "+(FE[i.outcome]||"over"),u.onclick=()=>{th("fight"),n1()},l.appendChild(u);return}for(let u of i.abilities||[]){let d=document.createElement("button");d.className="btn",d.textContent=u.name,pu[u.key]&&(d.dataset.tip=pu[u.key]),d.onclick=()=>Rg(u.key,h),l.appendChild(d)}let c=document.createElement("button");c.className="btn",c.textContent="Flee",c.dataset.tip=pu.flee,c.onclick=()=>Rg("flee",h),l.appendChild(c)}var ef=[];async function Rg(i,t){if(Ri)return;Ri=!0;let e;try{e=await(await fetch(`/world/fight/act?ability=${encodeURIComponent(i)}&target=${encodeURIComponent(t||"")}`,{method:"POST"})).json()}catch{Ri=!1,Co("the blow went wide \u2014 try again");return}let n=new Set(((wl||{}).combatants||[]).filter(o=>(o.statuses||[]).some(a=>/guard/i.test(a.name||""))).map(o=>o.id));ef=ef.concat((e.events||[]).map(o=>({actor:o.actor,target:o.target,action:o.action,outcome:o.outcome})));let s=ZE(e.events,n);(e.transcript||[]).forEach((o,a)=>setTimeout(()=>{let l=document.createElement("p");l.textContent=o,me("ftxt").appendChild(l),me("ftxt").scrollTop=1e9},(s.times[a]??a*520)+60)),wl=e.state||wl,setTimeout(()=>{e.state&&D1({...e.state,done:e.done,outcome:e.outcome}),Ri=!1},s.total+380)}var CT=4,Cg=new Set,Pg=null;function PT(i){let t=(i||"").trim();if(!t||Cg.has(t)||t===Sl)return;Cg.add(t),Pg&&Pg.push(t);let e=me("chronicle"),n=document.createElement("p");for(n.className="chron",n.textContent=t,e.appendChild(n);e.querySelectorAll(".chron:not(.leaving)").length>CT;){let s=e.querySelector(".chron:not(.leaving)");s.classList.add("leaving"),setTimeout(()=>s.remove(),520)}}var Lg=localStorage.getItem("hollow_play_opened")==="1",LT=null;function I1(i){if(!i||!i.opening)return!1;let t=e1(Wn);return me("open-where").textContent=t?"You wake at "+t:"You wake into the world",me("open-text").textContent=i.opening,me("open-motive").textContent=i.motive?"What drives you: "+i.motive:"",z1("opening"),!0}function DT(i){if(LT=i,!(Lg||La()||!i.opening)){Lg=!0;try{localStorage.setItem("hollow_play_opened","1")}catch{}k1?I1(i):Al=i}}var k1=!1,Al=null,Sf=["conv","fight","recap","seed","saga","opening"],IT=["conv","fight"];function La(){for(let i of Sf)if(me(i).classList.contains("open"))return!0;return!1}function z1(i){let t=me("fight").classList.contains("open");Sf.forEach(e=>me(e).classList.toggle("open",e===i)),r1(),U1(),t&&i!=="fight"&&(Ra=null,vf()),yt&&(yt.userData.target=null,yt.userData.arriveGo=null)}function th(i){me(i).classList.remove("open"),U1(),i==="conv"&&(VS=null),i==="fight"&&(Ra=null,vf()),i==="seed"?seedPending=!1:seedPending&&!La()&&setTimeout(maybeOfferSeed,900)}function U1(){document.body.classList.toggle("docked",IT.some(i=>me(i).classList.contains("open")))}document.querySelectorAll("[data-close]").forEach(i=>i.onclick=()=>th(i.dataset.close));for(let i of["recap","saga"])me(i).addEventListener("click",t=>{t.target===me(i)&&th(i)});var Dg=null;function Co(i,t=3200){let e=me("toast");e.textContent=i,e.classList.toggle("passage",t>4e3),e.classList.add("show"),clearTimeout(Dg),t&&(Dg=setTimeout(()=>e.classList.remove("show"),t))}var Ig=!1,kg=!1,nf=!1;function Ef(i){i==="move"?Ig=!0:kg=!0,Ig&&kg&&!nf&&setTimeout(()=>{nf||me("hint").classList.add("gone")},2500)}me("ctrls").onclick=()=>{let i=!me("hint").classList.contains("gone");me("hint").classList.toggle("gone",i),nf=!i};var Tn=null;function Ls(i,t,e){if(!Tn)return;let n=Math.max(1,Math.floor(Tn.sampleRate*i)),s=Tn.createBuffer(1,n,Tn.sampleRate),r=s.getChannelData(0);for(let h=0;h<n;h++)r[h]=(Math.random()*2-1)*(1-h/n);let o=Tn.createBufferSource();o.buffer=s;let a=Tn.createBiquadFilter();a.type="lowpass",a.frequency.value=e||800;let l=Tn.createGain();l.gain.value=t,o.connect(a).connect(l).connect(Tn.destination),o.start()}function Ps(i,t,e,n){if(!Tn)return;let s=Tn.createOscillator();s.type=e||"sine",s.frequency.value=i;let r=Tn.createGain();r.gain.setValueAtTime(n,Tn.currentTime),r.gain.exponentialRampToValueAtTime(8e-4,Tn.currentTime+t),s.connect(r).connect(Tn.destination),s.start(),s.stop(Tn.currentTime+t)}function kT(){Ls(.08,.09,460)}var zT={dagger:3600,sword:2400,spear:2e3,staff:1500,axe:1100};function UT(i,t=1){Ls(.1*t,.09*t,(zT[i]||2800)/t)}function Tf(){Ls(.16,.055,5200)}function N1(i=1){let t=Math.min(2.2,Math.max(.3,i));Ls(.1+.07*t,.13+.09*t,1500/Math.sqrt(t)),Ps(120/Math.sqrt(t),.1+.06*t,"square",.07+.05*t)}function NT(){Ls(.09,.15,4200),Ps(1180,.16,"triangle",.055),Ps(1760,.1,"triangle",.03)}function OT(){Ls(.1,.07,700),Ps(150,.12,"sine",.05)}function FT(){Ps(392,.28,"sine",.05),Ps(588,.34,"sine",.035)}function BT(){Ls(.3,.22,500),Ps(60,.35,"sine",.12)}function HT(){Ls(.2,.26,260),Ps(44,.3,"sine",.14)}var fl=0,Mu=0,VT=new io;function GT(i,t,e=6){let n=i.userData.target;if(!n)return;let s=n.clone().sub(i.position);s.y=0;let r=s.length();if(r<.25){i.position.set(n.x,i.position.y,n.z);let o=i.userData.arriveGo;i.userData.target=null,i.userData.arriveGo=null,o&&jl(o);return}i.position.addScaledVector(s.normalize(),Math.min(r,e*t)),i.rotation.y=Math.atan2(s.x,s.z)}var zg=new WeakMap;function WT(){let i=Ug!==Ms;Ug=Ms;let t=e=>{if(!e)return;let n=zg.get(e);if(!n){zg.set(e,e.position.clone()),i=!0;return}(n.distanceToSquared(e.position)>1e-6||e.userData.fx)&&(n.copy(e.position),i=!0)};t(yt);for(let e in be)t(be[e].grp);return i}var Ug=-1,Zl=[],bu=new Xs,Ng=new he,dl=new W,cr=new W,pl=new W,fa=new Kn;function qT(){Zl.length=0,Ts.updateMatrixWorld(!0),Ts.traverse(i=>{!i.isMesh||!i.castShadow||!i.geometry||(i.geometry.boundingSphere||i.geometry.computeBoundingSphere(),fa.copy(i.geometry.boundingSphere).applyMatrix4(i.matrixWorld),Zl.push({m:i,cx:fa.center.x,cy:fa.center.y,cz:fa.center.z,r:fa.radius}))})}function XT(){if(!Zl.length)return;Ht.updateMatrixWorld(),Ng.multiplyMatrices(Ht.projectionMatrix,Ht.matrixWorldInverse),bu.setFromProjectionMatrix(Ng),dl.copy(rn.target.position).sub(rn.position).normalize();let i=Math.max(.1,-dl.y);for(let e of Zl){cr.set(e.cx,e.cy,e.cz);let n=Math.min(2.5*Ms,(e.cy+e.r-(Pe(e.cx,e.cz)-6))/i);pl.copy(dl).multiplyScalar(n).add(cr);let s=!1;for(let r of bu.planes)if(r.distanceToPoint(cr)<-e.r&&r.distanceToPoint(pl)<-e.r){s=!0;break}e.m.castShadow=!s}let t=e=>{if(!e)return;let n=e.userData.shMeshes;n||(n=[],e.traverse(l=>{l.isMesh&&l.castShadow&&n.push(l)}),e.userData.shMeshes=n);let s=e.userData.h||2.1,r=s*.62;cr.set(e.position.x,e.position.y+s*.5,e.position.z);let o=Math.min(2.5*Ms,(cr.y+r-(Pe(e.position.x,e.position.z)-6))/i);pl.copy(dl).multiplyScalar(o).add(cr);let a=!1;for(let l of bu.planes)if(l.distanceToPoint(cr)<-r&&l.distanceToPoint(pl)<-r){a=!0;break}for(let l of n)l.castShadow=!a};t(yt);for(let e in be)t(be[e].grp)}function sf(){if(Ea)return;requestAnimationFrame(sf);let i=performance.now();pS(i-Fm),Fm=i,O1(Math.min(VT.getDelta(),.05),i)}function O1(i,t,e=!0){we.info.reset();let n=i;Ma>0&&(Ma=Math.max(0,Ma-n),i*=.06);let s=me("fight").classList.contains("open");T1=s,Qu=1;let r=Wn+"|"+(s?1:0)+"|"+innerWidth+"x"+innerHeight;if(r!==Bm&&(Bm=r,uf.scene()),KE(),yt){yt.userData.fx?(fg(yt,t),Qm()):s?Qm():(Bu.copy(yt.position),nE(i),a1(yt.position,mf),iE(i),yt.position.y=Pe(yt.position.x,yt.position.z),UE()),Xm(yt,i);let l=yt.userData.speed||0;!s&&l>.35?(fl-=i,fl<=0&&(kT(),fl=Math.max(.14,sn.stride/(2*l)))):fl=0}for(let l in be){let h=be[l].grp;h.userData.fx?fg(h,t):(GT(h,i,sn.run),h.position.y=Pe(h.position.x,h.position.z)),Xm(h,i)}s&&fT(i),_T(),Mu-=i,Mu<=0&&(Mu=.1,NE()),KS(i),As.tick(n),bs.tick(n),zE(i,t,n),PS(i),aS(),Xw();let o=WT(),a=!window.__sn&&(o?(Vn&1)===0:(Vn&3)===0);if(rn.shadow.needsUpdate=a,a&&XT(),eS(i,Vn===0),window.__rec&&window.__rec.push([+Ht.position.x.toFixed(3),+Ht.position.z.toFixed(3),Wn]),e){let l=Vn?0:performance.now();Zi.render(),Vn||(window.__boot.draw0Ms=+(performance.now()-l).toFixed(1)),xS&&Xg&&Sa.children.some(h=>h.visible)&&(we.setRenderTarget(null),we.autoClear=!1,we.render(Sa,Ht),we.autoClear=!0),Vn||Es("firstFrame"),wu.push([we.info.render.calls,we.info.render.triangles,a?1:0]),wu.length>YT&&wu.shift()}Vn++}var Vn=0,YT=60,wu=[];function ZT(){let t=["Aria","Bram","Tam","Merta","Bell","Corin","Maeve","Pell","Wren"],e=[{id:"metaagentos",name:"MetaAgentOS",kind:"forge",coords:[10,-8]},{id:"labforge",name:"LabForge",kind:"tower",coords:[-12,-9]},{id:"hollow",name:"Hollow",kind:"tavern",coords:[0,3]},{id:"jarvis",name:"Jarvis",kind:"house",coords:[-10,9]},{id:"pixcrate",name:"Pixcrate",kind:"store",coords:[11,8]},{id:"papers",name:"Papers",kind:"tower",coords:[2,-18]},{id:"pass",name:"Did It Pass?",kind:"store",coords:[0,18]}];return{seed:42,mood:{band:"dark",phrase:""},you:{place:"hollow"},places:e,characters:t.map((n,s)=>({id:"c"+s,name:n,place:e[s%e.length].id,hostile:!1}))}}(async function(){let i=OS?null:fetch("/world/town").then(n=>n.json());yt=NS(),Es("heroReady"),yt.userData.camAnchor=yt.position.clone(),wa.add(yt),$S(),await document.fonts.load("600 14px Piazzolla"),t1(ZT()),yt.position.set(.6,Pe(.6,19),19),yt.rotation.y=Math.PI,yt.userData.camAnchor.copy(yt.position),ve.target.set(.6,yt.position.y+1.4,19),Ht.position.set(1.9,yt.position.y+3,26.2),ve.update(),o1(),Wn=null,await Og(),sf();let t=[[1.4,27,1.4,-26],[-1.6,-24,-1.6,24],[.3,6,.3,-28],[-2.4,16,-2,-12],[2.5,-9,2.2,21],[-.6,-29,-.6,12]],e=Object.values(be).map((n,s)=>({g:n.grp,L:t[s%t.length],back:s%2}));setInterval(()=>{for(let n of e){let s=n.g.userData.target;(!s||Math.hypot(n.g.position.x-s.x,n.g.position.z-s.z)<.7)&&(n.back=!n.back,n.g.userData.target=n.back?new W(n.L[0],0,n.L[1]):new W(n.L[2],0,n.L[3]))}},400),parent.postMessage({ready:!0},"*")})();async function Og(){Es("castReady");let i=new Kr(1,1),t=new Ys,e=new Ys;for(let o of[Nl.cut,Nl.blur,Ul.ao,Ul.blur])t.add(new le(i,o));e.add(new le(i,Ol.material));let n=[...As.warmMeshes(),...bs.warmMeshes()],s=n.map(o=>o.visible);try{we.setRenderTarget(Zi.readBuffer),await Promise.all([we.compileAsync(Ye,Ht),we.compileAsync(t,Ht)]),we.render(t,Ht),n.forEach(o=>{o.visible=!0}),we.render(Ye,Ht),n.forEach((o,a)=>{o.visible=s[a]}),we.setRenderTarget(null),await Promise.all([we.compileAsync(e,Ht),we.compileAsync(Sa,Ht)])}catch{we.setRenderTarget(null)}i.dispose(),Es("compiled"),window.__boot.warmed=we.info.programs.length;let r=performance.now();O1(0,0),window.__boot.frame0Ms=+(performance.now()-r).toFixed(1),window.__boot.progs=we.info.programs.length,me("loading").style.display="none",k1=!0,Al&&(I1(Al),Al=null)}})();
