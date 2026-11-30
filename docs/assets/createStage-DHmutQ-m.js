import{U as zt,a as wo,N as Zt,S as rn,C as Ye,R as Po,e as ct,w as nt,V as Lt,l as Ji,M as Gt,F as Lo,f as Ta,W as er,g as Kt,h as lt,L as qt,H as $t,D as Xt,B as It,i as Tn,j as de,p as yo,k as tr,m as Do,n as No,o as Pn,O as Io,q as Uo,r as Oo,t as Fo,u as Bo,v as Go,x as Ho,y as Vo,z as ko,E as Wo,G as zo,I as Xo,J as Ko,K as Yo,Z as qo,P as Aa,Q as ni,T as ii,X as $n,Y as Dt,$ as Nn,a0 as Ra,a1 as jt,a2 as jo,a3 as Zo,a4 as ba,a5 as $o,a6 as Ca,a7 as Qo,a8 as wa,a9 as Jo,aa as es,ab as ts,ac as An,ad as Be,ae as mn,af as dn,ag as yt,ah as Bn,ai as ns,aj as Sn,ak as In,al as Rn,am as Vn,an as tn,ao as kn,ap as Pa,aq as pn,ar as cn,as as is,at as La,au as un,av as bn,aw as ot,ax as rs,ay as Gn,az as as,aA as di,aB as nn,aC as os,aD as ss,aE as ls,aF as _n,aG as qe,aH as ya,aI as Da,aJ as Na,aK as Ia,aL as ri,aM as Ua,aN as Oa,aO as cs,aP as fs,aQ as us,aR as ds,aS as hs,aT as ps,aU as ms,aV as _s,aW as nr,aX as gs,aY as Qn,aZ as vs,a_ as ir,a$ as rr,b0 as ar,b1 as Ss,b2 as or,b3 as Es,b4 as Bi,b5 as Ci,b6 as Fa,b7 as Ba,b8 as Ga,b9 as wi,ba as Ha,bb as Ms,bc as xs,bd as Ts,be as As,bf as Va,bg as Rs,bh as bs,bi as Cs,bj as hi,bk as pi,bl as mi,bm as _i,bn as sr,bo as lr,bp as cr,bq as fr,br as ur,bs as dr,bt as hr,bu as pr,bv as mr,bw as Pi,bx as _r,by as gr,bz as vr,bA as Sr,bB as Er,bC as Mr,bD as xr,bE as Tr,bF as Ar,bG as Rr,bH as br,bI as Cr,bJ as wr,bK as Pr,bL as Lr,bM as yr,bN as Dr,bO as Nr,bP as Ir,bQ as Ur,bR as Li,bS as Or,bT as ka,bU as Fr,bV as Wa,bW as ws,bX as Ps,bY as Br,bZ as Pt,b_ as Ls,b$ as za,c0 as Xa,c1 as Ka,c2 as Gi,c3 as Ya,c4 as qa,c5 as ja,c6 as gi,c7 as vi,c8 as Ht,c9 as ai,ca as Wn,cb as ys,cc as Ds,cd as Ns,ce as Is,cf as Us,cg as Os,ch as yi,ci as Fs,cj as Bs,ck as Gs,cl as Hs,cm as Di,cn as Za,co as Vs,cp as Hn,cq as $a,cr as Ft,cs as Qa,ct as Ja,cu as Ni,cv as ks,cw as zn,cx as Gr,cy as eo,cz as Ws,cA as zs,cB as Xs,cC as Ks,cD as Ys,cE as Si,cF as qs,cG as En,cH as Un,cI as js,cJ as Zs,cK as $s,cL as Qs,cM as Js,cN as el,cO as Jn,cP as oi,cQ as tl,cR as nl,cS as il,cT as rl,cU as to,cV as Hr,cW as Vr,cX as kr,cY as al,cZ as no,c_ as ol,c$ as sl,d0 as Mn,d1 as vn,d2 as Ii,d3 as ll,d4 as io,d5 as ro,d6 as cl,d7 as ao,d8 as fl,d9 as ul,da as dl,db as hl,dc as pl,dd as ml,de as _l,df as gl,dg as vl,dh as Sl,di as El}from"./index-CPSS6ebY.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function oo(){let e=null,n=!1,t=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),t(a,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Ml(e){const n=new WeakMap;function t(s,u){const f=s.array,g=s.usage,v=f.byteLength,m=e.createBuffer();e.bindBuffer(u,m),e.bufferData(u,f,g),s.onUploadCallback();let _;if(f instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=e.HALF_FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=e.SHORT;else if(f instanceof Uint32Array)_=e.UNSIGNED_INT;else if(f instanceof Int32Array)_=e.INT;else if(f instanceof Int8Array)_=e.BYTE;else if(f instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:v}}function i(s,u,f){const g=u.array,v=u.updateRanges;if(e.bindBuffer(f,s),v.length===0)e.bufferSubData(f,0,g);else{v.sort((_,M)=>_.start-M.start);let m=0;for(let _=1;_<v.length;_++){const M=v[m],y=v[_];y.start<=M.start+M.count+1?M.count=Math.max(M.count,y.start+y.count-M.start):(++m,v[m]=y)}v.length=m+1;for(let _=0,M=v.length;_<M;_++){const y=v[_];e.bufferSubData(f,y.start*g.BYTES_PER_ELEMENT,g,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const u=n.get(s);u&&(e.deleteBuffer(u.buffer),n.delete(s))}function o(s,u){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const g=n.get(s);(!g||g.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=n.get(s);if(f===void 0)n.set(s,t(s,u));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,s,u),f.version=s.version}}return{get:r,remove:a,update:o}}var xl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tl=`#ifdef USE_ALPHAHASH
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
#endif`,Al=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wl=`#ifdef USE_AOMAP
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
#endif`,Pl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ll=`#ifdef USE_BATCHING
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
#endif`,yl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Il=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ul=`#ifdef USE_IRIDESCENCE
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
#endif`,Ol=`#ifdef USE_BUMPMAP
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
#endif`,Fl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xl=`#define PI 3.141592653589793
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
} // validated`,Kl=`vec3 transformedNormal = objectNormal;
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
#endif`,Yl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ql=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$l="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ql=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jl=`#ifdef USE_ENVMAP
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
#endif`,ec=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tc=`#ifdef USE_ENVMAP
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
#endif`,nc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ic=`#ifdef USE_ENVMAP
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
#endif`,rc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ac=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lc=`#ifdef USE_GRADIENTMAP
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
}`,cc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hc=`#ifdef USE_ENVMAP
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
#endif`,pc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_c=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vc=`PhysicalMaterial material;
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
#endif`,Sc=`uniform sampler2D dfgLUT;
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
}`,Ec=`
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
#endif`,Mc=`#if defined( RE_IndirectDiffuse )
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
#endif`,xc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ac=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yc=`#if defined( USE_POINTS_UV )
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
#endif`,Dc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ic=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uc=`#if defined( USE_MORPHCOLORS )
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
#endif`,Oc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fc=`#ifdef USE_MORPHTARGETS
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
#endif`,Bc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zc=`#ifdef USE_NORMALMAP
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
#endif`,Xc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$c=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ef=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sf=`float getShadowMask() {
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
}`,lf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cf=`#ifdef USE_SKINNING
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
#endif`,ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uf=`#ifdef USE_SKINNING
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
#endif`,df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#ifdef USE_TRANSMISSION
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tf=`uniform sampler2D t2D;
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform float backgroundBlurriness;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`#include <common>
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
}`,Pf=`#if DEPTH_PACKING == 3200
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
}`,Lf=`#define DISTANCE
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
}`,yf=`#define DISTANCE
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`uniform float scale;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Of=`#include <common>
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Bf=`#define LAMBERT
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
}`,Gf=`#define LAMBERT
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
}`,Hf=`#define MATCAP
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
}`,Vf=`#define MATCAP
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
}`,kf=`#define NORMAL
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
}`,Wf=`#define NORMAL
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
}`,zf=`#define PHONG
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
}`,Xf=`#define PHONG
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
}`,Kf=`#define STANDARD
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
}`,Yf=`#define STANDARD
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
}`,qf=`#define TOON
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
}`,jf=`#define TOON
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
}`,Zf=`uniform float size;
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
}`,$f=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,Jf=`uniform vec3 color;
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
}`,eu=`uniform float rotation;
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
}`,tu=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:xl,alphahash_pars_fragment:Tl,alphamap_fragment:Al,alphamap_pars_fragment:Rl,alphatest_fragment:bl,alphatest_pars_fragment:Cl,aomap_fragment:wl,aomap_pars_fragment:Pl,batching_pars_vertex:Ll,batching_vertex:yl,begin_vertex:Dl,beginnormal_vertex:Nl,bsdfs:Il,iridescence_fragment:Ul,bumpmap_pars_fragment:Ol,clipping_planes_fragment:Fl,clipping_planes_pars_fragment:Bl,clipping_planes_pars_vertex:Gl,clipping_planes_vertex:Hl,color_fragment:Vl,color_pars_fragment:kl,color_pars_vertex:Wl,color_vertex:zl,common:Xl,defaultnormal_vertex:Kl,displacementmap_pars_vertex:Yl,displacementmap_vertex:ql,emissivemap_fragment:jl,emissivemap_pars_fragment:Zl,colorspace_fragment:$l,colorspace_pars_fragment:Ql,envmap_fragment:Jl,envmap_common_pars_fragment:ec,envmap_pars_fragment:tc,envmap_pars_vertex:nc,envmap_physical_pars_fragment:hc,envmap_vertex:ic,fog_vertex:rc,fog_pars_vertex:ac,fog_fragment:oc,fog_pars_fragment:sc,gradientmap_pars_fragment:lc,lightmap_pars_fragment:cc,lights_lambert_fragment:fc,lights_lambert_pars_fragment:uc,lights_pars_begin:dc,lights_toon_fragment:pc,lights_toon_pars_fragment:mc,lights_phong_fragment:_c,lights_phong_pars_fragment:gc,lights_physical_fragment:vc,lights_physical_pars_fragment:Sc,lights_fragment_begin:Ec,lights_fragment_maps:Mc,lights_fragment_end:xc,lightprobes_pars_fragment:Tc,logdepthbuf_fragment:Ac,logdepthbuf_pars_fragment:Rc,logdepthbuf_pars_vertex:bc,logdepthbuf_vertex:Cc,map_fragment:wc,map_pars_fragment:Pc,map_particle_fragment:Lc,map_particle_pars_fragment:yc,metalnessmap_fragment:Dc,metalnessmap_pars_fragment:Nc,morphinstance_vertex:Ic,morphcolor_vertex:Uc,morphnormal_vertex:Oc,morphtarget_pars_vertex:Fc,morphtarget_vertex:Bc,normal_fragment_begin:Gc,normal_fragment_maps:Hc,normal_pars_fragment:Vc,normal_pars_vertex:kc,normal_vertex:Wc,normalmap_pars_fragment:zc,clearcoat_normal_fragment_begin:Xc,clearcoat_normal_fragment_maps:Kc,clearcoat_pars_fragment:Yc,iridescence_pars_fragment:qc,opaque_fragment:jc,packing:Zc,premultiplied_alpha_fragment:$c,project_vertex:Qc,dithering_fragment:Jc,dithering_pars_fragment:ef,roughnessmap_fragment:tf,roughnessmap_pars_fragment:nf,shadowmap_pars_fragment:rf,shadowmap_pars_vertex:af,shadowmap_vertex:of,shadowmask_pars_fragment:sf,skinbase_vertex:lf,skinning_pars_vertex:cf,skinning_vertex:ff,skinnormal_vertex:uf,specularmap_fragment:df,specularmap_pars_fragment:hf,tonemapping_fragment:pf,tonemapping_pars_fragment:mf,transmission_fragment:_f,transmission_pars_fragment:gf,uv_pars_fragment:vf,uv_pars_vertex:Sf,uv_vertex:Ef,worldpos_vertex:Mf,background_vert:xf,background_frag:Tf,backgroundCube_vert:Af,backgroundCube_frag:Rf,cube_vert:bf,cube_frag:Cf,depth_vert:wf,depth_frag:Pf,distance_vert:Lf,distance_frag:yf,equirect_vert:Df,equirect_frag:Nf,linedashed_vert:If,linedashed_frag:Uf,meshbasic_vert:Of,meshbasic_frag:Ff,meshlambert_vert:Bf,meshlambert_frag:Gf,meshmatcap_vert:Hf,meshmatcap_frag:Vf,meshnormal_vert:kf,meshnormal_frag:Wf,meshphong_vert:zf,meshphong_frag:Xf,meshphysical_vert:Kf,meshphysical_frag:Yf,meshtoon_vert:qf,meshtoon_frag:jf,points_vert:Zf,points_frag:$f,shadow_vert:Qf,shadow_frag:Jf,sprite_vert:eu,sprite_frag:tu},ve={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Wt={basic:{uniforms:Pt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Pt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Pt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Pt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Pt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Pt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Pt([ve.points,ve.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Pt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Pt([ve.common,ve.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Pt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Pt([ve.sprite,ve.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Pt([ve.common,ve.displacementmap,{referencePosition:{value:new de},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Pt([ve.lights,ve.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Wt.physical={uniforms:Pt([Wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const qn={r:0,b:0,g:0},nu=new Gt,so=new qe;so.set(-1,0,0,0,1,0,0,0,1);function iu(e,n,t,i,r,a){const o=new Ye(0);let s=r===!0?0:1,u,f,g=null,v=0,m=null;function _(T){let C=T.isScene===!0?T.background:null;if(C&&C.isTexture){const x=T.backgroundBlurriness>0;C=n.get(C,x)}return C}function M(T){let C=!1;const x=_(T);x===null?p(o,s):x&&x.isColor&&(p(x,1),C=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(T,C){const x=_(C);x&&x.isCubeTexture?(f===void 0&&(f=new yt(new Bi(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Ci(Wt.backgroundCube.uniforms),vertexShader:Wt.backgroundCube.vertexShader,fragmentShader:Wt.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,A,l){this.matrixWorld.copyPosition(l.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=x,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(nu.makeRotationFromEuler(C.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(so),f.material.toneMapped=lt.getTransfer(x.colorSpace)!==ot,(g!==x||v!==x.version||m!==e.toneMapping)&&(f.material.needsUpdate=!0,g=x,v=x.version,m=e.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new yt(new Fa(2,2),new An({name:"BackgroundMaterial",uniforms:Ci(Wt.background.uniforms),vertexShader:Wt.background.vertexShader,fragmentShader:Wt.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.toneMapped=lt.getTransfer(x.colorSpace)!==ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(g!==x||v!==x.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,g=x,v=x.version,m=e.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null))}function p(T,C){T.getRGB(qn,Ba(e)),t.buffers.color.setClear(qn.r,qn.g,qn.b,C,a)}function d(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,C=1){o.set(T),s=C,p(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(T){s=T,p(o,s)},render:M,addToRenderList:y,dispose:d}}function ru(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=m(null);let a=r,o=!1;function s(N,G,k,w,j){let $=!1;const U=v(N,w,k,G);a!==U&&(a=U,f(a.object)),$=_(N,w,k,j),$&&M(N,w,k,j),j!==null&&n.update(j,e.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(N,G,k,w),j!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(j).buffer))}function u(){return e.createVertexArray()}function f(N){return e.bindVertexArray(N)}function g(N){return e.deleteVertexArray(N)}function v(N,G,k,w){const j=w.wireframe===!0;let $=i[G.id];$===void 0&&($={},i[G.id]=$);const U=N.isInstancedMesh===!0?N.id:0;let Q=$[U];Q===void 0&&(Q={},$[U]=Q);let W=Q[k.id];W===void 0&&(W={},Q[k.id]=W);let ee=W[j];return ee===void 0&&(ee=m(u()),W[j]=ee),ee}function m(N){const G=[],k=[],w=[];for(let j=0;j<t;j++)G[j]=0,k[j]=0,w[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:k,attributeDivisors:w,object:N,attributes:{},index:null}}function _(N,G,k,w){const j=a.attributes,$=G.attributes;let U=0;const Q=k.getAttributes();for(const W in Q)if(Q[W].location>=0){const ne=j[W];let Se=$[W];if(Se===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Se=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Se=N.instanceColor)),ne===void 0||ne.attribute!==Se||Se&&ne.data!==Se.data)return!0;U++}return a.attributesNum!==U||a.index!==w}function M(N,G,k,w){const j={},$=G.attributes;let U=0;const Q=k.getAttributes();for(const W in Q)if(Q[W].location>=0){let ne=$[W];ne===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor));const Se={};Se.attribute=ne,ne&&ne.data&&(Se.data=ne.data),j[W]=Se,U++}a.attributes=j,a.attributesNum=U,a.index=w}function y(){const N=a.newAttributes;for(let G=0,k=N.length;G<k;G++)N[G]=0}function p(N){d(N,0)}function d(N,G){const k=a.newAttributes,w=a.enabledAttributes,j=a.attributeDivisors;k[N]=1,w[N]===0&&(e.enableVertexAttribArray(N),w[N]=1),j[N]!==G&&(e.vertexAttribDivisor(N,G),j[N]=G)}function T(){const N=a.newAttributes,G=a.enabledAttributes;for(let k=0,w=G.length;k<w;k++)G[k]!==N[k]&&(e.disableVertexAttribArray(k),G[k]=0)}function C(N,G,k,w,j,$,U){U===!0?e.vertexAttribIPointer(N,G,k,j,$):e.vertexAttribPointer(N,G,k,w,j,$)}function x(N,G,k,w){y();const j=w.attributes,$=k.getAttributes(),U=G.defaultAttributeValues;for(const Q in $){const W=$[Q];if(W.location>=0){let ee=j[Q];if(ee===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){const ne=ee.normalized,Se=ee.itemSize,ye=n.get(ee);if(ye===void 0)continue;const Y=ye.buffer,oe=ye.type,Me=ye.bytesPerElement,Ce=oe===e.INT||oe===e.UNSIGNED_INT||ee.gpuType===Va;if(ee.isInterleavedBufferAttribute){const _e=ee.data,Ie=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,rt=ee.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Pe=0;Pe<W.locationSize;Pe++)d(W.location+Pe,_e.meshPerAttribute);N.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Pe=0;Pe<W.locationSize;Pe++)p(W.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let Pe=0;Pe<W.locationSize;Pe++)C(W.location+Pe,Se/W.locationSize,oe,ne,Ie*Me,(rt+Se/W.locationSize*Pe)*Me,Ce)}else{if(ee.isInstancedBufferAttribute){for(let _e=0;_e<W.locationSize;_e++)d(W.location+_e,ee.meshPerAttribute);N.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<W.locationSize;_e++)p(W.location+_e);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let _e=0;_e<W.locationSize;_e++)C(W.location+_e,Se/W.locationSize,oe,ne,Se*Me,Se/W.locationSize*_e*Me,Ce)}}else if(U!==void 0){const ne=U[Q];if(ne!==void 0)switch(ne.length){case 2:e.vertexAttrib2fv(W.location,ne);break;case 3:e.vertexAttrib3fv(W.location,ne);break;case 4:e.vertexAttrib4fv(W.location,ne);break;default:e.vertexAttrib1fv(W.location,ne)}}}}T()}function R(){B();for(const N in i){const G=i[N];for(const k in G){const w=G[k];for(const j in w){const $=w[j];for(const U in $)g($[U].object),delete $[U];delete w[j]}}delete i[N]}}function A(N){if(i[N.id]===void 0)return;const G=i[N.id];for(const k in G){const w=G[k];for(const j in w){const $=w[j];for(const U in $)g($[U].object),delete $[U];delete w[j]}}delete i[N.id]}function l(N){for(const G in i){const k=i[G];for(const w in k){const j=k[w];if(j[N.id]===void 0)continue;const $=j[N.id];for(const U in $)g($[U].object),delete $[U];delete j[N.id]}}}function S(N){for(const G in i){const k=i[G],w=N.isInstancedMesh===!0?N.id:0,j=k[w];if(j!==void 0){for(const $ in j){const U=j[$];for(const Q in U)g(U[Q].object),delete U[Q];delete j[$]}delete k[w],Object.keys(k).length===0&&delete i[G]}}}function B(){D(),o=!0,a!==r&&(a=r,f(a.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:B,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:l,initAttributes:y,enableAttribute:p,disableUnusedAttributes:T}}function au(e,n,t){let i;function r(u){i=u}function a(u,f){e.drawArrays(i,u,f),t.update(f,i,1)}function o(u,f,g){g!==0&&(e.drawArraysInstanced(i,u,f,g),t.update(f,i,g))}function s(u,f,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,g);let m=0;for(let _=0;_<g;_++)m+=f[_];t.update(m,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ou(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const l=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(l){return!(l!==nn&&i.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(l){const S=l===$t&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(l!==zt&&l!==tn&&!S&&i.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function u(l){if(l==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const g=u(f);g!==f&&(nt("WebGLRenderer:",f,"not supported, using",g,"instead."),f=g);const v=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:m,reversedDepthBuffer:v,maxTextures:_,maxVertexTextures:M,maxTextureSize:y,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:x,maxSamples:R,samples:A}}function su(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new ya,s=new qe,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(v,m){const _=v.length!==0||m||i!==0||r;return r=m,i=v.length,_},this.beginShadows=function(){a=!0,g(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,m){t=g(v,m,0)},this.setState=function(v,m,_){const M=v.clippingPlanes,y=v.clipIntersection,p=v.clipShadows,d=e.get(v);if(!r||M===null||M.length===0||a&&!p)a?g(null):f();else{const T=a?0:i,C=T*4;let x=d.clippingState||null;u.value=x,x=g(M,m,C,_);for(let R=0;R!==C;++R)x[R]=t[R];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function f(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function g(v,m,_,M){const y=v!==null?v.length:0;let p=null;if(y!==0){if(p=u.value,M!==!0||p===null){const d=_+y*4,T=m.matrixWorldInverse;s.getNormalMatrix(T),(p===null||p.length<d)&&(p=new Float32Array(d));for(let C=0,x=_;C!==y;++C,x+=4)o.copy(v[C]).applyMatrix4(T,s),o.normal.toArray(p,x),p[x+3]=o.constant}u.value=p,u.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,p}}class Hi extends Kt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new Ga(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bi(5,5,5),a=new An({name:"CubemapFromEquirect",uniforms:Ci(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:Sn});a.uniforms.tEquirect.value=t;const o=new yt(r,a),s=t.minFilter;return t.minFilter===qt&&(t.minFilter=Dt),new wi(1,10,this).update(n,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}}const Wr=256,lu=3,cu=20,lo=256,co=16,fu=3,uu=new de,du=new Ye;class si{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wi(1,10,null),this._boxMesh=new yt(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:s=uu}=a,u=this._renderer;this._setSize(o);const f=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const v=u.autoClear,m=u.autoClearColor,_=u.autoClearDepth,M=u.autoClearStencil,y=n.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,y===null&&(n.background=u.getClearColor(du));const p=new wi(i,r,g);return p.position.copy(s),p.update(u,n),u.autoClear=v,u.autoClearColor=m,u.autoClearDepth=_,u.autoClearStencil=M,n.background=y,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Wr,ys(n))}_fromTexture(n,t){n.mapping===ai||n.mapping===Wn?this._setSize(n.image.length===0?Wr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=zr(n,!1,!1),i=Math.log2(n)-lu;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const o=n.width>>t;n.viewport.set(0,0,o,o),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===ai||n.mapping===Wn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=hu(),this._integrationMaterial=pu());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/co);for(let o=0;o<=i;o++){const s=si.lodToRoughness(o,i);if(o>i-fu)a.roughness.value=s,this._renderCube(n,o,this._integrationMaterial);else{const u=s>0?Math.log2(t)+.5*Math.log2(6/(lo*Math.pow(s,4)))+.5:0;r.roughness.value=s,r.lodBias.value=u,this._renderCube(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=mu());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(n,0,i),r.envMap.value=n.texture,this._renderCube(a,0,i)}}function zr(e,n,t){return new Hi(e,{minFilter:qt,generateMipmaps:n,type:$t,colorSpace:Ht,depthBuffer:t})}function Xn(e,n,t){return new An({name:e,uniforms:n,vertexShader:ke.cube_vert,fragmentShader:t,side:It,blending:Sn,depthTest:!1,depthWrite:!1})}function hu(){return Xn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lo}u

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
	`)}function pu(){return Xn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:co}},`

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
	`)}function mu(){return Xn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cu}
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
	`)}function Xr(){return Xn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kr(){return Xn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _u(e){let n=new WeakMap,t=new WeakMap,i=null;function r(m,_=!1){return m==null?null:_?o(m):a(m)}function a(m){if(m&&m.isTexture){const _=m.mapping;if(_===gi||_===vi)if(n.has(m)){const M=n.get(m).texture;return s(M,m.mapping)}else{const M=m.image;if(M&&M.height>0){const y=new Hi(M.height);return y.fromEquirectangularTexture(e,m),n.set(m,y),m.addEventListener("dispose",f),s(y.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const _=m.mapping,M=_===gi||_===vi,y=_===ai||_===Wn;if(M||y){let p=t.get(m);const d=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==d)return i===null&&(i=new si(e)),p=M?i.fromEquirectangular(m,p):i.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),p.texture;if(p!==void 0)return p.texture;{const T=m.image;return M&&T&&T.height>0||y&&T&&u(T)?(i===null&&(i=new si(e)),p=M?i.fromEquirectangular(m):i.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),m.addEventListener("dispose",g),p.texture):null}}}return m}function s(m,_){return _===gi?m.mapping=ai:_===vi&&(m.mapping=Wn),m}function u(m){let _=0;const M=6;for(let y=0;y<M;y++)m[y]!==void 0&&_++;return _===M}function f(m){const _=m.target;_.removeEventListener("dispose",f);const M=n.get(_);M!==void 0&&(n.delete(_),M.dispose())}function g(m){const _=m.target;_.removeEventListener("dispose",g);const M=t.get(_);M!==void 0&&(t.delete(_),M.dispose())}function v(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:v}}function gu(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ls("WebGLRenderer: "+i+" extension not supported."),r}}}function vu(e,n,t,i){const r={},a=new WeakMap,o=new FinalizationRegistry(M=>delete r[M]);function s(M){u(M.target)}function u(M){M.index!==null&&n.remove(M.index);for(const p in M.attributes)n.remove(M.attributes[p]);M.removeEventListener("dispose",s),delete r[M.id],o.unregister(M);const y=a.get(M);y&&(n.remove(y),a.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function f(M,y){return r[y.id]!==void 0||(y.addEventListener("dispose",s),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function g(M){const y=M.attributes;for(const p in y)n.update(y[p],e.ARRAY_BUFFER)}function v(M){const y=M.index,p=M.attributes.position;let d=0;if(p===void 0)return;const T=y!==null?y.array.length:p.array.length/3-1,C=p.count>=65535?ws:Ps,x=new C(Math.ceil(T/3)*6,1),R=x.array;if(y!==null){const l=y.array;d=y.version;for(let S=0,B=0;S<T;S+=3){const D=l[S+0],N=l[S+1],G=l[S+2];R[B++]=D,R[B++]=N,R[B++]=N,R[B++]=G,R[B++]=G,R[B++]=D}}else{d=p.version;for(let l=0,S=0;l<T;l+=3){const B=l+0,D=l+1,N=l+2;R[S++]=B,R[S++]=D,R[S++]=D,R[S++]=N,R[S++]=N,R[S++]=B}}x.version=d;const A=a.get(M);A&&n.remove(A),a.set(M,x)}function m(M){const y=a.get(M);if(y){const p=M.index;p!==null&&y.version<p.version&&v(M)}else v(M);return a.get(M)}function _(){for(const M in r){const y=r[M].deref();y!==void 0&&u(y)}}return{get:f,update:g,getWireframeAttribute:m,dispose:_}}function Su(e,n,t){let i;function r(v){i=v}let a,o;function s(v){a=v.type,o=v.bytesPerElement}function u(v,m){e.drawElements(i,m,a,v*o),t.update(m,i,1)}function f(v,m,_){_!==0&&(e.drawElementsInstanced(i,m,a,v*o,_),t.update(m,i,_))}function g(v,m,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,v,0,_);let y=0;for(let p=0;p<_;p++)y+=m[p];t.update(y,i,1)}this.setMode=r,this.setIndex=s,this.render=u,this.renderInstances=f,this.renderMultiDraw=g}function Eu(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=s*(a/3);break;case e.LINES:t.lines+=s*(a/2);break;case e.LINE_STRIP:t.lines+=s*(a-1);break;case e.LINE_LOOP:t.lines+=s*a;break;case e.POINTS:t.points+=s*a;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Mu(e,n,t){const i=new WeakMap,r=new Lt;function a(o,s,u){const f=o.morphTargetInfluences,g=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,v=g!==void 0?g.length:0;let m=i.get(s);if(m===void 0||m.count!==v){let B=function(){l.dispose(),i.delete(s),s.removeEventListener("dispose",B)};m!==void 0&&m.texture.dispose();const _=s.morphAttributes.position!==void 0,M=s.morphAttributes.normal!==void 0,y=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],d=s.morphAttributes.normal||[],T=s.morphAttributes.color||[];let C=0;_===!0&&(C=1),M===!0&&(C=2),y===!0&&(C=3);let x=s.attributes.position.count*C,R=1;x>n.maxTextureSize&&(R=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const A=new Float32Array(x*R*4*v),l=new ka(A,x,R,v);l.type=tn,l.needsUpdate=!0;const S=C*4;for(let D=0;D<v;D++){const N=p[D],G=d[D],k=T[D],w=x*R*4*D;for(let j=0;j<N.count;j++){const $=j*S;_===!0&&(r.fromBufferAttribute(N,j),A[w+$+0]=r.x,A[w+$+1]=r.y,A[w+$+2]=r.z,A[w+$+3]=0),M===!0&&(r.fromBufferAttribute(G,j),A[w+$+4]=r.x,A[w+$+5]=r.y,A[w+$+6]=r.z,A[w+$+7]=0),y===!0&&(r.fromBufferAttribute(k,j),A[w+$+8]=r.x,A[w+$+9]=r.y,A[w+$+10]=r.z,A[w+$+11]=k.itemSize===4?r.w:1)}}m={count:v,texture:l,size:new Be(x,R)},i.set(s,m),s.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let _=0;for(let y=0;y<f.length;y++)_+=f[y];const M=s.morphTargetsRelative?1:1-_;u.getUniforms().setValue(e,"morphTargetBaseInfluence",M),u.getUniforms().setValue(e,"morphTargetInfluences",f)}u.getUniforms().setValue(e,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:a}}function xu(e,n,t,i,r){let a=new WeakMap;function o(f){const g=r.render.frame,v=f.geometry,m=n.get(f,v);if(a.get(m)!==g&&(n.update(m),a.set(m,g)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),a.get(f)!==g&&(t.update(f.instanceMatrix,e.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,e.ARRAY_BUFFER),a.set(f,g))),f.isSkinnedMesh){const _=f.skeleton;a.get(_)!==g&&(_.update(),a.set(_,g))}return m}function s(){a=new WeakMap}function u(f){const g=f.target;g.removeEventListener("dispose",u),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:s}}const Tu={[ja]:"LINEAR_TONE_MAPPING",[qa]:"REINHARD_TONE_MAPPING",[Ya]:"CINEON_TONE_MAPPING",[Gi]:"ACES_FILMIC_TONE_MAPPING",[Ka]:"AGX_TONE_MAPPING",[Xa]:"NEUTRAL_TONE_MAPPING",[za]:"CUSTOM_TONE_MAPPING"};function Au(e,n,t,i,r,a){const o=new Kt(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let s=null,u=null,f=null;const g=new mn;g.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new cn([0,2,0,0,2,0],2));const v=new is({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new yt(g,v),_=new La(-1,1,1,-1,0,1);let M=null,y=null,p=!1,d,T=null,C=[],x=!1;this.setSize=function(R,A){o.setSize(R,A),s!==null&&s.setSize(R,A),u!==null&&u.setSize(R,A);for(let l=0;l<C.length;l++){const S=C[l];S.setSize&&S.setSize(R,A)}},this.setEffects=function(R){C=R,x=C.length>0&&C[0].isRenderPass===!0;const A=o.width,l=o.height;C.length>0&&s===null&&(s=new Kt(A,l,{type:$t,depthBuffer:!1,stencilBuffer:!1}),u=new Kt(A,l,{type:$t,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&C.some(B=>B.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&f===null&&(f=new Vn(A,l),a===!0&&(f.format=un,f.type=bn)),o.dispose(),o.depthTexture=S?f:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let B=0;B<C.length;B++){const D=C[B];D.setSize&&D.setSize(A,l),S&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(f)}},this.begin=function(R,A){if(p||R.toneMapping===Zt&&C.length===0)return!1;if(T=A,A!==null){const l=A.width,S=A.height;(o.width!==l||o.height!==S)&&this.setSize(l,S)}return x===!1&&R.setRenderTarget(o),d=R.toneMapping,R.toneMapping=Zt,!0},this.hasRenderPass=function(){return x},this.end=function(R,A){R.toneMapping=d,p=!0;let l=o,S=s;for(let B=0;B<C.length;B++){const D=C[B];D.enabled!==!1&&(D.render(R,S,l,A),D.needsSwap!==!1&&(l=S,S=S===s?u:s))}if(M!==R.outputColorSpace||y!==R.toneMapping){M=R.outputColorSpace,y=R.toneMapping,v.defines={},lt.getTransfer(M)===ot&&(v.defines.SRGB_TRANSFER="");const B=Tu[y];B&&(v.defines[B]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=l.texture,R.setRenderTarget(T),R.render(m,_),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),u!==null&&u.dispose(),g.dispose(),v.dispose()}}const fo=new yi,uo=new Vn(1,1),ho=new Pa(1),po=new ka,mo=new Os,_o=new Ga,Yr=[],qr=[],jr=new Float32Array(16),Zr=new Float32Array(9),$r=new Float32Array(4);function Cn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=Yr[r];if(a===void 0&&(a=new Float32Array(r),Yr[r]=a),n!==0){i.toArray(a,0);for(let o=1,s=0;o!==n;++o)s+=t,e[o].toArray(a,s)}return a}function pt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function mt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function li(e,n){let t=qr[n];t===void 0&&(t=new Int32Array(n),qr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Ru(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function bu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(pt(t,n))return;e.uniform2fv(this.addr,n),mt(t,n)}}function Cu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(pt(t,n))return;e.uniform3fv(this.addr,n),mt(t,n)}}function wu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(pt(t,n))return;e.uniform4fv(this.addr,n),mt(t,n)}}function Pu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(pt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),mt(t,n)}else{if(pt(t,i))return;$r.set(i),e.uniformMatrix2fv(this.addr,!1,$r),mt(t,i)}}function Lu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(pt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),mt(t,n)}else{if(pt(t,i))return;Zr.set(i),e.uniformMatrix3fv(this.addr,!1,Zr),mt(t,i)}}function yu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(pt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),mt(t,n)}else{if(pt(t,i))return;jr.set(i),e.uniformMatrix4fv(this.addr,!1,jr),mt(t,i)}}function Du(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Nu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(pt(t,n))return;e.uniform2iv(this.addr,n),mt(t,n)}}function Iu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(pt(t,n))return;e.uniform3iv(this.addr,n),mt(t,n)}}function Uu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(pt(t,n))return;e.uniform4iv(this.addr,n),mt(t,n)}}function Ou(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Fu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(pt(t,n))return;e.uniform2uiv(this.addr,n),mt(t,n)}}function Bu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(pt(t,n))return;e.uniform3uiv(this.addr,n),mt(t,n)}}function Gu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(pt(t,n))return;e.uniform4uiv(this.addr,n),mt(t,n)}}function ci(e){return e.version===0&&(e.compareFunction=wa,e.needsUpdate=!0),e}function Hu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=ci(uo):a=fo,t.setTexture2D(n||a,r)}function Vu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||mo,r)}function ku(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=ci(ho):a=_o,t.setTextureCube(n||a,r)}function Wu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||po,r)}function zu(e){switch(e){case 5126:return Ru;case 35664:return bu;case 35665:return Cu;case 35666:return wu;case 35674:return Pu;case 35675:return Lu;case 35676:return yu;case 5124:case 35670:return Du;case 35667:case 35671:return Nu;case 35668:case 35672:return Iu;case 35669:case 35673:return Uu;case 5125:return Ou;case 36294:return Fu;case 36295:return Bu;case 36296:return Gu;case 35678:case 36198:case 36298:case 36306:case 35682:return Hu;case 35679:case 36299:case 36307:return Vu;case 35680:case 36300:case 36308:case 36293:return ku;case 36289:case 36303:case 36311:case 36292:return Wu}}function Xu(e,n){e.uniform1fv(this.addr,n)}function Ku(e,n){const t=Cn(n,this.size,2);e.uniform2fv(this.addr,t)}function Yu(e,n){const t=Cn(n,this.size,3);e.uniform3fv(this.addr,t)}function qu(e,n){const t=Cn(n,this.size,4);e.uniform4fv(this.addr,t)}function ju(e,n){const t=Cn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Zu(e,n){const t=Cn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function $u(e,n){const t=Cn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Qu(e,n){e.uniform1iv(this.addr,n)}function Ju(e,n){e.uniform2iv(this.addr,n)}function ed(e,n){e.uniform3iv(this.addr,n)}function td(e,n){e.uniform4iv(this.addr,n)}function nd(e,n){e.uniform1uiv(this.addr,n)}function id(e,n){e.uniform2uiv(this.addr,n)}function rd(e,n){e.uniform3uiv(this.addr,n)}function ad(e,n){e.uniform4uiv(this.addr,n)}function od(e,n,t){const i=this.cache,r=n.length,a=li(t,r);pt(i,a)||(e.uniform1iv(this.addr,a),mt(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=ci(uo):o=fo;for(let s=0;s!==r;++s)t.setTexture2D(n[s]||o,a[s])}function sd(e,n,t){const i=this.cache,r=n.length,a=li(t,r);pt(i,a)||(e.uniform1iv(this.addr,a),mt(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||mo,a[o])}function ld(e,n,t){const i=this.cache,r=n.length,a=li(t,r);pt(i,a)||(e.uniform1iv(this.addr,a),mt(i,a));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=ci(ho):o=_o;for(let s=0;s!==r;++s)t.setTextureCube(n[s]||o,a[s])}function cd(e,n,t){const i=this.cache,r=n.length,a=li(t,r);pt(i,a)||(e.uniform1iv(this.addr,a),mt(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||po,a[o])}function fd(e){switch(e){case 5126:return Xu;case 35664:return Ku;case 35665:return Yu;case 35666:return qu;case 35674:return ju;case 35675:return Zu;case 35676:return $u;case 5124:case 35670:return Qu;case 35667:case 35671:return Ju;case 35668:case 35672:return ed;case 35669:case 35673:return td;case 5125:return nd;case 36294:return id;case 36295:return rd;case 36296:return ad;case 35678:case 36198:case 36298:case 36306:case 35682:return od;case 35679:case 36299:case 36307:return sd;case 35680:case 36300:case 36308:case 36293:return ld;case 36289:case 36303:case 36311:case 36292:return cd}}class ud{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zu(t.type)}}class dd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fd(t.type)}}class hd{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(n,t[s.id],i)}}}const Ei=/(\w+)(\])?(\[|\.)?/g;function Qr(e,n){e.seq.push(n),e.map[n.id]=n}function pd(e,n,t){const i=e.name,r=i.length;for(Ei.lastIndex=0;;){const a=Ei.exec(i),o=Ei.lastIndex;let s=a[1];const u=a[2]==="]",f=a[3];if(u&&(s=s|0),f===void 0||f==="["&&o+2===r){Qr(t,f===void 0?new ud(s,e,n):new dd(s,e,n));break}else{let v=t.map[s];v===void 0&&(v=new hd(s),Qr(t,v)),t=v}}}class ei{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=n.getActiveUniform(t,o),u=n.getUniformLocation(t,s.name);pd(s,u,this)}const r=[],a=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const s=t[a],u=i[s.id];u.needsUpdate!==!1&&s.setValue(n,u.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function Jr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const md=37297;let _d=0;function gd(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===n?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const ea=new qe;function vd(e){lt._getMatrix(ea,lt.workingColorSpace,e);const n=`mat3( ${ea.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(e)){case Wa:return[n,"LinearTransferOETF"];case ot:return[n,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ta(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+gd(e.getShaderSource(n),s)}else return a}function Sd(e,n){const t=vd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ed={[ja]:"Linear",[qa]:"Reinhard",[Ya]:"Cineon",[Gi]:"ACESFilmic",[Ka]:"AgX",[Xa]:"Neutral",[za]:"Custom"};function Md(e,n){const t=Ed[n];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const jn=new de;function xd(){lt.getLuminanceCoefficients(jn);const e=jn.x.toFixed(4),n=jn.y.toFixed(4),t=jn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Td(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(On).join(`
`)}function Ad(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Rd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:s}}return t}function On(e){return e!==""}function na(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ia(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const bd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ui(e){return e.replace(bd,Cd)}function Cd(e,n){const t=ke[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Ui(t)}const wd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ra(e){return e.replace(wd,Pd)}function Pd(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function aa(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Ld={[Bn]:"SHADOWMAP_TYPE_PCF",[In]:"SHADOWMAP_TYPE_VSM"};function yd(e){return Ld[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dd={[Wn]:"ENVMAP_MODE_REFRACTION"};function Nd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Dd[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Id={[Us]:"ENVMAP_BLENDING_MULTIPLY",[Is]:"ENVMAP_BLENDING_MIX",[Ns]:"ENVMAP_BLENDING_ADD"};function Ud(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Id[e.combine]||"ENVMAP_BLENDING_NONE"}function Od(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const u=yd(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=Nd(t),v=Ud(t),m=Td(t),_=Ad(a),M=r.createProgram();let y,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(On).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(On).join(`
`),p.length>0&&(p+=`
`)):(y=[aa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(On).join(`
`),p=[aa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zt?"#define TONE_MAPPING":"",t.toneMapping!==Zt?ke.tonemapping_pars_fragment:"",t.toneMapping!==Zt?Md("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Sd("linearToOutputTexel",t.outputColorSpace),xd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(On).join(`
`)),o=Ui(o),o=na(o,t),o=ia(o,t),s=Ui(s),s=na(s,t),s=ia(s,t),o=ra(o),s=ra(s),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Br?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Br?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=d+y+o,C=d+p+s,x=Jr(r,r.VERTEX_SHADER,T),R=Jr(r,r.FRAGMENT_SHADER,C);r.attachShader(M,x),r.attachShader(M,R),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function A(D){if(e.debug.checkShaderErrors){const N=r.getProgramInfoLog(M)||"",G=r.getShaderInfoLog(x)||"",k=r.getShaderInfoLog(R)||"",w=N.trim(),j=G.trim(),$=k.trim();let U=!0,Q=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,M,x,R);else{const W=ta(r,x,"vertex"),ee=ta(r,R,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+w+`
`+W+`
`+ee)}else w!==""?nt("WebGLProgram: Program Info Log:",w):(j===""||$==="")&&(Q=!1);Q&&(D.diagnostics={runnable:U,programLog:w,vertexShader:{log:j,prefix:y},fragmentShader:{log:$,prefix:p}})}r.deleteShader(x),r.deleteShader(R),l=new ei(r,M),S=Rd(r,M)}let l;this.getUniforms=function(){return l===void 0&&A(this),l};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(M,md)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_d++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=x,this.fragmentShader=R,this}let Fd=0;class Bd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Gd(n),t.set(n,i)),i}}class Gd{constructor(n){this.id=Fd++,this.code=n,this.usedTimes=0}}function Hd(e){return e===Rn||e===Pi||e===Li}function Vd(e,n,t,i,r,a){const o=new Ls,s=new Bd,u=new Set,f=[],g=new Map,v=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(l){return u.add(l),l===0?"uv":`uv${l}`}function M(l,S,B,D,N,G){const k=D.fog,w=N.geometry,j=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?D.environment:null,$=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,U=n.get(l.envMap||j,$),Q=m[l.type];let W=i.precision;l.precision!==null&&(W=i.getMaxPrecision(l.precision),W!==l.precision&&nt("WebGLProgram.getParameters:",l.precision,"not supported, using",W,"instead."));const ee=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,ne=ee!==void 0?ee.length:0;let Se=0;w.morphAttributes.position!==void 0&&(Se=1),w.morphAttributes.normal!==void 0&&(Se=2),w.morphAttributes.color!==void 0&&(Se=3);let ye,Y,oe,Me;if(Q){const ge=Wt[Q];ye=ge.vertexShader,Y=ge.fragmentShader}else{ye=l.vertexShader,Y=l.fragmentShader;const ge=s.getVertexShaderStage(l),tt=s.getFragmentShaderStage(l);s.update(l,ge,tt),oe=ge.id,Me=tt.id}const Ce=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,rt=N.isBatchedMesh===!0,Pe=!!l.map,Ne=!!l.matcap,Oe=!!U,Ue=Oe&&U.isPMREMTexture===!0,Ze=!!l.aoMap,$e=!!l.lightMap,st=!!l.bumpMap&&l.wireframe===!1,Ge=!!l.normalMap,Qe=!!l.displacementMap,ze=!!l.emissiveMap,bt=!!l.metalnessMap,Ct=!!l.roughnessMap,Et=l.anisotropy>0,L=l.clearcoat>0,At=l.diffuseRoughness>0,he=l.dispersion>0,se=l.retroreflectivity>0,V=l.iridescence>0,Te=l.sheen>0,ce=l.transmission>0,xe=Et&&!!l.anisotropyMap,E=L&&!!l.clearcoatMap,c=L&&!!l.clearcoatNormalMap,I=L&&!!l.clearcoatRoughnessMap,J=At&&!!l.diffuseRoughnessMap,z=V&&!!l.iridescenceMap,te=V&&!!l.iridescenceThicknessMap,re=Te&&!!l.sheenColorMap,X=Te&&!!l.sheenRoughnessMap,q=!!l.specularMap,fe=!!l.specularColorMap,b=!!l.specularIntensityMap,Z=ce&&!!l.transmissionMap,K=ce&&!!l.thicknessMap,ue=!!l.gradientMap,ae=!!l.alphaMap,le=l.alphaTest>0,Le=!!l.alphaHash,Ve=!!l.extensions;let ie=Zt;l.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=e.toneMapping);const De=Ue?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,He={shaderID:Q,shaderType:l.type,shaderName:l.name,vertexShader:ye,fragmentShader:Y,defines:l.defines,customVertexShaderID:oe,customFragmentShaderID:Me,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:W,batching:rt,batchingColor:rt&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,outputColorSpace:Ce===null?e.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:Pe,matcap:Ne,envMap:Oe,envMapMode:Oe&&U.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?De.length-1:null,envMapSize:Ue?De[0].width:null,aoMap:Ze,lightMap:$e,bumpMap:st,normalMap:Ge,displacementMap:Qe,emissiveMap:ze,normalMapObjectSpace:Ge&&l.normalMapType===Es,normalMapTangentSpace:Ge&&l.normalMapType===or,packedNormalMap:Ge&&l.normalMapType===or&&Hd(l.normalMap.format),metalnessMap:bt,roughnessMap:Ct,anisotropy:Et,anisotropyMap:xe,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:c,clearcoatRoughnessMap:I,diffuseRoughness:At,diffuseRoughnessMap:J,dispersion:he,retroreflection:se,iridescence:V,iridescenceMap:z,iridescenceThicknessMap:te,sheen:Te,sheenColorMap:re,sheenRoughnessMap:X,specularMap:q,specularColorMap:fe,specularIntensityMap:b,transmission:ce,transmissionMap:Z,thicknessMap:K,gradientMap:ue,opaque:l.transparent===!1&&l.blending===Qn&&l.alphaToCoverage===!1,alphaMap:ae,alphaTest:le,alphaHash:Le,combine:l.combine,mapUv:Pe&&_(l.map.channel),aoMapUv:Ze&&_(l.aoMap.channel),lightMapUv:$e&&_(l.lightMap.channel),bumpMapUv:st&&_(l.bumpMap.channel),normalMapUv:Ge&&_(l.normalMap.channel),displacementMapUv:Qe&&_(l.displacementMap.channel),emissiveMapUv:ze&&_(l.emissiveMap.channel),metalnessMapUv:bt&&_(l.metalnessMap.channel),roughnessMapUv:Ct&&_(l.roughnessMap.channel),anisotropyMapUv:xe&&_(l.anisotropyMap.channel),clearcoatMapUv:E&&_(l.clearcoatMap.channel),clearcoatNormalMapUv:c&&_(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&_(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&_(l.diffuseRoughnessMap.channel),iridescenceMapUv:z&&_(l.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(l.iridescenceThicknessMap.channel),sheenColorMapUv:re&&_(l.sheenColorMap.channel),sheenRoughnessMapUv:X&&_(l.sheenRoughnessMap.channel),specularMapUv:q&&_(l.specularMap.channel),specularColorMapUv:fe&&_(l.specularColorMap.channel),specularIntensityMapUv:b&&_(l.specularIntensityMap.channel),transmissionMapUv:Z&&_(l.transmissionMap.channel),thicknessMapUv:K&&_(l.thicknessMap.channel),alphaMapUv:ae&&_(l.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Ge||Et),vertexNormals:!!w.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!w.attributes.uv&&(Pe||ae),fog:!!k,useFog:l.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||w.attributes.normal===void 0&&Ge===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:G.filter(ge=>ge.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:l.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:ie,decodeVideoTexture:Pe&&l.map.isVideoTexture===!0&&lt.getTransfer(l.map.colorSpace)===ot,decodeVideoTextureEmissive:ze&&l.emissiveMap.isVideoTexture===!0&&lt.getTransfer(l.emissiveMap.colorSpace)===ot,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===Xt,flipSided:l.side===It,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:Ve&&l.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&l.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return He.vertexUv1s=u.has(1),He.vertexUv2s=u.has(2),He.vertexUv3s=u.has(3),u.clear(),He}function y(l){const S=[];if(l.shaderID?S.push(l.shaderID):(S.push(l.customVertexShaderID),S.push(l.customFragmentShaderID)),l.defines!==void 0)for(const B in l.defines)S.push(B),S.push(l.defines[B]);return l.isRawShaderMaterial===!1&&(p(S,l),d(S,l),S.push(e.outputColorSpace)),S.push(l.customProgramCacheKey),S.join()}function p(l,S){l.push(S.precision),l.push(S.outputColorSpace),l.push(S.envMapMode),l.push(S.envMapPMREM),l.push(S.envMapMaxLod),l.push(S.envMapSize),l.push(S.mapUv),l.push(S.alphaMapUv),l.push(S.lightMapUv),l.push(S.aoMapUv),l.push(S.bumpMapUv),l.push(S.normalMapUv),l.push(S.displacementMapUv),l.push(S.emissiveMapUv),l.push(S.metalnessMapUv),l.push(S.roughnessMapUv),l.push(S.anisotropyMapUv),l.push(S.clearcoatMapUv),l.push(S.clearcoatNormalMapUv),l.push(S.clearcoatRoughnessMapUv),l.push(S.diffuseRoughnessMapUv),l.push(S.iridescenceMapUv),l.push(S.iridescenceThicknessMapUv),l.push(S.sheenColorMapUv),l.push(S.sheenRoughnessMapUv),l.push(S.specularMapUv),l.push(S.specularColorMapUv),l.push(S.specularIntensityMapUv),l.push(S.transmissionMapUv),l.push(S.thicknessMapUv),l.push(S.combine),l.push(S.fogExp2),l.push(S.sizeAttenuation),l.push(S.morphTargetsCount),l.push(S.numSunLights),l.push(S.numDirLights),l.push(S.numPointLights),l.push(S.numSpotLights),l.push(S.numSpotLightMaps),l.push(S.numHemiLights),l.push(S.numRectAreaLights),l.push(S.numSunLightShadows),l.push(S.numDirLightShadows),l.push(S.numPointLightShadows),l.push(S.numSpotLightShadows),l.push(S.numSpotLightShadowsWithMaps),l.push(S.numLightProbes),l.push(S.numLightProbeGrids),l.push(S.shadowMapType),l.push(S.toneMapping),l.push(S.numClippingPlanes),l.push(S.numClipIntersection),l.push(S.depthPacking)}function d(l,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),l.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),l.push(o.mask)}function T(l){const S=m[l.type];let B;if(S){const D=Wt[S];B=Ss.clone(D.uniforms)}else B=l.uniforms;return B}function C(l,S){let B=g.get(S);return B!==void 0?++B.usedTimes:(B=new Od(e,S,l,r),f.push(B),g.set(S,B)),B}function x(l){if(--l.usedTimes===0){const S=f.indexOf(l);f[S]=f[f.length-1],f.pop(),g.delete(l.cacheKey),l.destroy()}}function R(l){s.remove(l)}function A(){s.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:T,acquireProgram:C,releaseProgram:x,releaseShaderCache:R,programs:f,dispose:A}}function kd(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function r(o,s,u){e.get(o)[s]=u}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function Wd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function oa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function sa(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function s(m,_,M,y,p,d){let T=e[n];return T===void 0?(T={id:m.id,object:m,geometry:_,material:M,materialVariant:o(m),groupOrder:y,renderOrder:m.renderOrder,z:p,group:d},e[n]=T):(T.id=m.id,T.object=m,T.geometry=_,T.material=M,T.materialVariant=o(m),T.groupOrder=y,T.renderOrder=m.renderOrder,T.z=p,T.group=d),n++,T}function u(m,_,M,y,p,d,T){T.reversedDepth===!0&&(p=-p);const C=s(m,_,M,y,p,d);M.transmission>0?i.push(C):M.transparent===!0?r.push(C):t.push(C)}function f(m,_,M,y,p,d){const T=s(m,_,M,y,p,d);M.transmission>0?i.unshift(T):M.transparent===!0?r.unshift(T):t.unshift(T)}function g(m,_){t.length>1&&t.sort(m||Wd),i.length>1&&i.sort(_||oa),r.length>1&&r.sort(_||oa)}function v(){for(let m=n,_=e.length;m<_;m++){const M=e[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:u,unshift:f,finish:v,sort:g}}function zd(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new sa,e.set(i,[o])):r>=a.length?(o=new sa,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Xd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new de,color:new Ye};break;case"SpotLight":t={position:new de,direction:new de,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new de,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new de,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new de,halfWidth:new de,halfHeight:new de};break}return e[n.id]=t,t}}}function Kd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Yd=0;function qd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function jd(e){const n=new Xd,t=Kd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new de);const r=new de,a=new Gt,o=new Gt;function s(f){let g=0,v=0,m=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let _=0,M=0,y=0,p=0,d=0,T=0,C=0,x=0,R=0,A=0,l=0,S=0,B=0,D=0;f.sort(qd);for(let G=0,k=f.length;G<k;G++){const w=f[G],j=w.color,$=w.intensity,U=w.distance;let Q=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Rn?Q=w.shadow.map.texture:Q=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)g+=j.r*$,v+=j.g*$,m+=j.b*$;else if(w.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(w.sh.coefficients[W],$);D++}else if(w.isSunLight){const W=n.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const ee=w.shadow,ne=t.get(w);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[M]=ne,i.sunShadowMap[M]=Q;const Se=ee.getViewportCount();for(let ye=0;ye<Se;ye++)i.sunShadowMatrix[y+ye]=ee.getMatrix(ye),i.sunShadowCascade[y+ye]=ee._cascadeData[ye];y+=Se,M++}i.sun[_]=W,_++}else if(w.isDirectionalLight){const W=n.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const ee=w.shadow,ne=t.get(w);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=w.shadow.matrix,R++}i.directional[p]=W,p++}else if(w.isSpotLight){const W=n.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(j).multiplyScalar($),W.distance=U,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,i.spot[T]=W;const ee=w.shadow;if(w.map&&(i.spotLightMap[S]=w.map,S++,ee.updateMatrices(w),w.castShadow&&B++),i.spotLightMatrix[T]=ee.matrix,w.castShadow){const ne=t.get(w);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,i.spotShadow[T]=ne,i.spotShadowMap[T]=Q,l++}T++}else if(w.isRectAreaLight){const W=n.get(w);W.color.copy(j).multiplyScalar($),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),i.rectArea[C]=W,C++}else if(w.isPointLight){const W=n.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){const ee=w.shadow,ne=t.get(w);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,ne.shadowCameraNear=ee.camera.near,ne.shadowCameraFar=ee.camera.far,i.pointShadow[d]=ne,i.pointShadowMap[d]=Q,i.pointShadowMatrix[d]=w.shadow.matrix,A++}i.point[d]=W,d++}else if(w.isHemisphereLight){const W=n.get(w);W.skyColor.copy(w.color).multiplyScalar($),W.groundColor.copy(w.groundColor).multiplyScalar($),i.hemi[x]=W,x++}}C>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=v,i.ambient[2]=m;const N=i.hash;(N.sunLength!==_||N.directionalLength!==p||N.pointLength!==d||N.spotLength!==T||N.rectAreaLength!==C||N.hemiLength!==x||N.numSunShadows!==M||N.numDirectionalShadows!==R||N.numPointShadows!==A||N.numSpotShadows!==l||N.numSpotMaps!==S||N.numLightProbes!==D)&&(i.sun.length=_,i.directional.length=p,i.spot.length=T,i.rectArea.length=C,i.point.length=d,i.hemi.length=x,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=l,i.spotShadowMap.length=l,i.spotLightMatrix.length=l+S-B,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=D,N.sunLength=_,N.directionalLength=p,N.pointLength=d,N.spotLength=T,N.rectAreaLength=C,N.hemiLength=x,N.numSunShadows=M,N.numDirectionalShadows=R,N.numPointShadows=A,N.numSpotShadows=l,N.numSpotMaps=S,N.numLightProbes=D,i.version=Yd++)}function u(f,g){let v=0,m=0,_=0,M=0,y=0,p=0;const d=g.matrixWorldInverse;for(let T=0,C=f.length;T<C;T++){const x=f[T];if(x.isSunLight){const R=i.sun[v];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(d),v++}else if(x.isDirectionalLight){const R=i.directional[m];R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),m++}else if(x.isSpotLight){const R=i.spot[M];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),M++}else if(x.isRectAreaLight){const R=i.rectArea[y];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(d),o.identity(),a.copy(x.matrixWorld),a.premultiply(d),o.extractRotation(a),R.halfWidth.set(x.width*.5,0,0),R.halfHeight.set(0,x.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){const R=i.point[_];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(d),_++}else if(x.isHemisphereLight){const R=i.hemi[p];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(d),p++}}}return{setup:s,setupView:u,state:i}}function la(e){const n=new jd(e),t=[],i=[],r=[];function a(v){g.camera=v,t.length=0,i.length=0,r.length=0}function o(v){v.isLightProbeGrid?r.push(v):t.push(v)}function s(v){i.push(v)}function u(){n.setup(t),r.sort((v,m)=>v.priority-m.priority||v.id-m.id)}function f(v){n.setupView(t,v)}const g={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:g,setupLights:u,setupLightsView:f,pushLight:o,pushShadow:s}}function Zd(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let s;return o===void 0?(s=new la(e),n.set(r,[s])):a>=o.length?(s=new la(e),o.push(s)):s=o[a],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const $d=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qd=`uniform sampler2D shadow_pass;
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
}`,Jd=[new de(1,0,0),new de(-1,0,0),new de(0,1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1)],eh=[new de(0,-1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1),new de(0,-1,0),new de(0,-1,0)],ca=new Gt,Ln=new de,Mi=new de;function th(e,n,t){let i=new Ta;const r=new Be,a=new Be,o=new Lt,s=new es,u=new ts,f={},g=t.maxTextureSize,v={[Tn]:It,[It]:Tn,[Xt]:Xt},m=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:$d,fragmentShader:Qd}),_=m.clone();_.defines.HORIZONTAL_PASS=1;const M=new mn;M.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new yt(M,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bn;let d=this.type;this.render=function(A,l,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===ns&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bn);const B=e.getRenderTarget(),D=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),G=e.state;G.setBlending(Sn),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const k=d!==this.type;k&&l.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(j=>j.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,j=A.length;w<j;w++){const $=A[w],U=$.shadow;if(U===void 0){nt("WebGLShadowMap:",$,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const Q=U.getFrameExtents();r.multiply(Q),a.copy(U.mapSize),(r.x>g||r.y>g)&&(r.x>g&&(a.x=Math.floor(g/Q.x),r.x=a.x*Q.x,U.mapSize.x=a.x),r.y>g&&(a.y=Math.floor(g/Q.y),r.y=a.y*Q.y,U.mapSize.y=a.y));const W=e.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===In){if($.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Kt(r.x,r.y,{format:Rn,type:$t,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),U.map.texture.name=$.name+".shadowMap",U.map.depthTexture=new Vn(r.x,r.y,tn),U.map.depthTexture.name=$.name+".shadowMapDepth",U.map.depthTexture.format=kn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=jt,U.map.depthTexture.magFilter=jt}else $.isPointLight?(U.map=new Hi(r.x),U.map.depthTexture=new Pa(r.x,pn)):(U.map=new Kt(r.x,r.y),U.map.depthTexture=new Vn(r.x,r.y,pn)),U.map.depthTexture.name=$.name+".shadowMap",U.map.depthTexture.format=kn,this.type===Bn?(U.map.depthTexture.compareFunction=W?ba:Ca,U.map.depthTexture.minFilter=Dt,U.map.depthTexture.magFilter=Dt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=jt,U.map.depthTexture.magFilter=jt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const ee=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();$.isPointLight!==!0&&U.updateMatrices($,S);const ne=U.camera.layers.mask&4294967294?U.camera.layers:S.layers;for(let Se=0;Se<ee;Se++){const ye=U.getCamera(Se);if($.isPointLight){const Y=U.camera,oe=U.matrix,Me=$.distance||Y.far;Me!==Y.far&&(Y.far=Me,Y.updateProjectionMatrix()),Ln.setFromMatrixPosition($.matrixWorld),Y.position.copy(Ln),Mi.copy(Y.position),Mi.add(Jd[Se]),Y.up.copy(eh[Se]),Y.lookAt(Mi),Y.updateMatrixWorld(),oe.makeTranslation(-Ln.x,-Ln.y,-Ln.z),ca.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ca,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)e.setRenderTarget(U.map,Se),e.clear();else{Se===0&&(e.setRenderTarget(U.map),e.clear());const Y=U.getViewport(Se);o.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),G.viewport(o)}i=U.getFrustum(Se),x(l,S,ye,$,ne,this.type)}U.isPointLightShadow!==!0&&this.type===In&&T(U,S),U.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(B,D,N)};function T(A,l){const S=n.update(y);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,_.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),A.mapPass===null?A.mapPass=new Kt(r.x,r.y,{format:Rn,type:$t}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),m.uniforms.shadow_pass.value=A.map.depthTexture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(l,null,S,m,y,null),_.uniforms.shadow_pass.value=A.mapPass.texture,_.uniforms.resolution.value.set(A.map.width,A.map.height),_.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(l,null,S,_,y,null)}function C(A,l,S,B){let D=null;const N=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)D=N;else if(D=S.isPointLight===!0?u:s,e.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){const G=D.uuid,k=l.uuid;let w=f[G];w===void 0&&(w={},f[G]=w);let j=w[k];j===void 0&&(j=D.clone(),w[k]=j,l.addEventListener("dispose",R)),D=j}if(D.visible=l.visible,D.wireframe=l.wireframe,B===In?D.side=l.shadowSide!==null?l.shadowSide:l.side:D.side=l.shadowSide!==null?l.shadowSide:v[l.side],D.alphaMap=l.alphaMap,D.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,D.map=l.map,D.clipShadows=l.clipShadows,D.clippingPlanes=l.clippingPlanes,D.clipIntersection=l.clipIntersection,D.displacementMap=l.displacementMap,D.displacementScale=l.displacementScale,D.displacementBias=l.displacementBias,D.wireframeLinewidth=l.wireframeLinewidth,D.linewidth=l.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const G=e.properties.get(D);G.light=S}return D}function x(A,l,S,B,D,N){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===In)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const w=n.update(A),j=A.material;if(Array.isArray(j)){const $=w.groups;for(let U=0,Q=$.length;U<Q;U++){const W=$[U],ee=j[W.materialIndex];if(ee&&ee.visible){const ne=C(A,ee,B,N);A.onBeforeShadow(e,A,l,S,w,ne,W),e.renderBufferDirect(S,null,w,ne,A,W),A.onAfterShadow(e,A,l,S,w,ne,W)}}}else if(j.visible){const $=C(A,j,B,N);A.onBeforeShadow(e,A,l,S,w,$,null),e.renderBufferDirect(S,null,w,$,A,null),A.onAfterShadow(e,A,l,S,w,$,null)}}const k=A.children;for(let w=0,j=k.length;w<j;w++)x(k[w],l,S,B,D,N)}function R(A){A.target.removeEventListener("dispose",R);for(const S in f){const B=f[S],D=A.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function nh(e,n){function t(){let b=!1;const Z=new Lt;let K=null;const ue=new Lt(0,0,0,0);return{setMask:function(ae){K!==ae&&!b&&(e.colorMask(ae,ae,ae,ae),K=ae)},setLocked:function(ae){b=ae},setClear:function(ae,le,Le,Ve,ie){ie===!0&&(ae*=Ve,le*=Ve,Le*=Ve),Z.set(ae,le,Le,Ve),ue.equals(Z)===!1&&(e.clearColor(ae,le,Le,Ve),ue.copy(Z))},reset:function(){b=!1,K=null,ue.set(-1,0,0,0)}}}function i(){let b=!1,Z=!1,K=null,ue=null,ae=null;return{setReversed:function(le){if(Z!==le){const Le=n.get("EXT_clip_control");le?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Z=le;const Ve=ae;ae=null,this.setClear(Ve)}},getReversed:function(){return Z},setTest:function(le){le?_e(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(le){K!==le&&!b&&(e.depthMask(le),K=le)},setFunc:function(le){if(Z&&(le=Fs[le]),ue!==le){switch(le){case ms:e.depthFunc(e.NEVER);break;case ps:e.depthFunc(e.ALWAYS);break;case hs:e.depthFunc(e.LESS);break;case tr:e.depthFunc(e.LEQUAL);break;case ds:e.depthFunc(e.EQUAL);break;case us:e.depthFunc(e.GEQUAL);break;case fs:e.depthFunc(e.GREATER);break;case cs:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=le}},setLocked:function(le){b=le},setClear:function(le){ae!==le&&(ae=le,Z&&(le=1-le),e.clearDepth(le))},reset:function(){b=!1,K=null,ue=null,ae=null,Z=!1}}}function r(){let b=!1,Z=null,K=null,ue=null,ae=null,le=null,Le=null,Ve=null,ie=null;return{setTest:function(De){b||(De?_e(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(De){Z!==De&&!b&&(e.stencilMask(De),Z=De)},setFunc:function(De,He,ge){(K!==De||ue!==He||ae!==ge)&&(e.stencilFunc(De,He,ge),K=De,ue=He,ae=ge)},setOp:function(De,He,ge){(le!==De||Le!==He||Ve!==ge)&&(e.stencilOp(De,He,ge),le=De,Le=He,Ve=ge)},setLocked:function(De){b=De},setClear:function(De){ie!==De&&(e.clearStencil(De),ie=De)},reset:function(){b=!1,Z=null,K=null,ue=null,ae=null,le=null,Le=null,Ve=null,ie=null}}}const a=new t,o=new i,s=new r;let u={};const f=new WeakMap;let g={},v={},m={},_=new WeakMap,M=[],y=null,p=!1,d=null,T=null,C=null,x=null,R=null,A=null,l=null,S=new Ye(0,0,0),B=0,D=!1,N=null,G=null,k=null,w=null,j=null;const $=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Q=0;const W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=Q>=2);let ee=null,ne={};const Se=e.getParameter(e.SCISSOR_BOX),ye=e.getParameter(e.VIEWPORT),Y=new Lt().fromArray(Se),oe=new Lt().fromArray(ye);function Me(b,Z,K,ue){const ae=new Uint8Array(4),le=e.createTexture();e.bindTexture(b,le),e.texParameteri(b,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(b,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<K;Le++)b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY?e.texImage3D(Z,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,ae):e.texImage2D(Z+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ae);return le}const Ce={};Ce[e.TEXTURE_2D]=Me(e.TEXTURE_2D,e.TEXTURE_2D,1),Ce[e.TEXTURE_CUBE_MAP]=Me(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[e.TEXTURE_2D_ARRAY]=Me(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ce[e.TEXTURE_3D]=Me(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),_e(e.DEPTH_TEST),o.setFunc(tr),st(!1),Ge(nr),_e(e.CULL_FACE),Ze(Sn);function _e(b){g[b]!==!0&&(e.enable(b),g[b]=!0)}function Ie(b){g[b]!==!1&&(e.disable(b),g[b]=!1)}function rt(b,Z){return m[b]!==Z?(e.bindFramebuffer(b,Z),m[b]=Z,b===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=Z),b===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=Z),!0):!1}function Pe(b,Z){let K=M,ue=!1;if(b){K=_.get(Z),K===void 0&&(K=[],_.set(Z,K));const ae=b.textures;if(K.length!==ae.length||K[0]!==e.COLOR_ATTACHMENT0){for(let le=0,Le=ae.length;le<Le;le++)K[le]=e.COLOR_ATTACHMENT0+le;K.length=ae.length,ue=!0}}else K[0]!==e.BACK&&(K[0]=e.BACK,ue=!0);ue&&e.drawBuffers(K)}function Ne(b){return y!==b?(e.useProgram(b),y=b,!0):!1}const Oe={[Pn]:e.FUNC_ADD,[No]:e.FUNC_SUBTRACT,[Do]:e.FUNC_REVERSE_SUBTRACT};Oe[Bs]=e.MIN,Oe[Gs]=e.MAX;const Ue={[qo]:e.ZERO,[Yo]:e.ONE,[Ko]:e.SRC_COLOR,[Xo]:e.SRC_ALPHA,[zo]:e.SRC_ALPHA_SATURATE,[Wo]:e.DST_COLOR,[ko]:e.DST_ALPHA,[Vo]:e.ONE_MINUS_SRC_COLOR,[Ho]:e.ONE_MINUS_SRC_ALPHA,[Go]:e.ONE_MINUS_DST_COLOR,[Bo]:e.ONE_MINUS_DST_ALPHA,[Fo]:e.CONSTANT_COLOR,[Oo]:e.ONE_MINUS_CONSTANT_COLOR,[Uo]:e.CONSTANT_ALPHA,[Io]:e.ONE_MINUS_CONSTANT_ALPHA};function Ze(b,Z,K,ue,ae,le,Le,Ve,ie,De){if(b===Sn){p===!0&&(Ie(e.BLEND),p=!1);return}if(p===!1&&(_e(e.BLEND),p=!0),b!==vs){if(b!==d||De!==D){if((T!==Pn||R!==Pn)&&(e.blendEquation(e.FUNC_ADD),T=Pn,R=Pn),De)switch(b){case Qn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ar:e.blendFunc(e.ONE,e.ONE);break;case rr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ir:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ct("WebGLState: Invalid blending: ",b);break}else switch(b){case Qn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ar:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case rr:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ir:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",b);break}C=null,x=null,A=null,l=null,S.set(0,0,0),B=0,d=b,D=De}return}ae=ae||Z,le=le||K,Le=Le||ue,(Z!==T||ae!==R)&&(e.blendEquationSeparate(Oe[Z],Oe[ae]),T=Z,R=ae),(K!==C||ue!==x||le!==A||Le!==l)&&(e.blendFuncSeparate(Ue[K],Ue[ue],Ue[le],Ue[Le]),C=K,x=ue,A=le,l=Le),(Ve.equals(S)===!1||ie!==B)&&(e.blendColor(Ve.r,Ve.g,Ve.b,ie),S.copy(Ve),B=ie),d=b,D=!1}function $e(b,Z){b.side===Xt?Ie(e.CULL_FACE):_e(e.CULL_FACE);let K=b.side===It;Z&&(K=!K),st(K),b.blending===Qn&&b.transparent===!1?Ze(Sn):Ze(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),a.setMask(b.colorWrite);const ue=b.stencilWrite;s.setTest(ue),ue&&(s.setMask(b.stencilWriteMask),s.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),s.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),ze(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function st(b){N!==b&&(b?e.frontFace(e.CW):e.frontFace(e.CCW),N=b)}function Ge(b){b!==_s?(_e(e.CULL_FACE),b!==G&&(b===nr?e.cullFace(e.BACK):b===gs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),G=b}function Qe(b){b!==k&&(U&&e.lineWidth(b),k=b)}function ze(b,Z,K){b?(_e(e.POLYGON_OFFSET_FILL),(w!==Z||j!==K)&&(w=Z,j=K,o.getReversed()&&(Z=-Z,K=-K),e.polygonOffset(Z,K))):Ie(e.POLYGON_OFFSET_FILL)}function bt(b){b?_e(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function Ct(b){b===void 0&&(b=e.TEXTURE0+$-1),ee!==b&&(e.activeTexture(b),ee=b)}function Et(b,Z,K){K===void 0&&(ee===null?K=e.TEXTURE0+$-1:K=ee);let ue=ne[K];ue===void 0&&(ue={type:void 0,texture:void 0},ne[K]=ue),(ue.type!==b||ue.texture!==Z)&&(ee!==K&&(e.activeTexture(K),ee=K),e.bindTexture(b,Z||Ce[b]),ue.type=b,ue.texture=Z)}function L(){const b=ne[ee];b!==void 0&&b.type!==void 0&&(e.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function At(){try{e.compressedTexImage2D(...arguments)}catch(b){ct("WebGLState:",b)}}function he(){try{e.compressedTexImage3D(...arguments)}catch(b){ct("WebGLState:",b)}}function se(){try{e.texSubImage2D(...arguments)}catch(b){ct("WebGLState:",b)}}function V(){try{e.texSubImage3D(...arguments)}catch(b){ct("WebGLState:",b)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(b){ct("WebGLState:",b)}}function ce(){try{e.compressedTexSubImage3D(...arguments)}catch(b){ct("WebGLState:",b)}}function xe(){try{e.texStorage2D(...arguments)}catch(b){ct("WebGLState:",b)}}function E(){try{e.texStorage3D(...arguments)}catch(b){ct("WebGLState:",b)}}function c(){try{e.texImage2D(...arguments)}catch(b){ct("WebGLState:",b)}}function I(){try{e.texImage3D(...arguments)}catch(b){ct("WebGLState:",b)}}function J(b){return v[b]!==void 0?v[b]:e.getParameter(b)}function z(b,Z){v[b]!==Z&&(e.pixelStorei(b,Z),v[b]=Z)}function te(b){Y.equals(b)===!1&&(e.scissor(b.x,b.y,b.z,b.w),Y.copy(b))}function re(b){oe.equals(b)===!1&&(e.viewport(b.x,b.y,b.z,b.w),oe.copy(b))}function X(b,Z){let K=f.get(Z);K===void 0&&(K=new WeakMap,f.set(Z,K));let ue=K.get(b);ue===void 0&&(ue=e.getUniformBlockIndex(Z,b.name),e.uniformBlockBinding(Z,ue,ue),K.set(b,ue))}function q(b,Z,K){const ae=f.get(Z).get(b);u[ae]!==K&&(e.bindBufferBase(e.UNIFORM_BUFFER,ae,K),u[ae]=K)}function fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),g={},v={},ee=null,ne={},m={},u={},_=new WeakMap,M=[],y=null,p=!1,d=null,T=null,C=null,x=null,R=null,A=null,l=null,S=new Ye(0,0,0),B=0,D=!1,N=null,G=null,k=null,w=null,j=null,Y.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:_e,disable:Ie,bindFramebuffer:rt,drawBuffers:Pe,useProgram:Ne,setBlending:Ze,setMaterial:$e,setFlipSided:st,setCullFace:Ge,setLineWidth:Qe,setPolygonOffset:ze,setScissorTest:bt,activeTexture:Ct,bindTexture:Et,unbindTexture:L,compressedTexImage2D:At,compressedTexImage3D:he,texImage2D:c,texImage3D:I,pixelStorei:z,getParameter:J,updateUBOMapping:X,uniformBlockBinding:q,texStorage2D:xe,texStorage3D:E,texSubImage2D:se,texSubImage3D:V,compressedTexSubImage2D:Te,compressedTexSubImage3D:ce,scissor:te,viewport:re,reset:fe}}function ih(e,n,t,i,r,a,o){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Be,g=new WeakMap,v=new Set;let m;const _=new WeakMap,M=new Set,y=new FinalizationRegistry(E=>M.delete(E));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(E,c){return p?new OffscreenCanvas(E,c):Ds("canvas")}function T(E,c,I){let J=1;const z=xe(E);if((z.width>I||z.height>I)&&(J=I/Math.max(z.width,z.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const te=Math.floor(J*z.width),re=Math.floor(J*z.height);m===void 0&&(m=d(te,re));const X=c?d(te,re):m;return X.width=te,X.height=re,X.getContext("2d").drawImage(E,0,0,te,re),nt("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+te+"x"+re+")."),X}else return"data"in E&&nt("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),E;return E}function C(E){return E.generateMipmaps}function x(E){e.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(E,c,I,J,z,te=!1){if(E!==null){if(e[E]!==void 0)return e[E];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let re;J&&(re=n.get("EXT_texture_norm16"),re||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=c;if(c===e.RED&&(I===e.FLOAT&&(X=e.R32F),I===e.HALF_FLOAT&&(X=e.R16F),I===e.UNSIGNED_BYTE&&(X=e.R8),I===e.UNSIGNED_SHORT&&re&&(X=re.R16_EXT),I===e.SHORT&&re&&(X=re.R16_SNORM_EXT)),c===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.R8UI),I===e.UNSIGNED_SHORT&&(X=e.R16UI),I===e.UNSIGNED_INT&&(X=e.R32UI),I===e.BYTE&&(X=e.R8I),I===e.SHORT&&(X=e.R16I),I===e.INT&&(X=e.R32I)),c===e.RG&&(I===e.FLOAT&&(X=e.RG32F),I===e.HALF_FLOAT&&(X=e.RG16F),I===e.UNSIGNED_BYTE&&(X=e.RG8),I===e.UNSIGNED_SHORT&&re&&(X=re.RG16_EXT),I===e.SHORT&&re&&(X=re.RG16_SNORM_EXT)),c===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RG8UI),I===e.UNSIGNED_SHORT&&(X=e.RG16UI),I===e.UNSIGNED_INT&&(X=e.RG32UI),I===e.BYTE&&(X=e.RG8I),I===e.SHORT&&(X=e.RG16I),I===e.INT&&(X=e.RG32I)),c===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGB8UI),I===e.UNSIGNED_SHORT&&(X=e.RGB16UI),I===e.UNSIGNED_INT&&(X=e.RGB32UI),I===e.BYTE&&(X=e.RGB8I),I===e.SHORT&&(X=e.RGB16I),I===e.INT&&(X=e.RGB32I)),c===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),I===e.UNSIGNED_INT&&(X=e.RGBA32UI),I===e.BYTE&&(X=e.RGBA8I),I===e.SHORT&&(X=e.RGBA16I),I===e.INT&&(X=e.RGBA32I)),c===e.RGB&&(I===e.UNSIGNED_SHORT&&re&&(X=re.RGB16_EXT),I===e.SHORT&&re&&(X=re.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),c===e.RGBA){const q=te?Wa:lt.getTransfer(z);I===e.FLOAT&&(X=e.RGBA32F),I===e.HALF_FLOAT&&(X=e.RGBA16F),I===e.UNSIGNED_BYTE&&(X=q===ot?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&re&&(X=re.RGBA16_EXT),I===e.SHORT&&re&&(X=re.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&n.get("EXT_color_buffer_float"),X}function l(E,c){let I;return E?c===null||c===pn||c===bn?I=e.DEPTH24_STENCIL8:c===tn?I=e.DEPTH32F_STENCIL8:c===ri&&(I=e.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===pn||c===bn?I=e.DEPTH_COMPONENT24:c===tn?I=e.DEPTH_COMPONENT32F:c===ri&&(I=e.DEPTH_COMPONENT16),I}function S(E,c){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==jt&&E.minFilter!==Dt?Math.log2(Math.max(c.width,c.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?c.mipmaps.length:1}function B(E){const c=new WeakRef(E);i.get(E).__ref=c,M.add(c),y.register(E,c,c)}function D(E){const c=i.get(E).__ref;c!==void 0&&(M.delete(c),y.unregister(c))}function N(E){k(E.target)}function G(E){w(E.target)}function k(E){E.removeEventListener("dispose",N),D(E),$(E),E.isVideoTexture&&g.delete(E),E.isHTMLTexture&&v.delete(E)}function w(E){E.removeEventListener("dispose",G),D(E),Q(E)}function j(){for(const E of M){const c=E.deref();c!==void 0&&(c.isRenderTarget===!0?w(c):k(c))}M.clear(),v.clear()}function $(E){const c=i.get(E);if(c.__webglInit===void 0)return;const I=E.source,J=_.get(I);if(J){const z=J[c.__cacheKey];z.usedTimes--,z.usedTimes===0&&U(E),Object.keys(J).length===0&&_.delete(I)}i.remove(E)}function U(E){const c=i.get(E);e.deleteTexture(c.__webglTexture);const I=E.source,J=_.get(I);delete J[c.__cacheKey],o.memory.textures--}function Q(E){const c=i.get(E);c.__depthDisposeCallback&&c.__depthDisposeCallback();const I=E.depthTexture;if(I&&I.renderTarget===E&&k(I),E.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(c.__webglFramebuffer[z]))for(let te=0;te<c.__webglFramebuffer[z].length;te++)e.deleteFramebuffer(c.__webglFramebuffer[z][te]);else e.deleteFramebuffer(c.__webglFramebuffer[z]);c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer[z])}else{if(Array.isArray(c.__webglFramebuffer))for(let z=0;z<c.__webglFramebuffer.length;z++)e.deleteFramebuffer(c.__webglFramebuffer[z]);else e.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&e.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let z=0;z<c.__webglColorRenderbuffer.length;z++)c.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(c.__webglColorRenderbuffer[z]);c.__webglDepthRenderbuffer&&e.deleteRenderbuffer(c.__webglDepthRenderbuffer)}const J=E.textures;for(let z=0,te=J.length;z<te;z++){const re=i.get(J[z]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(J[z])}i.remove(E)}let W=0;function ee(){W=0}function ne(){return W}function Se(E){W=E}function ye(){const E=W;return E>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,E}function Y(E){const c=[];return c.push(E.wrapS),c.push(E.wrapT),c.push(E.wrapR||0),c.push(E.magFilter),c.push(E.minFilter),c.push(E.anisotropy),c.push(E.internalFormat),c.push(E.format),c.push(E.type),c.push(E.generateMipmaps),c.push(E.mipmapsAutoUpdate),c.push(E.premultiplyAlpha),c.push(E.flipY),c.push(E.unpackAlignment),c.push(E.colorSpace),c.join()}function oe(E,c){const I=i.get(E);if(E.isVideoTexture&&Te(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&I.__version!==E.version){const J=E.image;if(J===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(I,E,c);return}}else E.isExternalTexture&&(I.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+c)}function Me(E,c){const I=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){$e(I,E,c);return}else E.isExternalTexture&&(I.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+c)}function Ce(E,c){const I=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){$e(I,E,c);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+c)}function _e(E,c){const I=i.get(E);if(E.version>0&&I.__version!==E.version){st(I,E,c);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+c)}const Ie={[ii]:e.REPEAT,[ni]:e.CLAMP_TO_EDGE,[Aa]:e.MIRRORED_REPEAT},rt={[jt]:e.NEAREST,[Ra]:e.NEAREST_MIPMAP_NEAREST,[Nn]:e.NEAREST_MIPMAP_LINEAR,[Dt]:e.LINEAR,[$n]:e.LINEAR_MIPMAP_NEAREST,[qt]:e.LINEAR_MIPMAP_LINEAR},Pe={[Jo]:e.NEVER,[wa]:e.ALWAYS,[Qo]:e.LESS,[Ca]:e.LEQUAL,[$o]:e.EQUAL,[ba]:e.GEQUAL,[Zo]:e.GREATER,[jo]:e.NOTEQUAL};function Ne(E,c){if(c.type===tn&&n.has("OES_texture_float_linear")===!1&&(c.magFilter===Dt||c.magFilter===$n||c.magFilter===Nn||c.magFilter===qt||c.minFilter===Dt||c.minFilter===$n||c.minFilter===Nn||c.minFilter===qt)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,Ie[c.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Ie[c.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,Ie[c.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,rt[c.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,rt[c.minFilter]),c.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Pe[c.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===jt||c.minFilter!==Nn&&c.minFilter!==qt||c.type===tn&&n.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||i.get(c).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(E,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,r.getMaxAnisotropy())),i.get(c).__currentAnisotropy=c.anisotropy}}}function Oe(E,c){let I=!1;E.__webglInit===void 0&&(E.__webglInit=!0,c.addEventListener("dispose",N),B(c));const J=c.source;let z=_.get(J);z===void 0&&(z={},_.set(J,z));const te=Y(c);if(te!==E.__cacheKey){z[te]===void 0&&(z[te]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),z[te].usedTimes++;const re=z[E.__cacheKey];re!==void 0&&(z[E.__cacheKey].usedTimes--,re.usedTimes===0&&U(c)),E.__cacheKey=te,E.__webglTexture=z[te].texture}return I}function Ue(E,c,I){return Math.floor(Math.floor(E/I)/c)}function Ze(E,c,I,J){const te=E.updateRanges;if(te.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,c.width,c.height,I,J,c.data);else{te.sort((b,Z)=>b.start-Z.start);let re=0;for(let b=1;b<te.length;b++){const Z=te[re],K=te[b],ue=Z.start+Z.count,ae=Ue(K.start,c.width,4),le=Ue(Z.start,c.width,4);K.start<=ue+1&&ae===le&&Ue(K.start+K.count-1,c.width,4)===ae?Z.count=Math.max(Z.count,K.start+K.count-Z.start):(++re,te[re]=K)}te.length=re+1;const X=t.getParameter(e.UNPACK_ROW_LENGTH),q=t.getParameter(e.UNPACK_SKIP_PIXELS),fe=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,c.width);for(let b=0,Z=te.length;b<Z;b++){const K=te[b],ue=Math.floor(K.start/4),ae=Math.ceil(K.count/4),le=ue%c.width,Le=Math.floor(ue/c.width),Ve=ae,ie=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(e.TEXTURE_2D,0,le,Le,Ve,ie,I,J,c.data)}E.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,X),t.pixelStorei(e.UNPACK_SKIP_PIXELS,q),t.pixelStorei(e.UNPACK_SKIP_ROWS,fe)}}function $e(E,c,I){let J=e.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(J=e.TEXTURE_2D_ARRAY),c.isData3DTexture&&(J=e.TEXTURE_3D);const z=Oe(E,c),te=c.source;t.bindTexture(J,E.__webglTexture,e.TEXTURE0+I);const re=i.get(te);if(te.version!==re.__version||z===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&c.image instanceof ImageBitmap)===!1){const ie=lt.getPrimaries(lt.workingColorSpace),De=c.colorSpace===_n?null:lt.getPrimaries(c.colorSpace),He=c.colorSpace===_n||ie===De?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment);let q=T(c.image,!1,r.maxTextureSize);q=ce(c,q);const fe=a.convert(c.format,c.colorSpace),b=a.convert(c.type);let Z=A(c.internalFormat,fe,b,c.normalized,c.colorSpace,c.isVideoTexture);Ne(J,c);let K;const ue=c.mipmaps,ae=c.isVideoTexture!==!0,le=re.__version===void 0||z===!0,Le=te.dataReady,Ve=S(c,q);if(c.isDepthTexture)Z=l(c.format===un,c.type),le&&(ae?t.texStorage2D(e.TEXTURE_2D,1,Z,q.width,q.height):t.texImage2D(e.TEXTURE_2D,0,Z,q.width,q.height,0,fe,b,null));else if(c.isDataTexture)if(ue.length>0){ae&&le&&t.texStorage2D(e.TEXTURE_2D,Ve,Z,ue[0].width,ue[0].height);for(let ie=0,De=ue.length;ie<De;ie++)K=ue[ie],ae?Le&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,K.width,K.height,fe,b,K.data):t.texImage2D(e.TEXTURE_2D,ie,Z,K.width,K.height,0,fe,b,K.data);c.generateMipmaps=!1}else ae?(le&&t.texStorage2D(e.TEXTURE_2D,Ve,Z,q.width,q.height),Le&&Ze(c,q,fe,b)):t.texImage2D(e.TEXTURE_2D,0,Z,q.width,q.height,0,fe,b,q.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){ae&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,Z,ue[0].width,ue[0].height,q.depth);for(let ie=0,De=ue.length;ie<De;ie++)if(K=ue[ie],c.format!==nn)if(fe!==null)if(ae){if(Le)if(c.layerUpdates.size>0){const He=Fr(K.width,K.height,c.format,c.type);for(const ge of c.layerUpdates){const tt=K.data.subarray(ge*He/K.data.BYTES_PER_ELEMENT,(ge+1)*He/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,ge,K.width,K.height,1,fe,tt)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,K.width,K.height,q.depth,fe,K.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,Z,K.width,K.height,q.depth,0,K.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Le&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,K.width,K.height,q.depth,fe,b,K.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ie,Z,K.width,K.height,q.depth,0,fe,b,K.data);c.layerUpdates.size>0&&c.clearLayerUpdates()}else{ae&&le&&t.texStorage2D(e.TEXTURE_2D,Ve,Z,ue[0].width,ue[0].height);for(let ie=0,De=ue.length;ie<De;ie++)K=ue[ie],c.format!==nn?fe!==null?ae?Le&&t.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,K.width,K.height,fe,K.data):t.compressedTexImage2D(e.TEXTURE_2D,ie,Z,K.width,K.height,0,K.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Le&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,K.width,K.height,fe,b,K.data):t.texImage2D(e.TEXTURE_2D,ie,Z,K.width,K.height,0,fe,b,K.data)}else if(c.isDataArrayTexture)if(ae){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,Z,q.width,q.height,q.depth),Le)if(c.layerUpdates.size>0){const ie=Fr(q.width,q.height,c.format,c.type);for(const De of c.layerUpdates){const He=q.data.subarray(De*ie/q.data.BYTES_PER_ELEMENT,(De+1)*ie/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,De,q.width,q.height,1,fe,b,He)}c.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,fe,b,q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Z,q.width,q.height,q.depth,0,fe,b,q.data);else if(c.isData3DTexture)ae?(le&&t.texStorage3D(e.TEXTURE_3D,Ve,Z,q.width,q.height,q.depth),Le&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,fe,b,q.data)):t.texImage3D(e.TEXTURE_3D,0,Z,q.width,q.height,q.depth,0,fe,b,q.data);else if(c.isFramebufferTexture){if(le)if(ae)t.texStorage2D(e.TEXTURE_2D,Ve,Z,q.width,q.height);else{let ie=q.width,De=q.height;for(let He=0;He<Ve;He++)t.texImage2D(e.TEXTURE_2D,He,Z,ie,De,0,fe,b,null),ie>>=1,De>>=1}}else if(c.isHTMLTexture){if("texElementImage2D"in e){const ie=e.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),q.parentNode!==ie){ie.appendChild(q),v.add(c),ie.onpaint=De=>{const He=De.changedElements;for(const ge of v)He.includes(ge.image)&&(ge.needsUpdate=!0)},ie.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,q);else{const He=e.RGBA,ge=e.RGBA,tt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,He,ge,tt,q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&le){const ie=xe(ue[0]);t.texStorage2D(e.TEXTURE_2D,Ve,Z,ie.width,ie.height)}for(let ie=0,De=ue.length;ie<De;ie++)K=ue[ie],ae?Le&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,fe,b,K):t.texImage2D(e.TEXTURE_2D,ie,Z,fe,b,K);c.generateMipmaps=!1}else if(ae){if(le){const ie=xe(q);t.texStorage2D(e.TEXTURE_2D,Ve,Z,ie.width,ie.height)}Le&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,b,q)}else t.texImage2D(e.TEXTURE_2D,0,Z,fe,b,q);C(c)&&c.mipmapsAutoUpdate===!0&&x(J),re.__version=te.version,c.onUpdate&&c.onUpdate(c)}E.__version=c.version}function st(E,c,I){if(c.image.length!==6)return;const J=Oe(E,c),z=c.source;t.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+I);const te=i.get(z);if(z.version!==te.__version||J===!0){t.activeTexture(e.TEXTURE0+I);const re=lt.getPrimaries(lt.workingColorSpace),X=c.colorSpace===_n?null:lt.getPrimaries(c.colorSpace),q=c.colorSpace===_n||re===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const fe=c.isCompressedTexture||c.image[0].isCompressedTexture,b=c.image[0]&&c.image[0].isDataTexture,Z=[];for(let ge=0;ge<6;ge++)!fe&&!b?Z[ge]=T(c.image[ge],!0,r.maxCubemapSize):Z[ge]=b?c.image[ge].image:c.image[ge],Z[ge]=ce(c,Z[ge]);const K=Z[0],ue=a.convert(c.format,c.colorSpace),ae=a.convert(c.type);let le=A(c.internalFormat,ue,ae,c.normalized,c.colorSpace);const Le=c.isVideoTexture!==!0,Ve=te.__version===void 0||J===!0,ie=z.dataReady;let De=S(c,K);Ne(e.TEXTURE_CUBE_MAP,c);let He;if(c.isDepthTexture){if(le=l(c.format===un,c.type),Ve)if(Le)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,K.width,K.height);else for(let ge=0;ge<6;ge++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,K.width,K.height,0,ue,ae,null)}else if(fe){Le&&Ve&&t.texStorage2D(e.TEXTURE_CUBE_MAP,De,le,K.width,K.height);for(let ge=0;ge<6;ge++){He=Z[ge].mipmaps;for(let tt=0;tt<He.length;tt++){const _t=He[tt];c.format!==nn?ue!==null?Le?ie&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,0,0,_t.width,_t.height,ue,_t.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,le,_t.width,_t.height,0,_t.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,0,0,_t.width,_t.height,ue,ae,_t.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,le,_t.width,_t.height,0,ue,ae,_t.data)}}}else{if(He=c.mipmaps,Le&&Ve){He.length>0&&De++;const ge=xe(Z[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,De,le,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(b){Le?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Z[ge].width,Z[ge].height,ue,ae,Z[ge].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,Z[ge].width,Z[ge].height,0,ue,ae,Z[ge].data);for(let tt=0;tt<He.length;tt++){const Qt=He[tt].image[ge].image;Le?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,0,0,Qt.width,Qt.height,ue,ae,Qt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,le,Qt.width,Qt.height,0,ue,ae,Qt.data)}}else{Le?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ue,ae,Z[ge]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,ue,ae,Z[ge]);for(let tt=0;tt<He.length;tt++){const _t=He[tt];Le?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,0,0,ue,ae,_t.image[ge]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,le,ue,ae,_t.image[ge])}}}C(c)&&c.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),te.__version=z.version,c.onUpdate&&c.onUpdate(c)}E.__version=c.version}function Ge(E,c,I,J,z,te){const re=a.convert(I.format,I.colorSpace),X=a.convert(I.type),q=A(I.internalFormat,re,X,I.normalized,I.colorSpace),fe=i.get(c),b=i.get(I);if(b.__renderTarget=c,!fe.__hasExternalTextures){const Z=Math.max(1,c.width>>te),K=Math.max(1,c.height>>te);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,te,q,Z,K,c.depth,0,re,X,null):t.texImage2D(z,te,q,Z,K,0,re,X,null)}t.bindFramebuffer(e.FRAMEBUFFER,E),V(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,z,b.__webglTexture,0,se(c)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,J,z,b.__webglTexture,te),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Qe(E,c,I){if(e.bindRenderbuffer(e.RENDERBUFFER,E),c.depthBuffer){const J=c.depthTexture,z=J&&J.isDepthTexture?J.type:null,te=l(c.stencilBuffer,z),re=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;V(c)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(c),te,c.width,c.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(c),te,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,te,c.width,c.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,E)}else{const J=c.textures;for(let z=0;z<J.length;z++){const te=J[z],re=a.convert(te.format,te.colorSpace),X=a.convert(te.type),q=A(te.internalFormat,re,X,te.normalized,te.colorSpace);V(c)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(c),q,c.width,c.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(c),q,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,q,c.width,c.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ze(E,c,I){const J=c.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,E),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(c.depthTexture);z.__renderTarget=c;const te=J?c.depthTexture.image[0]:c.depthTexture.image;(!z.__webglTexture||te.width!==c.width||te.height!==c.height)&&(te.width=c.width,te.height=c.height,c.depthTexture.needsUpdate=!0),J?_e(c.depthTexture,0):oe(c.depthTexture,0);const re=z.__webglTexture,X=se(c),q=J?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,fe=c.depthTexture.format===un?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(c.depthTexture.format===kn)V(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,q,re,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,fe,q,re,0);else if(c.depthTexture.format===un)V(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,q,re,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,fe,q,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(E){const c=i.get(E),I=E.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==E.depthTexture){const J=E.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),J){const z=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,J.removeEventListener("dispose",z)};J.addEventListener("dispose",z),c.__depthDisposeCallback=z}c.__boundDepthTexture=J}if(E.depthTexture&&!c.__autoAllocateDepthBuffer)if(I)for(let J=0;J<6;J++)ze(c.__webglFramebuffer[J],E,J);else E.texture.mipmaps.length>0?ze(c.__webglFramebuffer[0],E,0):ze(c.__webglFramebuffer,E,0);else if(I){c.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[J]),c.__webglDepthbuffer[J]===void 0)c.__webglDepthbuffer[J]=e.createRenderbuffer(),Qe(c.__webglDepthbuffer[J],E,!1);else{const z=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=c.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,te)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=e.createRenderbuffer(),Qe(c.__webglDepthbuffer,E,!1);else{const z=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=c.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,te)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ct(E,c,I){const J=i.get(E);c!==void 0&&Ge(J.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&bt(E)}function Et(E){const c=E.texture,I=i.get(E),J=i.get(c);E.addEventListener("dispose",G),B(E);const z=E.textures,te=E.isWebGLCubeRenderTarget===!0,re=z.length>1;if(re||(J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture()),J.__version=c.version,o.memory.textures++),te){I.__webglFramebuffer=[];for(let X=0;X<6;X++)if(c.mipmaps.length>0){I.__webglFramebuffer[X]=[];for(let q=0;q<c.mipmaps.length;q++)I.__webglFramebuffer[X][q]=e.createFramebuffer()}else I.__webglFramebuffer[X]=e.createFramebuffer()}else{if(c.mipmaps.length>0){I.__webglFramebuffer=[];for(let X=0;X<c.mipmaps.length;X++)I.__webglFramebuffer[X]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(re)for(let X=0,q=z.length;X<q;X++){const fe=i.get(z[X]);fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture(),o.memory.textures++)}if(E.samples>0&&V(E)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let X=0;X<z.length;X++){const q=z[X];I.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[X]);const fe=a.convert(q.format,q.colorSpace),b=a.convert(q.type),Z=A(q.internalFormat,fe,b,q.normalized,q.colorSpace,E.isXRRenderTarget===!0),K=se(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,Z,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,I.__webglColorRenderbuffer[X])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),Qe(I.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){t.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),Ne(e.TEXTURE_CUBE_MAP,c);for(let X=0;X<6;X++)if(c.mipmaps.length>0)for(let q=0;q<c.mipmaps.length;q++)Ge(I.__webglFramebuffer[X][q],E,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,q);else Ge(I.__webglFramebuffer[X],E,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);C(c)?x(e.TEXTURE_CUBE_MAP):c.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}else if(re){for(let X=0,q=z.length;X<q;X++){const fe=z[X],b=i.get(fe);let Z=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Z,b.__webglTexture),Ne(Z,fe),Ge(I.__webglFramebuffer,E,fe,e.COLOR_ATTACHMENT0+X,Z,0),C(fe)&&x(Z)}t.unbindTexture()}else{let X=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(X=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(X,J.__webglTexture),Ne(X,c),c.mipmaps.length>0)for(let q=0;q<c.mipmaps.length;q++)Ge(I.__webglFramebuffer[q],E,c,e.COLOR_ATTACHMENT0,X,q);else Ge(I.__webglFramebuffer,E,c,e.COLOR_ATTACHMENT0,X,0);C(c)?x(X):c.mipmaps.length>0&&e.texParameteri(X,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&bt(E)}function L(E){const c=E.textures;for(let I=0,J=c.length;I<J;I++){const z=c[I];if(C(z)&&z.mipmapsAutoUpdate===!0){const te=R(E),re=i.get(z).__webglTexture;t.bindTexture(te,re),x(te),t.unbindTexture()}}}const At=[];function he(E){if(E.samples>0){if(V(E)===!1){const c=E.textures,I=E.width,J=E.height;let z=e.COLOR_BUFFER_BIT;const te=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(E),X=c.length>1;if(X)for(let fe=0;fe<c.length;fe++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let fe=0;fe<c.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[fe]);const b=i.get(c[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,b,0)}e.blitFramebuffer(0,0,I,J,0,0,I,J,z,e.NEAREST),u===!0&&(At.length=0,At.push(e.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&At.push(te),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let fe=0;fe<c.length;fe++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,re.__webglColorRenderbuffer[fe]);const b=i.get(c[fe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,b,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&u){const c=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[c])}}}function se(E){return Math.min(r.maxSamples,E.samples)}function V(E){const c=i.get(E);return E.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function Te(E){const c=o.render.frame;g.get(E)!==c&&(g.set(E,c),E.update())}function ce(E,c){const I=E.colorSpace,J=E.format,z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||I!==Ht&&I!==_n&&(lt.getTransfer(I)===ot?(J!==nn||z!==zt)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",I)),c}function xe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(f.width=E.naturalWidth||E.width,f.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(f.width=E.displayWidth,f.height=E.displayHeight):(f.width=E.width,f.height=E.height),f}this.allocateTextureUnit=ye,this.resetTextureUnits=ee,this.getTextureUnits=ne,this.setTextureUnits=Se,this.setTexture2D=oe,this.setTexture2DArray=Me,this.setTexture3D=Ce,this.setTextureCube=_e,this.rebindTextures=Ct,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=V,this.dispose=j}function rh(e,n){function t(i,r=_n){let a;const o=lt.getTransfer(r);if(i===zt)return e.UNSIGNED_BYTE;if(i===Ua)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Oa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ms)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===xs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ts)return e.BYTE;if(i===As)return e.SHORT;if(i===ri)return e.UNSIGNED_SHORT;if(i===Va)return e.INT;if(i===pn)return e.UNSIGNED_INT;if(i===tn)return e.FLOAT;if(i===$t)return e.HALF_FLOAT;if(i===Rs)return e.ALPHA;if(i===bs)return e.RGB;if(i===nn)return e.RGBA;if(i===kn)return e.DEPTH_COMPONENT;if(i===un)return e.DEPTH_STENCIL;if(i===Cs)return e.RED;if(i===Ia)return e.RED_INTEGER;if(i===Rn)return e.RG;if(i===Na)return e.RG_INTEGER;if(i===Da)return e.RGBA_INTEGER;if(i===hi||i===pi||i===mi||i===_i)if(o===ot)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===hi)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_i)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===hi)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pi)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mi)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_i)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sr||i===lr||i===cr||i===fr)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===sr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ur||i===dr||i===hr||i===pr||i===mr||i===Pi||i===_r)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ur||i===dr)return o===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===hr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===pr)return a.COMPRESSED_R11_EAC;if(i===mr)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Pi)return a.COMPRESSED_RG11_EAC;if(i===_r)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gr||i===vr||i===Sr||i===Er||i===Mr||i===xr||i===Tr||i===Ar||i===Rr||i===br||i===Cr||i===wr||i===Pr||i===Lr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===gr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Er)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ar)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===br)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lr)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yr||i===Dr||i===Nr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===yr)return o===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ir||i===Ur||i===Li||i===Or)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ir)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ur)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Li)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Or)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const ah=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oh=`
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

}`;class sh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ha(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new An({vertexShader:ah,fragmentShader:oh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Fa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lh extends rs{constructor(n,t){super();const i=this;let r=null,a=1,o=null,s="local-floor",u=1,f=null,g=null,v=null,m=null,_=null,M=null;const y=typeof XRWebGLBinding<"u",p=new sh,d={},T=t.getContextAttributes();let C=null,x=null;const R=[],A=[],l=new Be;let S=null,B=null;const D=new Gn;D.viewport=new Lt;const N=new Gn;N.viewport=new Lt;const G=[D,N],k=new as;let w=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=R[Y];return oe===void 0&&(oe=new di,R[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=R[Y];return oe===void 0&&(oe=new di,R[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=R[Y];return oe===void 0&&(oe=new di,R[Y]=oe),oe.getHandSpace()};function $(Y){const oe=A.indexOf(Y.inputSource);if(oe===-1)return;const Me=R[oe];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,f||o),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<R.length;Y++){const oe=A[Y];oe!==null&&(A[Y]=null,R[Y].disconnect(oe))}w=null,j=null,p.reset();for(const Y in d)delete d[Y];if(n.setRenderTarget(C),_=null,m=null,v=null,r=null,x=null,ye.stop(),i.isPresenting=!1,n.setPixelRatio(S),n.setSize(l.width,l.height,!1),B!==null){const Y=B.camera;Y.fov=B.fov,Y.zoom=B.zoom,Y.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){s=Y,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(Y){f=Y},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return v===null&&y&&(v=new XRWebGLBinding(r,t)),v},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(C=n.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",U),r.addEventListener("inputsourceschange",Q),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=n.getPixelRatio(),n.getSize(l),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ce=null,_e=null;T.depth&&(_e=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=T.stencil?un:kn,Ce=T.stencil?bn:pn);const Ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:a};v=this.getBinding(),m=v.createProjectionLayer(Ie),r.updateRenderState({layers:[m]}),n.setPixelRatio(1),n.setSize(m.textureWidth,m.textureHeight,!1),x=new Kt(m.textureWidth,m.textureHeight,{format:nn,type:zt,depthTexture:new Vn(m.textureWidth,m.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:T.stencil,colorSpace:n.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const Me={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),x=new Kt(_.framebufferWidth,_.framebufferHeight,{format:nn,type:zt,colorSpace:n.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(u),f=null,o=await r.requestReferenceSpace(s),ye.setContext(r),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(Y){for(let oe=0;oe<Y.removed.length;oe++){const Me=Y.removed[oe],Ce=A.indexOf(Me);Ce>=0&&(A[Ce]=null,R[Ce].disconnect(Me))}for(let oe=0;oe<Y.added.length;oe++){const Me=Y.added[oe];let Ce=A.indexOf(Me);if(Ce===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=A.length){A.push(Me),Ce=Ie;break}else if(A[Ie]===null){A[Ie]=Me,Ce=Ie;break}if(Ce===-1)break}const _e=R[Ce];_e&&_e.connect(Me)}}function W(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let oe=Y.near,Me=Y.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),k.near=N.near=D.near=oe,k.far=N.far=D.far=Me,(w!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),w=k.near,j=k.far),k.layers.mask=Y.layers.mask|6,D.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;const Ce=Y.parent,_e=k.cameras;W(k,Ce);for(let Ie=0;Ie<_e.length;Ie++)W(_e[Ie],Ce);k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&Y.isPerspectiveCamera&&(B={camera:Y,fov:Y.fov,zoom:Y.zoom}),ee(Y,k,Ce)};function ee(Y,oe,Me){Me===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=os*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(m===null&&_===null))return u},this.setFoveation=function(Y){u=Y,m!==null&&(m.fixedFoveation=Y),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(Y){return d[Y]};let ne=null;function Se(Y,oe){if(g=oe.getViewerPose(f||o),M=oe,g!==null){const Me=g.views;_!==null&&(n.setRenderTargetFramebuffer(x,_.framebuffer),n.setRenderTarget(x));let Ce=!1;Me.length!==k.cameras.length&&(k.cameras.length=0,Ce=!0);for(let Pe=0;Pe<Me.length;Pe++){const Ne=Me[Pe];let Oe=null;if(_!==null)Oe=_.getViewport(Ne);else{const Ze=v.getViewSubImage(m,Ne);Oe=Ze.viewport,Pe===0&&(n.setRenderTargetTextures(x,Ze.colorTexture,Ze.depthStencilTexture),n.setRenderTarget(x))}let Ue=G[Pe];Ue===void 0&&(Ue=new Gn,Ue.layers.enable(Pe),Ue.viewport=new Lt,G[Pe]=Ue),Ue.matrix.fromArray(Ne.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ne.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Pe===0&&(k.matrix.copy(Ue.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ce===!0&&k.cameras.push(Ue)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){v=i.getBinding();const Pe=v.getDepthInformation(Me[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,r.renderState)}if(_e&&_e.includes("camera-access")&&y){n.state.unbindTexture(),v=i.getBinding();for(let Pe=0;Pe<Me.length;Pe++){const Ne=Me[Pe].camera;if(Ne){let Oe=d[Ne];Oe||(Oe=new Ha,d[Ne]=Oe);const Ue=v.getCameraImage(Ne);Oe.sourceTexture=Ue}}}}for(let Me=0;Me<R.length;Me++){const Ce=A[Me],_e=R[Me];Ce!==null&&_e!==void 0&&_e.update(Ce,oe,f||o)}ne&&ne(Y,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),M=null}const ye=new oo;ye.setAnimationLoop(Se),this.setAnimationLoop=function(Y){ne=Y},this.dispose=function(){}}}const ch=new Gt,go=new qe;go.set(-1,0,0,0,1,0,0,0,1);function fh(e,n){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Ba(e)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,T,C,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(p,d):d.isMeshLambertMaterial?(a(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(p,d),v(p,d)):d.isMeshPhongMaterial?(a(p,d),g(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(p,d),m(p,d),d.isMeshPhysicalMaterial&&_(p,d,x)):d.isMeshMatcapMaterial?(a(p,d),M(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),y(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&s(p,d)):d.isPointsMaterial?u(p,d,T,C):d.isSpriteMaterial?f(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===It&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===It&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const T=n.get(d),C=T.envMap,x=T.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(ch.makeRotationFromEuler(x)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(go),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function s(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function u(p,d,T,C){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*T,p.scale.value=C*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function f(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function g(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function v(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function m(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function _(p,d,T){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===It&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function M(p,d){d.matcap&&(p.matcap.value=d.matcap)}function y(p,d){const T=n.get(d).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uh(e,n,t,i){let r={},a={};function o(T,C){const x=C.program;i.uniformBlockBinding(T,x,r[T.id])}function s(T,C){let x=r[T.id];x===void 0&&(M(T),x=u(T),r[T.id]=x,T.addEventListener("dispose",p));const R=C.program;i.updateUBOMapping(T,R);const A=n.render.frame;a[T.id]!==A&&(f(T),a[T.id]=A)}function u(T){const C=e.createBuffer(),x=T.__size,R=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,x,R),e.bindBuffer(e.UNIFORM_BUFFER,null),C}function f(T){const C=r[T.id],x=T.uniforms,R=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let A=0,l=x.length;A<l;A++){const S=x[A];if(Array.isArray(S))for(let B=0,D=S.length;B<D;B++)g(S[B],A,B,R);else g(S,A,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(T,C,x,R){if(m(T,C,x,R)===!0){const A=T.__offset,l=T.value;if(Array.isArray(l)){let S=0;for(let B=0;B<l.length;B++){const D=l[B],N=y(D,!0);v(D,T.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else v(l,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,T.__data)}}function v(T,C,x){typeof T=="number"||typeof T=="boolean"?C[x]=T:T.isMatrix3?(C[x]=T.elements[0],C[x+1]=T.elements[1],C[x+2]=T.elements[2],C[x+3]=0,C[x+4]=T.elements[3],C[x+5]=T.elements[4],C[x+6]=T.elements[5],C[x+7]=0,C[x+8]=T.elements[6],C[x+9]=T.elements[7],C[x+10]=T.elements[8],C[x+11]=0):ArrayBuffer.isView(T)?C.set(T.subarray(0,C.length-x),x):T.toArray(C,x)}function m(T,C,x,R){const A=T.value,l=C+"_"+x;if(Array.isArray(A)){R[l]===void 0&&(R[l]=[]);const S=R[l];let B=!1;for(let D=0;D<A.length;D++)_(A[D],S,D)===!0&&(B=!0);return B}return _(A,R,l)}function _(T,C,x){if(C[x]===void 0)return typeof T=="number"||typeof T=="boolean"?C[x]=T:ArrayBuffer.isView(T)?C[x]=T.slice():C[x]=T.clone(),!0;{const R=C[x];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return C[x]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(R.equals(T)===!1)return R.copy(T),!0}}return!1}function M(T){const C=T.uniforms;let x=0;const R=16;for(let l=0,S=C.length;l<S;l++){const B=Array.isArray(C[l])?C[l]:[C[l]];for(let D=0,N=B.length;D<N;D++){const G=B[D],k=Array.isArray(G.value)?G.value:[G.value],w=Array.isArray(C[l])||Array.isArray(G.value);let j=x;for(let U=0,Q=k.length;U<Q;U++){const W=k[U],ee=y(W,w),ne=x%R,Se=ne%ee.boundary,ye=ne+Se;x+=Se,ye!==0&&R-ye<ee.storage&&(x+=R-ye),U===0&&(j=x),x+=ee.storage}const $=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new $((x-j)/Float32Array.BYTES_PER_ELEMENT),G.__offset=j}}const A=x%R;return A>0&&(x+=R-A),T.__size=x,T.__cache={},this}function y(T,C){const x={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(x.boundary=4,x.storage=4):T.isVector2?(x.boundary=8,x.storage=8):T.isVector3||T.isColor?(x.boundary=16,x.storage=12):T.isVector4?(x.boundary=16,x.storage=16):T.isMatrix3?(x.boundary=16,x.storage=48):T.isMatrix4?(x.boundary=16,x.storage=64):T.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(x.boundary=16,x.storage=T.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",T),C===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(T){const C=T.target;C.removeEventListener("dispose",p),e.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function d(){for(const T in r)e.deleteBuffer(r[T]);r={},a={}}return{bind:o,update:s,dispose:d}}const dh=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vt=null;function hh(){return Vt===null&&(Vt=new ss(dh,16,16,Rn,$t),Vt.name="DFG_LUT",Vt.minFilter=Dt,Vt.magFilter=Dt,Vt.wrapS=ni,Vt.wrapT=ni,Vt.generateMipmaps=!1,Vt.needsUpdate=!0),Vt}class ph{constructor(n={}){const{canvas:t=wo(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:m=!1,outputBufferType:_=zt}=n;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=o;const y=_,p=new Set([Da,Na,Ia]),d=new Set([zt,pn,ri,bn,Ua,Oa]),T=new Uint32Array(4),C=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const l=[],S=[];let B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let N=!1,G=null,k=null,w=null,j=null;this._outputColorSpace=rn;let $=0,U=0,Q=null,W=-1,ee=null;const ne=new Lt,Se=new Lt;let ye=null;const Y=new Ye(0);let oe=0,Me=t.width,Ce=t.height,_e=1,Ie=null,rt=null;const Pe=new Lt(0,0,Me,Ce),Ne=new Lt(0,0,Me,Ce);let Oe=!1;const Ue=new Ta,Ze=new Lo;let $e=!1,st=!1;const Ge=new Gt,Qe=new de,ze=new Lt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Et(){return Q===null?_e:1}let L=i;function At(h,P){return t.getContext(h,P)}let he,se,V,Te,ce,xe,E,c,I,J,z,te,re,X,q,fe,b,Z,K,ue,ae,le,Le;try{const h={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Po}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",ge,!1),L===null){const P="webgl2";if(L=At(P,h),L===null)throw At(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(h){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ct("WebGLRenderer: "+h.message),h}function Ve(){he=new gu(L),he.init(),ae=new rh(L,he),se=new ou(L,he,n,ae),V=new nh(L,he),se.reversedDepthBuffer&&m&&V.buffers.depth.setReversed(!0),k=L.createFramebuffer(),w=L.createFramebuffer(),j=L.createFramebuffer(),Te=new Eu(L),ce=new kd,xe=new ih(L,he,V,ce,se,ae,Te),E=new _u(D),c=new Ml(L),le=new ru(L,c),I=new vu(L,c,Te,le),J=new xu(L,I,c,le,Te),Z=new Mu(L,se,xe),q=new su(ce),z=new Vd(D,E,he,se,le,q),te=new fh(D,ce),re=new zd,X=new Zd(he),b=new iu(D,E,V,J,M,u),fe=new th(D,J,se),Le=new uh(L,Te,se,V),K=new au(L,he,Te),ue=new Su(L,he,Te),Te.programs=z.programs,D.capabilities=se,D.extensions=he,D.properties=ce,D.renderLists=re,D.shadowMap=fe,D.state=V,D.info=Te}y!==zt&&(B=new Au(y,t.width,t.height,s,r,a));const ie=new lh(D,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const h=he.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=he.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(h){h!==void 0&&(_e=h,this.setSize(Me,Ce,!1))},this.getSize=function(h){return h.set(Me,Ce)},this.setSize=function(h,P,H=!0){if(ie.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=h,Ce=P,t.width=Math.floor(h*_e),t.height=Math.floor(P*_e),H===!0&&(t.style.width=h+"px",t.style.height=P+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,h,P)},this.getDrawingBufferSize=function(h){return h.set(Me*_e,Ce*_e).floor()},this.setDrawingBufferSize=function(h,P,H){Me=h,Ce=P,_e=H,t.width=Math.floor(h*H),t.height=Math.floor(P*H),this.setViewport(0,0,h,P)},this.setEffects=function(h){if(y===zt){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let P=0;P<h.length;P++)if(h[P].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(ne)},this.getViewport=function(h){return h.copy(Pe)},this.setViewport=function(h,P,H,O){h.isVector4?Pe.set(h.x,h.y,h.z,h.w):Pe.set(h,P,H,O),V.viewport(ne.copy(Pe).multiplyScalar(Et()).round())},this.getScissor=function(h){return h.copy(Ne)},this.setScissor=function(h,P,H,O){h.isVector4?Ne.set(h.x,h.y,h.z,h.w):Ne.set(h,P,H,O),V.scissor(Se.copy(Ne).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(h){V.setScissorTest(Oe=h)},this.setOpaqueSort=function(h){Ie=h},this.setTransparentSort=function(h){rt=h},this.getClearColor=function(h){return h.copy(b.getClearColor())},this.setClearColor=function(){b.setClearColor(...arguments)},this.getClearAlpha=function(){return b.getClearAlpha()},this.setClearAlpha=function(){b.setClearAlpha(...arguments)},this.clear=function(h=!0,P=!0,H=!0){let O=0;if(h){let F=!1;if(Q!==null){const me=Q.texture.format;F=p.has(me)}if(F){const me=Q.texture.type,Ae=d.has(me),pe=b.getClearColor(),Ee=b.getClearAlpha(),we=pe.r,Fe=pe.g,Xe=pe.b;Ae?(T[0]=we,T[1]=Fe,T[2]=Xe,T[3]=Ee,L.clearBufferuiv(L.COLOR,0,T)):(C[0]=we,C[1]=Fe,C[2]=Xe,C[3]=Ee,L.clearBufferiv(L.COLOR,0,C))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),G=h},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),b.dispose(),re.dispose(),X.dispose(),xe.dispose(),ce.dispose(),E.dispose(),J.dispose(),I.dispose(),le.dispose(),Le.dispose(),z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Wi),ie.removeEventListener("sessionend",zi),an.stop()};function De(h){h.preventDefault(),Ji("WebGLRenderer: Context Lost."),N=!0}function He(){Ji("WebGLRenderer: Context Restored."),N=!1;const h=Te.autoReset,P=fe.enabled,H=fe.autoUpdate,O=fe.needsUpdate,F=fe.type;Ve(),Te.autoReset=h,fe.enabled=P,fe.autoUpdate=H,fe.needsUpdate=O,fe.type=F}function ge(h){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function tt(h){const P=h.target;P.removeEventListener("dispose",tt),_t(P)}function _t(h){Qt(h),ce.remove(h)}function Qt(h){const P=ce.get(h).programs;P!==void 0&&(P.forEach(function(H){z.releaseProgram(H)}),h.isShaderMaterial&&z.releaseShaderCache(h))}this.renderBufferDirect=function(h,P,H,O,F,me){P===null&&(P=bt);const Ae=F.isMesh&&F.matrixWorld.determinantAffine()<0,pe=Ro(h,P,H,O,F);V.setMaterial(O,Ae);let Ee=H.index,we=1;if(O.wireframe===!0){if(Ee=I.getWireframeAttribute(H),Ee===void 0)return;we=2}const Fe=H.drawRange,Xe=H.attributes.position;let Re=Fe.start*we,Ke=(Fe.start+Fe.count)*we;me!==null&&(Re=Math.max(Re,me.start*we),Ke=Math.min(Ke,(me.start+me.count)*we)),Ee!==null?(Re=Math.max(Re,0),Ke=Math.min(Ke,Ee.count)):Xe!=null&&(Re=Math.max(Re,0),Ke=Math.min(Ke,Xe.count));const dt=Ke-Re;if(dt<0||dt===1/0)return;le.setup(F,O,pe,H,Ee);let at,it=K;if(Ee!==null&&(at=c.get(Ee),it=ue,it.setIndex(at)),F.isMesh)O.wireframe===!0?(V.setLineWidth(O.wireframeLinewidth*Et()),it.setMode(L.LINES)):it.setMode(L.TRIANGLES);else if(F.isLine){let Mt=O.linewidth;Mt===void 0&&(Mt=1),V.setLineWidth(Mt*Et()),F.isLineSegments?it.setMode(L.LINES):F.isLineLoop?it.setMode(L.LINE_LOOP):it.setMode(L.LINE_STRIP)}else F.isPoints?it.setMode(L.POINTS):F.isSprite&&it.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(he.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Mt=F._multiDrawStarts,be=F._multiDrawCounts,Rt=F._multiDrawCount,Je=Ee?c.get(Ee).bytesPerElement:1,on=ce.get(O).currentProgram.getUniforms();for(let xt=0;xt<Rt;xt++)on.setValue(L,"_gl_DrawID",xt),it.render(Mt[xt]/Je,be[xt])}else if(F.isInstancedMesh)it.renderInstances(Re,dt,F.count);else if(H.isInstancedBufferGeometry){const Mt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,be=Math.min(H.instanceCount,Mt);it.renderInstances(Re,dt,be)}else it.render(Re,dt)};function ki(h,P,H,O){G!==null&&h.isNodeMaterial&&G.setObject(O,h),$e===!0&&q.setState(h,H,!1),h.transparent===!0&&h.side===Xt&&h.forceSinglePass===!1?(h.side=It,h.needsUpdate=!0,wn(h,P,O),h.side=Tn,h.needsUpdate=!0,wn(h,P,O),h.side=Xt):wn(h,P,O)}this.compile=function(h,P,H=null){H===null&&(H=h),G!==null&&G.renderStart(h,P,H),A=X.get(H),A.init(P),S.push(A),H.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),h!==H&&h.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),st=this.localClippingEnabled,$e=q.init(this.clippingPlanes,st),$e===!0&&q.setGlobalState(this.clippingPlanes,P),G!==null&&fe.render(A.state.shadowsArray,H,P);const O=new Set;return h.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const me=F.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){const pe=me[Ae];ki(pe,H,P,F),O.add(pe)}else ki(me,H,P,F),O.add(me)}),A=S.pop(),G!==null&&G.renderEnd(),O},this.compileAsync=function(h,P,H=null){const O=this.compile(h,P,H);return new Promise(F=>{function me(){if(O.forEach(function(Ae){const Ee=ce.get(Ae).currentProgram;(Ee===void 0||Ee.isReady())&&O.delete(Ae)}),O.size===0){F(h);return}setTimeout(me,10)}he.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let fi=null;function To(h){fi&&fi(h)}function Wi(){an.stop()}function zi(){an.start()}const an=new oo;an.setAnimationLoop(To),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(h){fi=h,ie.setAnimationLoop(h),h===null?an.stop():an.start()},ie.addEventListener("sessionstart",Wi),ie.addEventListener("sessionend",zi),this.render=function(h,P){if(P!==void 0&&P.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(h,P);const H=ie.enabled===!0&&ie.isPresenting===!0,O=B!==null&&(Q===null||H)&&B.begin(D,Q);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),h.isScene===!0&&h.onBeforeRender(D,h,P,Q),A=X.get(h,S.length),A.init(P),A.state.textureUnits=xe.getTextureUnits(),S.push(A),Ge.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ze.setFromArrayCamera(P):Ue.setFromProjectionMatrix(Ge,er,P.reversedDepth),st=this.localClippingEnabled,$e=q.init(this.clippingPlanes,st),R=re.get(h,l.length),R.init(),l.push(R),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Ae=D.xr.getDepthSensingMesh();Ae!==null&&ui(Ae,P,-1/0,D.sortObjects)}ui(h,P,0,D.sortObjects),R.finish(),G!==null&&G.updateLights(A.state.lightsArray),D.sortObjects===!0&&R.sort(Ie,rt),Ct=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ct&&b.addToRenderList(R,h),this.info.autoReset===!0&&this.info.reset(),$e===!0&&q.beginShadows();const F=A.state.shadowsArray;if(fe.render(F,h,P),$e===!0&&q.endShadows(),(O&&B.hasRenderPass())===!1){const Ae=R.opaque,pe=R.transmissive;if(A.setupLights(),P.isArrayCamera){const Ee=P.cameras;if(pe.length>0)for(let we=0,Fe=Ee.length;we<Fe;we++){const Xe=Ee[we];Ki(Ae,pe,h,Xe)}Ct&&b.render(h);for(let we=0,Fe=Ee.length;we<Fe;we++){const Xe=Ee[we];Xi(R,h,Xe,Xe.viewport)}}else pe.length>0&&Ki(Ae,pe,h,P),Ct&&b.render(h),Xi(R,h,P)}Q!==null&&U===0&&(xe.updateMultisampleRenderTarget(Q),xe.updateRenderTargetMipmap(Q)),O&&B.end(D),h.isScene===!0&&h.onAfterRender(D,h,P),le.resetDefaultState(),W=-1,ee=null,S.pop(),S.length>0?(A=S[S.length-1],xe.setTextureUnits(A.state.textureUnits),$e===!0&&q.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,l.pop(),l.length>0?R=l[l.length-1]:R=null,G!==null&&G.renderEnd()};function ui(h,P,H,O){if(h.visible===!1)return;if(h.layers.test(P.layers)){if(h.isGroup)H=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(P);else if(h.isLight)A.pushLight(h),h.castShadow&&A.pushShadow(h);else if(h.isSprite){const Ae=P.isArrayCamera?Ze:Ue;if(!h.frustumCulled||h.intersectsFrustum(Ae)){O&&ze.setFromMatrixPosition(h.matrixWorld).applyMatrix4(Ge);const pe=J.update(h),Ee=h.material;Ee.visible&&R.push(h,pe,Ee,H,ze.z,null,P)}}else if(h.isMesh||h.isLine||h.isPoints){const Ae=P.isArrayCamera?Ze:Ue;if(!h.frustumCulled||h.intersectsFrustum(Ae)){const pe=J.update(h),Ee=h.material;if(O&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),ze.copy(h.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ze.copy(pe.boundingSphere.center)),ze.applyMatrix4(h.matrixWorld).applyMatrix4(Ge)),Array.isArray(Ee)){const we=pe.groups;for(let Fe=0,Xe=we.length;Fe<Xe;Fe++){const Re=we[Fe],Ke=Ee[Re.materialIndex];Ke&&Ke.visible&&R.push(h,pe,Ke,H,ze.z,Re,P)}}else Ee.visible&&R.push(h,pe,Ee,H,ze.z,null,P)}}}const me=h.children;for(let Ae=0,pe=me.length;Ae<pe;Ae++)ui(me[Ae],P,H,O)}function Xi(h,P,H,O){const{opaque:F,transmissive:me,transparent:Ae}=h;A.setupLightsView(H),$e===!0&&q.setGlobalState(D.clippingPlanes,H),O&&V.viewport(ne.copy(O)),F.length>0&&Kn(F,P,H),me.length>0&&Kn(me,P,H),Ae.length>0&&Kn(Ae,P,H),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Ki(h,P,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[O.id]===void 0){const Re=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[O.id]=new Kt(1,1,{generateMipmaps:!0,type:Re?$t:zt,minFilter:qt,samples:Math.max(4,se.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const me=A.state.transmissionRenderTarget[O.id],Ae=O.viewport||ne;me.setSize(Ae.z*D.transmissionResolutionScale,Ae.w*D.transmissionResolutionScale);const pe=D.getRenderTarget(),Ee=D.getActiveCubeFace(),we=D.getActiveMipmapLevel();D.setRenderTarget(me),D.getClearColor(Y),oe=D.getClearAlpha(),oe<1&&D.setClearColor(16777215,.5),D.clear(),Ct&&b.render(H);const Fe=D.toneMapping;D.toneMapping=Zt;const Xe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),A.setupLightsView(O),$e===!0&&q.setGlobalState(D.clippingPlanes,O),Kn(h,H,O),xe.updateMultisampleRenderTarget(me),xe.updateRenderTargetMipmap(me),he.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ke=0,dt=P.length;Ke<dt;Ke++){const at=P[Ke],{object:it,geometry:Mt,material:be,group:Rt}=at;if(be.side===Xt&&it.layers.test(O.layers)){const Je=be.side;be.side=It,be.needsUpdate=!0,Yi(it,H,O,Mt,be,Rt),be.side=Je,be.needsUpdate=!0,Re=!0}}Re===!0&&(xe.updateMultisampleRenderTarget(me),xe.updateRenderTargetMipmap(me))}D.setRenderTarget(pe,Ee,we),D.setClearColor(Y,oe),Xe!==void 0&&(O.viewport=Xe),D.toneMapping=Fe}function Kn(h,P,H){const O=P.isScene===!0?P.overrideMaterial:null;for(let F=0,me=h.length;F<me;F++){const Ae=h[F],{object:pe,geometry:Ee,group:we}=Ae;let Fe=Ae.material;Fe.allowOverride===!0&&O!==null&&(Fe=O),pe.layers.test(H.layers)&&Yi(pe,P,H,Ee,Fe,we)}}function Yi(h,P,H,O,F,me){G!==null&&F.isNodeMaterial&&G.setObject(h,F),h.onBeforeRender(D,P,H,O,F,me),h.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),F.onBeforeRender(D,P,H,O,h,me),F.transparent===!0&&F.side===Xt&&F.forceSinglePass===!1?(F.side=It,F.needsUpdate=!0,D.renderBufferDirect(H,P,O,F,h,me),F.side=Tn,F.needsUpdate=!0,D.renderBufferDirect(H,P,O,F,h,me),F.side=Xt):D.renderBufferDirect(H,P,O,F,h,me),h.onAfterRender(D,P,H,O,F,me)}function qi(h){let P=0;for(const H of h)H.texture!==null&&P++;return P}function wn(h,P,H){P.isScene!==!0&&(P=bt);const O=ce.get(h),F=A.state.lights,me=A.state.shadowsArray,Ae=F.state.version,pe=z.getParameters(h,F.state,me,P,H,A.state.lightProbeGridArray),Ee=z.getProgramCacheKey(pe);let we=O.programs;O.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;const Fe=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;O.envMap=E.get(h.envMap||O.environment,Fe),O.envMapRotation=O.environment!==null&&h.envMap===null?P.environmentRotation:h.envMapRotation,we===void 0&&(h.addEventListener("dispose",tt),we=new Map,O.programs=we,O.programVariants=new Map);let Xe=we.get(Ee);if(Xe!==void 0){if(O.currentProgram===Xe&&O.lightsStateVersion===Ae)return Zi(h,pe),Xe}else pe.uniforms=z.getUniforms(h),G!==null&&h.isNodeMaterial&&G.build(h,H,pe),h.onBeforeCompile(pe,D),Xe=z.acquireProgram(pe,Ee),we.set(Ee,Xe),O.uniforms=pe.uniforms;const Re=O.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(Re.clippingPlanes=q.uniform),Zi(h,pe),O.needsLights=Co(h),O.lightsStateVersion=Ae,O.needsLights&&(Re.ambientLightColor.value=F.state.ambient,Re.lightProbe.value=F.state.probe,Re.sunLights.value=F.state.sun,Re.sunLightShadows.value=F.state.sunShadow,Re.directionalLights.value=F.state.directional,Re.directionalLightShadows.value=F.state.directionalShadow,Re.spotLights.value=F.state.spot,Re.spotLightShadows.value=F.state.spotShadow,Re.rectAreaLights.value=F.state.rectArea,Re.ltc_1.value=F.state.rectAreaLTC1,Re.ltc_2.value=F.state.rectAreaLTC2,Re.pointLights.value=F.state.point,Re.pointLightShadows.value=F.state.pointShadow,Re.hemisphereLights.value=F.state.hemi,Re.sunShadowMatrix.value=F.state.sunShadowMatrix,Re.sunShadowCascade.value=F.state.sunShadowCascade,Re.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Re.spotLightMatrix.value=F.state.spotLightMatrix,Re.spotLightMap.value=F.state.spotLightMap,Re.pointShadowMatrix.value=F.state.pointShadowMatrix),O.numLightProbeGrids=qi(A.state.lightProbeGridArray),O.currentProgram=Xe,O.uniformsList=null,Xe}function Ao(h,P,H,O,F){const me=ce.get(h),Ae=me.currentProgram.id+","+O+","+F;let pe=me.programVariants.get(Ae);return pe===void 0?(pe=wn(h,P,H),me.programVariants.set(Ae,pe)):(me.currentProgram=pe,me.uniformsList=null,me.outputColorSpace=O,me.toneMapping=F),pe}function ji(h){if(h.uniformsList===null){const P=h.currentProgram.getUniforms();h.uniformsList=ei.seqWithValue(P.seq,h.uniforms)}return h.uniformsList}function Zi(h,P){const H=ce.get(h);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function Ro(h,P,H,O,F){P.isScene!==!0&&(P=bt),xe.resetTextureUnits();const me=P.fog,Ae=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,pe=Q===null?D.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:lt.workingColorSpace,Ee=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,we=E.get(O.envMap||Ae,Ee),Fe=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Xe=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Re=!!H.morphAttributes.position,Ke=!!H.morphAttributes.normal,dt=!!H.morphAttributes.color;let at=Zt;O.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(at=D.toneMapping);const it=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Mt=it!==void 0?it.length:0,be=ce.get(O),Rt=A.state.lights;if($e===!0&&(st===!0||h!==ee)){const ft=h===ee&&O.id===W;q.setState(O,h,ft)}let Je=!1,on=!1;O.version===be.__version?be.needsLights&&be.lightsStateVersion!==Rt.state.version||F.isBatchedMesh&&be.batching===!1||!F.isBatchedMesh&&be.batching===!0||F.isBatchedMesh&&be.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&be.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&be.instancing===!1||!F.isInstancedMesh&&be.instancing===!0||F.isSkinnedMesh&&be.skinning===!1||!F.isSkinnedMesh&&be.skinning===!0||F.isInstancedMesh&&be.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&be.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&be.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&be.instancingMorph===!1&&F.morphTexture!==null||be.envMap!==we||O.fog===!0&&be.fog!==me||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==q.numPlanes||be.numIntersection!==q.numIntersection)||be.vertexAlphas!==Fe||be.vertexTangents!==Xe||be.morphTargets!==Re||be.morphNormals!==Ke||be.morphColors!==dt||be.morphTargetsCount!==Mt||be.numLightProbeGrids!==qi(A.state.lightProbeGridArray)?Je=!0:(be.outputColorSpace!==pe||be.toneMapping!==at)&&(on=!0):(Je=!0,be.__version=O.version);let xt=be.currentProgram;(Je===!0||on===!0)&&(xt=on===!0?Ao(O,P,F,pe,at):wn(O,P,F),G&&O.isNodeMaterial&&G.onUpdateProgram(O,xt,be));let Yn=!1,Jt=!1,sn=!1;const je=xt.getUniforms(),St=be.uniforms;if(V.useProgram(xt.program)&&(Yn=!0,Jt=!0,sn=!0),O.id!==W&&(W=O.id,Jt=!0),Yn||ee!==h){V.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),je.setValue(L,"projectionMatrix",h.projectionMatrix),je.setValue(L,"viewMatrix",h.matrixWorldInverse);const gt=je.map.cameraPosition;gt!==void 0&&gt.setValue(L,Qe.setFromMatrixPosition(h.matrixWorld)),se.logarithmicDepthBuffer&&je.setValue(L,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&je.setValue(L,"isOrthographic",h.isOrthographicCamera===!0),ee!==h&&(ee=h,Jt=!0,sn=!0)}if(be.needsLights&&(Rt.state.sunShadowMap.length>0&&je.setValue(L,"sunShadowMap",Rt.state.sunShadowMap,xe),Rt.state.directionalShadowMap.length>0&&je.setValue(L,"directionalShadowMap",Rt.state.directionalShadowMap,xe),Rt.state.spotShadowMap.length>0&&je.setValue(L,"spotShadowMap",Rt.state.spotShadowMap,xe),Rt.state.pointShadowMap.length>0&&je.setValue(L,"pointShadowMap",Rt.state.pointShadowMap,xe)),F.isSkinnedMesh){je.setOptional(L,F,"bindMatrix"),je.setOptional(L,F,"bindMatrixInverse");const ft=F.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),je.setValue(L,"boneTexture",ft.boneTexture,xe))}F.isBatchedMesh&&(je.setOptional(L,F,"batchingTexture"),je.setValue(L,"batchingTexture",F._matricesTexture,xe),je.setOptional(L,F,"batchingIdTexture"),je.setValue(L,"batchingIdTexture",F._indirectTexture,xe),je.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&je.setValue(L,"batchingColorTexture",F._colorsTexture,xe));const Bt=H.morphAttributes;if((Bt.position!==void 0||Bt.normal!==void 0||Bt.color!==void 0)&&Z.update(F,H,xt),(Jt||be.receiveShadow!==F.receiveShadow)&&(be.receiveShadow=F.receiveShadow,je.setValue(L,"receiveShadow",F.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(St.envMapIntensity.value=P.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=hh()),Jt){if(je.setValue(L,"toneMappingExposure",D.toneMappingExposure),be.needsLights&&bo(St,sn),me&&O.fog===!0&&te.refreshFogUniforms(St,me),te.refreshMaterialUniforms(St,O,_e,Ce,A.state.transmissionRenderTarget[h.id]),be.needsLights&&be.numLightProbeGrids>0){const ft=x;let gt=0;for(const Yt of A.state.lightProbeGridArray)Yt.texture!==null&&(ft.textures[gt]=Yt.texture,ft.min[gt]=Yt.boundingBox.min,ft.max[gt]=Yt.boundingBox.max,ft.resolution[gt]=Yt.resolution,gt++);for(const Yt in ft)ft[Yt].length=gt;St.probesSH.value=ft.textures,St.probesMin.value=ft.min,St.probesMax.value=ft.max,St.probesResolution.value=ft.resolution}ei.upload(L,ji(be),St,xe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ei.upload(L,ji(be),St,xe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&je.setValue(L,"center",F.center),je.setValue(L,"modelViewMatrix",F.modelViewMatrix),je.setValue(L,"normalMatrix",F.normalMatrix),je.setValue(L,"modelMatrix",F.matrixWorld),O.uniformsGroups!==void 0){const ft=O.uniformsGroups;for(let gt=0,Yt=ft.length;gt<Yt;gt++){const Qi=ft[gt];Le.update(Qi,xt),Le.bind(Qi,xt)}}return xt}function bo(h,P){h.ambientLightColor.needsUpdate=P,h.lightProbe.needsUpdate=P,h.sunLights.needsUpdate=P,h.sunLightShadows.needsUpdate=P,h.directionalLights.needsUpdate=P,h.directionalLightShadows.needsUpdate=P,h.pointLights.needsUpdate=P,h.pointLightShadows.needsUpdate=P,h.spotLights.needsUpdate=P,h.spotLightShadows.needsUpdate=P,h.rectAreaLights.needsUpdate=P,h.hemisphereLights.needsUpdate=P}function Co(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(h,P,H){const O=ce.get(h);O.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),ce.get(h.texture).__webglTexture=P,ce.get(h.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,P){const H=ce.get(h);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(h,P=0,H=0){Q=h,$=P,U=H;let O=null,F=!1,me=!1;if(h){const pe=ce.get(h);if(pe.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(L.FRAMEBUFFER,pe.__webglFramebuffer),ne.copy(h.viewport),Se.copy(h.scissor),ye=h.scissorTest,V.viewport(ne),V.scissor(Se),V.setScissorTest(ye),W=-1;return}else if(pe.__webglFramebuffer===void 0)xe.setupRenderTarget(h);else if(pe.__hasExternalTextures)xe.rebindTextures(h,ce.get(h.texture).__webglTexture,ce.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const Fe=h.depthTexture;if(pe.__boundDepthTexture!==Fe){if(Fe!==null&&ce.has(Fe)&&(h.width!==Fe.image.width||h.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(h)}}const Ee=h.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(me=!0);const we=ce.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(we[P])?O=we[P][H]:O=we[P],F=!0):h.samples>0&&xe.useMultisampledRTT(h)===!1?O=ce.get(h).__webglMultisampledFramebuffer:Array.isArray(we)?O=we[H]:O=we,ne.copy(h.viewport),Se.copy(h.scissor),ye=h.scissorTest}else ne.copy(Pe).multiplyScalar(_e).floor(),Se.copy(Ne).multiplyScalar(_e).floor(),ye=Oe;if(H!==0&&(O=k),V.bindFramebuffer(L.FRAMEBUFFER,O)&&V.drawBuffers(h,O),V.viewport(ne),V.scissor(Se),V.setScissorTest(ye),F){const pe=ce.get(h.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,pe.__webglTexture,H)}else if(me){const pe=P;for(let Ee=0;Ee<h.textures.length;Ee++){const we=ce.get(h.textures[Ee]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ee,we.__webglTexture,H,pe)}}else if(h!==null&&H!==0){const pe=ce.get(h.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pe.__webglTexture,H)}W=-1};function $i(h){const P=ce.get(h);return(P.__readFormat!==h.format||P.__readType!==h.type)&&(P.__readFormat=h.format,P.__readType=h.type,P.__formatReadable=se.textureFormatReadable(h.format),P.__typeReadable=se.textureTypeReadable(h.type)),P}this.readRenderTargetPixels=function(h,P,H,O,F,me,Ae,pe=0){if(!(h&&h.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ce.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){V.bindFramebuffer(L.FRAMEBUFFER,Ee);try{const we=h.textures[pe],Fe=we.format,Xe=we.type;h.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+pe);const Re=$i(we);if(Re.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=h.width-O&&H>=0&&H<=h.height-F&&L.readPixels(P,H,O,F,ae.convert(Fe),ae.convert(Xe),me)}finally{const we=Q!==null?ce.get(Q).__webglFramebuffer:null;V.bindFramebuffer(L.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(h,P,H,O,F,me,Ae,pe=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ce.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(P>=0&&P<=h.width-O&&H>=0&&H<=h.height-F){V.bindFramebuffer(L.FRAMEBUFFER,Ee);const we=h.textures[pe],Fe=we.format,Xe=we.type;h.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+pe);const Re=$i(we);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ke),L.bufferData(L.PIXEL_PACK_BUFFER,me.byteLength,L.STREAM_READ),L.readPixels(P,H,O,F,ae.convert(Fe),ae.convert(Xe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const dt=Q!==null?ce.get(Q).__webglFramebuffer:null;V.bindFramebuffer(L.FRAMEBUFFER,dt);const at=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yo(L,at,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ke),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,me),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ke),L.deleteSync(at),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,P=null,H=0){const O=Math.pow(2,-H),F=Math.floor(h.image.width*O),me=Math.floor(h.image.height*O),Ae=P!==null?P.x:0,pe=P!==null?P.y:0;xe.setTexture2D(h,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,Ae,pe,F,me),V.unbindTexture()},this.copyTextureToTexture=function(h,P,H=null,O=null,F=0,me=0){let Ae,pe,Ee,we,Fe,Xe,Re,Ke,dt;const at=h.isCompressedTexture?h.mipmaps[me]:h.image;if(H!==null)Ae=H.max.x-H.min.x,pe=H.max.y-H.min.y,Ee=H.isBox3?H.max.z-H.min.z:1,we=H.min.x,Fe=H.min.y,Xe=H.isBox3?H.min.z:0;else{const je=Math.pow(2,-F);Ae=Math.floor(at.width*je),pe=Math.floor(at.height*je),h.isDataArrayTexture?Ee=at.depth:h.isData3DTexture?Ee=Math.floor(at.depth*je):Ee=1,we=0,Fe=0,Xe=0}O!==null?(Re=O.x,Ke=O.y,dt=O.z):(Re=0,Ke=0,dt=0);const it=ae.convert(P.format),Mt=ae.convert(P.type);let be;P.isData3DTexture?(xe.setTexture3D(P,0),be=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(xe.setTexture2DArray(P,0),be=L.TEXTURE_2D_ARRAY):(xe.setTexture2D(P,0),be=L.TEXTURE_2D),V.activeTexture(L.TEXTURE0),V.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),V.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),V.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);const Rt=V.getParameter(L.UNPACK_ROW_LENGTH),Je=V.getParameter(L.UNPACK_IMAGE_HEIGHT),on=V.getParameter(L.UNPACK_SKIP_PIXELS),xt=V.getParameter(L.UNPACK_SKIP_ROWS),Yn=V.getParameter(L.UNPACK_SKIP_IMAGES);V.pixelStorei(L.UNPACK_ROW_LENGTH,at.width),V.pixelStorei(L.UNPACK_IMAGE_HEIGHT,at.height),V.pixelStorei(L.UNPACK_SKIP_PIXELS,we),V.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),V.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe);const Jt=h.isDataArrayTexture||h.isData3DTexture,sn=P.isDataArrayTexture||P.isData3DTexture;if(h.isDepthTexture){const je=ce.get(h),St=ce.get(P),Bt=ce.get(je.__renderTarget),ft=ce.get(St.__renderTarget);V.bindFramebuffer(L.READ_FRAMEBUFFER,Bt.__webglFramebuffer),V.bindFramebuffer(L.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let gt=0;gt<Ee;gt++)Jt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(h).__webglTexture,F,Xe+gt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(P).__webglTexture,me,dt+gt)),L.blitFramebuffer(we,Fe,we+Ae,Fe+pe,Re,Ke,Re+Ae,Ke+pe,L.DEPTH_BUFFER_BIT,L.NEAREST);V.bindFramebuffer(L.READ_FRAMEBUFFER,null),V.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||h.isRenderTargetTexture||ce.has(h)){const je=ce.get(h),St=ce.get(P);V.bindFramebuffer(L.READ_FRAMEBUFFER,w),V.bindFramebuffer(L.DRAW_FRAMEBUFFER,j);for(let Bt=0;Bt<Ee;Bt++)Jt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,F,Xe+Bt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,je.__webglTexture,F),sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.__webglTexture,me,dt+Bt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,me),F!==0?L.blitFramebuffer(we,Fe,we+Ae,Fe+pe,Re,Ke,Re+Ae,Ke+pe,L.COLOR_BUFFER_BIT,L.NEAREST):sn?L.copyTexSubImage3D(be,me,Re,Ke,dt+Bt,we,Fe,Ae,pe):L.copyTexSubImage2D(be,me,Re,Ke,we,Fe,Ae,pe);V.bindFramebuffer(L.READ_FRAMEBUFFER,null),V.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?h.isDataTexture||h.isData3DTexture?L.texSubImage3D(be,me,Re,Ke,dt,Ae,pe,Ee,it,Mt,at.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(be,me,Re,Ke,dt,Ae,pe,Ee,it,at.data):L.texSubImage3D(be,me,Re,Ke,dt,Ae,pe,Ee,it,Mt,at):h.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,me,Re,Ke,Ae,pe,it,Mt,at.data):h.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,me,Re,Ke,at.width,at.height,it,at.data):L.texSubImage2D(L.TEXTURE_2D,me,Re,Ke,Ae,pe,it,Mt,at);V.pixelStorei(L.UNPACK_ROW_LENGTH,Rt),V.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je),V.pixelStorei(L.UNPACK_SKIP_PIXELS,on),V.pixelStorei(L.UNPACK_SKIP_ROWS,xt),V.pixelStorei(L.UNPACK_SKIP_IMAGES,Yn),me===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(be),V.unbindTexture()},this.initRenderTarget=function(h){ce.get(h).__webglFramebuffer===void 0&&xe.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?xe.setTextureCube(h,0):h.isData3DTexture?xe.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?xe.setTexture2DArray(h,0):xe.setTexture2D(h,0),V.unbindTexture()},this.resetState=function(){$=0,U=0,Q=null,V.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(n),t.unpackColorSpace=lt._getUnpackColorSpace()}}function mh(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,u=new mn;u.morphTargetsRelative=s;let f=0;for(let g=0;g<e.length;++g){const v=e[g];let m=0,_=0;if(t!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const M in v.attributes){if(!i.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+M+'" attribute exists among all geometries, or in none of them.'),null;a[M]===void 0&&(a[M]=[]),a[M].push(v.attributes[M]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(s!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const M in v.morphAttributes){if(!r.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;if(v.morphAttributes[M].length!==e[0].morphAttributes[M].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have the same number of morph targets for the "'+M+'" morph attribute.'),null;o[M]===void 0&&(o[M]=[]),o[M].push(v.morphAttributes[M]),_++}if(_!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of morph attributes."),null;if(n){let M;if(t)M=v.index.count;else if(v.attributes.position!==void 0)M=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;u.addGroup(f,M,g),f+=M}}if(t){let g=0;const v=[];for(let m=0;m<e.length;++m){const _=e[m].index;for(let M=0;M<_.count;++M)v.push(_.getX(M)+g);g+=e[m].attributes.position.count}u.setIndex(v)}for(const g in a){const v=fa(a[g]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;u.setAttribute(g,v)}for(const g in o){const v=o[g][0].length;if(v!==0){u.morphAttributes=u.morphAttributes||{},u.morphAttributes[g]=[];for(let m=0;m<v;++m){const _=[];for(let y=0;y<o[g].length;++y)_.push(o[g][y][m]);const M=fa(_);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;u.morphAttributes[g].push(M)}}}return u}function fa(e){let n,t,i,r=-1,a=0;for(let f=0;f<e.length;++f){const g=e[f];if(n===void 0&&(n=g.array.constructor),n!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=g.itemSize),t!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=g.normalized),i!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=g.gpuType),r!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=g.count*t}const o=new n(a),s=new dn(o,t,i);let u=0;for(let f=0;f<e.length;++f){const g=e[f];if(g.isInterleavedBufferAttribute){const v=u/t;for(let m=0,_=g.count;m<_;m++)for(let M=0;M<t;M++){const y=g.getComponent(m,M);s.setComponent(m+v,M,y)}}else o.set(g.array,u);u+=g.count*t}return r!==void 0&&(s.gpuType=r),s}function ua(e,n){if(n===Hs)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Di||n===Za){let t=e.getIndex();if(t===null){const a=[],o=e.getAttribute("position");if(o!==void 0){for(let s=0;s<o.count;s++)a.push(s);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===Di)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(r),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function _h(e){const n=new Map,t=new Map,i=e.clone();return vo(e,i,function(r,a){n.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const a=r,o=n.get(r),s=o.skeleton.bones;a.skeleton=o.skeleton.clone(),a.bindMatrix.copy(o.bindMatrix),a.skeleton.bones=s.map(function(u){return t.get(u)}),a.bind(a.skeleton,a.bindMatrix)}),i}function vo(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)vo(e.children[i],n.children[i],t)}class gh extends Vs{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new da(t,We.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new da(t,We.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Oh(t)})}load(n,t,i,r){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const f=Hn.extractUrlBase(n);o=Hn.resolveURL(f,this.path)}else o=Hn.extractUrlBase(n);this.manager.itemStart(n);const s=function(f){r?r(f):console.error(f),a.manager.itemError(n),a.manager.itemEnd(n)},u=new $a(this.manager);u.setPriority(this.priority),u.setCache(this.cache),u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(n,function(f){try{a.parse(f,o,function(g){t(g),a.manager.itemEnd(n)},s)}catch(g){s(g)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let a;const o={},s={},u=new TextDecoder;if(typeof n=="string")a=JSON.parse(n);else if(n instanceof ArrayBuffer)if(u.decode(new Uint8Array(n,0,4))===So){try{o[We.KHR_BINARY_GLTF]=new Fh(n)}catch(v){r&&r(v);return}a=JSON.parse(o[We.KHR_BINARY_GLTF].content)}else a=JSON.parse(u.decode(n));else a=n;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new Zh(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let g=0;g<this.pluginCallbacks.length;g++){const v=this.pluginCallbacks[g](f);v.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[v.name]=v,o[v.name]=!0}if(a.extensionsUsed)for(let g=0;g<a.extensionsUsed.length;++g){const v=a.extensionsUsed[g],m=a.extensionsRequired||[];switch(v){case We.KHR_MATERIALS_UNLIT:o[v]=new Eh;break;case We.KHR_DRACO_MESH_COMPRESSION:o[v]=new Bh(a,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:o[v]=new Gh;break;case We.KHR_MESH_QUANTIZATION:o[v]=new Hh;break;default:m.indexOf(v)>=0&&s[v]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+v+'".')}}f.setExtensions(o),f.setPlugins(s),f.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,a){i.parse(n,t,r,a)})}}function vh(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function ut(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Sh{constructor(n){this.parser=n,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const a=t.json,u=((a.extensions&&a.extensions[this.name]||{}).lights||[])[n];let f;const g=new Ye(16777215);u.color!==void 0&&g.setRGB(u.color[0],u.color[1],u.color[2],Ht);const v=u.range!==void 0?u.range:0;switch(u.type){case"directional":f=new Ni(g),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new Ja(g),f.distance=v;break;case"spot":f=new Qa(g),f.distance=v,u.spot=u.spot||{},u.spot.innerConeAngle=u.spot.innerConeAngle!==void 0?u.spot.innerConeAngle:0,u.spot.outerConeAngle=u.spot.outerConeAngle!==void 0?u.spot.outerConeAngle:Math.PI/4,f.angle=u.spot.outerConeAngle,f.penumbra=1-u.spot.innerConeAngle/u.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+u.type)}return f.position.set(0,0,0),kt(f,u),u.intensity!==void 0&&(f.intensity=u.intensity),f.name=t.createUniqueName(u.name||"light_"+n),r=Promise.resolve(f),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,a=i.json.nodes[n],s=(a.extensions&&a.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(u){return i._getNodeRef(t.cache,s,u)})}}class Eh{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return Un}extendParams(n,t,i){const r=[];n.color=new Ye(1,1,1),n.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Ht),n.opacity=o[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",a.baseColorTexture,rn))}return Promise.all(r)}}class Mh{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class xh{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}}class Th{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}}class Ah{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Rh{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class bh{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ht)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,rn)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class Ch{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class wh{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(a[0],a[1],a[2],Ht),Promise.all(r)}}class Ph{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_IOR}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Lh{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(a[0],a[1],a[2],Ht),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,rn)),Promise.all(r)}}class yh{constructor(n){this.parser=n,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}}class Dh{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return ut(this.parser,n,this.name)!==null?Ft:null}extendMaterialParams(n,t){const i=ut(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class Nh{constructor(n){this.parser=n,this.name=We.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const a=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,a.source,o)}}class Ih{constructor(n){this.parser=n,this.name=We.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],s=r.images[o.source];let u=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(u=f)}return i.loadTextureImage(n,o.source,u)}}class Uh{constructor(n){this.parser=n,this.name=We.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],s=r.images[o.source];let u=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(u=f)}return i.loadTextureImage(n,o.source,u)}}class da{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){const u=r.byteOffset||0,f=r.byteLength||0,g=r.count,v=r.byteStride,m=new Uint8Array(s,u,f);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(g,v,m,r.mode,r.filter).then(function(_){return _.buffer}):o.ready.then(function(){const _=new ArrayBuffer(g*v);return o.decodeGltfBuffer(new Uint8Array(_),g,v,m,r.mode,r.filter),_})})}else return null}}class Oh{constructor(n){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const f of r.primitives)if(f.mode!==Ut.TRIANGLES&&f.mode!==Ut.TRIANGLE_STRIP&&f.mode!==Ut.TRIANGLE_FAN&&f.mode!==void 0)return null;const o=i.extensions[this.name].attributes,s=[],u={};for(const f in o)s.push(this.parser.getDependency("accessor",o[f]).then(g=>(u[f]=g,u[f])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(f=>{const g=f.pop(),v=g.isGroup?g.children:[g],m=f[0].count,_=[];for(const M of v){const y=new Gt,p=new de,d=new zn,T=new de(1,1,1),C=new ks(M.geometry,M.material,m);for(let R=0;R<m;R++)u.TRANSLATION&&p.fromBufferAttribute(u.TRANSLATION,R),u.ROTATION&&d.fromBufferAttribute(u.ROTATION,R),u.SCALE&&T.fromBufferAttribute(u.SCALE,R),C.setMatrixAt(R,y.compose(p,d,T));let x=null;for(const R in u)if(R==="_COLOR_0"){const A=u[R];C.instanceColor=new Gr(A.array,A.itemSize,A.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(x===null){const l=C.geometry;x=new mn,x.name=l.name;for(const S in l.attributes)x.setAttribute(S,l.attributes[S]);for(const S in l.morphAttributes)x.morphAttributes[S]=l.morphAttributes[S];l.index!==null&&x.setIndex(l.index),x.morphTargetsRelative=l.morphTargetsRelative;for(const S of l.groups)x.addGroup(S.start,S.count,S.materialIndex);l.boundingBox!==null&&(x.boundingBox=l.boundingBox.clone()),l.boundingSphere!==null&&(x.boundingSphere=l.boundingSphere.clone()),x.drawRange.start=l.drawRange.start,x.drawRange.count=l.drawRange.count,x.userData=Object.assign({},l.userData),C.geometry=x}const A=u[R];x.setAttribute(R,new Gr(A.array,A.itemSize,A.normalized))}eo.prototype.copy.call(C,M),this.parser.assignFinalMaterial(C),_.push(C)}return g.isGroup?(g.clear(),g.add(..._),g):_[0]}))}}const So="glTF",yn=12,ha={JSON:1313821514,BIN:5130562};class Fh{constructor(n){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,yn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==So)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-yn,a=new DataView(n,yn);let o=0;for(;o<r;){const s=a.getUint32(o,!0);o+=4;const u=a.getUint32(o,!0);if(o+=4,u===ha.JSON){const f=new Uint8Array(n,yn+o,s);this.content=i.decode(f)}else if(u===ha.BIN){const f=yn+o;this.body=n.slice(f,f+s)}o+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Bh{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,a=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,s={},u={},f={};for(const g in o){const v=Oi[g]||g.toLowerCase();s[v]=o[g]}for(const g in n.attributes){const v=Oi[g]||g.toLowerCase();if(o[g]!==void 0){const m=i.accessors[n.attributes[g]],_=xn[m.componentType];f[v]=_.name,u[v]=m.normalized===!0}}return t.getDependency("bufferView",a).then(function(g){return new Promise(function(v,m){r.decodeDracoFile(g,function(_){for(const M in _.attributes){const y=_.attributes[M],p=u[M];p!==void 0&&(y.normalized=p)}v(_)},s,f,Ht,m)})})}}class Gh{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){if((t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return n;if(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(n.rotation),r=Math.sin(n.rotation);n.matrix.set(n.repeat.x*i,n.repeat.y*r,n.offset.x,-n.repeat.x*r,n.repeat.y*i,n.offset.y,0,0,1),n.matrixAutoUpdate=!1}return n.needsUpdate=!0,n}}class Hh{constructor(){this.name=We.KHR_MESH_QUANTIZATION}}class Eo extends al{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=n*r*3+r;for(let o=0;o!==r;o++)t[o]=i[a+o];return t}interpolate_(n,t,i,r){const a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,u=s*2,f=s*3,g=r-t,v=(i-t)/g,m=v*v,_=m*v,M=n*f,y=M-f,p=-2*_+3*m,d=_-m,T=1-p,C=d-m+v;for(let x=0;x!==s;x++){const R=o[y+x+s],A=o[y+x+u]*g,l=o[M+x+s],S=o[M+x]*g;a[x]=T*R+C*A+p*l+d*S}return a}}const Vh=new zn;class kh extends Eo{interpolate_(n,t,i,r){const a=super.interpolate_(n,t,i,r);return Vh.fromArray(a).normalize().toArray(a),a}}const Ut={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},xn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pa={9728:jt,9729:Dt,9984:Ra,9985:$n,9986:Nn,9987:qt},ma={33071:ni,33648:Aa,10497:ii},xi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oi={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},en={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Wh={CUBICSPLINE:void 0,LINEAR:to,STEP:rl},Ti={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zh(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new En({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Tn})),e.DefaultMaterial}function ln(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function kt(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Xh(e,n,t){let i=!1,r=!1,a=!1;for(let f=0,g=n.length;f<g;f++){const v=n[f];if(v.POSITION!==void 0&&(i=!0),v.NORMAL!==void 0&&(r=!0),v.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(e);const o=[],s=[],u=[];for(let f=0,g=n.length;f<g;f++){const v=n[f];if(i){const m=v.POSITION!==void 0?t.getDependency("accessor",v.POSITION):e.attributes.position;o.push(m)}if(r){const m=v.NORMAL!==void 0?t.getDependency("accessor",v.NORMAL):e.attributes.normal;s.push(m)}if(a){const m=v.COLOR_0!==void 0?t.getDependency("accessor",v.COLOR_0):e.attributes.color;u.push(m)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(u)]).then(function(f){const g=f[0],v=f[1],m=f[2];return i&&(e.morphAttributes.position=g),r&&(e.morphAttributes.normal=v),a&&(e.morphAttributes.color=m),e.morphTargetsRelative=!0,e})}function Kh(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yh(e){let n;const t=e.extensions&&e.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+Ai(t.attributes):n=e.indices+":"+Ai(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+Ai(e.targets[i]);return n}function Ai(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Fi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qh(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const jh=new Gt;class Zh{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new vh,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const u=s.match(/Version\/(\d+)/);r=i&&u?parseInt(u[1],10):-1,a=s.indexOf("Firefox")>-1,o=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&o<98?(this.textureLoader=new Ws(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new zs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $a(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const s={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return ln(a,s,r),kt(s,r),Promise.all(i._invokeAll(function(u){return u.afterRoot&&u.afterRoot(s)})).then(function(){for(const u of s.scenes)u.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){const o=t[r].joints;for(let s=0,u=o.length;s<u;s++)n[o[s]].isBone=!0}for(let r=0,a=n.length;r<a;r++){const o=n[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),a=(o,s)=>{const u=this.associations.get(o);u!=null&&this.associations.set(s,u);for(const[f,g]of o.children.entries())a(g,s.children[f])};return a(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const a=n(t[r]);a&&i.push(a)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(a,o){i.load(Hn.resolveURL(t.uri,r.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const o=xi[r.type],s=xn[r.componentType],u=r.normalized===!0,f=new s(r.count*o);return Promise.resolve(new dn(f,o,u))}const a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(o){const s=o[0],u=xi[r.type],f=xn[r.componentType],g=f.BYTES_PER_ELEMENT,v=g*u,m=r.byteOffset||0,_=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,M=r.normalized===!0;let y,p;if(_&&_!==v){const d=Math.floor(m/_),T="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count;let C=t.cache.get(T);C||(y=new f(s,d*_,r.count*_/g),C=new Xs(y,_/g),t.cache.add(T,C)),p=new Ks(C,u,m%_/g,M)}else s===null?y=new f(r.count*u):y=new f(s,m,r.count*u),p=new dn(y,u,M);if(r.sparse!==void 0){const d=xi.SCALAR,T=xn[r.sparse.indices.componentType],C=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,R=new T(o[1],C,r.sparse.count*d),A=new f(o[2],x,r.sparse.count*u);s!==null&&(p=new dn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let l=0,S=R.length;l<S;l++){const B=R[l];if(p.setX(B,A[l*u]),u>=2&&p.setY(B,A[l*u+1]),u>=3&&p.setZ(B,A[l*u+2]),u>=4&&p.setW(B,A[l*u+3]),u>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=M}return p})}loadTexture(n){const t=this.json,i=this.options,a=t.textures[n].source,o=t.images[a];let s=this.textureLoader;if(o.uri){const u=i.manager.getHandler(o.uri);u!==null&&(s=u)}return this.loadTextureImage(n,a,s)}loadTextureImage(n,t,i){const r=this,a=this.json,o=a.textures[n],s=a.images[t],u=(s.uri||s.bufferView)+":"+o.sampler;if(this.textureCache[u])return this.textureCache[u];const f=this.loadImageSource(t,i).then(function(g){g.flipY=!1,g.name=o.name||s.name||"",g.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(g.name=s.uri);const m=(a.samplers||{})[o.sampler]||{};return g.magFilter=pa[m.magFilter]||Dt,g.minFilter=pa[m.minFilter]||qt,g.wrapS=ma[m.wrapS]||ii,g.wrapT=ma[m.wrapT]||ii,g.generateMipmaps=!g.isCompressedTexture&&g.minFilter!==jt&&g.minFilter!==Dt,r.associations.set(g,{textures:n}),g}).catch(function(){return null});return this.textureCache[u]=f,f}loadImageSource(n,t){const i=this,r=this.json,a=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(m=>m.clone());const o=r.images[n],s=self.URL||self.webkitURL;let u=o.uri||"",f=!1,g;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)g=i.getDependency("bufferView",o.bufferView).then(function(m){return new Promise(function(_,M){t.parse(m,_,M)})});else{if(o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(m){f=!0;const _=new Blob([m],{type:o.mimeType});return u=s.createObjectURL(_),u});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");g=Promise.resolve(u).then(function(m){return new Promise(function(_,M){let y=_;t.isImageBitmapLoader===!0&&(y=function(p){const d=new yi(p);d.needsUpdate=!0,_(d)}),t.load(Hn.resolveURL(m,a.path),y,void 0,M)})})}const v=g.then(function(m){return f===!0&&s.revokeObjectURL(u),kt(m,o),m.userData.mimeType=o.mimeType||qh(o.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",u),m});return this.sourceCache[n]=v,v}assignTexture(n,t,i,r){const a=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),a.extensions[We.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const u=a.associations.get(o);o=a.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(o,s),a.associations.set(o,u)}}return r!==void 0&&(o.colorSpace=r),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let u=this.cache.get(s);u||(u=new Ys,Si.prototype.copy.call(u,i),u.color.copy(i.color),u.map=i.map,u.sizeAttenuation=!1,this.cache.add(s,u)),i=u}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let u=this.cache.get(s);u||(u=new qs,Si.prototype.copy.call(u,i),u.color.copy(i.color),u.map=i.map,this.cache.add(s,u)),i=u}if(r||a||o){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),o&&(s+="flat-shading:");let u=this.cache.get(s);u||(u=i.clone(),a&&(u.vertexColors=!0),o&&(u.flatShading=!0),r&&(u.normalScale&&(u.normalScale.y*=-1),u.clearcoatNormalScale&&(u.clearcoatNormalScale.y*=-1)),this.cache.add(s,u),this.associations.set(u,this.associations.get(i))),i=u}n.material=i}getMaterialType(){return En}loadMaterial(n){const t=this,i=this.json,r=this.extensions,a=i.materials[n];let o;const s={},u=a.extensions||{},f=[];if(u[We.KHR_MATERIALS_UNLIT]){const v=r[We.KHR_MATERIALS_UNLIT];o=v.getMaterialType(),f.push(v.extendParams(s,a,t))}else{const v=a.pbrMetallicRoughness||{};if(s.color=new Ye(1,1,1),s.opacity=1,Array.isArray(v.baseColorFactor)){const m=v.baseColorFactor;s.color.setRGB(m[0],m[1],m[2],Ht),s.opacity=m[3]}v.baseColorTexture!==void 0&&f.push(t.assignTexture(s,"map",v.baseColorTexture,rn)),s.metalness=v.metallicFactor!==void 0?v.metallicFactor:1,s.roughness=v.roughnessFactor!==void 0?v.roughnessFactor:1,v.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(s,"metalnessMap",v.metallicRoughnessTexture)),f.push(t.assignTexture(s,"roughnessMap",v.metallicRoughnessTexture))),o=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(n)}),f.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(n,s)})))}a.doubleSided===!0&&(s.side=Xt);const g=a.alphaMode||Ti.OPAQUE;if(g===Ti.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,g===Ti.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==Un&&(f.push(t.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new Be(1,1),a.normalTexture.scale!==void 0)){const v=a.normalTexture.scale;s.normalScale.set(v,v)}if(a.occlusionTexture!==void 0&&o!==Un&&(f.push(t.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==Un){const v=a.emissiveFactor;s.emissive=new Ye().setRGB(v[0],v[1],v[2],Ht)}return a.emissiveTexture!==void 0&&o!==Un&&f.push(t.assignTexture(s,"emissiveMap",a.emissiveTexture,rn)),Promise.all(f).then(function(){const v=new o(s);return a.name&&(v.name=a.name),kt(v,a),t.associations.set(v,{materials:n}),a.extensions&&ln(r,v,a),v})}createUniqueName(n){const t=js.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function a(s){return i[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(u){return _a(u,s,t)})}const o=[];for(let s=0,u=n.length;s<u;s++){const f=n[s],g=Yh(f),v=r[g];if(v)o.push(v.promise);else{let m;f.extensions&&f.extensions[We.KHR_DRACO_MESH_COMPRESSION]?m=a(f):m=_a(new mn,f,t),f.mode===Ut.TRIANGLE_STRIP?m=m.then(_=>ua(_,Za)):f.mode===Ut.TRIANGLE_FAN&&(m=m.then(_=>ua(_,Di))),r[g]={primitive:f,promise:m},o.push(m)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,r=this.extensions,a=i.meshes[n],o=a.primitives,s=[];for(let u=0,f=o.length;u<f;u++){const g=o[u].material===void 0?zh(this.cache):this.getDependency("material",o[u].material);s.push(g)}return s.push(t.loadGeometries(o)),Promise.all(s).then(async function(u){const f=u.slice(0,u.length-1),g=u[u.length-1],v=[];for(let _=0,M=g.length;_<M;_++){const y=g[_],p=o[_];let d;const T=f[_];if(p.mode===Ut.TRIANGLES||p.mode===Ut.TRIANGLE_STRIP||p.mode===Ut.TRIANGLE_FAN||p.mode===void 0){const C=a.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");C&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=C&&x?new Zs(y,T):new yt(y,T),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(p.mode===Ut.LINES)d=new $s(y,T);else if(p.mode===Ut.LINE_STRIP)d=new Qs(y,T);else if(p.mode===Ut.LINE_LOOP)d=new Js(y,T);else if(p.mode===Ut.POINTS)d=new el(y,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&Kh(d,a),d.name=t.createUniqueName(a.name||"mesh_"+n),kt(d,a),p.extensions&&ln(r,d,p),t.assignFinalMaterial(d),v.push(d)}for(let _=0,M=v.length;_<M;_++)t.associations.set(v[_],{meshes:n,primitives:_});if(v.length===1)return a.extensions&&ln(r,v[0],a),v[0];const m=new Jn;a.extensions&&ln(r,m,a),t.associations.set(m,{meshes:n});for(let _=0,M=v.length;_<M;_++)m.add(v[_]);return m})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Gn(oi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new La(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),kt(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const a=r.pop(),o=r,s=[],u=[];for(let f=0,g=o.length;f<g;f++){const v=o[f];if(v){s.push(v);const m=new Gt;a!==null&&m.fromArray(a.array,f*16),u.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new tl(s,u)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],a=r.name?r.name:"animation_"+n,o=[],s=[],u=[],f=[],g=[];for(let v=0,m=r.channels.length;v<m;v++){const _=r.channels[v],M=r.samplers[_.sampler],y=_.target,p=y.node,d=r.parameters!==void 0?r.parameters[M.input]:M.input,T=r.parameters!==void 0?r.parameters[M.output]:M.output;y.node!==void 0&&(o.push(this.getDependency("node",p)),s.push(this.getDependency("accessor",d)),u.push(this.getDependency("accessor",T)),f.push(M),g.push(y))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(u),Promise.all(f),Promise.all(g)]).then(function(v){const m=v[0],_=v[1],M=v[2],y=v[3],p=v[4],d=[];for(let C=0,x=m.length;C<x;C++){const R=m[C],A=_[C],l=M[C],S=y[C],B=p[C];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const D=i._createAnimationTracks(R,A,l,S,B);if(D)for(let N=0;N<D.length;N++)d.push(D[N])}const T=new nl(a,void 0,d);return kt(T,r),T})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){const o=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&o.traverse(function(s){if(s.isMesh)for(let u=0,f=r.weights.length;u<f;u++)s.morphTargetInfluences[u]=r.weights[u]}),o})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],a=i._loadNodeShallow(n),o=[],s=r.children||[];for(let f=0,g=s.length;f<g;f++)o.push(i.getDependency("node",s[f]));const u=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(o),u]).then(function(f){const g=f[0],v=f[1],m=f[2];m!==null&&g.traverse(function(_){_.isSkinnedMesh&&_.bind(m,jh)});for(let _=0,M=v.length;_<M;_++)g.add(v[_]);if(g.userData.pivot!==void 0&&v.length>0){const _=g.userData.pivot,M=v[0];g.pivot=new de().fromArray(_),g.position.x-=_[0],g.position.y-=_[1],g.position.z-=_[2],M.position.set(0,0,0),delete g.userData.pivot}return g})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const a=t.nodes[n],o=a.name?r.createUniqueName(a.name):"",s=[],u=r._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(n)});return u&&s.push(u),a.camera!==void 0&&s.push(r.getDependency("camera",a.camera).then(function(f){return r._getNodeRef(r.cameraCache,a.camera,f)})),r._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(n)}).forEach(function(f){s.push(f)}),this.nodeCache[n]=Promise.all(s).then(function(f){let g;if(a.isBone===!0?g=new il:f.length>1?g=new Jn:f.length===1?g=f[0]:g=new eo,g!==f[0])for(let v=0,m=f.length;v<m;v++)g.add(f[v]);if(a.name&&(g.userData.name=a.name,g.name=o),kt(g,a),a.extensions&&ln(i,g,a),a.matrix!==void 0){const v=new Gt;v.fromArray(a.matrix),g.applyMatrix4(v)}else a.translation!==void 0&&g.position.fromArray(a.translation),a.rotation!==void 0&&g.quaternion.fromArray(a.rotation),a.scale!==void 0&&g.scale.fromArray(a.scale);if(!r.associations.has(g))r.associations.set(g,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){const v=r.associations.get(g);r.associations.set(g,{...v})}return r.associations.get(g).nodes=n,g}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,a=new Jn;i.name&&(a.name=r.createUniqueName(i.name)),kt(a,i),i.extensions&&ln(t,a,i);const o=i.nodes||[],s=[];for(let u=0,f=o.length;u<f;u++)s.push(r.getDependency("node",o[u]));return Promise.all(s).then(function(u){for(let g=0,v=u.length;g<v;g++){const m=u[g];m.parent!==null?a.add(_h(m)):a.add(m)}const f=g=>{const v=new Map;for(const[m,_]of r.associations)(m instanceof Si||m instanceof yi)&&v.set(m,_);return g.traverse(m=>{const _=r.associations.get(m);_!=null&&v.set(m,_)}),v};return r.associations=f(a),a})}_createAnimationTracks(n,t,i,r,a){const o=[],s=n.name?n.name:n.uuid,u=[];function f(_){_.morphTargetInfluences&&u.push(_.name?_.name:_.uuid)}en[a.path]===en.weights?(f(n),n.isGroup&&n.children.forEach(f)):u.push(s);let g;switch(en[a.path]){case en.weights:g=Vr;break;case en.rotation:g=kr;break;case en.translation:case en.scale:g=Hr;break;default:switch(i.itemSize){case 1:g=Vr;break;case 2:case 3:default:g=Hr;break}break}const v=r.interpolation!==void 0?Wh[r.interpolation]:to,m=this._getArrayFromAccessor(i);for(let _=0,M=u.length;_<M;_++){const y=new g(u[_]+"."+en[a.path],t.array,m,v);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Fi(t.constructor),r=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof kr?kh:Eo;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $h(e,n,t){const i=n.attributes,r=new no;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],u=s.min,f=s.max;if(u!==void 0&&f!==void 0){if(r.set(new de(u[0],u[1],u[2]),new de(f[0],f[1],f[2])),s.normalized){const g=Fi(xn[s.componentType]);r.min.multiplyScalar(g),r.max.multiplyScalar(g)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=n.targets;if(a!==void 0){const s=new de,u=new de;for(let f=0,g=a.length;f<g;f++){const v=a[f];if(v.POSITION!==void 0){const m=t.json.accessors[v.POSITION],_=m.min,M=m.max;if(_!==void 0&&M!==void 0){if(u.setX(Math.max(Math.abs(_[0]),Math.abs(M[0]))),u.setY(Math.max(Math.abs(_[1]),Math.abs(M[1]))),u.setZ(Math.max(Math.abs(_[2]),Math.abs(M[2]))),m.normalized){const y=Fi(xn[m.componentType]);u.multiplyScalar(y)}s.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}e.boundingBox=r;const o=new ol;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=o}function _a(e,n,t){const i=n.attributes,r=[];function a(o,s){return t.getDependency("accessor",o).then(function(u){e.setAttribute(s,u)})}for(const o in i){const s=Oi[o]||o.toLowerCase();s in e.attributes||r.push(a(i[o],s))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});r.push(o)}return lt.workingColorSpace!==Ht&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),kt(e,n),$h(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?Xh(e,n.targets,t):e})}const ga={type:"change"},Vi={type:"start"},Mo={type:"end"},Zn=new ll,va=new ya,Qh=Math.cos(70*oi.DEG2RAD),ht=new de,wt=2*Math.PI,et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ri=1e-6;class Jh extends sl{constructor(n,t=null){super(n,t),this.state=et.NONE,this.target=new de,this.cursor=new de,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mn.ROTATE,MIDDLE:Mn.DOLLY,RIGHT:Mn.PAN},this.touches={ONE:vn.ROTATE,TWO:vn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new de,this._lastQuaternion=new zn,this._lastTargetPosition=new de,this._quat=new zn().setFromUnitVectors(n.up,new de(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ii,this._sphericalDelta=new Ii,this._scale=1,this._panOffset=new de,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new de,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tp.bind(this),this._onPointerDown=ep.bind(this),this._onPointerUp=np.bind(this),this._onContextMenu=cp.bind(this),this._onMouseWheel=ap.bind(this),this._onKeyDown=op.bind(this),this._onTouchStart=sp.bind(this),this._onTouchMove=lp.bind(this),this._onMouseDown=ip.bind(this),this._onMouseMove=rp.bind(this),this._interceptControlDown=fp.bind(this),this._interceptControlUp=up.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(n){this._cursorStyle=n,n==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ga),this.update(),this.state=et.NONE}pan(n,t){this._pan(n,t),this.update()}dollyIn(n){this._dollyIn(n),this.update()}dollyOut(n){this._dollyOut(n),this.update()}rotateLeft(n){this._rotateLeft(n),this.update()}rotateUp(n){this._rotateUp(n),this.update()}update(n=null){const t=this.object.position;ht.copy(t).sub(this.target),ht.applyQuaternion(this._quat),this._spherical.setFromVector3(ht),this.autoRotate&&this.state===et.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=wt:i>Math.PI&&(i-=wt),r<-Math.PI?r+=wt:r>Math.PI&&(r-=wt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(ht.setFromSpherical(this._spherical),ht.applyQuaternion(this._quatInverse),t.copy(this.target).add(ht),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const s=ht.length();o=this._clampDistance(s*this._scale);const u=s-o;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),a=!!u}else if(this.object.isOrthographicCamera){const s=new de(this._mouse.x,this._mouse.y,0);s.unproject(this.object);const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=u!==this.object.zoom;const f=new de(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(s),this.object.updateMatrixWorld(),o=ht.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Zn.origin.copy(this.object.position),Zn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zn.direction))<Qh?this.object.lookAt(this.target):(va.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zn.intersectPlane(va,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Ri||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ri||this._lastTargetPosition.distanceToSquared(this.target)>Ri?(this.dispatchEvent(ga),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?wt/60*this.autoRotateSpeed*n:wt/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){ht.setFromMatrixColumn(t,0),ht.multiplyScalar(-n),this._panOffset.add(ht)}_panUp(n,t){this.screenSpacePanning===!0?ht.setFromMatrixColumn(t,1):(ht.setFromMatrixColumn(t,0),ht.crossVectors(this.object.up,ht)),ht.multiplyScalar(n),this._panOffset.add(ht)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;ht.copy(r).sub(this.target);let a=ht.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=n-i.left,a=t-i.top,o=i.width,s=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(a/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientY),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),r=.5*(n.pageX+i.x),a=.5*(n.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(n.pageX+t.x)*.5,s=(n.pageY+t.y)*.5;this._updateZoomParameters(o,s)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new Be,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function ep(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function tp(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function np(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mo),this.state=et.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function ip(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case Mn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=et.DOLLY;break;case Mn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}break;case Mn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(Vi)}function rp(e){switch(this.state){case et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function ap(e){this.enabled===!1||this.enableZoom===!1||this.state!==et.NONE||(e.preventDefault(),this.dispatchEvent(Vi),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Mo))}function op(e){this.enabled!==!1&&this._handleKeyDown(e)}function sp(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case vn.ROTATE:if(this.enableRotate===!1){this.state=et.NONE;break}this._handleTouchStartRotate(e),this.state=et.TOUCH_ROTATE;break;case vn.PAN:if(this.enablePan===!1){this.state=et.NONE;break}this._handleTouchStartPan(e),this.state=et.TOUCH_PAN;break;default:this.state=et.NONE}break;case 2:switch(this.touches.TWO){case vn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=et.TOUCH_DOLLY_PAN;break;case vn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=et.TOUCH_DOLLY_ROTATE;break;default:this.state=et.NONE}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(Vi)}function lp(e){switch(this._trackPointer(e),this.state){case et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=et.NONE}}function cp(e){this.enabled!==!1&&e.preventDefault()}function fp(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function up(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class dp{constructor(n=.1,t=6){this.maxEdgeLength=n,this.maxIterations=t}modify(n){n.index!==null&&(n=n.toNonIndexed());const t=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,r=new de,a=new de,o=new de,s=new de,u=[r,a,o,s],f=new de,g=new de,v=new de,m=new de,_=[f,g,v,m],M=new Ye,y=new Ye,p=new Ye,d=new Ye,T=[M,y,p,d],C=new Be,x=new Be,R=new Be,A=new Be,l=[C,x,R,A],S=new Be,B=new Be,D=new Be,N=new Be,G=[S,B,D,N],k=n.attributes,w=k.normal!==void 0,j=k.color!==void 0,$=k.uv!==void 0,U=k.uv1!==void 0;let Q=k.position.array,W=w?k.normal.array:null,ee=j?k.color.array:null,ne=$?k.uv.array:null,Se=U?k.uv1.array:null,ye=Q,Y=W,oe=ee,Me=ne,Ce=Se,_e=0,Ie=!0;function rt(Ne,Oe,Ue){const Ze=u[Ne],$e=u[Oe],st=u[Ue];if(ye.push(Ze.x,Ze.y,Ze.z),ye.push($e.x,$e.y,$e.z),ye.push(st.x,st.y,st.z),w){const Ge=_[Ne],Qe=_[Oe],ze=_[Ue];Y.push(Ge.x,Ge.y,Ge.z),Y.push(Qe.x,Qe.y,Qe.z),Y.push(ze.x,ze.y,ze.z)}if(j){const Ge=T[Ne],Qe=T[Oe],ze=T[Ue];oe.push(Ge.r,Ge.g,Ge.b),oe.push(Qe.r,Qe.g,Qe.b),oe.push(ze.r,ze.g,ze.b)}if($){const Ge=l[Ne],Qe=l[Oe],ze=l[Ue];Me.push(Ge.x,Ge.y),Me.push(Qe.x,Qe.y),Me.push(ze.x,ze.y)}if(U){const Ge=G[Ne],Qe=G[Oe],ze=G[Ue];Ce.push(Ge.x,Ge.y),Ce.push(Qe.x,Qe.y),Ce.push(ze.x,ze.y)}}for(;Ie&&_e<t;){_e++,Ie=!1,Q=ye,ye=[],w&&(W=Y,Y=[]),j&&(ee=oe,oe=[]),$&&(ne=Me,Me=[]),U&&(Se=Ce,Ce=[]);for(let Ne=0,Oe=0,Ue=Q.length;Ne<Ue;Ne+=9,Oe+=6){r.fromArray(Q,Ne+0),a.fromArray(Q,Ne+3),o.fromArray(Q,Ne+6),w&&(f.fromArray(W,Ne+0),g.fromArray(W,Ne+3),v.fromArray(W,Ne+6)),j&&(M.fromArray(ee,Ne+0),y.fromArray(ee,Ne+3),p.fromArray(ee,Ne+6)),$&&(C.fromArray(ne,Oe+0),x.fromArray(ne,Oe+2),R.fromArray(ne,Oe+4)),U&&(S.fromArray(Se,Oe+0),B.fromArray(Se,Oe+2),D.fromArray(Se,Oe+4));const Ze=r.distanceToSquared(a),$e=a.distanceToSquared(o),st=r.distanceToSquared(o);Ze>i||$e>i||st>i?(Ie=!0,Ze>=$e&&Ze>=st?(s.lerpVectors(r,a,.5),w&&m.lerpVectors(f,g,.5),j&&d.lerpColors(M,y,.5),$&&A.lerpVectors(C,x,.5),U&&N.lerpVectors(S,B,.5),rt(0,3,2),rt(3,1,2)):$e>=Ze&&$e>=st?(s.lerpVectors(a,o,.5),w&&m.lerpVectors(g,v,.5),j&&d.lerpColors(y,p,.5),$&&A.lerpVectors(x,R,.5),U&&N.lerpVectors(B,D,.5),rt(0,1,3),rt(3,2,0)):(s.lerpVectors(r,o,.5),w&&m.lerpVectors(f,v,.5),j&&d.lerpColors(M,p,.5),$&&A.lerpVectors(C,R,.5),U&&N.lerpVectors(S,D,.5),rt(0,1,3),rt(3,1,2))):rt(0,1,2)}}const Pe=new mn;return Pe.setAttribute("position",new cn(ye,3)),w&&Pe.setAttribute("normal",new cn(Y,3)),j&&Pe.setAttribute("color",new cn(oe,3)),$&&Pe.setAttribute("uv",new cn(Me,2)),U&&Pe.setAttribute("uv1",new cn(Ce,2)),Pe}}const Ot=.092,Tt=.07,Fn=.026,Dn=.0024,Sa=.0024,ti="'Barlow Condensed', 'Arial Narrow', sans-serif";function xo(e){let n=2654435769;for(const t of e)n=Math.imul(n^t.charCodeAt(0),2246822507);return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function hp(){const e=new io,n=Fn/2,t=-.028,i=.0045,r=Tt/2-.0025,a=.009,o=.012;e.moveTo(-n,t+i),e.lineTo(-n,-n),e.absarc(0,-n,n,Math.PI,0,!0),e.lineTo(n,t+i),e.quadraticCurveTo(n,t,n+i,t),e.lineTo(r-a,t),e.quadraticCurveTo(r,t,r,t-a),e.lineTo(Tt/2,-Ot+o),e.quadraticCurveTo(Tt/2,-Ot,Tt/2-o,-Ot),e.quadraticCurveTo(0,-Ot-.0014,-Tt/2+o,-Ot),e.quadraticCurveTo(-Tt/2,-Ot,-Tt/2,-Ot+o),e.lineTo(-r,t-a),e.quadraticCurveTo(-r,t,-r+a,t),e.lineTo(-n-i,t),e.quadraticCurveTo(-n,t,-n,t+i);const s=new ro;return s.absarc(0,-n,.0036,0,Math.PI*2,!0),e.holes.push(s),e}function Ea(e,n){const t=[];for(let i=0;i<e.length;i++){const r=e[i],a=e[(i+1)%e.length],o=Math.max(1,Math.ceil(r.distanceTo(a)/n));for(let s=0;s<o;s++)t.push(r.clone().lerp(a,s/o))}return t}const vt=1024,Nt=Math.round(vt*(Ot+.002)/Tt),Ma=e=>(e+Tt/2)/Tt*vt,fn=e=>-e/(Ot+.002)*Nt;function bi(e,n){e.beginPath(),n.forEach((t,i)=>i?e.lineTo(Ma(t.x),fn(t.y)):e.moveTo(Ma(t.x),fn(t.y))),e.closePath()}function hn(e=vt,n=Nt){const t=document.createElement("canvas");return t.width=e,t.height=n,t}function gn(e,n,t=vt,i=Nt){const r=Math.max(2,n),a=Math.max(2,Math.round(n*i/t)),o=hn(r,a),s=o.getContext("2d"),u=s.createImageData(r,a);for(let v=0;v<r*a;v++){const m=Math.floor(e()*256);u.data.set([m,m,m,255],v*4)}s.putImageData(u,0,0);const f=hn(t,i),g=f.getContext("2d");return g.imageSmoothingEnabled=!0,g.imageSmoothingQuality="high",g.drawImage(o,0,0,t,i),f}function pp(e,n,t,i=6){const r=gn(e,n),a=r.getContext("2d"),o=a.getImageData(0,0,vt,Nt),s=o.data;for(let u=0;u<s.length;u+=4){const f=Math.max(0,Math.min(1,(s[u]/255-t)*i));s[u]=s[u+1]=s[u+2]=255,s[u+3]=f*255}return a.putImageData(o,0,0),r}function mp(e,n,t,i){const r=xo(n+"·tag"),a=t.wear,s=n.replace(/\D/g,"").slice(-5)||"—",u=hn(),f=u.getContext("2d");f.fillStyle="#16130d",f.textAlign="center",f.textBaseline="alphabetic";const g=vt/2;f.font=`600 64px ${ti}`,f.fillText("KZ",g,fn(-.046)),f.font=`700 330px ${ti}`;const v=f.measureText(s).width,m=Math.min(1,vt*.8/v);f.save(),f.translate(g,fn(-.0735)),f.scale(m,1),f.fillText(s,0,0),f.restore(),f.font=`600 74px ${ti}`,f.fillText(n,g,fn(-.0845),vt*.82),f.globalCompositeOperation="destination-out";const _=400+a*2600;for(let R=0;R<_;R++){f.globalAlpha=.3+r()*.7;const A=.8+r()*(1.2+a*2.2);f.fillRect(r()*vt,r()*Nt,A,A*(.5+r()))}for(let R=0;R<30+a*160;R++){f.globalAlpha=.15+r()*.45,f.lineWidth=1+r()*2.5;const A=r()*vt,l=Nt*(.3+r()*.7),S=(r()-.5)*.8;f.beginPath(),f.moveTo(A,l),f.lineTo(A+Math.cos(S)*(15+r()*70),l+Math.sin(S)*(15+r()*70)),f.stroke()}if(t.scuff.length){const R=v*m/s.length,A=-.35+r()*.3,l=g-v*m/2;f.globalAlpha=1;for(const S of t.scuff){const B=l+S*R,D=fn(-.0735)-250;for(let N=0;N<4;N++){const G=B+r()*R,k=D+40+r()*200,w=40+r()*70,j=f.createRadialGradient(G,k,0,G,k,w);j.addColorStop(0,"rgba(0,0,0,0.85)"),j.addColorStop(1,"rgba(0,0,0,0)"),f.globalAlpha=1,f.fillStyle=j,f.fillRect(G-w,k-w,w*2,w*2)}for(let N=0;N<70;N++){f.lineWidth=1.5+r()*7,f.globalAlpha=.25+r()*.6;const G=D+r()*260,k=B+r()*R*.8,w=A+(r()-.5)*.45,j=25+r()*80;f.beginPath(),f.moveTo(k,G),f.quadraticCurveTo(k+Math.cos(w)*j*.5,G+Math.sin(w)*j*.5+(r()-.5)*10,k+Math.cos(w)*j,G+Math.sin(w)*j),f.stroke()}}}f.globalCompositeOperation="source-over",f.globalAlpha=1;const M=e.color.getContext("2d");M.fillStyle="#eeb20f",M.fillRect(0,0,vt,Nt),M.globalCompositeOperation="soft-light",M.globalAlpha=.32,M.drawImage(gn(r,7),0,0),M.globalAlpha=.12,M.drawImage(gn(r,180),0,0),M.globalCompositeOperation="source-over",M.save(),bi(M,i),M.clip(),M.globalAlpha=.16+a*.3,M.strokeStyle="#4b3b1c",M.lineWidth=Sa/Tt*vt*2.4,M.filter="blur(6px)",bi(M,i),M.stroke(),M.filter="none",M.restore(),M.save(),M.filter="blur(0.7px)",M.globalAlpha=.94,M.drawImage(u,0,0),M.restore();const y=hn(),p=y.getContext("2d");p.drawImage(pp(r,9,.52-a*.12,3),0,0),p.globalCompositeOperation="source-in";const d=p.createLinearGradient(0,fn(-.03),0,Nt);d.addColorStop(0,"rgba(70,55,30,0.05)"),d.addColorStop(.65,`rgba(70,55,30,${.18+a*.3})`),d.addColorStop(1,`rgba(55,42,22,${.4+a*.45})`),p.fillStyle=d,p.fillRect(0,0,vt,Nt),M.drawImage(y,0,0);for(let R=0;R<10+a*50;R++)M.globalAlpha=.08+r()*.25,M.fillStyle=r()<.5?"#3d301a":"#6a5532",M.beginPath(),M.ellipse(r()*vt,Nt*(.45+r()*.55),2+r()*9,2+r()*6,r()*3,0,Math.PI*2),M.fill();M.globalAlpha=1;const T=[];for(let R=0;R<8+a*40;R++){const A=r()*vt,l=Nt*(.2+r()*.8),S=(r()-.5)*1.4+(r()<.5?0:Math.PI/2)*.3,B=20+r()*160;T.push([A,l,A+Math.cos(S)*B,l+Math.sin(S)*B,.5+r()*1.1])}M.strokeStyle="rgba(255,232,160,0.22)";for(const[R,A,l,S,B]of T)M.lineWidth=B,M.beginPath(),M.moveTo(R,A),M.lineTo(l,S),M.stroke();const C=e.rough.getContext("2d");C.fillStyle="rgb(150,150,150)",C.fillRect(0,0,vt,Nt),C.globalAlpha=.25,C.drawImage(gn(r,120),0,0),C.globalAlpha=.5,C.drawImage(u,0,0),C.globalAlpha=1,C.globalCompositeOperation="lighten",C.filter="brightness(3.2)",C.drawImage(y,0,0),C.filter="none",C.globalCompositeOperation="source-over",C.strokeStyle="rgb(205,205,205)";for(const[R,A,l,S,B]of T)C.lineWidth=B+1,C.beginPath(),C.moveTo(R,A),C.lineTo(l,S),C.stroke();const x=e.bump.getContext("2d");x.fillStyle="rgb(110,110,110)",x.fillRect(0,0,vt,Nt),x.save(),x.filter="blur(3px)",x.strokeStyle="rgb(200,200,200)",x.lineWidth=Sa/Tt*vt*2,bi(x,i),x.stroke(),x.restore(),x.globalAlpha=.22,x.drawImage(gn(r,340),0,0),x.globalAlpha=.12,x.drawImage(gn(r,40),0,0),x.globalAlpha=1,x.strokeStyle="rgb(60,60,60)";for(const[R,A,l,S,B]of T)x.lineWidth=B,x.beginPath(),x.moveTo(R,A),x.lineTo(l,S),x.stroke()}function _p(e,n={}){const t=xo(e),i={wear:n.wear??.25+t()*.5,scuff:n.scuff??[]},{shape:r,holes:a}=hp().extractPoints(28),o=Ea(r,.0018),s=new io(o);s.holes=a.map(U=>new ro(Ea(U,.0012)));const u=new cl(s,{depth:Dn,bevelEnabled:!0,bevelThickness:5e-4,bevelSize:5e-4,bevelSegments:2,curveSegments:1}),f=U=>{const Q=new mn;for(const W of["position","normal","uv"]){const ee=u.attributes[W];Q.setAttribute(W,new dn(ee.array.slice(U.start*ee.itemSize,(U.start+U.count)*ee.itemSize),ee.itemSize))}return Q},g=new dp(.0028,6).modify(f(u.groups[0])),v=f(u.groups[1]);g.deleteAttribute("uv"),v.deleteAttribute("uv");const m=mh([g,v],!0);u.dispose(),g.dispose(),v.dispose(),m.translate(0,Fn/2,-Dn/2);const _=m.attributes.position,M=m.attributes.normal,y=new Float32Array(_.count*2),p=Ot-Fn/2,d=.0016+t()*.0012,T=.003+t()*.003,C=(t()-.5)*.004;for(let U=0;U<_.count;U++){const Q=_.getX(U),W=_.getY(U),ee=_.getZ(U),ne=(Q+Tt/2)/Tt;y[U*2]=ee<0?1-ne:ne,y[U*2+1]=1- -(W-Fn/2)/(Ot+.002);const Se=Math.min(1,Math.max(0,-W/p)),ye=Q/(Tt/2),Y=Se*Se*(3-2*Se),oe=(6*Se-6*Se*Se)*(-1/p),Me=-d*ye*ye*Y+T*Se*Se+C*ye*Se,Ce=(-d*2*ye*Y+C*Se)/(Tt/2),_e=-d*ye*ye*oe+(T*2*Se+C*ye)*(W<0?-1/p:0);_.setZ(U,ee+Me);const Ie=M.getX(U),rt=M.getY(U),Pe=M.getZ(U),Ne=new de(Ie-Ce*Pe,rt-_e*Pe,Pe).normalize();M.setXYZ(U,Ne.x,Ne.y,Ne.z)}m.setAttribute("uv",new dn(y,2));const x={color:hn(),rough:hn(),bump:hn()},R=[x.color,x.rough,x.bump].map((U,Q)=>{const W=new ao(U);return Q===0&&(W.colorSpace=rn),W.anisotropy=8,W}),A=()=>{var U,Q;for(const W of Object.values(x))(Q=(U=W.getContext("2d")).reset)==null||Q.call(U);mp(x,e,i,o),R.forEach(W=>W.needsUpdate=!0)};A(),document.fonts&&!document.fonts.check(`700 100px ${ti}`)&&Promise.all([document.fonts.load("700 100px 'Barlow Condensed'"),document.fonts.load("600 100px 'Barlow Condensed'")]).then(A).catch(()=>{});const l=new Ft({map:R[0],roughnessMap:R[1],roughness:1,bumpMap:R[2],bumpScale:1.6,specularIntensity:.55}),S=new En({color:13212952,roughness:.7}),B=new yt(m,[l,S]);B.castShadow=B.receiveShadow=!0;const D=new En({color:14265116,roughness:.62}),N=new yt(new fl([new Be(.0033,.0036),new Be(.0036,.0052),new Be(.0058,.0058),new Be(.0079,.0047),new Be(.0094,.0014),new Be(.0103,0)],40),D);N.rotation.x=Math.PI/2,N.position.z=Dn/2-2e-4;const G=new En({color:10254866,roughness:.55}),k=new yt(new ul(.0032,.004,24),G);k.rotation.x=Math.PI/2,k.position.z=Dn/2+.0028;const w=new yt(new dl(.0026,.0026,.016,20),D);w.rotation.x=Math.PI/2,w.position.set(0,0,-.007);const j=new yt(new hl(.0115,32,12,0,Math.PI*2,0,Math.PI*.32),D);j.rotation.x=-Math.PI/2,j.scale.set(1,.45,1),j.position.set(0,0,-.0125);for(const U of[N,k,w,j])U.castShadow=!0;const $=new Jn;return $.add(B,N,k,w,j),{group:$,center:new de(0,Fn/2-Ot*.62,Dn+T*.4),dispose(){m.dispose(),R.forEach(U=>U.dispose()),l.dispose(),S.dispose(),D.dispose(),G.dispose();for(const U of[N,k,w,j])U.geometry.dispose()}}}const gp=[["udder_fl",.58,.3,.31,0],["udder_fr",.42,.3,.31,0],["udder_rl",.58,.31,.22,0],["udder_rr",.42,.31,.22,0],["hoof_fl",.62,.04,.74,.4],["hoof_fr",.38,.04,.74,.4],["hoof_rl",.62,.04,.17,.3],["hoof_rr",.38,.04,.17,.3],["uterus",.5,.62,.1,0],["metabolic",.5,.5,.45,0]],vp=460552,xa="boviid.tagAnchor";function Sp(e,n,t,i){if(!n.endsWith(".model.json")){e.load(n,t,void 0,i);return}fetch(n).then(r=>r.ok?r.json():Promise.reject(new Error(`HTTP ${r.status}`))).then(r=>{const a=atob(r.glb),o=new Uint8Array(a.length);for(let s=0;s<a.length;s++)o[s]=a.charCodeAt(s);e.parse(o.buffer,n.slice(0,n.lastIndexOf("/")+1),t,i)}).catch(i)}function Mp(e,n){var L,At;let t;try{t=new ph({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return(L=n.onState)==null||L.call(n,"no-webgl"),null}(At=n.onState)==null||At.call(n,"loading"),t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.outputColorSpace=rn,t.toneMapping=Gi,t.toneMappingExposure=1.22,t.shadowMap.enabled=!0,t.shadowMap.type=Bn,t.domElement.setAttribute("aria-label","3D-модель. Перетащите, чтобы повернуть; колесо или щипок — приблизить."),t.domElement.tabIndex=0,e.appendChild(t.domElement);const i=new pl;t.setClearColor(0,0);const r=new Ye(n.bg||vp);i.fog=new ml(r,4.2,10.5);const a=new Gn(30,1,.03,60);a.position.set(4.6,1.9,5.2),i.add(a);const o=document.createElement("canvas");o.width=o.height=256;{const he=o.getContext("2d"),se=he.createRadialGradient(128,128,0,128,128,128);se.addColorStop(0,"#fff"),se.addColorStop(.3,"#fff"),se.addColorStop(.62,"rgb(110,110,110)"),se.addColorStop(.85,"rgb(22,22,22)"),se.addColorStop(1,"#000"),he.fillStyle=se,he.fillRect(0,0,256,256)}const s=new yt(new _l(4.6,128),new En({color:14210252,roughness:.96,transparent:!0,alphaMap:new ao(o)}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.renderOrder=-1,i.add(s);const u=new Qa(16774374,190,22,.5,1,2);u.position.set(.4,7.2,1.4),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.radius=6,i.add(u,u.target),i.add(new gl(16775406,r,.55));const f=new Ni(16774892,1.5);f.position.set(.6,.9,0),f.target.position.set(0,-.2,-1),a.add(f,f.target);const g=new Ni(13227775,.6);g.position.set(-4,3,-5),i.add(g);const v=new Ja(16774374,0,3,2);a.add(v);let m=0;const _=new Jh(a,t.domElement);_.enableDamping=!n.reducedMotion,_.dampingFactor=.07,_.enablePan=!1,_.minDistance=.3,_.maxDistance=9,_.maxPolarAngle=Math.PI/2-.04;const M=document.createElement("button");M.className="hs",M.type="button",M.setAttribute("aria-label",`Ушная бирка: ИНЖ ${n.tagLines.inzh}. Приблизить`);const y=document.createElement("span");y.className="hs-tip",y.textContent=`Ушная бирка · ${n.tagLines.inzh}`,M.appendChild(y),e.appendChild(M);const p=document.createElement("div");p.className="marks",e.appendChild(p);let d=[],T=null,C,x=null,R=null,A=0;const l={pos:new de,quat:new zn,set:!1},S=new no,B=new de,D=new de,N={pos:new de,target:new de},G={t:1,speed:1.25};let k=!1,w=!1,j=null;_.addEventListener("start",()=>w=!0);function $(){var xe;const he=((xe=n.coat)==null?void 0:xe.scale)??1,se=B.length()/2/he,V=oi.degToRad(a.fov),Te=2*Math.atan(Math.tan(V/2)*a.aspect),ce=se/Math.sin(Math.min(V,Te)/2)*.98;N.target.set(D.x,B.y/he*.44,D.z),N.pos.copy(N.target).addScaledVector(new de(.62,.22,.78).normalize(),ce),a.position.copy(N.pos),_.target.copy(N.target),u.target.position.set(D.x,0,D.z),u.position.set(D.x+.4,7.2,D.z+1.4),_.update()}function U(he,se,V=1.25){if(G.speed=V,n.reducedMotion){a.position.copy(he),_.target.copy(se),G.t=1;return}G.from={pos:a.position.clone(),target:_.target.clone()},G.to={pos:he,target:se},G.t=0}let Q=null,W=1,ee=.42;const ne=new de,Se=new de,ye=new de(0,0,1),Y=new de(0,1,0),oe=new El;function Me(he,se,V,Te){if(!x)return;let ce=he.clone(),xe=(Te??se).clone();if(!V){oe.set(he.clone().addScaledVector(se,.25),se.clone().negate());const J=oe.intersectObject(x,!0)[0];J&&J.distance<.5&&(ce=J.point.clone(),J.face&&(xe=J.face.normal.clone().transformDirection(J.object.matrixWorld)))}const E=new de(xe.x,0,xe.z);E.lengthSq()<1e-4&&E.set(se.x,0,se.z),E.normalize(),ye.copy(E),Q||(Q=_p(n.tagLines.inzh),i.add(Q.group));const c=Q.group,I=new de().crossVectors(Y,E).normalize();c.quaternion.setFromRotationMatrix(new Gt().makeBasis(I,Y,E)),c.rotateX(-.18),c.rotateZ(.06),c.position.copy(ce).addScaledVector(xe.normalize(),.009),c.scale.setScalar(W),c.updateMatrixWorld(!0),ne.copy(Q.center).applyMatrix4(c.matrixWorld),l.pos.copy(c.position),l.quat.copy(c.quaternion),l.set=!0,Se.set(0,.004,.006).applyMatrix4(c.matrixWorld)}function Ce(){var ce;if(!Q)return;const he=ye.clone().add(new de(0,.22,0)).normalize(),se=ee/Math.min(1,Math.max(.45,a.aspect)),V=ne.clone().addScaledVector(he,se),Te=ne.clone();window.matchMedia("(max-width: 900px)").matches&&(Te.y-=se*.12,V.y-=se*.12),U(V,Te),k=!0,m=.18,M.classList.add("focused"),(ce=n.onTag)==null||ce.call(n,!0)}function _e(){var he;U(N.pos.clone(),N.target.clone()),k=!1,m=0,M.classList.remove("focused"),(he=n.onTag)==null||he.call(n,!1)}M.addEventListener("click",he=>{he.stopPropagation(),k?_e():Ce()});let Ie=!0;const rt=new gh;(n.configUrl?fetch(n.configUrl).then(he=>he.ok?he.json():{}).catch(()=>({})):Promise.resolve({})).then(he=>{Sp(rt,n.modelUrl,se=>{var I,J;if(!Ie)return;const V=se.scene;V.traverse(z=>{const te=z;te.isMesh&&(te.castShadow=!0,te.receiveShadow=!0)}),he.yaw&&(V.rotation.y=he.yaw),S.setFromObject(V);const Te=S.getSize(new de);V.scale.multiplyScalar(2.4/Math.max(Te.x,Te.z,1e-6)),S.setFromObject(V);const ce=S.getCenter(new de);if(V.position.x-=ce.x,V.position.z-=ce.z,V.position.y-=S.min.y,i.add(V),S.setFromObject(V),n.coat&&n.coat.scale!==1){V.scale.multiplyScalar(n.coat.scale),S.setFromObject(V);const z=S.getCenter(new de);V.position.x-=z.x,V.position.z-=z.z,V.position.y-=S.min.y,S.setFromObject(V)}S.getSize(B),S.getCenter(D),n.coat&&(R=Sl(V,S,n.coat)),x=V;let xe=null;try{xe=JSON.parse(localStorage.getItem(xa)??"null")}catch{}const E=xe??he.tag??[.888,.912,.8125],c=new de(...he.out??[.53,0,.85]).normalize();if(W=he.tagScale??1,ee=he.dist??.42,Me(new de(S.min.x+E[0]*B.x,S.min.y+E[1]*B.y,S.min.z+E[2]*B.z),c,!1),$(),n.hero){const z=_.getAzimuthalAngle(),te=_.getPolarAngle(),re=a.position.distanceTo(_.target);_.minAzimuthAngle=z-.7,_.maxAzimuthAngle=z+.7,_.minPolarAngle=Math.max(.7,te-.3),_.maxPolarAngle=Math.min(Math.PI/2-.05,te+.15),_.minDistance=re*.7,_.maxDistance=re*1.3,j={az:z,target:_.target.clone(),d:re},M.style.display="none",(I=n.onState)==null||I.call(n,"model"),T&&Et(T.list,T.pick);return}if(!n.reducedMotion){const z=N.pos.clone().sub(N.target).applyAxisAngle(Y,-.45).multiplyScalar(1.35).add(N.target);z.y+=.4,a.position.copy(z),_.update(),U(N.pos.clone(),N.target.clone(),.55)}M.classList.add("on"),(J=n.onState)==null||J.call(n,"model"),T&&Et(T.list,T.pick)},()=>{var se;return Ie&&((se=n.onState)==null?void 0:se.call(n,"error"))})});const Ne=new Be,Oe=new de,Ue=(he,se,V)=>{let Te=null,ce=Math.max(34,Math.min(V.width,V.height)*.075);for(const[xe,E,c,I,J]of gp){const z=J?6:1;for(let te=0;te<z;te++){const re=J?c+(J-c)*te/(z-1):c;Oe.set(S.min.x+E*B.x,S.min.y+re*B.y,S.min.z+I*B.z).project(a);const X=Math.hypot((Oe.x+1)/2*V.width-he,(1-Oe.y)/2*V.height-se)*(xe==="metabolic"||xe==="uterus"?1.4:1);X<ce&&(ce=X,Te=xe)}}return Te},Ze={x:0,y:0};t.domElement.addEventListener("pointerdown",he=>{Ze.x=he.clientX,Ze.y=he.clientY}),t.domElement.addEventListener("click",he=>{var xe;if(!x||Math.hypot(he.clientX-Ze.x,he.clientY-Ze.y)>6)return;const se=t.domElement.getBoundingClientRect();if(Ne.set((he.clientX-se.left)/se.width*2-1,-((he.clientY-se.top)/se.height)*2+1),oe.setFromCamera(Ne,a),!n.calibrate){if(Q&&!n.hero&&oe.intersectObject(Q.group,!0).length)k?_e():Ce();else{const E=d.length?Ue(he.clientX-se.left,he.clientY-se.top,se):null;if(!E&&!oe.intersectObject(x,!0).length)return;E&&C?C(E):A=performance.now()/1e3+1.6}return}const V=oe.intersectObject(x,!0)[0];if(!V)return;const Te=V.face?V.face.normal.clone().transformDirection(V.object.matrixWorld):new de(0,0,1);Me(V.point,Te,!0,Te);const ce=[(V.point.x-S.min.x)/B.x,(V.point.y-S.min.y)/B.y,(V.point.z-S.min.z)/B.z].map(E=>+E.toFixed(3));try{localStorage.setItem(xa,JSON.stringify(ce))}catch{}(xe=n.onCalib)==null||xe.call(n,ce)});const $e=()=>{const he=e.clientWidth||1,se=e.clientHeight||1;t.setSize(he,se,!1),a.aspect=he/se,a.updateProjectionMatrix(),x&&!w&&!k&&$()},st=new ResizeObserver($e);st.observe(e),$e();const Ge=new vl,Qe=new de,ze=new de;let bt=0;const Ct=he=>1-Math.pow(1-he,3);t.setAnimationLoop(()=>{if(!Ie)return;Ge.update();const he=Math.min(Ge.getDelta(),.1);if(G.t<1&&G.to&&G.from){G.t=Math.min(1,G.t+he*G.speed);const se=Ct(G.t);a.position.lerpVectors(G.from.pos,G.to.pos,se),_.target.lerpVectors(G.from.target,G.to.target,se)}if(v.intensity+=(m-v.intensity)*Math.min(1,he*(n.reducedMotion?60:3)),j&&!w&&!n.reducedMotion){const se=performance.now()/1e3,V=new de().subVectors(a.position,_.target),Te=new Ii().setFromVector3(V);Te.theta=j.az+Math.sin(se*.22)*.35,a.position.copy(_.target).add(new de().setFromSpherical(Te))}if(R){const se=performance.now()/1e3,V=n.reducedMotion?0:k?.12:se<A?2.2:1;if(R.amount.value+=(V-R.amount.value)*Math.min(1,he*2),R.time.value=se,Q&&l.set){const Te=R.head(se,R.amount.value);Q.group.position.copy(l.pos).sub(R.pivot).applyQuaternion(Te).add(R.pivot),Q.group.quaternion.copy(Te).multiply(l.quat)}}if(_.update(),t.render(i,a),d.length){const se=e.clientWidth,V=e.clientHeight;for(const Te of d)Qe.copy(Te.p).project(a),Te.el.style.transform=`translate(${(Qe.x+1)/2*se}px, ${(1-Qe.y)/2*V}px)`}if(Q){const se=e.clientWidth,V=e.clientHeight;if(Qe.copy(Se).project(a),M.style.transform=`translate(${(Qe.x+1)/2*se}px, ${(1-Qe.y)/2*V}px)`,x&&++bt%8===0){ze.subVectors(a.position,Se).normalize(),oe.set(Se.clone().addScaledVector(ze,.03),ze);const Te=oe.intersectObject(x,!0)[0];M.classList.toggle("on",!(Te&&Te.distance<a.position.distanceTo(Se)-.05))}}}),n.calibrate&&(window.__stage={camera:a,controls:_,scene:i});function Et(he,se){var V;if(!x){T={list:he,pick:se};return}if(p.replaceChildren(),d=[],C=he?se:void 0,!he){i.fog.near=4.2,i.fog.far=10.5;return}for(const Te of he){const ce=document.createElement("button");ce.type="button",ce.className=`mark ${Te.on?"on":""} ${Te.warn?"warn":""}`,ce.textContent=String(Te.count),ce.title=Te.label,ce.setAttribute("aria-label",`${Te.label}: ${Te.count}`),ce.addEventListener("click",xe=>{xe.stopPropagation(),se==null||se(Te.code)}),p.appendChild(ce),d.push({m:Te,el:ce,p:new de(S.min.x+Te.pos[0]*B.x,S.min.y+Te.pos[1]*B.y,S.min.z+Te.pos[2]*B.z)})}if(!k){const Te=((V=n.coat)==null?void 0:V.scale)??1,ce=new de(D.x,B.y/Te*.36,D.z),xe=oi.degToRad(a.fov),E=2*Math.atan(Math.tan(xe/2)*a.aspect),c=e.clientWidth,I=c>520?310:0,J=(c-I)/c,z=B.length()/2/Te,te=Math.atan(Math.tan(E/2)*J),re=z/Math.sin(Math.min(xe/2,te))*.92,X=new de(.8,.2,.5).normalize(),q=new de().crossVectors(X.clone().negate(),Y).normalize();ce.addScaledVector(q,re*Math.tan(E/2)*(I/c)*.8),i.fog.near=7,i.fog.far=18,U(ce.clone().addScaledVector(X,re),ce,1.1)}}return{focusTag:Ce,reset:_e,setMarks:Et,destroy(){Ie=!1,t.setAnimationLoop(null),Ge.dispose(),st.disconnect(),_.dispose(),Q==null||Q.dispose(),t.dispose(),i.traverse(he=>{var Te;const se=he;(Te=se.geometry)==null||Te.dispose();const V=se.material;(Array.isArray(V)?V:V?[V]:[]).forEach(ce=>ce.dispose())}),e.innerHTML=""}}}export{Mp as createStage};
