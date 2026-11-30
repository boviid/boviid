import{U as kt,a as _o,N as jt,S as nn,C as ze,R as go,e as it,w as je,V as Lt,l as Ki,M as Ft,F as vo,f as pa,W as Yi,g as zt,h as nt,L as Yt,H as Zt,D as Wt,B as Dt,i as mn,j as ge,p as So,k as qi,m as Eo,n as Mo,o as Mn,O as xo,q as To,r as Ro,t as Ao,u as bo,v as Co,x as Lo,y as Po,z as wo,E as Do,G as yo,I as No,J as Io,K as Uo,Z as Oo,P as ma,Q as qn,T as jn,X as Wn,Y as Pt,$ as Rn,a0 as _a,a1 as qt,a2 as Fo,a3 as Bo,a4 as ga,a5 as Go,a6 as va,a7 as Ho,a8 as Sa,a9 as Vo,aa as ko,ab as Wo,ac as _n,ad as $e,ae as ei,af as zn,ag as It,ah as Ln,ai as zo,aj as dn,ak as An,al as gn,am as Dn,an as en,ao as yn,ap as Ea,aq as ln,ar as ji,as as Xo,at as Ma,au as cn,av as vn,aw as tt,ax as Ko,ay as Pn,az as Yo,aA as ai,aB as tn,aC as qo,aD as jo,aE as Zo,aF as fn,aG as ke,aH as xa,aI as Ta,aJ as Ra,aK as Aa,aL as Zn,aM as ba,aN as Ca,aO as $o,aP as Qo,aQ as Jo,aR as es,aS as ts,aT as ns,aU as is,aV as rs,aW as Zi,aX as as,aY as Xn,aZ as os,a_ as $i,a$ as Qi,b0 as Ji,b1 as ss,b2 as er,b3 as cs,b4 as Di,b5 as Ei,b6 as La,b7 as Pa,b8 as wa,b9 as Mi,ba as Da,bb as ls,bc as fs,bd as us,be as ds,bf as ya,bg as hs,bh as ps,bi as ms,bj as oi,bk as si,bl as ci,bm as li,bn as tr,bo as nr,bp as ir,bq as rr,br as ar,bs as or,bt as sr,bu as cr,bv as lr,bw as xi,bx as fr,by as ur,bz as dr,bA as hr,bB as pr,bC as mr,bD as _r,bE as gr,bF as vr,bG as Sr,bH as Er,bI as Mr,bJ as xr,bK as Tr,bL as Rr,bM as Ar,bN as br,bO as Cr,bP as Lr,bQ as Pr,bR as Ti,bS as wr,bT as Na,bU as Dr,bV as Ia,bW as _s,bX as gs,bY as yr,bZ as Ct,b_ as vs,b$ as Ua,c0 as Oa,c1 as Fa,c2 as yi,c3 as Ba,c4 as Ga,c5 as Ha,c6 as fi,c7 as ui,c8 as Bt,c9 as $n,ca as Nn,cb as Ss,cc as Es,cd as Ms,ce as xs,cf as Ts,cg as Rs,ch as Ri,ci as As,cj as bs,ck as Cs,cl as Ls,cm as Ai,cn as Va,co as Ps,cp as wn,cq as ka,cr as Ut,cs as Wa,ct as za,cu as bi,cv as ws,cw as In,cx as Nr,cy as Xa,cz as Ds,cA as ys,cB as Ns,cC as Is,cD as Us,cE as di,cF as Os,cG as Un,cH as bn,cI as Fs,cJ as Bs,cK as Gs,cL as Hs,cM as Vs,cN as ks,cO as Kn,cP as Qn,cQ as Ws,cR as zs,cS as Xs,cT as Ks,cU as Ka,cV as Ir,cW as Ur,cX as Or,cY as Ys,cZ as Ya,c_ as qs,c$ as js,d0 as hn,d1 as un,d2 as Ci,d3 as Zs,d4 as $s,d5 as Fr,d6 as Qs,d7 as Js,d8 as qa,d9 as ec,da as tc,db as nc,dc as ic,dd as rc,de as ac,df as oc}from"./index-ClWIKk_Q.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ja(){let e=null,n=!1,t=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),t(a,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function sc(e){const n=new WeakMap;function t(s,f){const h=s.array,E=s.usage,S=h.byteLength,_=e.createBuffer();e.bindBuffer(f,_),e.bufferData(f,h,E),s.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:s.version,size:S}}function i(s,f,h){const E=f.array,S=f.updateRanges;if(e.bindBuffer(h,s),S.length===0)e.bufferSubData(h,0,E);else{S.sort((m,R)=>m.start-R.start);let _=0;for(let m=1;m<S.length;m++){const R=S[_],D=S[m];D.start<=R.start+R.count+1?R.count=Math.max(R.count,D.start+D.count-R.start):(++_,S[_]=D)}S.length=_+1;for(let m=0,R=S.length;m<R;m++){const D=S[m];e.bufferSubData(h,D.start*E.BYTES_PER_ELEMENT,E,D.start,D.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const f=n.get(s);f&&(e.deleteBuffer(f.buffer),n.delete(s))}function o(s,f){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const E=n.get(s);(!E||E.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const h=n.get(s);if(h===void 0)n.set(s,t(s,f));else if(h.version<s.version){if(h.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,s,f),h.version=s.version}}return{get:r,remove:a,update:o}}var cc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lc=`#ifdef USE_ALPHAHASH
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
#endif`,fc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pc=`#ifdef USE_AOMAP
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
#endif`,mc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_c=`#ifdef USE_BATCHING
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
#endif`,gc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ec=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mc=`#ifdef USE_IRIDESCENCE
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
#endif`,xc=`#ifdef USE_BUMPMAP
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
#endif`,Tc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ac=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dc=`#define PI 3.141592653589793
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
} // validated`,yc=`vec3 transformedNormal = objectNormal;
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
#endif`,Nc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ic=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Oc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gc=`#ifdef USE_ENVMAP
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
#endif`,Hc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vc=`#ifdef USE_ENVMAP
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
#endif`,kc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wc=`#ifdef USE_ENVMAP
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
#endif`,zc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qc=`#ifdef USE_GRADIENTMAP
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
}`,jc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$c=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jc=`#ifdef USE_ENVMAP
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
#endif`,el=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,il=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rl=`PhysicalMaterial material;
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
#endif`,al=`uniform sampler2D dfgLUT;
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
}`,ol=`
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
#endif`,sl=`#if defined( RE_IndirectDiffuse )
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
#endif`,cl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ll=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ul=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ml=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_l=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gl=`#if defined( USE_POINTS_UV )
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
#endif`,vl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,El=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ml=`#if defined( USE_MORPHCOLORS )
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
#endif`,xl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tl=`#ifdef USE_MORPHTARGETS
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
#endif`,Rl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Al=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ll=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wl=`#ifdef USE_NORMALMAP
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
#endif`,Dl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Il=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ul=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ol=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kl=`float getShadowMask() {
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
}`,Yl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ql=`#ifdef USE_SKINNING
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
#endif`,jl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zl=`#ifdef USE_SKINNING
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
#endif`,$l=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ql=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ef=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tf=`#ifdef USE_TRANSMISSION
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
#endif`,nf=`#ifdef USE_TRANSMISSION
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
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lf=`uniform sampler2D t2D;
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
}`,ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uf=`uniform float backgroundBlurriness;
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
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pf=`#include <common>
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
}`,mf=`#if DEPTH_PACKING == 3200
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
}`,_f=`#define DISTANCE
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
}`,gf=`#define DISTANCE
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`uniform float scale;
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
}`,Mf=`uniform vec3 diffuse;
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
}`,xf=`#include <common>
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
}`,Tf=`uniform vec3 diffuse;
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
}`,Rf=`#define LAMBERT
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
}`,Af=`#define LAMBERT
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
}`,bf=`#define MATCAP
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
}`,Cf=`#define MATCAP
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
}`,Lf=`#define NORMAL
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
}`,Pf=`#define NORMAL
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
}`,wf=`#define PHONG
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
}`,Df=`#define PHONG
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
}`,yf=`#define STANDARD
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
}`,Nf=`#define STANDARD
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
}`,If=`#define TOON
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
}`,Uf=`#define TOON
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
}`,Of=`uniform float size;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Bf=`#include <common>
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
}`,Gf=`uniform vec3 color;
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
}`,Hf=`uniform float rotation;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:cc,alphahash_pars_fragment:lc,alphamap_fragment:fc,alphamap_pars_fragment:uc,alphatest_fragment:dc,alphatest_pars_fragment:hc,aomap_fragment:pc,aomap_pars_fragment:mc,batching_pars_vertex:_c,batching_vertex:gc,begin_vertex:vc,beginnormal_vertex:Sc,bsdfs:Ec,iridescence_fragment:Mc,bumpmap_pars_fragment:xc,clipping_planes_fragment:Tc,clipping_planes_pars_fragment:Rc,clipping_planes_pars_vertex:Ac,clipping_planes_vertex:bc,color_fragment:Cc,color_pars_fragment:Lc,color_pars_vertex:Pc,color_vertex:wc,common:Dc,defaultnormal_vertex:yc,displacementmap_pars_vertex:Nc,displacementmap_vertex:Ic,emissivemap_fragment:Uc,emissivemap_pars_fragment:Oc,colorspace_fragment:Fc,colorspace_pars_fragment:Bc,envmap_fragment:Gc,envmap_common_pars_fragment:Hc,envmap_pars_fragment:Vc,envmap_pars_vertex:kc,envmap_physical_pars_fragment:Jc,envmap_vertex:Wc,fog_vertex:zc,fog_pars_vertex:Xc,fog_fragment:Kc,fog_pars_fragment:Yc,gradientmap_pars_fragment:qc,lightmap_pars_fragment:jc,lights_lambert_fragment:Zc,lights_lambert_pars_fragment:$c,lights_pars_begin:Qc,lights_toon_fragment:el,lights_toon_pars_fragment:tl,lights_phong_fragment:nl,lights_phong_pars_fragment:il,lights_physical_fragment:rl,lights_physical_pars_fragment:al,lights_fragment_begin:ol,lights_fragment_maps:sl,lights_fragment_end:cl,lightprobes_pars_fragment:ll,logdepthbuf_fragment:fl,logdepthbuf_pars_fragment:ul,logdepthbuf_pars_vertex:dl,logdepthbuf_vertex:hl,map_fragment:pl,map_pars_fragment:ml,map_particle_fragment:_l,map_particle_pars_fragment:gl,metalnessmap_fragment:vl,metalnessmap_pars_fragment:Sl,morphinstance_vertex:El,morphcolor_vertex:Ml,morphnormal_vertex:xl,morphtarget_pars_vertex:Tl,morphtarget_vertex:Rl,normal_fragment_begin:Al,normal_fragment_maps:bl,normal_pars_fragment:Cl,normal_pars_vertex:Ll,normal_vertex:Pl,normalmap_pars_fragment:wl,clearcoat_normal_fragment_begin:Dl,clearcoat_normal_fragment_maps:yl,clearcoat_pars_fragment:Nl,iridescence_pars_fragment:Il,opaque_fragment:Ul,packing:Ol,premultiplied_alpha_fragment:Fl,project_vertex:Bl,dithering_fragment:Gl,dithering_pars_fragment:Hl,roughnessmap_fragment:Vl,roughnessmap_pars_fragment:kl,shadowmap_pars_fragment:Wl,shadowmap_pars_vertex:zl,shadowmap_vertex:Xl,shadowmask_pars_fragment:Kl,skinbase_vertex:Yl,skinning_pars_vertex:ql,skinning_vertex:jl,skinnormal_vertex:Zl,specularmap_fragment:$l,specularmap_pars_fragment:Ql,tonemapping_fragment:Jl,tonemapping_pars_fragment:ef,transmission_fragment:tf,transmission_pars_fragment:nf,uv_pars_fragment:rf,uv_pars_vertex:af,uv_vertex:of,worldpos_vertex:sf,background_vert:cf,background_frag:lf,backgroundCube_vert:ff,backgroundCube_frag:uf,cube_vert:df,cube_frag:hf,depth_vert:pf,depth_frag:mf,distance_vert:_f,distance_frag:gf,equirect_vert:vf,equirect_frag:Sf,linedashed_vert:Ef,linedashed_frag:Mf,meshbasic_vert:xf,meshbasic_frag:Tf,meshlambert_vert:Rf,meshlambert_frag:Af,meshmatcap_vert:bf,meshmatcap_frag:Cf,meshnormal_vert:Lf,meshnormal_frag:Pf,meshphong_vert:wf,meshphong_frag:Df,meshphysical_vert:yf,meshphysical_frag:Nf,meshtoon_vert:If,meshtoon_frag:Uf,points_vert:Of,points_frag:Ff,shadow_vert:Bf,shadow_frag:Gf,sprite_vert:Hf,sprite_frag:Vf},_e={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Vt={basic:{uniforms:Ct([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ct([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ct([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ct([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ct([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ze(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ct([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ct([_e.points,_e.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ct([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ct([_e.common,_e.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ct([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ct([_e.sprite,_e.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Ct([_e.common,_e.displacementmap,{referencePosition:{value:new ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Ct([_e.lights,_e.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Vt.physical={uniforms:Ct([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const Gn={r:0,b:0,g:0},kf=new Ft,Za=new ke;Za.set(-1,0,0,0,1,0,0,0,1);function Wf(e,n,t,i,r,a){const o=new ze(0);let s=r===!0?0:1,f,h,E=null,S=0,_=null;function m(M){let P=M.isScene===!0?M.background:null;if(P&&P.isTexture){const x=M.backgroundBlurriness>0;P=n.get(P,x)}return P}function R(M){let P=!1;const x=m(M);x===null?p(o,s):x&&x.isColor&&(p(x,1),P=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function D(M,P){const x=m(P);x&&x.isCubeTexture?(h===void 0&&(h=new It(new Di(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ei(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,l){this.matrixWorld.copyPosition(l.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kf.makeRotationFromEuler(P.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Za),h.material.toneMapped=nt.getTransfer(x.colorSpace)!==tt,(E!==x||S!==x.version||_!==e.toneMapping)&&(h.material.needsUpdate=!0,E=x,S=x.version,_=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(f===void 0&&(f=new It(new La(2,2),new _n({name:"BackgroundMaterial",uniforms:Ei(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=x,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.toneMapped=nt.getTransfer(x.colorSpace)!==tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),f.material.uniforms.uvTransform.value.copy(x.matrix),(E!==x||S!==x.version||_!==e.toneMapping)&&(f.material.needsUpdate=!0,E=x,S=x.version,_=e.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null))}function p(M,P){M.getRGB(Gn,Pa(e)),t.buffers.color.setClear(Gn.r,Gn.g,Gn.b,P,a)}function d(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,P=1){o.set(M),s=P,p(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(M){s=M,p(o,s)},render:R,addToRenderList:D,dispose:d}}function zf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=_(null);let a=r,o=!1;function s(O,W,Z,w,Q){let $=!1;const z=S(O,w,Z,W);a!==z&&(a=z,h(a.object)),$=m(O,w,Z,Q),$&&R(O,w,Z,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(O,W,Z,w),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function f(){return e.createVertexArray()}function h(O){return e.bindVertexArray(O)}function E(O){return e.deleteVertexArray(O)}function S(O,W,Z,w){const Q=w.wireframe===!0;let $=i[W.id];$===void 0&&($={},i[W.id]=$);const z=O.isInstancedMesh===!0?O.id:0;let ee=$[z];ee===void 0&&(ee={},$[z]=ee);let q=ee[Z.id];q===void 0&&(q={},ee[Z.id]=q);let te=q[Q];return te===void 0&&(te=_(f()),q[Q]=te),te}function _(O){const W=[],Z=[],w=[];for(let Q=0;Q<t;Q++)W[Q]=0,Z[Q]=0,w[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Z,attributeDivisors:w,object:O,attributes:{},index:null}}function m(O,W,Z,w){const Q=a.attributes,$=W.attributes;let z=0;const ee=Z.getAttributes();for(const q in ee)if(ee[q].location>=0){const ae=Q[q];let Le=$[q];if(Le===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Le=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Le=O.instanceColor)),ae===void 0||ae.attribute!==Le||Le&&ae.data!==Le.data)return!0;z++}return a.attributesNum!==z||a.index!==w}function R(O,W,Z,w){const Q={},$=W.attributes;let z=0;const ee=Z.getAttributes();for(const q in ee)if(ee[q].location>=0){let ae=$[q];ae===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(ae=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(ae=O.instanceColor));const Le={};Le.attribute=ae,ae&&ae.data&&(Le.data=ae.data),Q[q]=Le,z++}a.attributes=Q,a.attributesNum=z,a.index=w}function D(){const O=a.newAttributes;for(let W=0,Z=O.length;W<Z;W++)O[W]=0}function p(O){d(O,0)}function d(O,W){const Z=a.newAttributes,w=a.enabledAttributes,Q=a.attributeDivisors;Z[O]=1,w[O]===0&&(e.enableVertexAttribArray(O),w[O]=1),Q[O]!==W&&(e.vertexAttribDivisor(O,W),Q[O]=W)}function M(){const O=a.newAttributes,W=a.enabledAttributes;for(let Z=0,w=W.length;Z<w;Z++)W[Z]!==O[Z]&&(e.disableVertexAttribArray(Z),W[Z]=0)}function P(O,W,Z,w,Q,$,z){z===!0?e.vertexAttribIPointer(O,W,Z,Q,$):e.vertexAttribPointer(O,W,Z,w,Q,$)}function x(O,W,Z,w){D();const Q=w.attributes,$=Z.getAttributes(),z=W.defaultAttributeValues;for(const ee in $){const q=$[ee];if(q.location>=0){let te=Q[ee];if(te===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(te=O.instanceColor)),te!==void 0){const ae=te.normalized,Le=te.itemSize,Fe=n.get(te);if(Fe===void 0)continue;const K=Fe.buffer,pe=Fe.type,Te=Fe.bytesPerElement,we=pe===e.INT||pe===e.UNSIGNED_INT||te.gpuType===ya;if(te.isInterleavedBufferAttribute){const Se=te.data,Ne=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,vt=te.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let De=0;De<q.locationSize;De++)d(q.location+De,Se.meshPerAttribute);O.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let De=0;De<q.locationSize;De++)p(q.location+De);e.bindBuffer(e.ARRAY_BUFFER,K);for(let De=0;De<q.locationSize;De++)P(q.location+De,Le/q.locationSize,pe,ae,Ne*Te,(vt+Le/q.locationSize*De)*Te,we)}else{if(te.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)d(q.location+Se,te.meshPerAttribute);O.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Se=0;Se<q.locationSize;Se++)p(q.location+Se);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Se=0;Se<q.locationSize;Se++)P(q.location+Se,Le/q.locationSize,pe,ae,Le*Te,Le/q.locationSize*Se*Te,we)}}else if(z!==void 0){const ae=z[ee];if(ae!==void 0)switch(ae.length){case 2:e.vertexAttrib2fv(q.location,ae);break;case 3:e.vertexAttrib3fv(q.location,ae);break;case 4:e.vertexAttrib4fv(q.location,ae);break;default:e.vertexAttrib1fv(q.location,ae)}}}}M()}function C(){k();for(const O in i){const W=i[O];for(const Z in W){const w=W[Z];for(const Q in w){const $=w[Q];for(const z in $)E($[z].object),delete $[z];delete w[Q]}}delete i[O]}}function A(O){if(i[O.id]===void 0)return;const W=i[O.id];for(const Z in W){const w=W[Z];for(const Q in w){const $=w[Q];for(const z in $)E($[z].object),delete $[z];delete w[Q]}}delete i[O.id]}function l(O){for(const W in i){const Z=i[W];for(const w in Z){const Q=Z[w];if(Q[O.id]===void 0)continue;const $=Q[O.id];for(const z in $)E($[z].object),delete $[z];delete Q[O.id]}}}function v(O){for(const W in i){const Z=i[W],w=O.isInstancedMesh===!0?O.id:0,Q=Z[w];if(Q!==void 0){for(const $ in Q){const z=Q[$];for(const ee in z)E(z[ee].object),delete z[ee];delete Q[$]}delete Z[w],Object.keys(Z).length===0&&delete i[W]}}}function k(){N(),o=!0,a!==r&&(a=r,h(a.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:k,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:v,releaseStatesOfProgram:l,initAttributes:D,enableAttribute:p,disableUnusedAttributes:M}}function Xf(e,n,t){let i;function r(f){i=f}function a(f,h){e.drawArrays(i,f,h),t.update(h,i,1)}function o(f,h,E){E!==0&&(e.drawArraysInstanced(i,f,h,E),t.update(h,i,E))}function s(f,h,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,h,0,E);let _=0;for(let m=0;m<E;m++)_+=h[m];t.update(_,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Kf(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const l=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(l){return!(l!==tn&&i.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(l){const v=l===Zt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(l!==kt&&l!==en&&!v&&i.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function f(l){if(l==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const E=f(h);E!==h&&(je("WebGLRenderer:",h,"not supported, using",E,"instead."),h=E);const S=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),P=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:S,maxTextures:m,maxVertexTextures:R,maxTextureSize:D,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:P,maxFragmentUniforms:x,maxSamples:C,samples:A}}function Yf(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new xa,s=new ke,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(S,_){const m=S.length!==0||_||i!==0||r;return r=_,i=S.length,m},this.beginShadows=function(){a=!0,E(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(S,_){t=E(S,_,0)},this.setState=function(S,_,m){const R=S.clippingPlanes,D=S.clipIntersection,p=S.clipShadows,d=e.get(S);if(!r||R===null||R.length===0||a&&!p)a?E(null):h();else{const M=a?0:i,P=M*4;let x=d.clippingState||null;f.value=x,x=E(R,_,P,m);for(let C=0;C!==P;++C)x[C]=t[C];d.clippingState=x,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=M}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function E(S,_,m,R){const D=S!==null?S.length:0;let p=null;if(D!==0){if(p=f.value,R!==!0||p===null){const d=m+D*4,M=_.matrixWorldInverse;s.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let P=0,x=m;P!==D;++P,x+=4)o.copy(S[P]).applyMatrix4(M,s),o.normal.toArray(p,x),p[x+3]=o.constant}f.value=p,f.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,p}}class Ni extends zt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new wa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Di(5,5,5),a=new _n({name:"CubemapFromEquirect",uniforms:Ei(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:dn});a.uniforms.tEquirect.value=t;const o=new It(r,a),s=t.minFilter;return t.minFilter===Yt&&(t.minFilter=Pt),new Mi(1,10,this).update(n,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}}const Br=256,qf=3,jf=20,$a=256,Qa=16,Zf=3,$f=new ge,Qf=new ze;class Jn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mi(1,10,null),this._boxMesh=new It(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:s=$f}=a,f=this._renderer;this._setSize(o);const h=this._allocateTarget(),E=this._getSourceTarget(!0);t>0&&(E.texture.mipmapsAutoUpdate=!1);const S=f.autoClear,_=f.autoClearColor,m=f.autoClearDepth,R=f.autoClearStencil,D=n.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,D===null&&(n.background=f.getClearColor(Qf));const p=new Mi(i,r,E);return p.position.copy(s),p.update(f,n),f.autoClear=S,f.autoClearColor=_,f.autoClearDepth=m,f.autoClearStencil=R,n.background=D,t>0&&(E.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Br,Ss(n))}_fromTexture(n,t){n.mapping===$n||n.mapping===Nn?this._setSize(n.image.length===0?Br:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Gr(n,!1,!1),i=Math.log2(n)-qf;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const o=n.width>>t;n.viewport.set(0,0,o,o),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===$n||n.mapping===Nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Jf(),this._integrationMaterial=eu());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Qa);for(let o=0;o<=i;o++){const s=Jn.lodToRoughness(o,i);if(o>i-Zf)a.roughness.value=s,this._renderCube(n,o,this._integrationMaterial);else{const f=s>0?Math.log2(t)+.5*Math.log2(6/($a*Math.pow(s,4)))+.5:0;r.roughness.value=s,r.lodBias.value=f,this._renderCube(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=tu());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(n,0,i),r.envMap.value=n.texture,this._renderCube(a,0,i)}}function Gr(e,n,t){return new Ni(e,{minFilter:Yt,generateMipmaps:n,type:Zt,colorSpace:Bt,depthBuffer:t})}function On(e,n,t){return new _n({name:e,uniforms:n,vertexShader:Oe.cube_vert,fragmentShader:t,side:Dt,blending:dn,depthTest:!1,depthWrite:!1})}function Jf(){return On("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$a}u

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
	`)}function eu(){return On("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qa}},`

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
	`)}function tu(){return On("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jf}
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
	`)}function Hr(){return On("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vr(){return On("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nu(e){let n=new WeakMap,t=new WeakMap,i=null;function r(_,m=!1){return _==null?null:m?o(_):a(_)}function a(_){if(_&&_.isTexture){const m=_.mapping;if(m===fi||m===ui)if(n.has(_)){const R=n.get(_).texture;return s(R,_.mapping)}else{const R=_.image;if(R&&R.height>0){const D=new Ni(R.height);return D.fromEquirectangularTexture(e,_),n.set(_,D),_.addEventListener("dispose",h),s(D.texture,_.mapping)}else return null}}return _}function o(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const m=_.mapping,R=m===fi||m===ui,D=m===$n||m===Nn;if(R||D){let p=t.get(_);const d=p!==void 0?p.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==d)return i===null&&(i=new Jn(e)),p=R?i.fromEquirectangular(_,p):i.fromCubemap(_,p),p.texture.pmremVersion=_.pmremVersion,t.set(_,p),p.texture;if(p!==void 0)return p.texture;{const M=_.image;return R&&M&&M.height>0||D&&M&&f(M)?(i===null&&(i=new Jn(e)),p=R?i.fromEquirectangular(_):i.fromCubemap(_),p.texture.pmremVersion=_.pmremVersion,t.set(_,p),_.addEventListener("dispose",E),p.texture):null}}}return _}function s(_,m){return m===fi?_.mapping=$n:m===ui&&(_.mapping=Nn),_}function f(_){let m=0;const R=6;for(let D=0;D<R;D++)_[D]!==void 0&&m++;return m===R}function h(_){const m=_.target;m.removeEventListener("dispose",h);const R=n.get(m);R!==void 0&&(n.delete(m),R.dispose())}function E(_){const m=_.target;m.removeEventListener("dispose",E);const R=t.get(m);R!==void 0&&(t.delete(m),R.dispose())}function S(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:S}}function iu(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Zo("WebGLRenderer: "+i+" extension not supported."),r}}}function ru(e,n,t,i){const r={},a=new WeakMap,o=new FinalizationRegistry(R=>delete r[R]);function s(R){f(R.target)}function f(R){R.index!==null&&n.remove(R.index);for(const p in R.attributes)n.remove(R.attributes[p]);R.removeEventListener("dispose",s),delete r[R.id],o.unregister(R);const D=a.get(R);D&&(n.remove(D),a.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function h(R,D){return r[D.id]!==void 0||(D.addEventListener("dispose",s),r[D.id]=new WeakRef(D),o.register(D,D.id,D),t.memory.geometries++),D}function E(R){const D=R.attributes;for(const p in D)n.update(D[p],e.ARRAY_BUFFER)}function S(R){const D=R.index,p=R.attributes.position;let d=0;if(p===void 0)return;const M=D!==null?D.array.length:p.array.length/3-1,P=p.count>=65535?_s:gs,x=new P(Math.ceil(M/3)*6,1),C=x.array;if(D!==null){const l=D.array;d=D.version;for(let v=0,k=0;v<M;v+=3){const N=l[v+0],O=l[v+1],W=l[v+2];C[k++]=N,C[k++]=O,C[k++]=O,C[k++]=W,C[k++]=W,C[k++]=N}}else{d=p.version;for(let l=0,v=0;l<M;l+=3){const k=l+0,N=l+1,O=l+2;C[v++]=k,C[v++]=N,C[v++]=N,C[v++]=O,C[v++]=O,C[v++]=k}}x.version=d;const A=a.get(R);A&&n.remove(A),a.set(R,x)}function _(R){const D=a.get(R);if(D){const p=R.index;p!==null&&D.version<p.version&&S(R)}else S(R);return a.get(R)}function m(){for(const R in r){const D=r[R].deref();D!==void 0&&f(D)}}return{get:h,update:E,getWireframeAttribute:_,dispose:m}}function au(e,n,t){let i;function r(S){i=S}let a,o;function s(S){a=S.type,o=S.bytesPerElement}function f(S,_){e.drawElements(i,_,a,S*o),t.update(_,i,1)}function h(S,_,m){m!==0&&(e.drawElementsInstanced(i,_,a,S*o,m),t.update(_,i,m))}function E(S,_,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,a,S,0,m);let D=0;for(let p=0;p<m;p++)D+=_[p];t.update(D,i,1)}this.setMode=r,this.setIndex=s,this.render=f,this.renderInstances=h,this.renderMultiDraw=E}function ou(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=s*(a/3);break;case e.LINES:t.lines+=s*(a/2);break;case e.LINE_STRIP:t.lines+=s*(a-1);break;case e.LINE_LOOP:t.lines+=s*a;break;case e.POINTS:t.points+=s*a;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function su(e,n,t){const i=new WeakMap,r=new Lt;function a(o,s,f){const h=o.morphTargetInfluences,E=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,S=E!==void 0?E.length:0;let _=i.get(s);if(_===void 0||_.count!==S){let k=function(){l.dispose(),i.delete(s),s.removeEventListener("dispose",k)};_!==void 0&&_.texture.dispose();const m=s.morphAttributes.position!==void 0,R=s.morphAttributes.normal!==void 0,D=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],d=s.morphAttributes.normal||[],M=s.morphAttributes.color||[];let P=0;m===!0&&(P=1),R===!0&&(P=2),D===!0&&(P=3);let x=s.attributes.position.count*P,C=1;x>n.maxTextureSize&&(C=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const A=new Float32Array(x*C*4*S),l=new Na(A,x,C,S);l.type=en,l.needsUpdate=!0;const v=P*4;for(let N=0;N<S;N++){const O=p[N],W=d[N],Z=M[N],w=x*C*4*N;for(let Q=0;Q<O.count;Q++){const $=Q*v;m===!0&&(r.fromBufferAttribute(O,Q),A[w+$+0]=r.x,A[w+$+1]=r.y,A[w+$+2]=r.z,A[w+$+3]=0),R===!0&&(r.fromBufferAttribute(W,Q),A[w+$+4]=r.x,A[w+$+5]=r.y,A[w+$+6]=r.z,A[w+$+7]=0),D===!0&&(r.fromBufferAttribute(Z,Q),A[w+$+8]=r.x,A[w+$+9]=r.y,A[w+$+10]=r.z,A[w+$+11]=Z.itemSize===4?r.w:1)}}_={count:S,texture:l,size:new $e(x,C)},i.set(s,_),s.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let m=0;for(let D=0;D<h.length;D++)m+=h[D];const R=s.morphTargetsRelative?1:1-m;f.getUniforms().setValue(e,"morphTargetBaseInfluence",R),f.getUniforms().setValue(e,"morphTargetInfluences",h)}f.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),f.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:a}}function cu(e,n,t,i,r){let a=new WeakMap;function o(h){const E=r.render.frame,S=h.geometry,_=n.get(h,S);if(a.get(_)!==E&&(n.update(_),a.set(_,E)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),a.get(h)!==E&&(t.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,e.ARRAY_BUFFER),a.set(h,E))),h.isSkinnedMesh){const m=h.skeleton;a.get(m)!==E&&(m.update(),a.set(m,E))}return _}function s(){a=new WeakMap}function f(h){const E=h.target;E.removeEventListener("dispose",f),i.releaseStatesOfObject(E),t.remove(E.instanceMatrix),E.instanceColor!==null&&t.remove(E.instanceColor)}return{update:o,dispose:s}}const lu={[Ha]:"LINEAR_TONE_MAPPING",[Ga]:"REINHARD_TONE_MAPPING",[Ba]:"CINEON_TONE_MAPPING",[yi]:"ACES_FILMIC_TONE_MAPPING",[Fa]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[Ua]:"CUSTOM_TONE_MAPPING"};function fu(e,n,t,i,r,a){const o=new zt(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let s=null,f=null,h=null;const E=new ei;E.setAttribute("position",new ji([-1,3,0,-1,-1,0,3,-1,0],3)),E.setAttribute("uv",new ji([0,2,0,0,2,0],2));const S=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new It(E,S),m=new Ma(-1,1,1,-1,0,1);let R=null,D=null,p=!1,d,M=null,P=[],x=!1;this.setSize=function(C,A){o.setSize(C,A),s!==null&&s.setSize(C,A),f!==null&&f.setSize(C,A);for(let l=0;l<P.length;l++){const v=P[l];v.setSize&&v.setSize(C,A)}},this.setEffects=function(C){P=C,x=P.length>0&&P[0].isRenderPass===!0;const A=o.width,l=o.height;P.length>0&&s===null&&(s=new zt(A,l,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),f=new zt(A,l,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));const v=r===!0&&P.some(k=>k.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&h===null&&(h=new Dn(A,l),a===!0&&(h.format=cn,h.type=vn)),o.dispose(),o.depthTexture=v?h:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let k=0;k<P.length;k++){const N=P[k];N.setSize&&N.setSize(A,l),v&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(C,A){if(p||C.toneMapping===jt&&P.length===0)return!1;if(M=A,A!==null){const l=A.width,v=A.height;(o.width!==l||o.height!==v)&&this.setSize(l,v)}return x===!1&&C.setRenderTarget(o),d=C.toneMapping,C.toneMapping=jt,!0},this.hasRenderPass=function(){return x},this.end=function(C,A){C.toneMapping=d,p=!0;let l=o,v=s;for(let k=0;k<P.length;k++){const N=P[k];N.enabled!==!1&&(N.render(C,v,l,A),N.needsSwap!==!1&&(l=v,v=v===s?f:s))}if(R!==C.outputColorSpace||D!==C.toneMapping){R=C.outputColorSpace,D=C.toneMapping,S.defines={},nt.getTransfer(R)===tt&&(S.defines.SRGB_TRANSFER="");const k=lu[D];k&&(S.defines[k]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=l.texture,C.setRenderTarget(M),C.render(_,m),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),f!==null&&f.dispose(),E.dispose(),S.dispose()}}const Ja=new Ri,eo=new Dn(1,1),to=new Ea(1),no=new Na,io=new Rs,ro=new wa,kr=[],Wr=[],zr=new Float32Array(16),Xr=new Float32Array(9),Kr=new Float32Array(4);function Sn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=kr[r];if(a===void 0&&(a=new Float32Array(r),kr[r]=a),n!==0){i.toArray(a,0);for(let o=1,s=0;o!==n;++o)s+=t,e[o].toArray(a,s)}return a}function ut(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function dt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function ti(e,n){let t=Wr[n];t===void 0&&(t=new Int32Array(n),Wr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function uu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function du(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ut(t,n))return;e.uniform2fv(this.addr,n),dt(t,n)}}function hu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ut(t,n))return;e.uniform3fv(this.addr,n),dt(t,n)}}function pu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ut(t,n))return;e.uniform4fv(this.addr,n),dt(t,n)}}function mu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ut(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),dt(t,n)}else{if(ut(t,i))return;Kr.set(i),e.uniformMatrix2fv(this.addr,!1,Kr),dt(t,i)}}function _u(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ut(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),dt(t,n)}else{if(ut(t,i))return;Xr.set(i),e.uniformMatrix3fv(this.addr,!1,Xr),dt(t,i)}}function gu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ut(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),dt(t,n)}else{if(ut(t,i))return;zr.set(i),e.uniformMatrix4fv(this.addr,!1,zr),dt(t,i)}}function vu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Su(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ut(t,n))return;e.uniform2iv(this.addr,n),dt(t,n)}}function Eu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ut(t,n))return;e.uniform3iv(this.addr,n),dt(t,n)}}function Mu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ut(t,n))return;e.uniform4iv(this.addr,n),dt(t,n)}}function xu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Tu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ut(t,n))return;e.uniform2uiv(this.addr,n),dt(t,n)}}function Ru(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ut(t,n))return;e.uniform3uiv(this.addr,n),dt(t,n)}}function Au(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ut(t,n))return;e.uniform4uiv(this.addr,n),dt(t,n)}}function ni(e){return e.version===0&&(e.compareFunction=Sa,e.needsUpdate=!0),e}function bu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=ni(eo):a=Ja,t.setTexture2D(n||a,r)}function Cu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||io,r)}function Lu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=ni(to):a=ro,t.setTextureCube(n||a,r)}function Pu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||no,r)}function wu(e){switch(e){case 5126:return uu;case 35664:return du;case 35665:return hu;case 35666:return pu;case 35674:return mu;case 35675:return _u;case 35676:return gu;case 5124:case 35670:return vu;case 35667:case 35671:return Su;case 35668:case 35672:return Eu;case 35669:case 35673:return Mu;case 5125:return xu;case 36294:return Tu;case 36295:return Ru;case 36296:return Au;case 35678:case 36198:case 36298:case 36306:case 35682:return bu;case 35679:case 36299:case 36307:return Cu;case 35680:case 36300:case 36308:case 36293:return Lu;case 36289:case 36303:case 36311:case 36292:return Pu}}function Du(e,n){e.uniform1fv(this.addr,n)}function yu(e,n){const t=Sn(n,this.size,2);e.uniform2fv(this.addr,t)}function Nu(e,n){const t=Sn(n,this.size,3);e.uniform3fv(this.addr,t)}function Iu(e,n){const t=Sn(n,this.size,4);e.uniform4fv(this.addr,t)}function Uu(e,n){const t=Sn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Ou(e,n){const t=Sn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Fu(e,n){const t=Sn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Bu(e,n){e.uniform1iv(this.addr,n)}function Gu(e,n){e.uniform2iv(this.addr,n)}function Hu(e,n){e.uniform3iv(this.addr,n)}function Vu(e,n){e.uniform4iv(this.addr,n)}function ku(e,n){e.uniform1uiv(this.addr,n)}function Wu(e,n){e.uniform2uiv(this.addr,n)}function zu(e,n){e.uniform3uiv(this.addr,n)}function Xu(e,n){e.uniform4uiv(this.addr,n)}function Ku(e,n,t){const i=this.cache,r=n.length,a=ti(t,r);ut(i,a)||(e.uniform1iv(this.addr,a),dt(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=ni(eo):o=Ja;for(let s=0;s!==r;++s)t.setTexture2D(n[s]||o,a[s])}function Yu(e,n,t){const i=this.cache,r=n.length,a=ti(t,r);ut(i,a)||(e.uniform1iv(this.addr,a),dt(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||io,a[o])}function qu(e,n,t){const i=this.cache,r=n.length,a=ti(t,r);ut(i,a)||(e.uniform1iv(this.addr,a),dt(i,a));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=ni(to):o=ro;for(let s=0;s!==r;++s)t.setTextureCube(n[s]||o,a[s])}function ju(e,n,t){const i=this.cache,r=n.length,a=ti(t,r);ut(i,a)||(e.uniform1iv(this.addr,a),dt(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||no,a[o])}function Zu(e){switch(e){case 5126:return Du;case 35664:return yu;case 35665:return Nu;case 35666:return Iu;case 35674:return Uu;case 35675:return Ou;case 35676:return Fu;case 5124:case 35670:return Bu;case 35667:case 35671:return Gu;case 35668:case 35672:return Hu;case 35669:case 35673:return Vu;case 5125:return ku;case 36294:return Wu;case 36295:return zu;case 36296:return Xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ku;case 35679:case 36299:case 36307:return Yu;case 35680:case 36300:case 36308:case 36293:return qu;case 36289:case 36303:case 36311:case 36292:return ju}}class $u{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wu(t.type)}}class Qu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zu(t.type)}}class Ju{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(n,t[s.id],i)}}}const hi=/(\w+)(\])?(\[|\.)?/g;function Yr(e,n){e.seq.push(n),e.map[n.id]=n}function ed(e,n,t){const i=e.name,r=i.length;for(hi.lastIndex=0;;){const a=hi.exec(i),o=hi.lastIndex;let s=a[1];const f=a[2]==="]",h=a[3];if(f&&(s=s|0),h===void 0||h==="["&&o+2===r){Yr(t,h===void 0?new $u(s,e,n):new Qu(s,e,n));break}else{let S=t.map[s];S===void 0&&(S=new Ju(s),Yr(t,S)),t=S}}}class Yn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=n.getActiveUniform(t,o),f=n.getUniformLocation(t,s.name);ed(s,f,this)}const r=[],a=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const s=t[a],f=i[s.id];f.needsUpdate!==!1&&s.setValue(n,f.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function qr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const td=37297;let nd=0;function id(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===n?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const jr=new ke;function rd(e){nt._getMatrix(jr,nt.workingColorSpace,e);const n=`mat3( ${jr.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(e)){case Ia:return[n,"LinearTransferOETF"];case tt:return[n,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Zr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+id(e.getShaderSource(n),s)}else return a}function ad(e,n){const t=rd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const od={[Ha]:"Linear",[Ga]:"Reinhard",[Ba]:"Cineon",[yi]:"ACESFilmic",[Fa]:"AgX",[Oa]:"Neutral",[Ua]:"Custom"};function sd(e,n){const t=od[n];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hn=new ge;function cd(){nt.getLuminanceCoefficients(Hn);const e=Hn.x.toFixed(4),n=Hn.y.toFixed(4),t=Hn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ld(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cn).join(`
`)}function fd(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function ud(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:s}}return t}function Cn(e){return e!==""}function $r(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Qr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const dd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Li(e){return e.replace(dd,hd)}function hd(e,n){const t=Oe[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Li(t)}const pd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jr(e){return e.replace(pd,md)}function md(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ea(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const _d={[Ln]:"SHADOWMAP_TYPE_PCF",[An]:"SHADOWMAP_TYPE_VSM"};function gd(e){return _d[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vd={[Nn]:"ENVMAP_MODE_REFRACTION"};function Sd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":vd[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ed={[Ts]:"ENVMAP_BLENDING_MULTIPLY",[xs]:"ENVMAP_BLENDING_MIX",[Ms]:"ENVMAP_BLENDING_ADD"};function Md(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Ed[e.combine]||"ENVMAP_BLENDING_NONE"}function xd(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const f=gd(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",E=Sd(t),S=Md(t),_=ld(t),m=fd(a),R=r.createProgram();let D,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(D=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Cn).join(`
`),D.length>0&&(D+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Cn).join(`
`),p.length>0&&(p+=`
`)):(D=[ea(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+E:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cn).join(`
`),p=[ea(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+E:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jt?"#define TONE_MAPPING":"",t.toneMapping!==jt?Oe.tonemapping_pars_fragment:"",t.toneMapping!==jt?sd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,ad("linearToOutputTexel",t.outputColorSpace),cd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cn).join(`
`)),o=Li(o),o=$r(o,t),o=Qr(o,t),s=Li(s),s=$r(s,t),s=Qr(s,t),o=Jr(o),s=Jr(s),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,D=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,p=["#define varying in",t.glslVersion===yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=d+D+o,P=d+p+s,x=qr(r,r.VERTEX_SHADER,M),C=qr(r,r.FRAGMENT_SHADER,P);r.attachShader(R,x),r.attachShader(R,C),t.index0AttributeName!==void 0?r.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(R,0,"position"),r.linkProgram(R);function A(N){if(e.debug.checkShaderErrors){const O=r.getProgramInfoLog(R)||"",W=r.getShaderInfoLog(x)||"",Z=r.getShaderInfoLog(C)||"",w=O.trim(),Q=W.trim(),$=Z.trim();let z=!0,ee=!0;if(r.getProgramParameter(R,r.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,R,x,C);else{const q=Zr(r,x,"vertex"),te=Zr(r,C,"fragment");it("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(R,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+w+`
`+q+`
`+te)}else w!==""?je("WebGLProgram: Program Info Log:",w):(Q===""||$==="")&&(ee=!1);ee&&(N.diagnostics={runnable:z,programLog:w,vertexShader:{log:Q,prefix:D},fragmentShader:{log:$,prefix:p}})}r.deleteShader(x),r.deleteShader(C),l=new Yn(r,R),v=ud(r,R)}let l;this.getUniforms=function(){return l===void 0&&A(this),l};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(R,td)),k},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nd++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=x,this.fragmentShader=C,this}let Td=0;class Rd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Ad(n),t.set(n,i)),i}}class Ad{constructor(n){this.id=Td++,this.code=n,this.usedTimes=0}}function bd(e){return e===gn||e===xi||e===Ti}function Cd(e,n,t,i,r,a){const o=new vs,s=new Rd,f=new Set,h=[],E=new Map,S=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(l){return f.add(l),l===0?"uv":`uv${l}`}function R(l,v,k,N,O,W){const Z=N.fog,w=O.geometry,Q=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?N.environment:null,$=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,z=n.get(l.envMap||Q,$),ee=_[l.type];let q=i.precision;l.precision!==null&&(q=i.getMaxPrecision(l.precision),q!==l.precision&&je("WebGLProgram.getParameters:",l.precision,"not supported, using",q,"instead."));const te=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,ae=te!==void 0?te.length:0;let Le=0;w.morphAttributes.position!==void 0&&(Le=1),w.morphAttributes.normal!==void 0&&(Le=2),w.morphAttributes.color!==void 0&&(Le=3);let Fe,K,pe,Te;if(ee){const me=Vt[ee];Fe=me.vertexShader,K=me.fragmentShader}else{Fe=l.vertexShader,K=l.fragmentShader;const me=s.getVertexShaderStage(l),qe=s.getFragmentShaderStage(l);s.update(l,me,qe),pe=me.id,Te=qe.id}const we=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),Ne=O.isInstancedMesh===!0,vt=O.isBatchedMesh===!0,De=!!l.map,Ze=!!l.matcap,Xe=!!z,Ge=Xe&&z.isPMREMTexture===!0,ot=!!l.aoMap,st=!!l.lightMap,mt=!!l.bumpMap&&l.wireframe===!1,Qe=!!l.normalMap,_t=!!l.displacementMap,ct=!!l.emissiveMap,Rt=!!l.metalnessMap,At=!!l.roughnessMap,St=l.anisotropy>0,L=l.clearcoat>0,xt=l.diffuseRoughness>0,ue=l.dispersion>0,oe=l.retroreflectivity>0,B=l.iridescence>0,Me=l.sheen>0,ce=l.transmission>0,Ee=St&&!!l.anisotropyMap,g=L&&!!l.clearcoatMap,c=L&&!!l.clearcoatNormalMap,y=L&&!!l.clearcoatRoughnessMap,j=xt&&!!l.diffuseRoughnessMap,G=B&&!!l.iridescenceMap,J=B&&!!l.iridescenceThicknessMap,ie=Me&&!!l.sheenColorMap,H=Me&&!!l.sheenRoughnessMap,X=!!l.specularMap,le=!!l.specularColorMap,T=!!l.specularIntensityMap,Y=ce&&!!l.transmissionMap,V=ce&&!!l.thicknessMap,fe=!!l.gradientMap,re=!!l.alphaMap,se=l.alphaTest>0,Ce=!!l.alphaHash,Ue=!!l.extensions;let ne=jt;l.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ne=e.toneMapping);const Pe=Ge?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ie={shaderID:ee,shaderType:l.type,shaderName:l.name,vertexShader:Fe,fragmentShader:K,defines:l.defines,customVertexShaderID:pe,customFragmentShaderID:Te,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:q,batching:vt,batchingColor:vt&&O._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&O.instanceColor!==null,instancingMorph:Ne&&O.morphTexture!==null,outputColorSpace:we===null?e.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:De,matcap:Ze,envMap:Xe,envMapMode:Xe&&z.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Pe.length-1:null,envMapSize:Ge?Pe[0].width:null,aoMap:ot,lightMap:st,bumpMap:mt,normalMap:Qe,displacementMap:_t,emissiveMap:ct,normalMapObjectSpace:Qe&&l.normalMapType===cs,normalMapTangentSpace:Qe&&l.normalMapType===er,packedNormalMap:Qe&&l.normalMapType===er&&bd(l.normalMap.format),metalnessMap:Rt,roughnessMap:At,anisotropy:St,anisotropyMap:Ee,clearcoat:L,clearcoatMap:g,clearcoatNormalMap:c,clearcoatRoughnessMap:y,diffuseRoughness:xt,diffuseRoughnessMap:j,dispersion:ue,retroreflection:oe,iridescence:B,iridescenceMap:G,iridescenceThicknessMap:J,sheen:Me,sheenColorMap:ie,sheenRoughnessMap:H,specularMap:X,specularColorMap:le,specularIntensityMap:T,transmission:ce,transmissionMap:Y,thicknessMap:V,gradientMap:fe,opaque:l.transparent===!1&&l.blending===Xn&&l.alphaToCoverage===!1,alphaMap:re,alphaTest:se,alphaHash:Ce,combine:l.combine,mapUv:De&&m(l.map.channel),aoMapUv:ot&&m(l.aoMap.channel),lightMapUv:st&&m(l.lightMap.channel),bumpMapUv:mt&&m(l.bumpMap.channel),normalMapUv:Qe&&m(l.normalMap.channel),displacementMapUv:_t&&m(l.displacementMap.channel),emissiveMapUv:ct&&m(l.emissiveMap.channel),metalnessMapUv:Rt&&m(l.metalnessMap.channel),roughnessMapUv:At&&m(l.roughnessMap.channel),anisotropyMapUv:Ee&&m(l.anisotropyMap.channel),clearcoatMapUv:g&&m(l.clearcoatMap.channel),clearcoatNormalMapUv:c&&m(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:y&&m(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&m(l.diffuseRoughnessMap.channel),iridescenceMapUv:G&&m(l.iridescenceMap.channel),iridescenceThicknessMapUv:J&&m(l.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&m(l.sheenColorMap.channel),sheenRoughnessMapUv:H&&m(l.sheenRoughnessMap.channel),specularMapUv:X&&m(l.specularMap.channel),specularColorMapUv:le&&m(l.specularColorMap.channel),specularIntensityMapUv:T&&m(l.specularIntensityMap.channel),transmissionMapUv:Y&&m(l.transmissionMap.channel),thicknessMapUv:V&&m(l.thicknessMap.channel),alphaMapUv:re&&m(l.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Qe||St),vertexNormals:!!w.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!w.attributes.uv&&(De||re),fog:!!Z,useFog:l.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||w.attributes.normal===void 0&&Qe===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:Se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Le,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:W.filter(me=>me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:l.dithering,shadowMapEnabled:e.shadowMap.enabled&&k.length>0,shadowMapType:e.shadowMap.type,toneMapping:ne,decodeVideoTexture:De&&l.map.isVideoTexture===!0&&nt.getTransfer(l.map.colorSpace)===tt,decodeVideoTextureEmissive:ct&&l.emissiveMap.isVideoTexture===!0&&nt.getTransfer(l.emissiveMap.colorSpace)===tt,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===Wt,flipSided:l.side===Dt,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:Ue&&l.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&l.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return Ie.vertexUv1s=f.has(1),Ie.vertexUv2s=f.has(2),Ie.vertexUv3s=f.has(3),f.clear(),Ie}function D(l){const v=[];if(l.shaderID?v.push(l.shaderID):(v.push(l.customVertexShaderID),v.push(l.customFragmentShaderID)),l.defines!==void 0)for(const k in l.defines)v.push(k),v.push(l.defines[k]);return l.isRawShaderMaterial===!1&&(p(v,l),d(v,l),v.push(e.outputColorSpace)),v.push(l.customProgramCacheKey),v.join()}function p(l,v){l.push(v.precision),l.push(v.outputColorSpace),l.push(v.envMapMode),l.push(v.envMapPMREM),l.push(v.envMapMaxLod),l.push(v.envMapSize),l.push(v.mapUv),l.push(v.alphaMapUv),l.push(v.lightMapUv),l.push(v.aoMapUv),l.push(v.bumpMapUv),l.push(v.normalMapUv),l.push(v.displacementMapUv),l.push(v.emissiveMapUv),l.push(v.metalnessMapUv),l.push(v.roughnessMapUv),l.push(v.anisotropyMapUv),l.push(v.clearcoatMapUv),l.push(v.clearcoatNormalMapUv),l.push(v.clearcoatRoughnessMapUv),l.push(v.diffuseRoughnessMapUv),l.push(v.iridescenceMapUv),l.push(v.iridescenceThicknessMapUv),l.push(v.sheenColorMapUv),l.push(v.sheenRoughnessMapUv),l.push(v.specularMapUv),l.push(v.specularColorMapUv),l.push(v.specularIntensityMapUv),l.push(v.transmissionMapUv),l.push(v.thicknessMapUv),l.push(v.combine),l.push(v.fogExp2),l.push(v.sizeAttenuation),l.push(v.morphTargetsCount),l.push(v.numSunLights),l.push(v.numDirLights),l.push(v.numPointLights),l.push(v.numSpotLights),l.push(v.numSpotLightMaps),l.push(v.numHemiLights),l.push(v.numRectAreaLights),l.push(v.numSunLightShadows),l.push(v.numDirLightShadows),l.push(v.numPointLightShadows),l.push(v.numSpotLightShadows),l.push(v.numSpotLightShadowsWithMaps),l.push(v.numLightProbes),l.push(v.numLightProbeGrids),l.push(v.shadowMapType),l.push(v.toneMapping),l.push(v.numClippingPlanes),l.push(v.numClipIntersection),l.push(v.depthPacking)}function d(l,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),l.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),l.push(o.mask)}function M(l){const v=_[l.type];let k;if(v){const N=Vt[v];k=ss.clone(N.uniforms)}else k=l.uniforms;return k}function P(l,v){let k=E.get(v);return k!==void 0?++k.usedTimes:(k=new xd(e,v,l,r),h.push(k),E.set(v,k)),k}function x(l){if(--l.usedTimes===0){const v=h.indexOf(l);h[v]=h[h.length-1],h.pop(),E.delete(l.cacheKey),l.destroy()}}function C(l){s.remove(l)}function A(){s.dispose()}return{getParameters:R,getProgramCacheKey:D,getUniforms:M,acquireProgram:P,releaseProgram:x,releaseShaderCache:C,programs:h,dispose:A}}function Ld(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function r(o,s,f){e.get(o)[s]=f}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function Pd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ta(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function na(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(_){let m=0;return _.isInstancedMesh&&(m+=2),_.isSkinnedMesh&&(m+=1),m}function s(_,m,R,D,p,d){let M=e[n];return M===void 0?(M={id:_.id,object:_,geometry:m,material:R,materialVariant:o(_),groupOrder:D,renderOrder:_.renderOrder,z:p,group:d},e[n]=M):(M.id=_.id,M.object=_,M.geometry=m,M.material=R,M.materialVariant=o(_),M.groupOrder=D,M.renderOrder=_.renderOrder,M.z=p,M.group=d),n++,M}function f(_,m,R,D,p,d,M){M.reversedDepth===!0&&(p=-p);const P=s(_,m,R,D,p,d);R.transmission>0?i.push(P):R.transparent===!0?r.push(P):t.push(P)}function h(_,m,R,D,p,d){const M=s(_,m,R,D,p,d);R.transmission>0?i.unshift(M):R.transparent===!0?r.unshift(M):t.unshift(M)}function E(_,m){t.length>1&&t.sort(_||Pd),i.length>1&&i.sort(m||ta),r.length>1&&r.sort(m||ta)}function S(){for(let _=n,m=e.length;_<m;_++){const R=e[_];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:f,unshift:h,finish:S,sort:E}}function wd(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new na,e.set(i,[o])):r>=a.length?(o=new na,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Dd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ge,color:new ze};break;case"SpotLight":t={position:new ge,direction:new ge,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ge,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ge,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new ge,halfWidth:new ge,halfHeight:new ge};break}return e[n.id]=t,t}}}function yd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Nd=0;function Id(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Ud(e){const n=new Dd,t=yd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ge);const r=new ge,a=new Ft,o=new Ft;function s(h){let E=0,S=0,_=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let m=0,R=0,D=0,p=0,d=0,M=0,P=0,x=0,C=0,A=0,l=0,v=0,k=0,N=0;h.sort(Id);for(let W=0,Z=h.length;W<Z;W++){const w=h[W],Q=w.color,$=w.intensity,z=w.distance;let ee=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===gn?ee=w.shadow.map.texture:ee=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)E+=Q.r*$,S+=Q.g*$,_+=Q.b*$;else if(w.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(w.sh.coefficients[q],$);N++}else if(w.isSunLight){const q=n.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const te=w.shadow,ae=t.get(w);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[R]=ae,i.sunShadowMap[R]=ee;const Le=te.getViewportCount();for(let Fe=0;Fe<Le;Fe++)i.sunShadowMatrix[D+Fe]=te.getMatrix(Fe),i.sunShadowCascade[D+Fe]=te._cascadeData[Fe];D+=Le,R++}i.sun[m]=q,m++}else if(w.isDirectionalLight){const q=n.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const te=w.shadow,ae=t.get(w);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize=te.mapSize,i.directionalShadow[p]=ae,i.directionalShadowMap[p]=ee,i.directionalShadowMatrix[p]=w.shadow.matrix,C++}i.directional[p]=q,p++}else if(w.isSpotLight){const q=n.get(w);q.position.setFromMatrixPosition(w.matrixWorld),q.color.copy(Q).multiplyScalar($),q.distance=z,q.coneCos=Math.cos(w.angle),q.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),q.decay=w.decay,i.spot[M]=q;const te=w.shadow;if(w.map&&(i.spotLightMap[v]=w.map,v++,te.updateMatrices(w),w.castShadow&&k++),i.spotLightMatrix[M]=te.matrix,w.castShadow){const ae=t.get(w);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize=te.mapSize,i.spotShadow[M]=ae,i.spotShadowMap[M]=ee,l++}M++}else if(w.isRectAreaLight){const q=n.get(w);q.color.copy(Q).multiplyScalar($),q.halfWidth.set(w.width*.5,0,0),q.halfHeight.set(0,w.height*.5,0),i.rectArea[P]=q,P++}else if(w.isPointLight){const q=n.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),q.distance=w.distance,q.decay=w.decay,w.castShadow){const te=w.shadow,ae=t.get(w);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize=te.mapSize,ae.shadowCameraNear=te.camera.near,ae.shadowCameraFar=te.camera.far,i.pointShadow[d]=ae,i.pointShadowMap[d]=ee,i.pointShadowMatrix[d]=w.shadow.matrix,A++}i.point[d]=q,d++}else if(w.isHemisphereLight){const q=n.get(w);q.skyColor.copy(w.color).multiplyScalar($),q.groundColor.copy(w.groundColor).multiplyScalar($),i.hemi[x]=q,x++}}P>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=E,i.ambient[1]=S,i.ambient[2]=_;const O=i.hash;(O.sunLength!==m||O.directionalLength!==p||O.pointLength!==d||O.spotLength!==M||O.rectAreaLength!==P||O.hemiLength!==x||O.numSunShadows!==R||O.numDirectionalShadows!==C||O.numPointShadows!==A||O.numSpotShadows!==l||O.numSpotMaps!==v||O.numLightProbes!==N)&&(i.sun.length=m,i.directional.length=p,i.spot.length=M,i.rectArea.length=P,i.point.length=d,i.hemi.length=x,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=D,i.sunShadowCascade.length=D,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=l,i.spotShadowMap.length=l,i.spotLightMatrix.length=l+v-k,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=N,O.sunLength=m,O.directionalLength=p,O.pointLength=d,O.spotLength=M,O.rectAreaLength=P,O.hemiLength=x,O.numSunShadows=R,O.numDirectionalShadows=C,O.numPointShadows=A,O.numSpotShadows=l,O.numSpotMaps=v,O.numLightProbes=N,i.version=Nd++)}function f(h,E){let S=0,_=0,m=0,R=0,D=0,p=0;const d=E.matrixWorldInverse;for(let M=0,P=h.length;M<P;M++){const x=h[M];if(x.isSunLight){const C=i.sun[S];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(d),S++}else if(x.isDirectionalLight){const C=i.directional[_];C.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),_++}else if(x.isSpotLight){const C=i.spot[R];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),R++}else if(x.isRectAreaLight){const C=i.rectArea[D];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(d),o.identity(),a.copy(x.matrixWorld),a.premultiply(d),o.extractRotation(a),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),D++}else if(x.isPointLight){const C=i.point[m];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(d),m++}else if(x.isHemisphereLight){const C=i.hemi[p];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(d),p++}}}return{setup:s,setupView:f,state:i}}function ia(e){const n=new Ud(e),t=[],i=[],r=[];function a(S){E.camera=S,t.length=0,i.length=0,r.length=0}function o(S){S.isLightProbeGrid?r.push(S):t.push(S)}function s(S){i.push(S)}function f(){n.setup(t),r.sort((S,_)=>S.priority-_.priority||S.id-_.id)}function h(S){n.setupView(t,S)}const E={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:E,setupLights:f,setupLightsView:h,pushLight:o,pushShadow:s}}function Od(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let s;return o===void 0?(s=new ia(e),n.set(r,[s])):a>=o.length?(s=new ia(e),o.push(s)):s=o[a],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Fd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bd=`uniform sampler2D shadow_pass;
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
}`,Gd=[new ge(1,0,0),new ge(-1,0,0),new ge(0,1,0),new ge(0,-1,0),new ge(0,0,1),new ge(0,0,-1)],Hd=[new ge(0,-1,0),new ge(0,-1,0),new ge(0,0,1),new ge(0,0,-1),new ge(0,-1,0),new ge(0,-1,0)],ra=new Ft,xn=new ge,pi=new ge;function Vd(e,n,t){let i=new pa;const r=new $e,a=new $e,o=new Lt,s=new ko,f=new Wo,h={},E=t.maxTextureSize,S={[mn]:Dt,[Dt]:mn,[Wt]:Wt},_=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Fd,fragmentShader:Bd}),m=_.clone();m.defines.HORIZONTAL_PASS=1;const R=new ei;R.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new It(R,_),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ln;let d=this.type;this.render=function(A,l,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===zo&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ln);const k=e.getRenderTarget(),N=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),W=e.state;W.setBlending(dn),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const Z=d!==this.type;Z&&l.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(Q=>Q.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,Q=A.length;w<Q;w++){const $=A[w],z=$.shadow;if(z===void 0){je("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ee=z.getFrameExtents();r.multiply(ee),a.copy(z.mapSize),(r.x>E||r.y>E)&&(r.x>E&&(a.x=Math.floor(E/ee.x),r.x=a.x*ee.x,z.mapSize.x=a.x),r.y>E&&(a.y=Math.floor(E/ee.y),r.y=a.y*ee.y,z.mapSize.y=a.y));const q=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||Z===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===An){if($.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new zt(r.x,r.y,{format:gn,type:Zt,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new Dn(r.x,r.y,en),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=yn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt}else $.isPointLight?(z.map=new Ni(r.x),z.map.depthTexture=new Ea(r.x,ln)):(z.map=new zt(r.x,r.y),z.map.depthTexture=new Dn(r.x,r.y,ln)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=yn,this.type===Ln?(z.map.depthTexture.compareFunction=q?ga:va,z.map.depthTexture.minFilter=Pt,z.map.depthTexture.magFilter=Pt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const te=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,v);const ae=z.camera.layers.mask&4294967294?z.camera.layers:v.layers;for(let Le=0;Le<te;Le++){const Fe=z.getCamera(Le);if($.isPointLight){const K=z.camera,pe=z.matrix,Te=$.distance||K.far;Te!==K.far&&(K.far=Te,K.updateProjectionMatrix()),xn.setFromMatrixPosition($.matrixWorld),K.position.copy(xn),pi.copy(K.position),pi.add(Gd[Le]),K.up.copy(Hd[Le]),K.lookAt(pi),K.updateMatrixWorld(),pe.makeTranslation(-xn.x,-xn.y,-xn.z),ra.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ra,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Le),e.clear();else{Le===0&&(e.setRenderTarget(z.map),e.clear());const K=z.getViewport(Le);o.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),W.viewport(o)}i=z.getFrustum(Le),x(l,v,Fe,$,ae,this.type)}z.isPointLightShadow!==!0&&this.type===An&&M(z,v),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(k,N,O)};function M(A,l){const v=n.update(D);_.defines.VSM_SAMPLES!==A.blurSamples&&(_.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,_.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new zt(r.x,r.y,{format:gn,type:Zt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),_.uniforms.shadow_pass.value=A.map.depthTexture,_.uniforms.resolution.value.set(A.map.width,A.map.height),_.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(l,null,v,_,D,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(l,null,v,m,D,null)}function P(A,l,v,k){let N=null;const O=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)N=O;else if(N=v.isPointLight===!0?f:s,e.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){const W=N.uuid,Z=l.uuid;let w=h[W];w===void 0&&(w={},h[W]=w);let Q=w[Z];Q===void 0&&(Q=N.clone(),w[Z]=Q,l.addEventListener("dispose",C)),N=Q}if(N.visible=l.visible,N.wireframe=l.wireframe,k===An?N.side=l.shadowSide!==null?l.shadowSide:l.side:N.side=l.shadowSide!==null?l.shadowSide:S[l.side],N.alphaMap=l.alphaMap,N.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,N.map=l.map,N.clipShadows=l.clipShadows,N.clippingPlanes=l.clippingPlanes,N.clipIntersection=l.clipIntersection,N.displacementMap=l.displacementMap,N.displacementScale=l.displacementScale,N.displacementBias=l.displacementBias,N.wireframeLinewidth=l.wireframeLinewidth,N.linewidth=l.linewidth,v.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const W=e.properties.get(N);W.light=v}return N}function x(A,l,v,k,N,O){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===An)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);const w=n.update(A),Q=A.material;if(Array.isArray(Q)){const $=w.groups;for(let z=0,ee=$.length;z<ee;z++){const q=$[z],te=Q[q.materialIndex];if(te&&te.visible){const ae=P(A,te,k,O);A.onBeforeShadow(e,A,l,v,w,ae,q),e.renderBufferDirect(v,null,w,ae,A,q),A.onAfterShadow(e,A,l,v,w,ae,q)}}}else if(Q.visible){const $=P(A,Q,k,O);A.onBeforeShadow(e,A,l,v,w,$,null),e.renderBufferDirect(v,null,w,$,A,null),A.onAfterShadow(e,A,l,v,w,$,null)}}const Z=A.children;for(let w=0,Q=Z.length;w<Q;w++)x(Z[w],l,v,k,N,O)}function C(A){A.target.removeEventListener("dispose",C);for(const v in h){const k=h[v],N=A.target.uuid;N in k&&(k[N].dispose(),delete k[N])}}}function kd(e,n){function t(){let T=!1;const Y=new Lt;let V=null;const fe=new Lt(0,0,0,0);return{setMask:function(re){V!==re&&!T&&(e.colorMask(re,re,re,re),V=re)},setLocked:function(re){T=re},setClear:function(re,se,Ce,Ue,ne){ne===!0&&(re*=Ue,se*=Ue,Ce*=Ue),Y.set(re,se,Ce,Ue),fe.equals(Y)===!1&&(e.clearColor(re,se,Ce,Ue),fe.copy(Y))},reset:function(){T=!1,V=null,fe.set(-1,0,0,0)}}}function i(){let T=!1,Y=!1,V=null,fe=null,re=null;return{setReversed:function(se){if(Y!==se){const Ce=n.get("EXT_clip_control");se?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),Y=se;const Ue=re;re=null,this.setClear(Ue)}},getReversed:function(){return Y},setTest:function(se){se?Se(e.DEPTH_TEST):Ne(e.DEPTH_TEST)},setMask:function(se){V!==se&&!T&&(e.depthMask(se),V=se)},setFunc:function(se){if(Y&&(se=As[se]),fe!==se){switch(se){case is:e.depthFunc(e.NEVER);break;case ns:e.depthFunc(e.ALWAYS);break;case ts:e.depthFunc(e.LESS);break;case qi:e.depthFunc(e.LEQUAL);break;case es:e.depthFunc(e.EQUAL);break;case Jo:e.depthFunc(e.GEQUAL);break;case Qo:e.depthFunc(e.GREATER);break;case $o:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=se}},setLocked:function(se){T=se},setClear:function(se){re!==se&&(re=se,Y&&(se=1-se),e.clearDepth(se))},reset:function(){T=!1,V=null,fe=null,re=null,Y=!1}}}function r(){let T=!1,Y=null,V=null,fe=null,re=null,se=null,Ce=null,Ue=null,ne=null;return{setTest:function(Pe){T||(Pe?Se(e.STENCIL_TEST):Ne(e.STENCIL_TEST))},setMask:function(Pe){Y!==Pe&&!T&&(e.stencilMask(Pe),Y=Pe)},setFunc:function(Pe,Ie,me){(V!==Pe||fe!==Ie||re!==me)&&(e.stencilFunc(Pe,Ie,me),V=Pe,fe=Ie,re=me)},setOp:function(Pe,Ie,me){(se!==Pe||Ce!==Ie||Ue!==me)&&(e.stencilOp(Pe,Ie,me),se=Pe,Ce=Ie,Ue=me)},setLocked:function(Pe){T=Pe},setClear:function(Pe){ne!==Pe&&(e.clearStencil(Pe),ne=Pe)},reset:function(){T=!1,Y=null,V=null,fe=null,re=null,se=null,Ce=null,Ue=null,ne=null}}}const a=new t,o=new i,s=new r;let f={};const h=new WeakMap;let E={},S={},_={},m=new WeakMap,R=[],D=null,p=!1,d=null,M=null,P=null,x=null,C=null,A=null,l=null,v=new ze(0,0,0),k=0,N=!1,O=null,W=null,Z=null,w=null,Q=null;const $=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ee=0;const q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=ee>=2);let te=null,ae={};const Le=e.getParameter(e.SCISSOR_BOX),Fe=e.getParameter(e.VIEWPORT),K=new Lt().fromArray(Le),pe=new Lt().fromArray(Fe);function Te(T,Y,V,fe){const re=new Uint8Array(4),se=e.createTexture();e.bindTexture(T,se),e.texParameteri(T,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(T,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<V;Ce++)T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY?e.texImage3D(Y,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,re):e.texImage2D(Y+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,re);return se}const we={};we[e.TEXTURE_2D]=Te(e.TEXTURE_2D,e.TEXTURE_2D,1),we[e.TEXTURE_CUBE_MAP]=Te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[e.TEXTURE_2D_ARRAY]=Te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),we[e.TEXTURE_3D]=Te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),Se(e.DEPTH_TEST),o.setFunc(qi),mt(!1),Qe(Zi),Se(e.CULL_FACE),ot(dn);function Se(T){E[T]!==!0&&(e.enable(T),E[T]=!0)}function Ne(T){E[T]!==!1&&(e.disable(T),E[T]=!1)}function vt(T,Y){return _[T]!==Y?(e.bindFramebuffer(T,Y),_[T]=Y,T===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=Y),T===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=Y),!0):!1}function De(T,Y){let V=R,fe=!1;if(T){V=m.get(Y),V===void 0&&(V=[],m.set(Y,V));const re=T.textures;if(V.length!==re.length||V[0]!==e.COLOR_ATTACHMENT0){for(let se=0,Ce=re.length;se<Ce;se++)V[se]=e.COLOR_ATTACHMENT0+se;V.length=re.length,fe=!0}}else V[0]!==e.BACK&&(V[0]=e.BACK,fe=!0);fe&&e.drawBuffers(V)}function Ze(T){return D!==T?(e.useProgram(T),D=T,!0):!1}const Xe={[Mn]:e.FUNC_ADD,[Mo]:e.FUNC_SUBTRACT,[Eo]:e.FUNC_REVERSE_SUBTRACT};Xe[bs]=e.MIN,Xe[Cs]=e.MAX;const Ge={[Oo]:e.ZERO,[Uo]:e.ONE,[Io]:e.SRC_COLOR,[No]:e.SRC_ALPHA,[yo]:e.SRC_ALPHA_SATURATE,[Do]:e.DST_COLOR,[wo]:e.DST_ALPHA,[Po]:e.ONE_MINUS_SRC_COLOR,[Lo]:e.ONE_MINUS_SRC_ALPHA,[Co]:e.ONE_MINUS_DST_COLOR,[bo]:e.ONE_MINUS_DST_ALPHA,[Ao]:e.CONSTANT_COLOR,[Ro]:e.ONE_MINUS_CONSTANT_COLOR,[To]:e.CONSTANT_ALPHA,[xo]:e.ONE_MINUS_CONSTANT_ALPHA};function ot(T,Y,V,fe,re,se,Ce,Ue,ne,Pe){if(T===dn){p===!0&&(Ne(e.BLEND),p=!1);return}if(p===!1&&(Se(e.BLEND),p=!0),T!==os){if(T!==d||Pe!==N){if((M!==Mn||C!==Mn)&&(e.blendEquation(e.FUNC_ADD),M=Mn,C=Mn),Pe)switch(T){case Xn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ji:e.blendFunc(e.ONE,e.ONE);break;case Qi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $i:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:it("WebGLState: Invalid blending: ",T);break}else switch(T){case Xn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ji:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Qi:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $i:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",T);break}P=null,x=null,A=null,l=null,v.set(0,0,0),k=0,d=T,N=Pe}return}re=re||Y,se=se||V,Ce=Ce||fe,(Y!==M||re!==C)&&(e.blendEquationSeparate(Xe[Y],Xe[re]),M=Y,C=re),(V!==P||fe!==x||se!==A||Ce!==l)&&(e.blendFuncSeparate(Ge[V],Ge[fe],Ge[se],Ge[Ce]),P=V,x=fe,A=se,l=Ce),(Ue.equals(v)===!1||ne!==k)&&(e.blendColor(Ue.r,Ue.g,Ue.b,ne),v.copy(Ue),k=ne),d=T,N=!1}function st(T,Y){T.side===Wt?Ne(e.CULL_FACE):Se(e.CULL_FACE);let V=T.side===Dt;Y&&(V=!V),mt(V),T.blending===Xn&&T.transparent===!1?ot(dn):ot(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),a.setMask(T.colorWrite);const fe=T.stencilWrite;s.setTest(fe),fe&&(s.setMask(T.stencilWriteMask),s.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),s.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ct(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):Ne(e.SAMPLE_ALPHA_TO_COVERAGE)}function mt(T){O!==T&&(T?e.frontFace(e.CW):e.frontFace(e.CCW),O=T)}function Qe(T){T!==rs?(Se(e.CULL_FACE),T!==W&&(T===Zi?e.cullFace(e.BACK):T===as?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ne(e.CULL_FACE),W=T}function _t(T){T!==Z&&(z&&e.lineWidth(T),Z=T)}function ct(T,Y,V){T?(Se(e.POLYGON_OFFSET_FILL),(w!==Y||Q!==V)&&(w=Y,Q=V,o.getReversed()&&(Y=-Y,V=-V),e.polygonOffset(Y,V))):Ne(e.POLYGON_OFFSET_FILL)}function Rt(T){T?Se(e.SCISSOR_TEST):Ne(e.SCISSOR_TEST)}function At(T){T===void 0&&(T=e.TEXTURE0+$-1),te!==T&&(e.activeTexture(T),te=T)}function St(T,Y,V){V===void 0&&(te===null?V=e.TEXTURE0+$-1:V=te);let fe=ae[V];fe===void 0&&(fe={type:void 0,texture:void 0},ae[V]=fe),(fe.type!==T||fe.texture!==Y)&&(te!==V&&(e.activeTexture(V),te=V),e.bindTexture(T,Y||we[T]),fe.type=T,fe.texture=Y)}function L(){const T=ae[te];T!==void 0&&T.type!==void 0&&(e.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function xt(){try{e.compressedTexImage2D(...arguments)}catch(T){it("WebGLState:",T)}}function ue(){try{e.compressedTexImage3D(...arguments)}catch(T){it("WebGLState:",T)}}function oe(){try{e.texSubImage2D(...arguments)}catch(T){it("WebGLState:",T)}}function B(){try{e.texSubImage3D(...arguments)}catch(T){it("WebGLState:",T)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(T){it("WebGLState:",T)}}function ce(){try{e.compressedTexSubImage3D(...arguments)}catch(T){it("WebGLState:",T)}}function Ee(){try{e.texStorage2D(...arguments)}catch(T){it("WebGLState:",T)}}function g(){try{e.texStorage3D(...arguments)}catch(T){it("WebGLState:",T)}}function c(){try{e.texImage2D(...arguments)}catch(T){it("WebGLState:",T)}}function y(){try{e.texImage3D(...arguments)}catch(T){it("WebGLState:",T)}}function j(T){return S[T]!==void 0?S[T]:e.getParameter(T)}function G(T,Y){S[T]!==Y&&(e.pixelStorei(T,Y),S[T]=Y)}function J(T){K.equals(T)===!1&&(e.scissor(T.x,T.y,T.z,T.w),K.copy(T))}function ie(T){pe.equals(T)===!1&&(e.viewport(T.x,T.y,T.z,T.w),pe.copy(T))}function H(T,Y){let V=h.get(Y);V===void 0&&(V=new WeakMap,h.set(Y,V));let fe=V.get(T);fe===void 0&&(fe=e.getUniformBlockIndex(Y,T.name),e.uniformBlockBinding(Y,fe,fe),V.set(T,fe))}function X(T,Y,V){const re=h.get(Y).get(T);f[re]!==V&&(e.bindBufferBase(e.UNIFORM_BUFFER,re,V),f[re]=V)}function le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),E={},S={},te=null,ae={},_={},f={},m=new WeakMap,R=[],D=null,p=!1,d=null,M=null,P=null,x=null,C=null,A=null,l=null,v=new ze(0,0,0),k=0,N=!1,O=null,W=null,Z=null,w=null,Q=null,K.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:Se,disable:Ne,bindFramebuffer:vt,drawBuffers:De,useProgram:Ze,setBlending:ot,setMaterial:st,setFlipSided:mt,setCullFace:Qe,setLineWidth:_t,setPolygonOffset:ct,setScissorTest:Rt,activeTexture:At,bindTexture:St,unbindTexture:L,compressedTexImage2D:xt,compressedTexImage3D:ue,texImage2D:c,texImage3D:y,pixelStorei:G,getParameter:j,updateUBOMapping:H,uniformBlockBinding:X,texStorage2D:Ee,texStorage3D:g,texSubImage2D:oe,texSubImage3D:B,compressedTexSubImage2D:Me,compressedTexSubImage3D:ce,scissor:J,viewport:ie,reset:le}}function Wd(e,n,t,i,r,a,o){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new $e,E=new WeakMap,S=new Set;let _;const m=new WeakMap,R=new Set,D=new FinalizationRegistry(g=>R.delete(g));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(g,c){return p?new OffscreenCanvas(g,c):Es("canvas")}function M(g,c,y){let j=1;const G=Ee(g);if((G.width>y||G.height>y)&&(j=y/Math.max(G.width,G.height)),j<1)if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&g instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&g instanceof ImageBitmap||typeof VideoFrame<"u"&&g instanceof VideoFrame){const J=Math.floor(j*G.width),ie=Math.floor(j*G.height);_===void 0&&(_=d(J,ie));const H=c?d(J,ie):_;return H.width=J,H.height=ie,H.getContext("2d").drawImage(g,0,0,J,ie),je("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+J+"x"+ie+")."),H}else return"data"in g&&je("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),g;return g}function P(g){return g.generateMipmaps}function x(g){e.generateMipmap(g)}function C(g){return g.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:g.isWebGL3DRenderTarget?e.TEXTURE_3D:g.isWebGLArrayRenderTarget||g.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(g,c,y,j,G,J=!1){if(g!==null){if(e[g]!==void 0)return e[g];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+g+"'")}let ie;j&&(ie=n.get("EXT_texture_norm16"),ie||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=c;if(c===e.RED&&(y===e.FLOAT&&(H=e.R32F),y===e.HALF_FLOAT&&(H=e.R16F),y===e.UNSIGNED_BYTE&&(H=e.R8),y===e.UNSIGNED_SHORT&&ie&&(H=ie.R16_EXT),y===e.SHORT&&ie&&(H=ie.R16_SNORM_EXT)),c===e.RED_INTEGER&&(y===e.UNSIGNED_BYTE&&(H=e.R8UI),y===e.UNSIGNED_SHORT&&(H=e.R16UI),y===e.UNSIGNED_INT&&(H=e.R32UI),y===e.BYTE&&(H=e.R8I),y===e.SHORT&&(H=e.R16I),y===e.INT&&(H=e.R32I)),c===e.RG&&(y===e.FLOAT&&(H=e.RG32F),y===e.HALF_FLOAT&&(H=e.RG16F),y===e.UNSIGNED_BYTE&&(H=e.RG8),y===e.UNSIGNED_SHORT&&ie&&(H=ie.RG16_EXT),y===e.SHORT&&ie&&(H=ie.RG16_SNORM_EXT)),c===e.RG_INTEGER&&(y===e.UNSIGNED_BYTE&&(H=e.RG8UI),y===e.UNSIGNED_SHORT&&(H=e.RG16UI),y===e.UNSIGNED_INT&&(H=e.RG32UI),y===e.BYTE&&(H=e.RG8I),y===e.SHORT&&(H=e.RG16I),y===e.INT&&(H=e.RG32I)),c===e.RGB_INTEGER&&(y===e.UNSIGNED_BYTE&&(H=e.RGB8UI),y===e.UNSIGNED_SHORT&&(H=e.RGB16UI),y===e.UNSIGNED_INT&&(H=e.RGB32UI),y===e.BYTE&&(H=e.RGB8I),y===e.SHORT&&(H=e.RGB16I),y===e.INT&&(H=e.RGB32I)),c===e.RGBA_INTEGER&&(y===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),y===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),y===e.UNSIGNED_INT&&(H=e.RGBA32UI),y===e.BYTE&&(H=e.RGBA8I),y===e.SHORT&&(H=e.RGBA16I),y===e.INT&&(H=e.RGBA32I)),c===e.RGB&&(y===e.UNSIGNED_SHORT&&ie&&(H=ie.RGB16_EXT),y===e.SHORT&&ie&&(H=ie.RGB16_SNORM_EXT),y===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),y===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),c===e.RGBA){const X=J?Ia:nt.getTransfer(G);y===e.FLOAT&&(H=e.RGBA32F),y===e.HALF_FLOAT&&(H=e.RGBA16F),y===e.UNSIGNED_BYTE&&(H=X===tt?e.SRGB8_ALPHA8:e.RGBA8),y===e.UNSIGNED_SHORT&&ie&&(H=ie.RGBA16_EXT),y===e.SHORT&&ie&&(H=ie.RGBA16_SNORM_EXT),y===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),y===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&n.get("EXT_color_buffer_float"),H}function l(g,c){let y;return g?c===null||c===ln||c===vn?y=e.DEPTH24_STENCIL8:c===en?y=e.DEPTH32F_STENCIL8:c===Zn&&(y=e.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===ln||c===vn?y=e.DEPTH_COMPONENT24:c===en?y=e.DEPTH_COMPONENT32F:c===Zn&&(y=e.DEPTH_COMPONENT16),y}function v(g,c){return P(g)===!0||g.isFramebufferTexture&&g.minFilter!==qt&&g.minFilter!==Pt?Math.log2(Math.max(c.width,c.height))+1:g.mipmaps.length>0?g.mipmaps.length:g.isCompressedTexture&&Array.isArray(g.image)?c.mipmaps.length:1}function k(g){const c=new WeakRef(g);i.get(g).__ref=c,R.add(c),D.register(g,c,c)}function N(g){const c=i.get(g).__ref;c!==void 0&&(R.delete(c),D.unregister(c))}function O(g){Z(g.target)}function W(g){w(g.target)}function Z(g){g.removeEventListener("dispose",O),N(g),$(g),g.isVideoTexture&&E.delete(g),g.isHTMLTexture&&S.delete(g)}function w(g){g.removeEventListener("dispose",W),N(g),ee(g)}function Q(){for(const g of R){const c=g.deref();c!==void 0&&(c.isRenderTarget===!0?w(c):Z(c))}R.clear(),S.clear()}function $(g){const c=i.get(g);if(c.__webglInit===void 0)return;const y=g.source,j=m.get(y);if(j){const G=j[c.__cacheKey];G.usedTimes--,G.usedTimes===0&&z(g),Object.keys(j).length===0&&m.delete(y)}i.remove(g)}function z(g){const c=i.get(g);e.deleteTexture(c.__webglTexture);const y=g.source,j=m.get(y);delete j[c.__cacheKey],o.memory.textures--}function ee(g){const c=i.get(g);c.__depthDisposeCallback&&c.__depthDisposeCallback();const y=g.depthTexture;if(y&&y.renderTarget===g&&Z(y),g.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(c.__webglFramebuffer[G]))for(let J=0;J<c.__webglFramebuffer[G].length;J++)e.deleteFramebuffer(c.__webglFramebuffer[G][J]);else e.deleteFramebuffer(c.__webglFramebuffer[G]);c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer[G])}else{if(Array.isArray(c.__webglFramebuffer))for(let G=0;G<c.__webglFramebuffer.length;G++)e.deleteFramebuffer(c.__webglFramebuffer[G]);else e.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&e.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let G=0;G<c.__webglColorRenderbuffer.length;G++)c.__webglColorRenderbuffer[G]&&e.deleteRenderbuffer(c.__webglColorRenderbuffer[G]);c.__webglDepthRenderbuffer&&e.deleteRenderbuffer(c.__webglDepthRenderbuffer)}const j=g.textures;for(let G=0,J=j.length;G<J;G++){const ie=i.get(j[G]);ie.__webglTexture&&(e.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(j[G])}i.remove(g)}let q=0;function te(){q=0}function ae(){return q}function Le(g){q=g}function Fe(){const g=q;return g>=r.maxTextures&&je("WebGLTextures: Trying to use "+(g+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,g}function K(g){const c=[];return c.push(g.wrapS),c.push(g.wrapT),c.push(g.wrapR||0),c.push(g.magFilter),c.push(g.minFilter),c.push(g.anisotropy),c.push(g.internalFormat),c.push(g.format),c.push(g.type),c.push(g.generateMipmaps),c.push(g.mipmapsAutoUpdate),c.push(g.premultiplyAlpha),c.push(g.flipY),c.push(g.unpackAlignment),c.push(g.colorSpace),c.join()}function pe(g,c){const y=i.get(g);if(g.isVideoTexture&&Me(g),g.isRenderTargetTexture===!1&&g.isExternalTexture!==!0&&g.version>0&&y.__version!==g.version){const j=g.image;if(j===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{st(y,g,c);return}}else g.isExternalTexture&&(y.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,y.__webglTexture,e.TEXTURE0+c)}function Te(g,c){const y=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&y.__version!==g.version){st(y,g,c);return}else g.isExternalTexture&&(y.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,y.__webglTexture,e.TEXTURE0+c)}function we(g,c){const y=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&y.__version!==g.version){st(y,g,c);return}t.bindTexture(e.TEXTURE_3D,y.__webglTexture,e.TEXTURE0+c)}function Se(g,c){const y=i.get(g);if(g.version>0&&y.__version!==g.version){mt(y,g,c);return}t.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+c)}const Ne={[jn]:e.REPEAT,[qn]:e.CLAMP_TO_EDGE,[ma]:e.MIRRORED_REPEAT},vt={[qt]:e.NEAREST,[_a]:e.NEAREST_MIPMAP_NEAREST,[Rn]:e.NEAREST_MIPMAP_LINEAR,[Pt]:e.LINEAR,[Wn]:e.LINEAR_MIPMAP_NEAREST,[Yt]:e.LINEAR_MIPMAP_LINEAR},De={[Vo]:e.NEVER,[Sa]:e.ALWAYS,[Ho]:e.LESS,[va]:e.LEQUAL,[Go]:e.EQUAL,[ga]:e.GEQUAL,[Bo]:e.GREATER,[Fo]:e.NOTEQUAL};function Ze(g,c){if(c.type===en&&n.has("OES_texture_float_linear")===!1&&(c.magFilter===Pt||c.magFilter===Wn||c.magFilter===Rn||c.magFilter===Yt||c.minFilter===Pt||c.minFilter===Wn||c.minFilter===Rn||c.minFilter===Yt)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(g,e.TEXTURE_WRAP_S,Ne[c.wrapS]),e.texParameteri(g,e.TEXTURE_WRAP_T,Ne[c.wrapT]),(g===e.TEXTURE_3D||g===e.TEXTURE_2D_ARRAY)&&e.texParameteri(g,e.TEXTURE_WRAP_R,Ne[c.wrapR]),e.texParameteri(g,e.TEXTURE_MAG_FILTER,vt[c.magFilter]),e.texParameteri(g,e.TEXTURE_MIN_FILTER,vt[c.minFilter]),c.compareFunction&&(e.texParameteri(g,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(g,e.TEXTURE_COMPARE_FUNC,De[c.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===qt||c.minFilter!==Rn&&c.minFilter!==Yt||c.type===en&&n.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||i.get(c).__currentAnisotropy){const y=n.get("EXT_texture_filter_anisotropic");e.texParameterf(g,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,r.getMaxAnisotropy())),i.get(c).__currentAnisotropy=c.anisotropy}}}function Xe(g,c){let y=!1;g.__webglInit===void 0&&(g.__webglInit=!0,c.addEventListener("dispose",O),k(c));const j=c.source;let G=m.get(j);G===void 0&&(G={},m.set(j,G));const J=K(c);if(J!==g.__cacheKey){G[J]===void 0&&(G[J]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,y=!0),G[J].usedTimes++;const ie=G[g.__cacheKey];ie!==void 0&&(G[g.__cacheKey].usedTimes--,ie.usedTimes===0&&z(c)),g.__cacheKey=J,g.__webglTexture=G[J].texture}return y}function Ge(g,c,y){return Math.floor(Math.floor(g/y)/c)}function ot(g,c,y,j){const J=g.updateRanges;if(J.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,c.width,c.height,y,j,c.data);else{J.sort((T,Y)=>T.start-Y.start);let ie=0;for(let T=1;T<J.length;T++){const Y=J[ie],V=J[T],fe=Y.start+Y.count,re=Ge(V.start,c.width,4),se=Ge(Y.start,c.width,4);V.start<=fe+1&&re===se&&Ge(V.start+V.count-1,c.width,4)===re?Y.count=Math.max(Y.count,V.start+V.count-Y.start):(++ie,J[ie]=V)}J.length=ie+1;const H=t.getParameter(e.UNPACK_ROW_LENGTH),X=t.getParameter(e.UNPACK_SKIP_PIXELS),le=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,c.width);for(let T=0,Y=J.length;T<Y;T++){const V=J[T],fe=Math.floor(V.start/4),re=Math.ceil(V.count/4),se=fe%c.width,Ce=Math.floor(fe/c.width),Ue=re,ne=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,se),t.pixelStorei(e.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(e.TEXTURE_2D,0,se,Ce,Ue,ne,y,j,c.data)}g.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,H),t.pixelStorei(e.UNPACK_SKIP_PIXELS,X),t.pixelStorei(e.UNPACK_SKIP_ROWS,le)}}function st(g,c,y){let j=e.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),c.isData3DTexture&&(j=e.TEXTURE_3D);const G=Xe(g,c),J=c.source;t.bindTexture(j,g.__webglTexture,e.TEXTURE0+y);const ie=i.get(J);if(J.version!==ie.__version||G===!0){if(t.activeTexture(e.TEXTURE0+y),(typeof ImageBitmap<"u"&&c.image instanceof ImageBitmap)===!1){const ne=nt.getPrimaries(nt.workingColorSpace),Pe=c.colorSpace===fn?null:nt.getPrimaries(c.colorSpace),Ie=c.colorSpace===fn||ne===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment);let X=M(c.image,!1,r.maxTextureSize);X=ce(c,X);const le=a.convert(c.format,c.colorSpace),T=a.convert(c.type);let Y=A(c.internalFormat,le,T,c.normalized,c.colorSpace,c.isVideoTexture);Ze(j,c);let V;const fe=c.mipmaps,re=c.isVideoTexture!==!0,se=ie.__version===void 0||G===!0,Ce=J.dataReady,Ue=v(c,X);if(c.isDepthTexture)Y=l(c.format===cn,c.type),se&&(re?t.texStorage2D(e.TEXTURE_2D,1,Y,X.width,X.height):t.texImage2D(e.TEXTURE_2D,0,Y,X.width,X.height,0,le,T,null));else if(c.isDataTexture)if(fe.length>0){re&&se&&t.texStorage2D(e.TEXTURE_2D,Ue,Y,fe[0].width,fe[0].height);for(let ne=0,Pe=fe.length;ne<Pe;ne++)V=fe[ne],re?Ce&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,V.width,V.height,le,T,V.data):t.texImage2D(e.TEXTURE_2D,ne,Y,V.width,V.height,0,le,T,V.data);c.generateMipmaps=!1}else re?(se&&t.texStorage2D(e.TEXTURE_2D,Ue,Y,X.width,X.height),Ce&&ot(c,X,le,T)):t.texImage2D(e.TEXTURE_2D,0,Y,X.width,X.height,0,le,T,X.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){re&&se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,Y,fe[0].width,fe[0].height,X.depth);for(let ne=0,Pe=fe.length;ne<Pe;ne++)if(V=fe[ne],c.format!==tn)if(le!==null)if(re){if(Ce)if(c.layerUpdates.size>0){const Ie=Dr(V.width,V.height,c.format,c.type);for(const me of c.layerUpdates){const qe=V.data.subarray(me*Ie/V.data.BYTES_PER_ELEMENT,(me+1)*Ie/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,me,V.width,V.height,1,le,qe)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,V.width,V.height,X.depth,le,V.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,Y,V.width,V.height,X.depth,0,V.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,V.width,V.height,X.depth,le,T,V.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ne,Y,V.width,V.height,X.depth,0,le,T,V.data);c.layerUpdates.size>0&&c.clearLayerUpdates()}else{re&&se&&t.texStorage2D(e.TEXTURE_2D,Ue,Y,fe[0].width,fe[0].height);for(let ne=0,Pe=fe.length;ne<Pe;ne++)V=fe[ne],c.format!==tn?le!==null?re?Ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,V.width,V.height,le,V.data):t.compressedTexImage2D(e.TEXTURE_2D,ne,Y,V.width,V.height,0,V.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ce&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,V.width,V.height,le,T,V.data):t.texImage2D(e.TEXTURE_2D,ne,Y,V.width,V.height,0,le,T,V.data)}else if(c.isDataArrayTexture)if(re){if(se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,Y,X.width,X.height,X.depth),Ce)if(c.layerUpdates.size>0){const ne=Dr(X.width,X.height,c.format,c.type);for(const Pe of c.layerUpdates){const Ie=X.data.subarray(Pe*ne/X.data.BYTES_PER_ELEMENT,(Pe+1)*ne/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Pe,X.width,X.height,1,le,T,Ie)}c.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,le,T,X.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Y,X.width,X.height,X.depth,0,le,T,X.data);else if(c.isData3DTexture)re?(se&&t.texStorage3D(e.TEXTURE_3D,Ue,Y,X.width,X.height,X.depth),Ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,le,T,X.data)):t.texImage3D(e.TEXTURE_3D,0,Y,X.width,X.height,X.depth,0,le,T,X.data);else if(c.isFramebufferTexture){if(se)if(re)t.texStorage2D(e.TEXTURE_2D,Ue,Y,X.width,X.height);else{let ne=X.width,Pe=X.height;for(let Ie=0;Ie<Ue;Ie++)t.texImage2D(e.TEXTURE_2D,Ie,Y,ne,Pe,0,le,T,null),ne>>=1,Pe>>=1}}else if(c.isHTMLTexture){if("texElementImage2D"in e){const ne=e.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),X.parentNode!==ne){ne.appendChild(X),S.add(c),ne.onpaint=Pe=>{const Ie=Pe.changedElements;for(const me of S)Ie.includes(me.image)&&(me.needsUpdate=!0)},ne.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,X);else{const Ie=e.RGBA,me=e.RGBA,qe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ie,me,qe,X)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(fe.length>0){if(re&&se){const ne=Ee(fe[0]);t.texStorage2D(e.TEXTURE_2D,Ue,Y,ne.width,ne.height)}for(let ne=0,Pe=fe.length;ne<Pe;ne++)V=fe[ne],re?Ce&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,le,T,V):t.texImage2D(e.TEXTURE_2D,ne,Y,le,T,V);c.generateMipmaps=!1}else if(re){if(se){const ne=Ee(X);t.texStorage2D(e.TEXTURE_2D,Ue,Y,ne.width,ne.height)}Ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,le,T,X)}else t.texImage2D(e.TEXTURE_2D,0,Y,le,T,X);P(c)&&c.mipmapsAutoUpdate===!0&&x(j),ie.__version=J.version,c.onUpdate&&c.onUpdate(c)}g.__version=c.version}function mt(g,c,y){if(c.image.length!==6)return;const j=Xe(g,c),G=c.source;t.bindTexture(e.TEXTURE_CUBE_MAP,g.__webglTexture,e.TEXTURE0+y);const J=i.get(G);if(G.version!==J.__version||j===!0){t.activeTexture(e.TEXTURE0+y);const ie=nt.getPrimaries(nt.workingColorSpace),H=c.colorSpace===fn?null:nt.getPrimaries(c.colorSpace),X=c.colorSpace===fn||ie===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const le=c.isCompressedTexture||c.image[0].isCompressedTexture,T=c.image[0]&&c.image[0].isDataTexture,Y=[];for(let me=0;me<6;me++)!le&&!T?Y[me]=M(c.image[me],!0,r.maxCubemapSize):Y[me]=T?c.image[me].image:c.image[me],Y[me]=ce(c,Y[me]);const V=Y[0],fe=a.convert(c.format,c.colorSpace),re=a.convert(c.type);let se=A(c.internalFormat,fe,re,c.normalized,c.colorSpace);const Ce=c.isVideoTexture!==!0,Ue=J.__version===void 0||j===!0,ne=G.dataReady;let Pe=v(c,V);Ze(e.TEXTURE_CUBE_MAP,c);let Ie;if(c.isDepthTexture){if(se=l(c.format===cn,c.type),Ue)if(Ce)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,se,V.width,V.height);else for(let me=0;me<6;me++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,se,V.width,V.height,0,fe,re,null)}else if(le){Ce&&Ue&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,se,V.width,V.height);for(let me=0;me<6;me++){Ie=Y[me].mipmaps;for(let qe=0;qe<Ie.length;qe++){const ht=Ie[qe];c.format!==tn?fe!==null?Ce?ne&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,ht.width,ht.height,fe,ht.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,se,ht.width,ht.height,0,ht.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,ht.width,ht.height,fe,re,ht.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,se,ht.width,ht.height,0,fe,re,ht.data)}}}else{if(Ie=c.mipmaps,Ce&&Ue){Ie.length>0&&Pe++;const me=Ee(Y[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,se,me.width,me.height)}for(let me=0;me<6;me++)if(T){Ce?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Y[me].width,Y[me].height,fe,re,Y[me].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,se,Y[me].width,Y[me].height,0,fe,re,Y[me].data);for(let qe=0;qe<Ie.length;qe++){const $t=Ie[qe].image[me].image;Ce?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,$t.width,$t.height,fe,re,$t.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,se,$t.width,$t.height,0,fe,re,$t.data)}}else{Ce?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,fe,re,Y[me]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,se,fe,re,Y[me]);for(let qe=0;qe<Ie.length;qe++){const ht=Ie[qe];Ce?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,fe,re,ht.image[me]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,se,fe,re,ht.image[me])}}}P(c)&&c.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),J.__version=G.version,c.onUpdate&&c.onUpdate(c)}g.__version=c.version}function Qe(g,c,y,j,G,J){const ie=a.convert(y.format,y.colorSpace),H=a.convert(y.type),X=A(y.internalFormat,ie,H,y.normalized,y.colorSpace),le=i.get(c),T=i.get(y);if(T.__renderTarget=c,!le.__hasExternalTextures){const Y=Math.max(1,c.width>>J),V=Math.max(1,c.height>>J);G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY?t.texImage3D(G,J,X,Y,V,c.depth,0,ie,H,null):t.texImage2D(G,J,X,Y,V,0,ie,H,null)}t.bindFramebuffer(e.FRAMEBUFFER,g),B(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,G,T.__webglTexture,0,oe(c)):(G===e.TEXTURE_2D||G>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,G,T.__webglTexture,J),t.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(g,c,y){if(e.bindRenderbuffer(e.RENDERBUFFER,g),c.depthBuffer){const j=c.depthTexture,G=j&&j.isDepthTexture?j.type:null,J=l(c.stencilBuffer,G),ie=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;B(c)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(c),J,c.width,c.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(c),J,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,J,c.width,c.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,g)}else{const j=c.textures;for(let G=0;G<j.length;G++){const J=j[G],ie=a.convert(J.format,J.colorSpace),H=a.convert(J.type),X=A(J.internalFormat,ie,H,J.normalized,J.colorSpace);B(c)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(c),X,c.width,c.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(c),X,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,X,c.width,c.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ct(g,c,y){const j=c.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,g),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const G=i.get(c.depthTexture);G.__renderTarget=c;const J=j?c.depthTexture.image[0]:c.depthTexture.image;(!G.__webglTexture||J.width!==c.width||J.height!==c.height)&&(J.width=c.width,J.height=c.height,c.depthTexture.needsUpdate=!0),j?Se(c.depthTexture,0):pe(c.depthTexture,0);const ie=G.__webglTexture,H=oe(c),X=j?e.TEXTURE_CUBE_MAP_POSITIVE_X+y:e.TEXTURE_2D,le=c.depthTexture.format===cn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(c.depthTexture.format===yn)B(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,X,ie,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,le,X,ie,0);else if(c.depthTexture.format===cn)B(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,X,ie,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,le,X,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(g){const c=i.get(g),y=g.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==g.depthTexture){const j=g.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),j){const G=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,j.removeEventListener("dispose",G)};j.addEventListener("dispose",G),c.__depthDisposeCallback=G}c.__boundDepthTexture=j}if(g.depthTexture&&!c.__autoAllocateDepthBuffer)if(y)for(let j=0;j<6;j++)ct(c.__webglFramebuffer[j],g,j);else g.texture.mipmaps.length>0?ct(c.__webglFramebuffer[0],g,0):ct(c.__webglFramebuffer,g,0);else if(y){c.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[j]),c.__webglDepthbuffer[j]===void 0)c.__webglDepthbuffer[j]=e.createRenderbuffer(),_t(c.__webglDepthbuffer[j],g,!1);else{const G=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=c.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,G,e.RENDERBUFFER,J)}}else if(g.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=e.createRenderbuffer(),_t(c.__webglDepthbuffer,g,!1);else{const G=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=c.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,G,e.RENDERBUFFER,J)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function At(g,c,y){const j=i.get(g);c!==void 0&&Qe(j.__webglFramebuffer,g,g.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),y!==void 0&&Rt(g)}function St(g){const c=g.texture,y=i.get(g),j=i.get(c);g.addEventListener("dispose",W),k(g);const G=g.textures,J=g.isWebGLCubeRenderTarget===!0,ie=G.length>1;if(ie||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=c.version,o.memory.textures++),J){y.__webglFramebuffer=[];for(let H=0;H<6;H++)if(c.mipmaps.length>0){y.__webglFramebuffer[H]=[];for(let X=0;X<c.mipmaps.length;X++)y.__webglFramebuffer[H][X]=e.createFramebuffer()}else y.__webglFramebuffer[H]=e.createFramebuffer()}else{if(c.mipmaps.length>0){y.__webglFramebuffer=[];for(let H=0;H<c.mipmaps.length;H++)y.__webglFramebuffer[H]=e.createFramebuffer()}else y.__webglFramebuffer=e.createFramebuffer();if(ie)for(let H=0,X=G.length;H<X;H++){const le=i.get(G[H]);le.__webglTexture===void 0&&(le.__webglTexture=e.createTexture(),o.memory.textures++)}if(g.samples>0&&B(g)===!1){y.__webglMultisampledFramebuffer=e.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let H=0;H<G.length;H++){const X=G[H];y.__webglColorRenderbuffer[H]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,y.__webglColorRenderbuffer[H]);const le=a.convert(X.format,X.colorSpace),T=a.convert(X.type),Y=A(X.internalFormat,le,T,X.normalized,X.colorSpace,g.isXRRenderTarget===!0),V=oe(g);e.renderbufferStorageMultisample(e.RENDERBUFFER,V,Y,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,y.__webglColorRenderbuffer[H])}e.bindRenderbuffer(e.RENDERBUFFER,null),g.depthBuffer&&(y.__webglDepthRenderbuffer=e.createRenderbuffer(),_t(y.__webglDepthRenderbuffer,g,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(J){t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),Ze(e.TEXTURE_CUBE_MAP,c);for(let H=0;H<6;H++)if(c.mipmaps.length>0)for(let X=0;X<c.mipmaps.length;X++)Qe(y.__webglFramebuffer[H][X],g,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,X);else Qe(y.__webglFramebuffer[H],g,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);P(c)?x(e.TEXTURE_CUBE_MAP):c.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let H=0,X=G.length;H<X;H++){const le=G[H],T=i.get(le);let Y=e.TEXTURE_2D;(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(Y=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Y,T.__webglTexture),Ze(Y,le),Qe(y.__webglFramebuffer,g,le,e.COLOR_ATTACHMENT0+H,Y,0),P(le)&&x(Y)}t.unbindTexture()}else{let H=e.TEXTURE_2D;if((g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(H=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(H,j.__webglTexture),Ze(H,c),c.mipmaps.length>0)for(let X=0;X<c.mipmaps.length;X++)Qe(y.__webglFramebuffer[X],g,c,e.COLOR_ATTACHMENT0,H,X);else Qe(y.__webglFramebuffer,g,c,e.COLOR_ATTACHMENT0,H,0);P(c)?x(H):c.mipmaps.length>0&&e.texParameteri(H,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}g.depthBuffer&&Rt(g)}function L(g){const c=g.textures;for(let y=0,j=c.length;y<j;y++){const G=c[y];if(P(G)&&G.mipmapsAutoUpdate===!0){const J=C(g),ie=i.get(G).__webglTexture;t.bindTexture(J,ie),x(J),t.unbindTexture()}}}const xt=[];function ue(g){if(g.samples>0){if(B(g)===!1){const c=g.textures,y=g.width,j=g.height;let G=e.COLOR_BUFFER_BIT;const J=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=i.get(g),H=c.length>1;if(H)for(let le=0;le<c.length;le++)t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),g.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let le=0;le<c.length;le++){if(g.resolveDepthBuffer&&(g.depthBuffer&&(G|=e.DEPTH_BUFFER_BIT),g.stencilBuffer&&g.resolveStencilBuffer&&(G|=e.STENCIL_BUFFER_BIT)),H){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ie.__webglColorRenderbuffer[le]);const T=i.get(c[le]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,T,0)}e.blitFramebuffer(0,0,y,j,0,0,y,j,G,e.NEAREST),f===!0&&(xt.length=0,xt.push(e.COLOR_ATTACHMENT0+le),g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&xt.push(J),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),H)for(let le=0;le<c.length;le++){t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,ie.__webglColorRenderbuffer[le]);const T=i.get(c[le]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,T,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&f){const c=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[c])}}}function oe(g){return Math.min(r.maxSamples,g.samples)}function B(g){const c=i.get(g);return g.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function Me(g){const c=o.render.frame;E.get(g)!==c&&(E.set(g,c),g.update())}function ce(g,c){const y=g.colorSpace,j=g.format,G=g.type;return g.isCompressedTexture===!0||g.isVideoTexture===!0||y!==Bt&&y!==fn&&(nt.getTransfer(y)===tt?(j!==tn||G!==kt)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",y)),c}function Ee(g){return typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement?(h.width=g.naturalWidth||g.width,h.height=g.naturalHeight||g.height):typeof VideoFrame<"u"&&g instanceof VideoFrame?(h.width=g.displayWidth,h.height=g.displayHeight):(h.width=g.width,h.height=g.height),h}this.allocateTextureUnit=Fe,this.resetTextureUnits=te,this.getTextureUnits=ae,this.setTextureUnits=Le,this.setTexture2D=pe,this.setTexture2DArray=Te,this.setTexture3D=we,this.setTextureCube=Se,this.rebindTextures=At,this.setupRenderTarget=St,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=B,this.dispose=Q}function zd(e,n){function t(i,r=fn){let a;const o=nt.getTransfer(r);if(i===kt)return e.UNSIGNED_BYTE;if(i===ba)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ca)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ls)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===us)return e.BYTE;if(i===ds)return e.SHORT;if(i===Zn)return e.UNSIGNED_SHORT;if(i===ya)return e.INT;if(i===ln)return e.UNSIGNED_INT;if(i===en)return e.FLOAT;if(i===Zt)return e.HALF_FLOAT;if(i===hs)return e.ALPHA;if(i===ps)return e.RGB;if(i===tn)return e.RGBA;if(i===yn)return e.DEPTH_COMPONENT;if(i===cn)return e.DEPTH_STENCIL;if(i===ms)return e.RED;if(i===Aa)return e.RED_INTEGER;if(i===gn)return e.RG;if(i===Ra)return e.RG_INTEGER;if(i===Ta)return e.RGBA_INTEGER;if(i===oi||i===si||i===ci||i===li)if(o===tt)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===oi)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===si)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ci)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===li)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===oi)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===si)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ci)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===li)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tr||i===nr||i===ir||i===rr)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===tr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ir)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ar||i===or||i===sr||i===cr||i===lr||i===xi||i===fr)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ar||i===or)return o===tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===sr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===cr)return a.COMPRESSED_R11_EAC;if(i===lr)return a.COMPRESSED_SIGNED_R11_EAC;if(i===xi)return a.COMPRESSED_RG11_EAC;if(i===fr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ur||i===dr||i===hr||i===pr||i===mr||i===_r||i===gr||i===vr||i===Sr||i===Er||i===Mr||i===xr||i===Tr||i===Rr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ur)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_r)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Er)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rr)return o===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ar||i===br||i===Cr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Ar)return o===tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===br)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lr||i===Pr||i===Ti||i===wr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Lr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Pr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ti)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Xd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kd=`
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

}`;class Yd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Da(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new _n({vertexShader:Xd,fragmentShader:Kd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new La(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qd extends Ko{constructor(n,t){super();const i=this;let r=null,a=1,o=null,s="local-floor",f=1,h=null,E=null,S=null,_=null,m=null,R=null;const D=typeof XRWebGLBinding<"u",p=new Yd,d={},M=t.getContextAttributes();let P=null,x=null;const C=[],A=[],l=new $e;let v=null,k=null;const N=new Pn;N.viewport=new Lt;const O=new Pn;O.viewport=new Lt;const W=[N,O],Z=new Yo;let w=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=C[K];return pe===void 0&&(pe=new ai,C[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=C[K];return pe===void 0&&(pe=new ai,C[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=C[K];return pe===void 0&&(pe=new ai,C[K]=pe),pe.getHandSpace()};function $(K){const pe=A.indexOf(K.inputSource);if(pe===-1)return;const Te=C[pe];Te!==void 0&&(Te.update(K.inputSource,K.frame,h||o),Te.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",ee);for(let K=0;K<C.length;K++){const pe=A[K];pe!==null&&(A[K]=null,C[K].disconnect(pe))}w=null,Q=null,p.reset();for(const K in d)delete d[K];if(n.setRenderTarget(P),m=null,_=null,S=null,r=null,x=null,Fe.stop(),i.isPresenting=!1,n.setPixelRatio(v),n.setSize(l.width,l.height,!1),k!==null){const K=k.camera;K.fov=k.fov,K.zoom=k.zoom,K.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return _!==null?_:m},this.getBinding=function(){return S===null&&D&&(S=new XRWebGLBinding(r,t)),S},this.getFrame=function(){return R},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(P=n.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",z),r.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(l),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,we=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=M.stencil?cn:yn,we=M.stencil?vn:ln);const Ne={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:a};S=this.getBinding(),_=S.createProjectionLayer(Ne),r.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),x=new zt(_.textureWidth,_.textureHeight,{format:tn,type:kt,depthTexture:new Dn(_.textureWidth,_.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:M.stencil,colorSpace:n.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Te={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new zt(m.framebufferWidth,m.framebufferHeight,{format:tn,type:kt,colorSpace:n.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(f),h=null,o=await r.requestReferenceSpace(s),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(K){for(let pe=0;pe<K.removed.length;pe++){const Te=K.removed[pe],we=A.indexOf(Te);we>=0&&(A[we]=null,C[we].disconnect(Te))}for(let pe=0;pe<K.added.length;pe++){const Te=K.added[pe];let we=A.indexOf(Te);if(we===-1){for(let Ne=0;Ne<C.length;Ne++)if(Ne>=A.length){A.push(Te),we=Ne;break}else if(A[Ne]===null){A[Ne]=Te,we=Ne;break}if(we===-1)break}const Se=C[we];Se&&Se.connect(Te)}}function q(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let pe=K.near,Te=K.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),Z.near=O.near=N.near=pe,Z.far=O.far=N.far=Te,(w!==Z.near||Q!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),w=Z.near,Q=Z.far),Z.layers.mask=K.layers.mask|6,N.layers.mask=Z.layers.mask&-5,O.layers.mask=Z.layers.mask&-3;const we=K.parent,Se=Z.cameras;q(Z,we);for(let Ne=0;Ne<Se.length;Ne++)q(Se[Ne],we);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),k===null&&K.isPerspectiveCamera&&(k={camera:K,fov:K.fov,zoom:K.zoom}),te(K,Z,we)};function te(K,pe,Te){Te===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=qo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(_===null&&m===null))return f},this.setFoveation=function(K){f=K,_!==null&&(_.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Z)},this.getCameraTexture=function(K){return d[K]};let ae=null;function Le(K,pe){if(E=pe.getViewerPose(h||o),R=pe,E!==null){const Te=E.views;m!==null&&(n.setRenderTargetFramebuffer(x,m.framebuffer),n.setRenderTarget(x));let we=!1;Te.length!==Z.cameras.length&&(Z.cameras.length=0,we=!0);for(let De=0;De<Te.length;De++){const Ze=Te[De];let Xe=null;if(m!==null)Xe=m.getViewport(Ze);else{const ot=S.getViewSubImage(_,Ze);Xe=ot.viewport,De===0&&(n.setRenderTargetTextures(x,ot.colorTexture,ot.depthStencilTexture),n.setRenderTarget(x))}let Ge=W[De];Ge===void 0&&(Ge=new Pn,Ge.layers.enable(De),Ge.viewport=new Lt,W[De]=Ge),Ge.matrix.fromArray(Ze.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ze.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),De===0&&(Z.matrix.copy(Ge.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),we===!0&&Z.cameras.push(Ge)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&D){S=i.getBinding();const De=S.getDepthInformation(Te[0]);De&&De.isValid&&De.texture&&p.init(De,r.renderState)}if(Se&&Se.includes("camera-access")&&D){n.state.unbindTexture(),S=i.getBinding();for(let De=0;De<Te.length;De++){const Ze=Te[De].camera;if(Ze){let Xe=d[Ze];Xe||(Xe=new Da,d[Ze]=Xe);const Ge=S.getCameraImage(Ze);Xe.sourceTexture=Ge}}}}for(let Te=0;Te<C.length;Te++){const we=A[Te],Se=C[Te];we!==null&&Se!==void 0&&Se.update(we,pe,h||o)}ae&&ae(K,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),R=null}const Fe=new ja;Fe.setAnimationLoop(Le),this.setAnimationLoop=function(K){ae=K},this.dispose=function(){}}}const jd=new Ft,ao=new ke;ao.set(-1,0,0,0,1,0,0,0,1);function Zd(e,n){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Pa(e)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,M,P,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(p,d):d.isMeshLambertMaterial?(a(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(p,d),S(p,d)):d.isMeshPhongMaterial?(a(p,d),E(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(p,d),_(p,d),d.isMeshPhysicalMaterial&&m(p,d,x)):d.isMeshMatcapMaterial?(a(p,d),R(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),D(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&s(p,d)):d.isPointsMaterial?f(p,d,M,P):d.isSpriteMaterial?h(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Dt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Dt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const M=n.get(d),P=M.envMap,x=M.envMapRotation;P&&(p.envMap.value=P,p.envMapRotation.value.setFromMatrix4(jd.makeRotationFromEuler(x)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ao),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function s(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function f(p,d,M,P){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=P*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function E(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function S(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function _(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function R(p,d){d.matcap&&(p.matcap.value=d.matcap)}function D(p,d){const M=n.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $d(e,n,t,i){let r={},a={};function o(M,P){const x=P.program;i.uniformBlockBinding(M,x,r[M.id])}function s(M,P){let x=r[M.id];x===void 0&&(R(M),x=f(M),r[M.id]=x,M.addEventListener("dispose",p));const C=P.program;i.updateUBOMapping(M,C);const A=n.render.frame;a[M.id]!==A&&(h(M),a[M.id]=A)}function f(M){const P=e.createBuffer(),x=M.__size,C=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,P),e.bufferData(e.UNIFORM_BUFFER,x,C),e.bindBuffer(e.UNIFORM_BUFFER,null),P}function h(M){const P=r[M.id],x=M.uniforms,C=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,P);for(let A=0,l=x.length;A<l;A++){const v=x[A];if(Array.isArray(v))for(let k=0,N=v.length;k<N;k++)E(v[k],A,k,C);else E(v,A,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function E(M,P,x,C){if(_(M,P,x,C)===!0){const A=M.__offset,l=M.value;if(Array.isArray(l)){let v=0;for(let k=0;k<l.length;k++){const N=l[k],O=D(N,!0);S(N,M.__data,v),v+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else S(l,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,M.__data)}}function S(M,P,x){typeof M=="number"||typeof M=="boolean"?P[x]=M:M.isMatrix3?(P[x]=M.elements[0],P[x+1]=M.elements[1],P[x+2]=M.elements[2],P[x+3]=0,P[x+4]=M.elements[3],P[x+5]=M.elements[4],P[x+6]=M.elements[5],P[x+7]=0,P[x+8]=M.elements[6],P[x+9]=M.elements[7],P[x+10]=M.elements[8],P[x+11]=0):ArrayBuffer.isView(M)?P.set(M.subarray(0,P.length-x),x):M.toArray(P,x)}function _(M,P,x,C){const A=M.value,l=P+"_"+x;if(Array.isArray(A)){C[l]===void 0&&(C[l]=[]);const v=C[l];let k=!1;for(let N=0;N<A.length;N++)m(A[N],v,N)===!0&&(k=!0);return k}return m(A,C,l)}function m(M,P,x){if(P[x]===void 0)return typeof M=="number"||typeof M=="boolean"?P[x]=M:ArrayBuffer.isView(M)?P[x]=M.slice():P[x]=M.clone(),!0;{const C=P[x];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return P[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function R(M){const P=M.uniforms;let x=0;const C=16;for(let l=0,v=P.length;l<v;l++){const k=Array.isArray(P[l])?P[l]:[P[l]];for(let N=0,O=k.length;N<O;N++){const W=k[N],Z=Array.isArray(W.value)?W.value:[W.value],w=Array.isArray(P[l])||Array.isArray(W.value);let Q=x;for(let z=0,ee=Z.length;z<ee;z++){const q=Z[z],te=D(q,w),ae=x%C,Le=ae%te.boundary,Fe=ae+Le;x+=Le,Fe!==0&&C-Fe<te.storage&&(x+=C-Fe),z===0&&(Q=x),x+=te.storage}const $=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new $((x-Q)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Q}}const A=x%C;return A>0&&(x+=C-A),M.__size=x,M.__cache={},this}function D(M,P){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):je("WebGLRenderer: Unsupported uniform value type.",M),P===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(M){const P=M.target;P.removeEventListener("dispose",p),e.deleteBuffer(r[P.id]),delete r[P.id],delete a[P.id]}function d(){for(const M in r)e.deleteBuffer(r[M]);r={},a={}}return{bind:o,update:s,dispose:d}}const Qd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gt=null;function Jd(){return Gt===null&&(Gt=new jo(Qd,16,16,gn,Zt),Gt.name="DFG_LUT",Gt.minFilter=Pt,Gt.magFilter=Pt,Gt.wrapS=qn,Gt.wrapT=qn,Gt.generateMipmaps=!1,Gt.needsUpdate=!0),Gt}class eh{constructor(n={}){const{canvas:t=_o(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:E="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:_=!1,outputBufferType:m=kt}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=o;const D=m,p=new Set([Ta,Ra,Aa]),d=new Set([kt,ln,Zn,vn,ba,Ca]),M=new Uint32Array(4),P=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let C=null,A=null;const l=[],v=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let O=!1,W=null,Z=null,w=null,Q=null;this._outputColorSpace=nn;let $=0,z=0,ee=null,q=-1,te=null;const ae=new Lt,Le=new Lt;let Fe=null;const K=new ze(0);let pe=0,Te=t.width,we=t.height,Se=1,Ne=null,vt=null;const De=new Lt(0,0,Te,we),Ze=new Lt(0,0,Te,we);let Xe=!1;const Ge=new pa,ot=new vo;let st=!1,mt=!1;const Qe=new Ft,_t=new ge,ct=new Lt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function St(){return ee===null?Se:1}let L=i;function xt(u,b){return t.getContext(u,b)}let ue,oe,B,Me,ce,Ee,g,c,y,j,G,J,ie,H,X,le,T,Y,V,fe,re,se,Ce;try{const u={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:E,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${go}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",me,!1),L===null){const b="webgl2";if(L=xt(b,u),L===null)throw xt(b)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(u){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",me,!1),it("WebGLRenderer: "+u.message),u}function Ue(){ue=new iu(L),ue.init(),re=new zd(L,ue),oe=new Kf(L,ue,n,re),B=new kd(L,ue),oe.reversedDepthBuffer&&_&&B.buffers.depth.setReversed(!0),Z=L.createFramebuffer(),w=L.createFramebuffer(),Q=L.createFramebuffer(),Me=new ou(L),ce=new Ld,Ee=new Wd(L,ue,B,ce,oe,re,Me),g=new nu(N),c=new sc(L),se=new zf(L,c),y=new ru(L,c,Me,se),j=new cu(L,y,c,se,Me),Y=new su(L,oe,Ee),X=new Yf(ce),G=new Cd(N,g,ue,oe,se,X),J=new Zd(N,ce),ie=new wd,H=new Od(ue),T=new Wf(N,g,B,j,R,f),le=new Vd(N,j,oe),Ce=new $d(L,Me,oe,B),V=new Xf(L,ue,Me),fe=new au(L,ue,Me),Me.programs=G.programs,N.capabilities=oe,N.extensions=ue,N.properties=ce,N.renderLists=ie,N.shadowMap=le,N.state=B,N.info=Me}D!==kt&&(k=new fu(D,t.width,t.height,s,r,a));const ne=new qd(N,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const u=ue.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=ue.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(u){u!==void 0&&(Se=u,this.setSize(Te,we,!1))},this.getSize=function(u){return u.set(Te,we)},this.setSize=function(u,b,F=!0){if(ne.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=u,we=b,t.width=Math.floor(u*Se),t.height=Math.floor(b*Se),F===!0&&(t.style.width=u+"px",t.style.height=b+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,u,b)},this.getDrawingBufferSize=function(u){return u.set(Te*Se,we*Se).floor()},this.setDrawingBufferSize=function(u,b,F){Te=u,we=b,Se=F,t.width=Math.floor(u*F),t.height=Math.floor(b*F),this.setViewport(0,0,u,b)},this.setEffects=function(u){if(D===kt){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(u){for(let b=0;b<u.length;b++)if(u[b].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(u||[])},this.getCurrentViewport=function(u){return u.copy(ae)},this.getViewport=function(u){return u.copy(De)},this.setViewport=function(u,b,F,I){u.isVector4?De.set(u.x,u.y,u.z,u.w):De.set(u,b,F,I),B.viewport(ae.copy(De).multiplyScalar(St()).round())},this.getScissor=function(u){return u.copy(Ze)},this.setScissor=function(u,b,F,I){u.isVector4?Ze.set(u.x,u.y,u.z,u.w):Ze.set(u,b,F,I),B.scissor(Le.copy(Ze).multiplyScalar(St()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(u){B.setScissorTest(Xe=u)},this.setOpaqueSort=function(u){Ne=u},this.setTransparentSort=function(u){vt=u},this.getClearColor=function(u){return u.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(u=!0,b=!0,F=!0){let I=0;if(u){let U=!1;if(ee!==null){const he=ee.texture.format;U=p.has(he)}if(U){const he=ee.texture.type,xe=d.has(he),de=T.getClearColor(),ve=T.getClearAlpha(),be=de.r,ye=de.g,He=de.b;xe?(M[0]=be,M[1]=ye,M[2]=He,M[3]=ve,L.clearBufferuiv(L.COLOR,0,M)):(P[0]=be,P[1]=ye,P[2]=He,P[3]=ve,L.clearBufferiv(L.COLOR,0,P))}else I|=L.COLOR_BUFFER_BIT}b&&(I|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(I|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&L.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(u){u.setRenderer(this),W=u},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",me,!1),T.dispose(),ie.dispose(),H.dispose(),Ee.dispose(),ce.dispose(),g.dispose(),j.dispose(),y.dispose(),se.dispose(),Ce.dispose(),G.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Oi),ne.removeEventListener("sessionend",Fi),rn.stop()};function Pe(u){u.preventDefault(),Ki("WebGLRenderer: Context Lost."),O=!0}function Ie(){Ki("WebGLRenderer: Context Restored."),O=!1;const u=Me.autoReset,b=le.enabled,F=le.autoUpdate,I=le.needsUpdate,U=le.type;Ue(),Me.autoReset=u,le.enabled=b,le.autoUpdate=F,le.needsUpdate=I,le.type=U}function me(u){it("WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function qe(u){const b=u.target;b.removeEventListener("dispose",qe),ht(b)}function ht(u){$t(u),ce.remove(u)}function $t(u){const b=ce.get(u).programs;b!==void 0&&(b.forEach(function(F){G.releaseProgram(F)}),u.isShaderMaterial&&G.releaseShaderCache(u))}this.renderBufferDirect=function(u,b,F,I,U,he){b===null&&(b=Rt);const xe=U.isMesh&&U.matrixWorld.determinantAffine()<0,de=ho(u,b,F,I,U);B.setMaterial(I,xe);let ve=F.index,be=1;if(I.wireframe===!0){if(ve=y.getWireframeAttribute(F),ve===void 0)return;be=2}const ye=F.drawRange,He=F.attributes.position;let Re=ye.start*be,Ve=(ye.start+ye.count)*be;he!==null&&(Re=Math.max(Re,he.start*be),Ve=Math.min(Ve,(he.start+he.count)*be)),ve!==null?(Re=Math.max(Re,0),Ve=Math.min(Ve,ve.count)):He!=null&&(Re=Math.max(Re,0),Ve=Math.min(Ve,He.count));const lt=Ve-Re;if(lt<0||lt===1/0)return;se.setup(U,I,de,F,ve);let et,Je=V;if(ve!==null&&(et=c.get(ve),Je=fe,Je.setIndex(et)),U.isMesh)I.wireframe===!0?(B.setLineWidth(I.wireframeLinewidth*St()),Je.setMode(L.LINES)):Je.setMode(L.TRIANGLES);else if(U.isLine){let Et=I.linewidth;Et===void 0&&(Et=1),B.setLineWidth(Et*St()),U.isLineSegments?Je.setMode(L.LINES):U.isLineLoop?Je.setMode(L.LINE_LOOP):Je.setMode(L.LINE_STRIP)}else U.isPoints?Je.setMode(L.POINTS):U.isSprite&&Je.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Je.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Et=U._multiDrawStarts,Ae=U._multiDrawCounts,Tt=U._multiDrawCount,Ke=ve?c.get(ve).bytesPerElement:1,an=ce.get(I).currentProgram.getUniforms();for(let Mt=0;Mt<Tt;Mt++)an.setValue(L,"_gl_DrawID",Mt),Je.render(Et[Mt]/Ke,Ae[Mt])}else if(U.isInstancedMesh)Je.renderInstances(Re,lt,U.count);else if(F.isInstancedBufferGeometry){const Et=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Ae=Math.min(F.instanceCount,Et);Je.renderInstances(Re,lt,Ae)}else Je.render(Re,lt)};function Ui(u,b,F,I){W!==null&&u.isNodeMaterial&&W.setObject(I,u),st===!0&&X.setState(u,F,!1),u.transparent===!0&&u.side===Wt&&u.forceSinglePass===!1?(u.side=Dt,u.needsUpdate=!0,En(u,b,I),u.side=mn,u.needsUpdate=!0,En(u,b,I),u.side=Wt):En(u,b,I)}this.compile=function(u,b,F=null){F===null&&(F=u),W!==null&&W.renderStart(u,b,F),A=H.get(F),A.init(b),v.push(A),F.traverseVisible(function(U){U.isLight&&U.layers.test(b.layers)&&(A.pushLight(U),U.castShadow&&A.pushShadow(U))}),u!==F&&u.traverseVisible(function(U){U.isLight&&U.layers.test(b.layers)&&(A.pushLight(U),U.castShadow&&A.pushShadow(U))}),A.setupLights(),W!==null&&W.updateLights(A.state.lightsArray),mt=this.localClippingEnabled,st=X.init(this.clippingPlanes,mt),st===!0&&X.setGlobalState(this.clippingPlanes,b),W!==null&&le.render(A.state.shadowsArray,F,b);const I=new Set;return u.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const he=U.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){const de=he[xe];Ui(de,F,b,U),I.add(de)}else Ui(he,F,b,U),I.add(he)}),A=v.pop(),W!==null&&W.renderEnd(),I},this.compileAsync=function(u,b,F=null){const I=this.compile(u,b,F);return new Promise(U=>{function he(){if(I.forEach(function(xe){const ve=ce.get(xe).currentProgram;(ve===void 0||ve.isReady())&&I.delete(xe)}),I.size===0){U(u);return}setTimeout(he,10)}ue.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ii=null;function fo(u){ii&&ii(u)}function Oi(){rn.stop()}function Fi(){rn.start()}const rn=new ja;rn.setAnimationLoop(fo),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(u){ii=u,ne.setAnimationLoop(u),u===null?rn.stop():rn.start()},ne.addEventListener("sessionstart",Oi),ne.addEventListener("sessionend",Fi),this.render=function(u,b){if(b!==void 0&&b.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;W!==null&&W.renderStart(u,b);const F=ne.enabled===!0&&ne.isPresenting===!0,I=k!==null&&(ee===null||F)&&k.begin(N,ee);if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(b),b=ne.getCamera()),u.isScene===!0&&u.onBeforeRender(N,u,b,ee),A=H.get(u,v.length),A.init(b),A.state.textureUnits=Ee.getTextureUnits(),v.push(A),Qe.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera?ot.setFromArrayCamera(b):Ge.setFromProjectionMatrix(Qe,Yi,b.reversedDepth),mt=this.localClippingEnabled,st=X.init(this.clippingPlanes,mt),C=ie.get(u,l.length),C.init(),l.push(C),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const xe=N.xr.getDepthSensingMesh();xe!==null&&ri(xe,b,-1/0,N.sortObjects)}ri(u,b,0,N.sortObjects),C.finish(),W!==null&&W.updateLights(A.state.lightsArray),N.sortObjects===!0&&C.sort(Ne,vt),At=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,At&&T.addToRenderList(C,u),this.info.autoReset===!0&&this.info.reset(),st===!0&&X.beginShadows();const U=A.state.shadowsArray;if(le.render(U,u,b),st===!0&&X.endShadows(),(I&&k.hasRenderPass())===!1){const xe=C.opaque,de=C.transmissive;if(A.setupLights(),b.isArrayCamera){const ve=b.cameras;if(de.length>0)for(let be=0,ye=ve.length;be<ye;be++){const He=ve[be];Gi(xe,de,u,He)}At&&T.render(u);for(let be=0,ye=ve.length;be<ye;be++){const He=ve[be];Bi(C,u,He,He.viewport)}}else de.length>0&&Gi(xe,de,u,b),At&&T.render(u),Bi(C,u,b)}ee!==null&&z===0&&(Ee.updateMultisampleRenderTarget(ee),Ee.updateRenderTargetMipmap(ee)),I&&k.end(N),u.isScene===!0&&u.onAfterRender(N,u,b),se.resetDefaultState(),q=-1,te=null,v.pop(),v.length>0?(A=v[v.length-1],Ee.setTextureUnits(A.state.textureUnits),st===!0&&X.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,l.pop(),l.length>0?C=l[l.length-1]:C=null,W!==null&&W.renderEnd()};function ri(u,b,F,I){if(u.visible===!1)return;if(u.layers.test(b.layers)){if(u.isGroup)F=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(b);else if(u.isLight)A.pushLight(u),u.castShadow&&A.pushShadow(u);else if(u.isSprite){const xe=b.isArrayCamera?ot:Ge;if(!u.frustumCulled||u.intersectsFrustum(xe)){I&&ct.setFromMatrixPosition(u.matrixWorld).applyMatrix4(Qe);const de=j.update(u),ve=u.material;ve.visible&&C.push(u,de,ve,F,ct.z,null,b)}}else if(u.isMesh||u.isLine||u.isPoints){const xe=b.isArrayCamera?ot:Ge;if(!u.frustumCulled||u.intersectsFrustum(xe)){const de=j.update(u),ve=u.material;if(I&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),ct.copy(u.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ct.copy(de.boundingSphere.center)),ct.applyMatrix4(u.matrixWorld).applyMatrix4(Qe)),Array.isArray(ve)){const be=de.groups;for(let ye=0,He=be.length;ye<He;ye++){const Re=be[ye],Ve=ve[Re.materialIndex];Ve&&Ve.visible&&C.push(u,de,Ve,F,ct.z,Re,b)}}else ve.visible&&C.push(u,de,ve,F,ct.z,null,b)}}}const he=u.children;for(let xe=0,de=he.length;xe<de;xe++)ri(he[xe],b,F,I)}function Bi(u,b,F,I){const{opaque:U,transmissive:he,transparent:xe}=u;A.setupLightsView(F),st===!0&&X.setGlobalState(N.clippingPlanes,F),I&&B.viewport(ae.copy(I)),U.length>0&&Fn(U,b,F),he.length>0&&Fn(he,b,F),xe.length>0&&Fn(xe,b,F),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Gi(u,b,F,I){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[I.id]===void 0){const Re=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[I.id]=new zt(1,1,{generateMipmaps:!0,type:Re?Zt:kt,minFilter:Yt,samples:Math.max(4,oe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const he=A.state.transmissionRenderTarget[I.id],xe=I.viewport||ae;he.setSize(xe.z*N.transmissionResolutionScale,xe.w*N.transmissionResolutionScale);const de=N.getRenderTarget(),ve=N.getActiveCubeFace(),be=N.getActiveMipmapLevel();N.setRenderTarget(he),N.getClearColor(K),pe=N.getClearAlpha(),pe<1&&N.setClearColor(16777215,.5),N.clear(),At&&T.render(F);const ye=N.toneMapping;N.toneMapping=jt;const He=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),A.setupLightsView(I),st===!0&&X.setGlobalState(N.clippingPlanes,I),Fn(u,F,I),Ee.updateMultisampleRenderTarget(he),Ee.updateRenderTargetMipmap(he),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ve=0,lt=b.length;Ve<lt;Ve++){const et=b[Ve],{object:Je,geometry:Et,material:Ae,group:Tt}=et;if(Ae.side===Wt&&Je.layers.test(I.layers)){const Ke=Ae.side;Ae.side=Dt,Ae.needsUpdate=!0,Hi(Je,F,I,Et,Ae,Tt),Ae.side=Ke,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(Ee.updateMultisampleRenderTarget(he),Ee.updateRenderTargetMipmap(he))}N.setRenderTarget(de,ve,be),N.setClearColor(K,pe),He!==void 0&&(I.viewport=He),N.toneMapping=ye}function Fn(u,b,F){const I=b.isScene===!0?b.overrideMaterial:null;for(let U=0,he=u.length;U<he;U++){const xe=u[U],{object:de,geometry:ve,group:be}=xe;let ye=xe.material;ye.allowOverride===!0&&I!==null&&(ye=I),de.layers.test(F.layers)&&Hi(de,b,F,ve,ye,be)}}function Hi(u,b,F,I,U,he){W!==null&&U.isNodeMaterial&&W.setObject(u,U),u.onBeforeRender(N,b,F,I,U,he),u.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),U.onBeforeRender(N,b,F,I,u,he),U.transparent===!0&&U.side===Wt&&U.forceSinglePass===!1?(U.side=Dt,U.needsUpdate=!0,N.renderBufferDirect(F,b,I,U,u,he),U.side=mn,U.needsUpdate=!0,N.renderBufferDirect(F,b,I,U,u,he),U.side=Wt):N.renderBufferDirect(F,b,I,U,u,he),u.onAfterRender(N,b,F,I,U,he)}function Vi(u){let b=0;for(const F of u)F.texture!==null&&b++;return b}function En(u,b,F){b.isScene!==!0&&(b=Rt);const I=ce.get(u),U=A.state.lights,he=A.state.shadowsArray,xe=U.state.version,de=G.getParameters(u,U.state,he,b,F,A.state.lightProbeGridArray),ve=G.getProgramCacheKey(de);let be=I.programs;I.environment=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?b.environment:null,I.fog=b.fog;const ye=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap;I.envMap=g.get(u.envMap||I.environment,ye),I.envMapRotation=I.environment!==null&&u.envMap===null?b.environmentRotation:u.envMapRotation,be===void 0&&(u.addEventListener("dispose",qe),be=new Map,I.programs=be,I.programVariants=new Map);let He=be.get(ve);if(He!==void 0){if(I.currentProgram===He&&I.lightsStateVersion===xe)return Wi(u,de),He}else de.uniforms=G.getUniforms(u),W!==null&&u.isNodeMaterial&&W.build(u,F,de),u.onBeforeCompile(de,N),He=G.acquireProgram(de,ve),be.set(ve,He),I.uniforms=de.uniforms;const Re=I.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(Re.clippingPlanes=X.uniform),Wi(u,de),I.needsLights=mo(u),I.lightsStateVersion=xe,I.needsLights&&(Re.ambientLightColor.value=U.state.ambient,Re.lightProbe.value=U.state.probe,Re.sunLights.value=U.state.sun,Re.sunLightShadows.value=U.state.sunShadow,Re.directionalLights.value=U.state.directional,Re.directionalLightShadows.value=U.state.directionalShadow,Re.spotLights.value=U.state.spot,Re.spotLightShadows.value=U.state.spotShadow,Re.rectAreaLights.value=U.state.rectArea,Re.ltc_1.value=U.state.rectAreaLTC1,Re.ltc_2.value=U.state.rectAreaLTC2,Re.pointLights.value=U.state.point,Re.pointLightShadows.value=U.state.pointShadow,Re.hemisphereLights.value=U.state.hemi,Re.sunShadowMatrix.value=U.state.sunShadowMatrix,Re.sunShadowCascade.value=U.state.sunShadowCascade,Re.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Re.spotLightMatrix.value=U.state.spotLightMatrix,Re.spotLightMap.value=U.state.spotLightMap,Re.pointShadowMatrix.value=U.state.pointShadowMatrix),I.numLightProbeGrids=Vi(A.state.lightProbeGridArray),I.currentProgram=He,I.uniformsList=null,He}function uo(u,b,F,I,U){const he=ce.get(u),xe=he.currentProgram.id+","+I+","+U;let de=he.programVariants.get(xe);return de===void 0?(de=En(u,b,F),he.programVariants.set(xe,de)):(he.currentProgram=de,he.uniformsList=null,he.outputColorSpace=I,he.toneMapping=U),de}function ki(u){if(u.uniformsList===null){const b=u.currentProgram.getUniforms();u.uniformsList=Yn.seqWithValue(b.seq,u.uniforms)}return u.uniformsList}function Wi(u,b){const F=ce.get(u);F.outputColorSpace=b.outputColorSpace,F.batching=b.batching,F.batchingColor=b.batchingColor,F.instancing=b.instancing,F.instancingColor=b.instancingColor,F.instancingMorph=b.instancingMorph,F.skinning=b.skinning,F.morphTargets=b.morphTargets,F.morphNormals=b.morphNormals,F.morphColors=b.morphColors,F.morphTargetsCount=b.morphTargetsCount,F.numClippingPlanes=b.numClippingPlanes,F.numIntersection=b.numClipIntersection,F.vertexAlphas=b.vertexAlphas,F.vertexTangents=b.vertexTangents,F.toneMapping=b.toneMapping}function ho(u,b,F,I,U){b.isScene!==!0&&(b=Rt),Ee.resetTextureUnits();const he=b.fog,xe=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?b.environment:null,de=ee===null?N.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:nt.workingColorSpace,ve=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,be=g.get(I.envMap||xe,ve),ye=I.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,He=!!F.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Re=!!F.morphAttributes.position,Ve=!!F.morphAttributes.normal,lt=!!F.morphAttributes.color;let et=jt;I.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(et=N.toneMapping);const Je=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Et=Je!==void 0?Je.length:0,Ae=ce.get(I),Tt=A.state.lights;if(st===!0&&(mt===!0||u!==te)){const rt=u===te&&I.id===q;X.setState(I,u,rt)}let Ke=!1,an=!1;I.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Tt.state.version||U.isBatchedMesh&&Ae.batching===!1||!U.isBatchedMesh&&Ae.batching===!0||U.isBatchedMesh&&Ae.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&Ae.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&Ae.instancing===!1||!U.isInstancedMesh&&Ae.instancing===!0||U.isSkinnedMesh&&Ae.skinning===!1||!U.isSkinnedMesh&&Ae.skinning===!0||U.isInstancedMesh&&Ae.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ae.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ae.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ae.instancingMorph===!1&&U.morphTexture!==null||Ae.envMap!==be||I.fog===!0&&Ae.fog!==he||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==X.numPlanes||Ae.numIntersection!==X.numIntersection)||Ae.vertexAlphas!==ye||Ae.vertexTangents!==He||Ae.morphTargets!==Re||Ae.morphNormals!==Ve||Ae.morphColors!==lt||Ae.morphTargetsCount!==Et||Ae.numLightProbeGrids!==Vi(A.state.lightProbeGridArray)?Ke=!0:(Ae.outputColorSpace!==de||Ae.toneMapping!==et)&&(an=!0):(Ke=!0,Ae.__version=I.version);let Mt=Ae.currentProgram;(Ke===!0||an===!0)&&(Mt=an===!0?uo(I,b,U,de,et):En(I,b,U),W&&I.isNodeMaterial&&W.onUpdateProgram(I,Mt,Ae));let Bn=!1,Qt=!1,on=!1;const We=Mt.getUniforms(),gt=Ae.uniforms;if(B.useProgram(Mt.program)&&(Bn=!0,Qt=!0,on=!0),I.id!==q&&(q=I.id,Qt=!0),Bn||te!==u){B.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),We.setValue(L,"projectionMatrix",u.projectionMatrix),We.setValue(L,"viewMatrix",u.matrixWorldInverse);const pt=We.map.cameraPosition;pt!==void 0&&pt.setValue(L,_t.setFromMatrixPosition(u.matrixWorld)),oe.logarithmicDepthBuffer&&We.setValue(L,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&We.setValue(L,"isOrthographic",u.isOrthographicCamera===!0),te!==u&&(te=u,Qt=!0,on=!0)}if(Ae.needsLights&&(Tt.state.sunShadowMap.length>0&&We.setValue(L,"sunShadowMap",Tt.state.sunShadowMap,Ee),Tt.state.directionalShadowMap.length>0&&We.setValue(L,"directionalShadowMap",Tt.state.directionalShadowMap,Ee),Tt.state.spotShadowMap.length>0&&We.setValue(L,"spotShadowMap",Tt.state.spotShadowMap,Ee),Tt.state.pointShadowMap.length>0&&We.setValue(L,"pointShadowMap",Tt.state.pointShadowMap,Ee)),U.isSkinnedMesh){We.setOptional(L,U,"bindMatrix"),We.setOptional(L,U,"bindMatrixInverse");const rt=U.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),We.setValue(L,"boneTexture",rt.boneTexture,Ee))}U.isBatchedMesh&&(We.setOptional(L,U,"batchingTexture"),We.setValue(L,"batchingTexture",U._matricesTexture,Ee),We.setOptional(L,U,"batchingIdTexture"),We.setValue(L,"batchingIdTexture",U._indirectTexture,Ee),We.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&We.setValue(L,"batchingColorTexture",U._colorsTexture,Ee));const Ot=F.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&Y.update(U,F,Mt),(Qt||Ae.receiveShadow!==U.receiveShadow)&&(Ae.receiveShadow=U.receiveShadow,We.setValue(L,"receiveShadow",U.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&b.environment!==null&&(gt.envMapIntensity.value=b.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=Jd()),Qt){if(We.setValue(L,"toneMappingExposure",N.toneMappingExposure),Ae.needsLights&&po(gt,on),he&&I.fog===!0&&J.refreshFogUniforms(gt,he),J.refreshMaterialUniforms(gt,I,Se,we,A.state.transmissionRenderTarget[u.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const rt=x;let pt=0;for(const Xt of A.state.lightProbeGridArray)Xt.texture!==null&&(rt.textures[pt]=Xt.texture,rt.min[pt]=Xt.boundingBox.min,rt.max[pt]=Xt.boundingBox.max,rt.resolution[pt]=Xt.resolution,pt++);for(const Xt in rt)rt[Xt].length=pt;gt.probesSH.value=rt.textures,gt.probesMin.value=rt.min,gt.probesMax.value=rt.max,gt.probesResolution.value=rt.resolution}Yn.upload(L,ki(Ae),gt,Ee)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Yn.upload(L,ki(Ae),gt,Ee),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&We.setValue(L,"center",U.center),We.setValue(L,"modelViewMatrix",U.modelViewMatrix),We.setValue(L,"normalMatrix",U.normalMatrix),We.setValue(L,"modelMatrix",U.matrixWorld),I.uniformsGroups!==void 0){const rt=I.uniformsGroups;for(let pt=0,Xt=rt.length;pt<Xt;pt++){const Xi=rt[pt];Ce.update(Xi,Mt),Ce.bind(Xi,Mt)}}return Mt}function po(u,b){u.ambientLightColor.needsUpdate=b,u.lightProbe.needsUpdate=b,u.sunLights.needsUpdate=b,u.sunLightShadows.needsUpdate=b,u.directionalLights.needsUpdate=b,u.directionalLightShadows.needsUpdate=b,u.pointLights.needsUpdate=b,u.pointLightShadows.needsUpdate=b,u.spotLights.needsUpdate=b,u.spotLightShadows.needsUpdate=b,u.rectAreaLights.needsUpdate=b,u.hemisphereLights.needsUpdate=b}function mo(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(u,b,F){const I=ce.get(u);I.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),ce.get(u.texture).__webglTexture=b,ce.get(u.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:F,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,b){const F=ce.get(u);F.__webglFramebuffer=b,F.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(u,b=0,F=0){ee=u,$=b,z=F;let I=null,U=!1,he=!1;if(u){const de=ce.get(u);if(de.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(L.FRAMEBUFFER,de.__webglFramebuffer),ae.copy(u.viewport),Le.copy(u.scissor),Fe=u.scissorTest,B.viewport(ae),B.scissor(Le),B.setScissorTest(Fe),q=-1;return}else if(de.__webglFramebuffer===void 0)Ee.setupRenderTarget(u);else if(de.__hasExternalTextures)Ee.rebindTextures(u,ce.get(u.texture).__webglTexture,ce.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const ye=u.depthTexture;if(de.__boundDepthTexture!==ye){if(ye!==null&&ce.has(ye)&&(u.width!==ye.image.width||u.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(u)}}const ve=u.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(he=!0);const be=ce.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(be[b])?I=be[b][F]:I=be[b],U=!0):u.samples>0&&Ee.useMultisampledRTT(u)===!1?I=ce.get(u).__webglMultisampledFramebuffer:Array.isArray(be)?I=be[F]:I=be,ae.copy(u.viewport),Le.copy(u.scissor),Fe=u.scissorTest}else ae.copy(De).multiplyScalar(Se).floor(),Le.copy(Ze).multiplyScalar(Se).floor(),Fe=Xe;if(F!==0&&(I=Z),B.bindFramebuffer(L.FRAMEBUFFER,I)&&B.drawBuffers(u,I),B.viewport(ae),B.scissor(Le),B.setScissorTest(Fe),U){const de=ce.get(u.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+b,de.__webglTexture,F)}else if(he){const de=b;for(let ve=0;ve<u.textures.length;ve++){const be=ce.get(u.textures[ve]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ve,be.__webglTexture,F,de)}}else if(u!==null&&F!==0){const de=ce.get(u.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,de.__webglTexture,F)}q=-1};function zi(u){const b=ce.get(u);return(b.__readFormat!==u.format||b.__readType!==u.type)&&(b.__readFormat=u.format,b.__readType=u.type,b.__formatReadable=oe.textureFormatReadable(u.format),b.__typeReadable=oe.textureTypeReadable(u.type)),b}this.readRenderTargetPixels=function(u,b,F,I,U,he,xe,de=0){if(!(u&&u.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=ce.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe],Array.isArray(ve)&&(ve=ve[0])),ve){B.bindFramebuffer(L.FRAMEBUFFER,ve);try{const be=u.textures[de],ye=be.format,He=be.type;u.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+de);const Re=zi(be);if(Re.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=u.width-I&&F>=0&&F<=u.height-U&&L.readPixels(b,F,I,U,re.convert(ye),re.convert(He),he)}finally{const be=ee!==null?ce.get(ee).__webglFramebuffer:null;B.bindFramebuffer(L.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(u,b,F,I,U,he,xe,de=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=ce.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe],Array.isArray(ve)&&(ve=ve[0])),ve)if(b>=0&&b<=u.width-I&&F>=0&&F<=u.height-U){B.bindFramebuffer(L.FRAMEBUFFER,ve);const be=u.textures[de],ye=be.format,He=be.type;u.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+de);const Re=zi(be);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(b,F,I,U,re.convert(ye),re.convert(He),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const lt=ee!==null?ce.get(ee).__webglFramebuffer:null;B.bindFramebuffer(L.FRAMEBUFFER,lt);const et=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await So(L,et,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ve),L.deleteSync(et),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,b=null,F=0){const I=Math.pow(2,-F),U=Math.floor(u.image.width*I),he=Math.floor(u.image.height*I),xe=b!==null?b.x:0,de=b!==null?b.y:0;Ee.setTexture2D(u,0),L.copyTexSubImage2D(L.TEXTURE_2D,F,0,0,xe,de,U,he),B.unbindTexture()},this.copyTextureToTexture=function(u,b,F=null,I=null,U=0,he=0){let xe,de,ve,be,ye,He,Re,Ve,lt;const et=u.isCompressedTexture?u.mipmaps[he]:u.image;if(F!==null)xe=F.max.x-F.min.x,de=F.max.y-F.min.y,ve=F.isBox3?F.max.z-F.min.z:1,be=F.min.x,ye=F.min.y,He=F.isBox3?F.min.z:0;else{const We=Math.pow(2,-U);xe=Math.floor(et.width*We),de=Math.floor(et.height*We),u.isDataArrayTexture?ve=et.depth:u.isData3DTexture?ve=Math.floor(et.depth*We):ve=1,be=0,ye=0,He=0}I!==null?(Re=I.x,Ve=I.y,lt=I.z):(Re=0,Ve=0,lt=0);const Je=re.convert(b.format),Et=re.convert(b.type);let Ae;b.isData3DTexture?(Ee.setTexture3D(b,0),Ae=L.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(Ee.setTexture2DArray(b,0),Ae=L.TEXTURE_2D_ARRAY):(Ee.setTexture2D(b,0),Ae=L.TEXTURE_2D),B.activeTexture(L.TEXTURE0),B.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,b.flipY),B.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),B.pixelStorei(L.UNPACK_ALIGNMENT,b.unpackAlignment);const Tt=B.getParameter(L.UNPACK_ROW_LENGTH),Ke=B.getParameter(L.UNPACK_IMAGE_HEIGHT),an=B.getParameter(L.UNPACK_SKIP_PIXELS),Mt=B.getParameter(L.UNPACK_SKIP_ROWS),Bn=B.getParameter(L.UNPACK_SKIP_IMAGES);B.pixelStorei(L.UNPACK_ROW_LENGTH,et.width),B.pixelStorei(L.UNPACK_IMAGE_HEIGHT,et.height),B.pixelStorei(L.UNPACK_SKIP_PIXELS,be),B.pixelStorei(L.UNPACK_SKIP_ROWS,ye),B.pixelStorei(L.UNPACK_SKIP_IMAGES,He);const Qt=u.isDataArrayTexture||u.isData3DTexture,on=b.isDataArrayTexture||b.isData3DTexture;if(u.isDepthTexture){const We=ce.get(u),gt=ce.get(b),Ot=ce.get(We.__renderTarget),rt=ce.get(gt.__renderTarget);B.bindFramebuffer(L.READ_FRAMEBUFFER,Ot.__webglFramebuffer),B.bindFramebuffer(L.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let pt=0;pt<ve;pt++)Qt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(u).__webglTexture,U,He+pt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(b).__webglTexture,he,lt+pt)),L.blitFramebuffer(be,ye,be+xe,ye+de,Re,Ve,Re+xe,Ve+de,L.DEPTH_BUFFER_BIT,L.NEAREST);B.bindFramebuffer(L.READ_FRAMEBUFFER,null),B.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(U!==0||u.isRenderTargetTexture||ce.has(u)){const We=ce.get(u),gt=ce.get(b);B.bindFramebuffer(L.READ_FRAMEBUFFER,w),B.bindFramebuffer(L.DRAW_FRAMEBUFFER,Q);for(let Ot=0;Ot<ve;Ot++)Qt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,We.__webglTexture,U,He+Ot):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,We.__webglTexture,U),on?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.__webglTexture,he,lt+Ot):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gt.__webglTexture,he),U!==0?L.blitFramebuffer(be,ye,be+xe,ye+de,Re,Ve,Re+xe,Ve+de,L.COLOR_BUFFER_BIT,L.NEAREST):on?L.copyTexSubImage3D(Ae,he,Re,Ve,lt+Ot,be,ye,xe,de):L.copyTexSubImage2D(Ae,he,Re,Ve,be,ye,xe,de);B.bindFramebuffer(L.READ_FRAMEBUFFER,null),B.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else on?u.isDataTexture||u.isData3DTexture?L.texSubImage3D(Ae,he,Re,Ve,lt,xe,de,ve,Je,Et,et.data):b.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,he,Re,Ve,lt,xe,de,ve,Je,et.data):L.texSubImage3D(Ae,he,Re,Ve,lt,xe,de,ve,Je,Et,et):u.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,Re,Ve,xe,de,Je,Et,et.data):u.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,Re,Ve,et.width,et.height,Je,et.data):L.texSubImage2D(L.TEXTURE_2D,he,Re,Ve,xe,de,Je,Et,et);B.pixelStorei(L.UNPACK_ROW_LENGTH,Tt),B.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ke),B.pixelStorei(L.UNPACK_SKIP_PIXELS,an),B.pixelStorei(L.UNPACK_SKIP_ROWS,Mt),B.pixelStorei(L.UNPACK_SKIP_IMAGES,Bn),he===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0&&L.generateMipmap(Ae),B.unbindTexture()},this.initRenderTarget=function(u){ce.get(u).__webglFramebuffer===void 0&&Ee.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?Ee.setTextureCube(u,0):u.isData3DTexture?Ee.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?Ee.setTexture2DArray(u,0):Ee.setTexture2D(u,0),B.unbindTexture()},this.resetState=function(){$=0,z=0,ee=null,B.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(n),t.unpackColorSpace=nt._getUnpackColorSpace()}}function aa(e,n){if(n===Ls)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Ai||n===Va){let t=e.getIndex();if(t===null){const a=[],o=e.getAttribute("position");if(o!==void 0){for(let s=0;s<o.count;s++)a.push(s);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===Ai)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(r),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function th(e){const n=new Map,t=new Map,i=e.clone();return oo(e,i,function(r,a){n.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const a=r,o=n.get(r),s=o.skeleton.bones;a.skeleton=o.skeleton.clone(),a.bindMatrix.copy(o.bindMatrix),a.skeleton.bones=s.map(function(f){return t.get(f)}),a.bind(a.skeleton,a.bindMatrix)}),i}function oo(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)oo(e.children[i],n.children[i],t)}class nh extends Ps{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new oa(t,Be.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new oa(t,Be.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Mh(t)})}load(n,t,i,r){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=wn.extractUrlBase(n);o=wn.resolveURL(h,this.path)}else o=wn.extractUrlBase(n);this.manager.itemStart(n);const s=function(h){r?r(h):console.error(h),a.manager.itemError(n),a.manager.itemEnd(n)},f=new ka(this.manager);f.setPriority(this.priority),f.setCache(this.cache),f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(n,function(h){try{a.parse(h,o,function(E){t(E),a.manager.itemEnd(n)},s)}catch(E){s(E)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let a;const o={},s={},f=new TextDecoder;if(typeof n=="string")a=JSON.parse(n);else if(n instanceof ArrayBuffer)if(f.decode(new Uint8Array(n,0,4))===so){try{o[Be.KHR_BINARY_GLTF]=new xh(n)}catch(S){r&&r(S);return}a=JSON.parse(o[Be.KHR_BINARY_GLTF].content)}else a=JSON.parse(f.decode(n));else a=n;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Uh(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let E=0;E<this.pluginCallbacks.length;E++){const S=this.pluginCallbacks[E](h);S.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[S.name]=S,o[S.name]=!0}if(a.extensionsUsed)for(let E=0;E<a.extensionsUsed.length;++E){const S=a.extensionsUsed[E],_=a.extensionsRequired||[];switch(S){case Be.KHR_MATERIALS_UNLIT:o[S]=new ah;break;case Be.KHR_DRACO_MESH_COMPRESSION:o[S]=new Th(a,this.dracoLoader);break;case Be.KHR_TEXTURE_TRANSFORM:o[S]=new Rh;break;case Be.KHR_MESH_QUANTIZATION:o[S]=new Ah;break;default:_.indexOf(S)>=0&&s[S]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+S+'".')}}h.setExtensions(o),h.setPlugins(s),h.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,a){i.parse(n,t,r,a)})}}function ih(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function at(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Be={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rh{constructor(n){this.parser=n,this.name=Be.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const a=t.json,f=((a.extensions&&a.extensions[this.name]||{}).lights||[])[n];let h;const E=new ze(16777215);f.color!==void 0&&E.setRGB(f.color[0],f.color[1],f.color[2],Bt);const S=f.range!==void 0?f.range:0;switch(f.type){case"directional":h=new bi(E),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new za(E),h.distance=S;break;case"spot":h=new Wa(E),h.distance=S,f.spot=f.spot||{},f.spot.innerConeAngle=f.spot.innerConeAngle!==void 0?f.spot.innerConeAngle:0,f.spot.outerConeAngle=f.spot.outerConeAngle!==void 0?f.spot.outerConeAngle:Math.PI/4,h.angle=f.spot.outerConeAngle,h.penumbra=1-f.spot.innerConeAngle/f.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+f.type)}return h.position.set(0,0,0),Ht(h,f),f.intensity!==void 0&&(h.intensity=f.intensity),h.name=t.createUniqueName(f.name||"light_"+n),r=Promise.resolve(h),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,a=i.json.nodes[n],s=(a.extensions&&a.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(f){return i._getNodeRef(t.cache,s,f)})}}class ah{constructor(){this.name=Be.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(n,t,i){const r=[];n.color=new ze(1,1,1),n.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Bt),n.opacity=o[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",a.baseColorTexture,nn))}return Promise.all(r)}}class oh{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class sh{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new $e(a,a)}return Promise.all(r)}}class ch{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}}class lh{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_DISPERSION}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class fh{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class uh{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_SHEEN}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Bt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,nn)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class dh{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class hh{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_VOLUME}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(a[0],a[1],a[2],Bt),Promise.all(r)}}class ph{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_IOR}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class mh{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_SPECULAR}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(a[0],a[1],a[2],Bt),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,nn)),Promise.all(r)}}class _h{constructor(n){this.parser=n,this.name=Be.EXT_MATERIALS_BUMP}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}}class gh{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return at(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class vh{constructor(n){this.parser=n,this.name=Be.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const a=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,a.source,o)}}class Sh{constructor(n){this.parser=n,this.name=Be.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],s=r.images[o.source];let f=i.textureLoader;if(s.uri){const h=i.options.manager.getHandler(s.uri);h!==null&&(f=h)}return i.loadTextureImage(n,o.source,f)}}class Eh{constructor(n){this.parser=n,this.name=Be.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],s=r.images[o.source];let f=i.textureLoader;if(s.uri){const h=i.options.manager.getHandler(s.uri);h!==null&&(f=h)}return i.loadTextureImage(n,o.source,f)}}class oa{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){const f=r.byteOffset||0,h=r.byteLength||0,E=r.count,S=r.byteStride,_=new Uint8Array(s,f,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(E,S,_,r.mode,r.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(E*S);return o.decodeGltfBuffer(new Uint8Array(m),E,S,_,r.mode,r.filter),m})})}else return null}}class Mh{constructor(n){this.name=Be.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const h of r.primitives)if(h.mode!==Nt.TRIANGLES&&h.mode!==Nt.TRIANGLE_STRIP&&h.mode!==Nt.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=i.extensions[this.name].attributes,s=[],f={};for(const h in o)s.push(this.parser.getDependency("accessor",o[h]).then(E=>(f[h]=E,f[h])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(h=>{const E=h.pop(),S=E.isGroup?E.children:[E],_=h[0].count,m=[];for(const R of S){const D=new Ft,p=new ge,d=new In,M=new ge(1,1,1),P=new ws(R.geometry,R.material,_);for(let C=0;C<_;C++)f.TRANSLATION&&p.fromBufferAttribute(f.TRANSLATION,C),f.ROTATION&&d.fromBufferAttribute(f.ROTATION,C),f.SCALE&&M.fromBufferAttribute(f.SCALE,C),P.setMatrixAt(C,D.compose(p,d,M));let x=null;for(const C in f)if(C==="_COLOR_0"){const A=f[C];P.instanceColor=new Nr(A.array,A.itemSize,A.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(x===null){const l=P.geometry;x=new ei,x.name=l.name;for(const v in l.attributes)x.setAttribute(v,l.attributes[v]);for(const v in l.morphAttributes)x.morphAttributes[v]=l.morphAttributes[v];l.index!==null&&x.setIndex(l.index),x.morphTargetsRelative=l.morphTargetsRelative;for(const v of l.groups)x.addGroup(v.start,v.count,v.materialIndex);l.boundingBox!==null&&(x.boundingBox=l.boundingBox.clone()),l.boundingSphere!==null&&(x.boundingSphere=l.boundingSphere.clone()),x.drawRange.start=l.drawRange.start,x.drawRange.count=l.drawRange.count,x.userData=Object.assign({},l.userData),P.geometry=x}const A=f[C];x.setAttribute(C,new Nr(A.array,A.itemSize,A.normalized))}Xa.prototype.copy.call(P,R),this.parser.assignFinalMaterial(P),m.push(P)}return E.isGroup?(E.clear(),E.add(...m),E):m[0]}))}}const so="glTF",Tn=12,sa={JSON:1313821514,BIN:5130562};class xh{constructor(n){this.name=Be.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Tn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==so)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Tn,a=new DataView(n,Tn);let o=0;for(;o<r;){const s=a.getUint32(o,!0);o+=4;const f=a.getUint32(o,!0);if(o+=4,f===sa.JSON){const h=new Uint8Array(n,Tn+o,s);this.content=i.decode(h)}else if(f===sa.BIN){const h=Tn+o;this.body=n.slice(h,h+s)}o+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Th{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Be.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,a=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,s={},f={},h={};for(const E in o){const S=Pi[E]||E.toLowerCase();s[S]=o[E]}for(const E in n.attributes){const S=Pi[E]||E.toLowerCase();if(o[E]!==void 0){const _=i.accessors[n.attributes[E]],m=pn[_.componentType];h[S]=m.name,f[S]=_.normalized===!0}}return t.getDependency("bufferView",a).then(function(E){return new Promise(function(S,_){r.decodeDracoFile(E,function(m){for(const R in m.attributes){const D=m.attributes[R],p=f[R];p!==void 0&&(D.normalized=p)}S(m)},s,h,Bt,_)})})}}class Rh{constructor(){this.name=Be.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){if((t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return n;if(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(n.rotation),r=Math.sin(n.rotation);n.matrix.set(n.repeat.x*i,n.repeat.y*r,n.offset.x,-n.repeat.x*r,n.repeat.y*i,n.offset.y,0,0,1),n.matrixAutoUpdate=!1}return n.needsUpdate=!0,n}}class Ah{constructor(){this.name=Be.KHR_MESH_QUANTIZATION}}class co extends Ys{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=n*r*3+r;for(let o=0;o!==r;o++)t[o]=i[a+o];return t}interpolate_(n,t,i,r){const a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,f=s*2,h=s*3,E=r-t,S=(i-t)/E,_=S*S,m=_*S,R=n*h,D=R-h,p=-2*m+3*_,d=m-_,M=1-p,P=d-_+S;for(let x=0;x!==s;x++){const C=o[D+x+s],A=o[D+x+f]*E,l=o[R+x+s],v=o[R+x]*E;a[x]=M*C+P*A+p*l+d*v}return a}}const bh=new In;class Ch extends co{interpolate_(n,t,i,r){const a=super.interpolate_(n,t,i,r);return bh.fromArray(a).normalize().toArray(a),a}}const Nt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},pn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ca={9728:qt,9729:Pt,9984:_a,9985:Wn,9986:Rn,9987:Yt},la={33071:qn,33648:ma,10497:jn},mi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pi={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Jt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Lh={CUBICSPLINE:void 0,LINEAR:Ka,STEP:Ks},_i={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ph(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Un({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mn})),e.DefaultMaterial}function sn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Ht(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function wh(e,n,t){let i=!1,r=!1,a=!1;for(let h=0,E=n.length;h<E;h++){const S=n[h];if(S.POSITION!==void 0&&(i=!0),S.NORMAL!==void 0&&(r=!0),S.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(e);const o=[],s=[],f=[];for(let h=0,E=n.length;h<E;h++){const S=n[h];if(i){const _=S.POSITION!==void 0?t.getDependency("accessor",S.POSITION):e.attributes.position;o.push(_)}if(r){const _=S.NORMAL!==void 0?t.getDependency("accessor",S.NORMAL):e.attributes.normal;s.push(_)}if(a){const _=S.COLOR_0!==void 0?t.getDependency("accessor",S.COLOR_0):e.attributes.color;f.push(_)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(f)]).then(function(h){const E=h[0],S=h[1],_=h[2];return i&&(e.morphAttributes.position=E),r&&(e.morphAttributes.normal=S),a&&(e.morphAttributes.color=_),e.morphTargetsRelative=!0,e})}function Dh(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yh(e){let n;const t=e.extensions&&e.extensions[Be.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+gi(t.attributes):n=e.indices+":"+gi(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+gi(e.targets[i]);return n}function gi(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function wi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nh(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ih=new Ft;class Uh{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new ih,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const f=s.match(/Version\/(\d+)/);r=i&&f?parseInt(f[1],10):-1,a=s.indexOf("Firefox")>-1,o=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&o<98?(this.textureLoader=new Ds(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ys(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ka(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const s={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return sn(a,s,r),Ht(s,r),Promise.all(i._invokeAll(function(f){return f.afterRoot&&f.afterRoot(s)})).then(function(){for(const f of s.scenes)f.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){const o=t[r].joints;for(let s=0,f=o.length;s<f;s++)n[o[s]].isBone=!0}for(let r=0,a=n.length;r<a;r++){const o=n[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),a=(o,s)=>{const f=this.associations.get(o);f!=null&&this.associations.set(s,f);for(const[h,E]of o.children.entries())a(E,s.children[h])};return a(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const a=n(t[r]);a&&i.push(a)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Be.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(a,o){i.load(wn.resolveURL(t.uri,r.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const o=mi[r.type],s=pn[r.componentType],f=r.normalized===!0,h=new s(r.count*o);return Promise.resolve(new zn(h,o,f))}const a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(o){const s=o[0],f=mi[r.type],h=pn[r.componentType],E=h.BYTES_PER_ELEMENT,S=E*f,_=r.byteOffset||0,m=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,R=r.normalized===!0;let D,p;if(m&&m!==S){const d=Math.floor(_/m),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count;let P=t.cache.get(M);P||(D=new h(s,d*m,r.count*m/E),P=new Ns(D,m/E),t.cache.add(M,P)),p=new Is(P,f,_%m/E,R)}else s===null?D=new h(r.count*f):D=new h(s,_,r.count*f),p=new zn(D,f,R);if(r.sparse!==void 0){const d=mi.SCALAR,M=pn[r.sparse.indices.componentType],P=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,C=new M(o[1],P,r.sparse.count*d),A=new h(o[2],x,r.sparse.count*f);s!==null&&(p=new zn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let l=0,v=C.length;l<v;l++){const k=C[l];if(p.setX(k,A[l*f]),f>=2&&p.setY(k,A[l*f+1]),f>=3&&p.setZ(k,A[l*f+2]),f>=4&&p.setW(k,A[l*f+3]),f>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=R}return p})}loadTexture(n){const t=this.json,i=this.options,a=t.textures[n].source,o=t.images[a];let s=this.textureLoader;if(o.uri){const f=i.manager.getHandler(o.uri);f!==null&&(s=f)}return this.loadTextureImage(n,a,s)}loadTextureImage(n,t,i){const r=this,a=this.json,o=a.textures[n],s=a.images[t],f=(s.uri||s.bufferView)+":"+o.sampler;if(this.textureCache[f])return this.textureCache[f];const h=this.loadImageSource(t,i).then(function(E){E.flipY=!1,E.name=o.name||s.name||"",E.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(E.name=s.uri);const _=(a.samplers||{})[o.sampler]||{};return E.magFilter=ca[_.magFilter]||Pt,E.minFilter=ca[_.minFilter]||Yt,E.wrapS=la[_.wrapS]||jn,E.wrapT=la[_.wrapT]||jn,E.generateMipmaps=!E.isCompressedTexture&&E.minFilter!==qt&&E.minFilter!==Pt,r.associations.set(E,{textures:n}),E}).catch(function(){return null});return this.textureCache[f]=h,h}loadImageSource(n,t){const i=this,r=this.json,a=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(_=>_.clone());const o=r.images[n],s=self.URL||self.webkitURL;let f=o.uri||"",h=!1,E;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)E=i.getDependency("bufferView",o.bufferView).then(function(_){return new Promise(function(m,R){t.parse(_,m,R)})});else{if(o.bufferView!==void 0)f=i.getDependency("bufferView",o.bufferView).then(function(_){h=!0;const m=new Blob([_],{type:o.mimeType});return f=s.createObjectURL(m),f});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");E=Promise.resolve(f).then(function(_){return new Promise(function(m,R){let D=m;t.isImageBitmapLoader===!0&&(D=function(p){const d=new Ri(p);d.needsUpdate=!0,m(d)}),t.load(wn.resolveURL(_,a.path),D,void 0,R)})})}const S=E.then(function(_){return h===!0&&s.revokeObjectURL(f),Ht(_,o),_.userData.mimeType=o.mimeType||Nh(o.uri),_}).catch(function(_){throw console.error("THREE.GLTFLoader: Couldn't load texture",f),_});return this.sourceCache[n]=S,S}assignTexture(n,t,i,r){const a=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),a.extensions[Be.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Be.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const f=a.associations.get(o);o=a.extensions[Be.KHR_TEXTURE_TRANSFORM].extendTexture(o,s),a.associations.set(o,f)}}return r!==void 0&&(o.colorSpace=r),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let f=this.cache.get(s);f||(f=new Us,di.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,f.sizeAttenuation=!1,this.cache.add(s,f)),i=f}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let f=this.cache.get(s);f||(f=new Os,di.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,this.cache.add(s,f)),i=f}if(r||a||o){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),o&&(s+="flat-shading:");let f=this.cache.get(s);f||(f=i.clone(),a&&(f.vertexColors=!0),o&&(f.flatShading=!0),r&&(f.normalScale&&(f.normalScale.y*=-1),f.clearcoatNormalScale&&(f.clearcoatNormalScale.y*=-1)),this.cache.add(s,f),this.associations.set(f,this.associations.get(i))),i=f}n.material=i}getMaterialType(){return Un}loadMaterial(n){const t=this,i=this.json,r=this.extensions,a=i.materials[n];let o;const s={},f=a.extensions||{},h=[];if(f[Be.KHR_MATERIALS_UNLIT]){const S=r[Be.KHR_MATERIALS_UNLIT];o=S.getMaterialType(),h.push(S.extendParams(s,a,t))}else{const S=a.pbrMetallicRoughness||{};if(s.color=new ze(1,1,1),s.opacity=1,Array.isArray(S.baseColorFactor)){const _=S.baseColorFactor;s.color.setRGB(_[0],_[1],_[2],Bt),s.opacity=_[3]}S.baseColorTexture!==void 0&&h.push(t.assignTexture(s,"map",S.baseColorTexture,nn)),s.metalness=S.metallicFactor!==void 0?S.metallicFactor:1,s.roughness=S.roughnessFactor!==void 0?S.roughnessFactor:1,S.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(s,"metalnessMap",S.metallicRoughnessTexture)),h.push(t.assignTexture(s,"roughnessMap",S.metallicRoughnessTexture))),o=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(n)}),h.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(n,s)})))}a.doubleSided===!0&&(s.side=Wt);const E=a.alphaMode||_i.OPAQUE;if(E===_i.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,E===_i.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==bn&&(h.push(t.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new $e(1,1),a.normalTexture.scale!==void 0)){const S=a.normalTexture.scale;s.normalScale.set(S,S)}if(a.occlusionTexture!==void 0&&o!==bn&&(h.push(t.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==bn){const S=a.emissiveFactor;s.emissive=new ze().setRGB(S[0],S[1],S[2],Bt)}return a.emissiveTexture!==void 0&&o!==bn&&h.push(t.assignTexture(s,"emissiveMap",a.emissiveTexture,nn)),Promise.all(h).then(function(){const S=new o(s);return a.name&&(S.name=a.name),Ht(S,a),t.associations.set(S,{materials:n}),a.extensions&&sn(r,S,a),S})}createUniqueName(n){const t=Fs.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function a(s){return i[Be.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(f){return fa(f,s,t)})}const o=[];for(let s=0,f=n.length;s<f;s++){const h=n[s],E=yh(h),S=r[E];if(S)o.push(S.promise);else{let _;h.extensions&&h.extensions[Be.KHR_DRACO_MESH_COMPRESSION]?_=a(h):_=fa(new ei,h,t),h.mode===Nt.TRIANGLE_STRIP?_=_.then(m=>aa(m,Va)):h.mode===Nt.TRIANGLE_FAN&&(_=_.then(m=>aa(m,Ai))),r[E]={primitive:h,promise:_},o.push(_)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,r=this.extensions,a=i.meshes[n],o=a.primitives,s=[];for(let f=0,h=o.length;f<h;f++){const E=o[f].material===void 0?Ph(this.cache):this.getDependency("material",o[f].material);s.push(E)}return s.push(t.loadGeometries(o)),Promise.all(s).then(async function(f){const h=f.slice(0,f.length-1),E=f[f.length-1],S=[];for(let m=0,R=E.length;m<R;m++){const D=E[m],p=o[m];let d;const M=h[m];if(p.mode===Nt.TRIANGLES||p.mode===Nt.TRIANGLE_STRIP||p.mode===Nt.TRIANGLE_FAN||p.mode===void 0){const P=a.isSkinnedMesh===!0,x=D.hasAttribute("skinIndex")&&D.hasAttribute("skinWeight");P&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=P&&x?new Bs(D,M):new It(D,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(p.mode===Nt.LINES)d=new Gs(D,M);else if(p.mode===Nt.LINE_STRIP)d=new Hs(D,M);else if(p.mode===Nt.LINE_LOOP)d=new Vs(D,M);else if(p.mode===Nt.POINTS)d=new ks(D,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&Dh(d,a),d.name=t.createUniqueName(a.name||"mesh_"+n),Ht(d,a),p.extensions&&sn(r,d,p),t.assignFinalMaterial(d),S.push(d)}for(let m=0,R=S.length;m<R;m++)t.associations.set(S[m],{meshes:n,primitives:m});if(S.length===1)return a.extensions&&sn(r,S[0],a),S[0];const _=new Kn;a.extensions&&sn(r,_,a),t.associations.set(_,{meshes:n});for(let m=0,R=S.length;m<R;m++)_.add(S[m]);return _})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Pn(Qn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Ma(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ht(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const a=r.pop(),o=r,s=[],f=[];for(let h=0,E=o.length;h<E;h++){const S=o[h];if(S){s.push(S);const _=new Ft;a!==null&&_.fromArray(a.array,h*16),f.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Ws(s,f)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],a=r.name?r.name:"animation_"+n,o=[],s=[],f=[],h=[],E=[];for(let S=0,_=r.channels.length;S<_;S++){const m=r.channels[S],R=r.samplers[m.sampler],D=m.target,p=D.node,d=r.parameters!==void 0?r.parameters[R.input]:R.input,M=r.parameters!==void 0?r.parameters[R.output]:R.output;D.node!==void 0&&(o.push(this.getDependency("node",p)),s.push(this.getDependency("accessor",d)),f.push(this.getDependency("accessor",M)),h.push(R),E.push(D))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(f),Promise.all(h),Promise.all(E)]).then(function(S){const _=S[0],m=S[1],R=S[2],D=S[3],p=S[4],d=[];for(let P=0,x=_.length;P<x;P++){const C=_[P],A=m[P],l=R[P],v=D[P],k=p[P];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();const N=i._createAnimationTracks(C,A,l,v,k);if(N)for(let O=0;O<N.length;O++)d.push(N[O])}const M=new zs(a,void 0,d);return Ht(M,r),M})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){const o=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&o.traverse(function(s){if(s.isMesh)for(let f=0,h=r.weights.length;f<h;f++)s.morphTargetInfluences[f]=r.weights[f]}),o})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],a=i._loadNodeShallow(n),o=[],s=r.children||[];for(let h=0,E=s.length;h<E;h++)o.push(i.getDependency("node",s[h]));const f=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(o),f]).then(function(h){const E=h[0],S=h[1],_=h[2];_!==null&&E.traverse(function(m){m.isSkinnedMesh&&m.bind(_,Ih)});for(let m=0,R=S.length;m<R;m++)E.add(S[m]);if(E.userData.pivot!==void 0&&S.length>0){const m=E.userData.pivot,R=S[0];E.pivot=new ge().fromArray(m),E.position.x-=m[0],E.position.y-=m[1],E.position.z-=m[2],R.position.set(0,0,0),delete E.userData.pivot}return E})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const a=t.nodes[n],o=a.name?r.createUniqueName(a.name):"",s=[],f=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(n)});return f&&s.push(f),a.camera!==void 0&&s.push(r.getDependency("camera",a.camera).then(function(h){return r._getNodeRef(r.cameraCache,a.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(n)}).forEach(function(h){s.push(h)}),this.nodeCache[n]=Promise.all(s).then(function(h){let E;if(a.isBone===!0?E=new Xs:h.length>1?E=new Kn:h.length===1?E=h[0]:E=new Xa,E!==h[0])for(let S=0,_=h.length;S<_;S++)E.add(h[S]);if(a.name&&(E.userData.name=a.name,E.name=o),Ht(E,a),a.extensions&&sn(i,E,a),a.matrix!==void 0){const S=new Ft;S.fromArray(a.matrix),E.applyMatrix4(S)}else a.translation!==void 0&&E.position.fromArray(a.translation),a.rotation!==void 0&&E.quaternion.fromArray(a.rotation),a.scale!==void 0&&E.scale.fromArray(a.scale);if(!r.associations.has(E))r.associations.set(E,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){const S=r.associations.get(E);r.associations.set(E,{...S})}return r.associations.get(E).nodes=n,E}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,a=new Kn;i.name&&(a.name=r.createUniqueName(i.name)),Ht(a,i),i.extensions&&sn(t,a,i);const o=i.nodes||[],s=[];for(let f=0,h=o.length;f<h;f++)s.push(r.getDependency("node",o[f]));return Promise.all(s).then(function(f){for(let E=0,S=f.length;E<S;E++){const _=f[E];_.parent!==null?a.add(th(_)):a.add(_)}const h=E=>{const S=new Map;for(const[_,m]of r.associations)(_ instanceof di||_ instanceof Ri)&&S.set(_,m);return E.traverse(_=>{const m=r.associations.get(_);m!=null&&S.set(_,m)}),S};return r.associations=h(a),a})}_createAnimationTracks(n,t,i,r,a){const o=[],s=n.name?n.name:n.uuid,f=[];function h(m){m.morphTargetInfluences&&f.push(m.name?m.name:m.uuid)}Jt[a.path]===Jt.weights?(h(n),n.isGroup&&n.children.forEach(h)):f.push(s);let E;switch(Jt[a.path]){case Jt.weights:E=Ur;break;case Jt.rotation:E=Or;break;case Jt.translation:case Jt.scale:E=Ir;break;default:switch(i.itemSize){case 1:E=Ur;break;case 2:case 3:default:E=Ir;break}break}const S=r.interpolation!==void 0?Lh[r.interpolation]:Ka,_=this._getArrayFromAccessor(i);for(let m=0,R=f.length;m<R;m++){const D=new E(f[m]+"."+Jt[a.path],t.array,_,S);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(D),o.push(D)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=wi(t.constructor),r=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof Or?Ch:co;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Oh(e,n,t){const i=n.attributes,r=new Ya;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],f=s.min,h=s.max;if(f!==void 0&&h!==void 0){if(r.set(new ge(f[0],f[1],f[2]),new ge(h[0],h[1],h[2])),s.normalized){const E=wi(pn[s.componentType]);r.min.multiplyScalar(E),r.max.multiplyScalar(E)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=n.targets;if(a!==void 0){const s=new ge,f=new ge;for(let h=0,E=a.length;h<E;h++){const S=a[h];if(S.POSITION!==void 0){const _=t.json.accessors[S.POSITION],m=_.min,R=_.max;if(m!==void 0&&R!==void 0){if(f.setX(Math.max(Math.abs(m[0]),Math.abs(R[0]))),f.setY(Math.max(Math.abs(m[1]),Math.abs(R[1]))),f.setZ(Math.max(Math.abs(m[2]),Math.abs(R[2]))),_.normalized){const D=wi(pn[_.componentType]);f.multiplyScalar(D)}s.max(f)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}e.boundingBox=r;const o=new qs;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=o}function fa(e,n,t){const i=n.attributes,r=[];function a(o,s){return t.getDependency("accessor",o).then(function(f){e.setAttribute(s,f)})}for(const o in i){const s=Pi[o]||o.toLowerCase();s in e.attributes||r.push(a(i[o],s))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});r.push(o)}return nt.workingColorSpace!==Bt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Ht(e,n),Oh(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?wh(e,n.targets,t):e})}const ua={type:"change"},Ii={type:"start"},lo={type:"end"},Vn=new Zs,da=new xa,Fh=Math.cos(70*Qn.DEG2RAD),ft=new ge,bt=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vi=1e-6;class Bh extends js{constructor(n,t=null){super(n,t),this.state=Ye.NONE,this.target=new ge,this.cursor=new ge,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hn.ROTATE,MIDDLE:hn.DOLLY,RIGHT:hn.PAN},this.touches={ONE:un.ROTATE,TWO:un.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new ge,this._lastQuaternion=new In,this._lastTargetPosition=new ge,this._quat=new In().setFromUnitVectors(n.up,new ge(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ci,this._sphericalDelta=new Ci,this._scale=1,this._panOffset=new ge,this._rotateStart=new $e,this._rotateEnd=new $e,this._rotateDelta=new $e,this._panStart=new $e,this._panEnd=new $e,this._panDelta=new $e,this._dollyStart=new $e,this._dollyEnd=new $e,this._dollyDelta=new $e,this._dollyDirection=new ge,this._mouse=new $e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hh.bind(this),this._onPointerDown=Gh.bind(this),this._onPointerUp=Vh.bind(this),this._onContextMenu=qh.bind(this),this._onMouseWheel=zh.bind(this),this._onKeyDown=Xh.bind(this),this._onTouchStart=Kh.bind(this),this._onTouchMove=Yh.bind(this),this._onMouseDown=kh.bind(this),this._onMouseMove=Wh.bind(this),this._interceptControlDown=jh.bind(this),this._interceptControlUp=Zh.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(n){this._cursorStyle=n,n==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ua),this.update(),this.state=Ye.NONE}pan(n,t){this._pan(n,t),this.update()}dollyIn(n){this._dollyIn(n),this.update()}dollyOut(n){this._dollyOut(n),this.update()}rotateLeft(n){this._rotateLeft(n),this.update()}rotateUp(n){this._rotateUp(n),this.update()}update(n=null){const t=this.object.position;ft.copy(t).sub(this.target),ft.applyQuaternion(this._quat),this._spherical.setFromVector3(ft),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=bt:i>Math.PI&&(i-=bt),r<-Math.PI?r+=bt:r>Math.PI&&(r-=bt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(ft.setFromSpherical(this._spherical),ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const s=ft.length();o=this._clampDistance(s*this._scale);const f=s-o;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),a=!!f}else if(this.object.isOrthographicCamera){const s=new ge(this._mouse.x,this._mouse.y,0);s.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=f!==this.object.zoom;const h=new ge(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(s),this.object.updateMatrixWorld(),o=ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Vn.origin.copy(this.object.position),Vn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vn.direction))<Fh?this.object.lookAt(this.target):(da.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vn.intersectPlane(da,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>vi||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vi||this._lastTargetPosition.distanceToSquared(this.target)>vi?(this.dispatchEvent(ua),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?bt/60*this.autoRotateSpeed*n:bt/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){ft.setFromMatrixColumn(t,0),ft.multiplyScalar(-n),this._panOffset.add(ft)}_panUp(n,t){this.screenSpacePanning===!0?ft.setFromMatrixColumn(t,1):(ft.setFromMatrixColumn(t,0),ft.crossVectors(this.object.up,ft)),ft.multiplyScalar(n),this._panOffset.add(ft)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;ft.copy(r).sub(this.target);let a=ft.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=n-i.left,a=t-i.top,o=i.width,s=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(a/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientY),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),r=.5*(n.pageX+i.x),a=.5*(n.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(n.pageX+t.x)*.5,s=(n.pageY+t.y)*.5;this._updateZoomParameters(o,s)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new $e,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Gh(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Hh(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Vh(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lo),this.state=Ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function kh(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Ye.DOLLY;break;case hn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ye.ROTATE}break;case hn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Ii)}function Wh(e){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function zh(e){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(e.preventDefault(),this.dispatchEvent(Ii),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(lo))}function Xh(e){this.enabled!==!1&&this._handleKeyDown(e)}function Kh(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case un.ROTATE:if(this.enableRotate===!1){this.state=Ye.NONE;break}this._handleTouchStartRotate(e),this.state=Ye.TOUCH_ROTATE;break;case un.PAN:if(this.enablePan===!1){this.state=Ye.NONE;break}this._handleTouchStartPan(e),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case un.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Ye.TOUCH_DOLLY_PAN;break;case un.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Ii)}function Yh(e){switch(this._trackPointer(e),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Ye.NONE}}function qh(e){this.enabled!==!1&&e.preventDefault()}function jh(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zh(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Kt=.086,yt=.068,wt=.024,Si=.0028;function $h(){const e=new Qs,n=.012,t=0,i=-.02;e.moveTo(-wt/2,i),e.lineTo(-wt/2,t-wt/2),e.absarc(0,t-wt/2,wt/2,Math.PI,0,!0),e.lineTo(wt/2,i),e.bezierCurveTo(wt/2+.004,i-.004,yt/2,i-.006,yt/2,i-.016),e.lineTo(yt/2-.002,-Kt+n),e.quadraticCurveTo(yt/2-.002,-Kt,yt/2-.002-n,-Kt),e.lineTo(-yt/2+.002+n,-Kt),e.quadraticCurveTo(-yt/2+.002,-Kt,-yt/2+.002,-Kt+n),e.lineTo(-yt/2,i-.016),e.bezierCurveTo(-yt/2,i-.006,-wt/2-.004,i-.004,-wt/2,i);const r=new Js;return r.absarc(0,t-wt/2,.0042,0,Math.PI*2,!1),e.holes.push(r),e}function Qh(e){var r;const n=document.createElement("canvas");n.width=680,n.height=860;const t=()=>{const a=n.getContext("2d"),o=a.createLinearGradient(0,0,n.width,n.height);o.addColorStop(0,"#f2cb3b"),o.addColorStop(1,"#e6b92a"),a.fillStyle=o,a.fillRect(0,0,n.width,n.height),a.fillStyle="#121008",a.textAlign="center";const s="'Wix Madefor Display Variable', system-ui, sans-serif",h=e.replace(/\D/g,"").slice(-5)||"—";a.font=`600 46px ${s}`,a.fillText("KZ",n.width/2,400),a.font=`700 150px ${s}`,a.fillText(h,n.width/2,590,n.width-70),a.font=`600 50px ${s}`,a.fillText(e,n.width/2,690,n.width-70),i.needsUpdate=!0},i=new qa(n);return i.colorSpace=nn,i.anisotropy=8,t(),(r=document.fonts)==null||r.load("700 150px 'Wix Madefor Display Variable'").then(t).catch(()=>{}),i}function Jh(e){const n=new $s($h(),{depth:Si,bevelEnabled:!0,bevelThickness:6e-4,bevelSize:6e-4,bevelSegments:3,curveSegments:40});n.translate(0,wt/2,-Si/2);const t=n.attributes.position,i=n.attributes.uv;for(let _=0;_<t.count;_++){const m=(t.getX(_)+yt/2)/yt;i.setXY(_,t.getZ(_)<0?1-m:m,(t.getY(_)-wt/2+Kt)/Kt)}const r=Qh(e),a=new Ut({map:r,roughness:.48,clearcoat:.25,clearcoatRoughness:.55,sheen:.2}),o=new Un({color:14265378,roughness:.55}),s=new It(n,[a,o]);s.castShadow=!0;const f=new Un({color:15318316,roughness:.5}),h=new It(new Fr(.0034,.0034,.016,20),f);h.rotation.x=Math.PI/2,h.position.set(0,0,-.007);const E=new It(new Fr(.0085,.0085,.003,28),f);E.rotation.x=Math.PI/2,E.position.set(0,0,-.0145),h.castShadow=E.castShadow=!0;const S=new Kn;return S.add(s,h,E),{group:S,center:new ge(0,wt/2-Kt*.6,Si),dispose(){n.dispose(),r.dispose(),a.dispose(),o.dispose(),f.dispose()}}}let kn=null;function ep(e=1){try{kn??(kn=new AudioContext),kn.state==="suspended"&&kn.resume();const n=kn,t=n.currentTime+.02,i=1.35+Math.random()*.35,r=92*e*(.94+Math.random()*.12),a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.55,t+.14),a.gain.setValueAtTime(.55,t+i*.7),a.gain.exponentialRampToValueAtTime(1e-4,t+i);const o=n.createDynamicsCompressor();a.connect(o).connect(n.destination);const s=n.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(600,t),s.frequency.linearRampToValueAtTime(1100,t+i*.35),s.frequency.linearRampToValueAtTime(500,t+i);const f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=380,f.Q.value=4;const h=n.createBiquadFilter();h.type="bandpass",h.frequency.value=780,h.Q.value=5;const E=n.createGain();E.gain.value=1.4;const S=n.createGain();S.gain.value=.8;const _=n.createGain();_.gain.value=.35,s.connect(f).connect(E).connect(a),s.connect(h).connect(S).connect(a),s.connect(_).connect(a);const m=n.createOscillator();m.frequency.value=5.2;const R=n.createGain();R.gain.value=r*.025,m.connect(R);for(const x of[-6,7]){const C=n.createOscillator();C.type="sawtooth",C.detune.value=x,C.frequency.setValueAtTime(r*.9,t),C.frequency.linearRampToValueAtTime(r*1.45,t+i*.3),C.frequency.linearRampToValueAtTime(r*1.3,t+i*.7),C.frequency.linearRampToValueAtTime(r*.85,t+i),R.connect(C.frequency),C.connect(s),C.start(t),C.stop(t+i+.05)}m.start(t),m.stop(t+i+.05);const D=n.createBuffer(1,Math.ceil(n.sampleRate*i),n.sampleRate),p=D.getChannelData(0);for(let x=0;x<p.length;x++)p[x]=(Math.random()*2-1)*.5;const d=n.createBufferSource();d.buffer=D;const M=n.createBiquadFilter();M.type="bandpass",M.frequency.value=1400,M.Q.value=.8;const P=n.createGain();P.gain.value=.05,d.connect(M).connect(P).connect(a),d.start(t)}catch{}}const tp=[["udder_fl",.58,.3,.31,0],["udder_fr",.42,.3,.31,0],["udder_rl",.58,.31,.22,0],["udder_rr",.42,.31,.22,0],["hoof_fl",.62,.04,.74,.4],["hoof_fr",.38,.04,.74,.4],["hoof_rl",.62,.04,.17,.3],["hoof_rr",.38,.04,.17,.3],["uterus",.5,.62,.1,0],["metabolic",.5,.5,.45,0]],np=460552,ha="boviid.tagAnchor";function ip(e,n,t,i){if(!n.endsWith(".model.json")){e.load(n,t,void 0,i);return}fetch(n).then(r=>r.ok?r.json():Promise.reject(new Error(`HTTP ${r.status}`))).then(r=>{const a=atob(r.glb),o=new Uint8Array(a.length);for(let s=0;s<a.length;s++)o[s]=a.charCodeAt(s);e.parse(o.buffer,n.slice(0,n.lastIndexOf("/")+1),t,i)}).catch(i)}function ap(e,n){var L,xt;let t;try{t=new eh({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return(L=n.onState)==null||L.call(n,"no-webgl"),null}(xt=n.onState)==null||xt.call(n,"loading"),t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.outputColorSpace=nn,t.toneMapping=yi,t.toneMappingExposure=1.22,t.shadowMap.enabled=!0,t.shadowMap.type=Ln,t.domElement.setAttribute("aria-label","3D-модель. Перетащите, чтобы повернуть; колесо или щипок — приблизить."),t.domElement.tabIndex=0,e.appendChild(t.domElement);const i=new ec;t.setClearColor(0,0);const r=new ze(n.bg||np);i.fog=new tc(r,4.2,10.5);const a=new Pn(30,1,.03,60);a.position.set(4.6,1.9,5.2),i.add(a);const o=document.createElement("canvas");o.width=o.height=256;{const ue=o.getContext("2d"),oe=ue.createRadialGradient(128,128,0,128,128,128);oe.addColorStop(0,"#fff"),oe.addColorStop(.3,"#fff"),oe.addColorStop(.62,"rgb(110,110,110)"),oe.addColorStop(.85,"rgb(22,22,22)"),oe.addColorStop(1,"#000"),ue.fillStyle=oe,ue.fillRect(0,0,256,256)}const s=new It(new nc(4.6,128),new Un({color:14210252,roughness:.96,transparent:!0,alphaMap:new qa(o)}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.renderOrder=-1,i.add(s);const f=new Wa(16774374,190,22,.5,1,2);f.position.set(.4,7.2,1.4),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.bias=-4e-4,f.shadow.radius=6,i.add(f,f.target),i.add(new ic(16775406,r,.55));const h=new bi(16774892,1.5);h.position.set(.6,.9,0),h.target.position.set(0,-.2,-1),a.add(h,h.target);const E=new bi(13227775,.6);E.position.set(-4,3,-5),i.add(E);const S=new za(16774374,0,3,2);a.add(S);let _=0;const m=new Bh(a,t.domElement);m.enableDamping=!n.reducedMotion,m.dampingFactor=.07,m.enablePan=!1,m.minDistance=.3,m.maxDistance=9,m.maxPolarAngle=Math.PI/2-.04;const R=document.createElement("button");R.className="hs",R.type="button",R.setAttribute("aria-label",`Ушная бирка: ИНЖ ${n.tagLines.inzh}. Приблизить`);const D=document.createElement("span");D.className="hs-tip",D.textContent=`Ушная бирка · ${n.tagLines.inzh}`,R.appendChild(D),e.appendChild(R);const p=document.createElement("div");p.className="marks",e.appendChild(p);let d=[],M=null,P,x=null,C=null,A=0;const l={pos:new ge,quat:new In,set:!1},v=new Ya,k=new ge,N=new ge,O={pos:new ge,target:new ge},W={t:1,speed:1.25};let Z=!1,w=!1,Q=null;m.addEventListener("start",()=>w=!0);function $(){var Ee;const ue=((Ee=n.coat)==null?void 0:Ee.scale)??1,oe=k.length()/2/ue,B=Qn.degToRad(a.fov),Me=2*Math.atan(Math.tan(B/2)*a.aspect),ce=oe/Math.sin(Math.min(B,Me)/2)*.98;O.target.set(N.x,k.y/ue*.44,N.z),O.pos.copy(O.target).addScaledVector(new ge(.62,.22,.78).normalize(),ce),a.position.copy(O.pos),m.target.copy(O.target),f.target.position.set(N.x,0,N.z),f.position.set(N.x+.4,7.2,N.z+1.4),m.update()}function z(ue,oe,B=1.25){if(W.speed=B,n.reducedMotion){a.position.copy(ue),m.target.copy(oe),W.t=1;return}W.from={pos:a.position.clone(),target:m.target.clone()},W.to={pos:ue,target:oe},W.t=0}let ee=null,q=1,te=.42;const ae=new ge,Le=new ge,Fe=new ge(0,0,1),K=new ge(0,1,0),pe=new oc;function Te(ue,oe,B,Me){if(!x)return;let ce=ue.clone(),Ee=(Me??oe).clone();if(!B){pe.set(ue.clone().addScaledVector(oe,.25),oe.clone().negate());const j=pe.intersectObject(x,!0)[0];j&&j.distance<.5&&(ce=j.point.clone(),j.face&&(Ee=j.face.normal.clone().transformDirection(j.object.matrixWorld)))}const g=new ge(Ee.x,0,Ee.z);g.lengthSq()<1e-4&&g.set(oe.x,0,oe.z),g.normalize(),Fe.copy(g),ee||(ee=Jh(n.tagLines.inzh),i.add(ee.group));const c=ee.group,y=new ge().crossVectors(K,g).normalize();c.quaternion.setFromRotationMatrix(new Ft().makeBasis(y,K,g)),c.rotateX(-.18),c.rotateZ(.06),c.position.copy(ce).addScaledVector(Ee.normalize(),.009),c.scale.setScalar(q),c.updateMatrixWorld(!0),ae.copy(ee.center).applyMatrix4(c.matrixWorld),l.pos.copy(c.position),l.quat.copy(c.quaternion),l.set=!0,Le.set(0,.004,.006).applyMatrix4(c.matrixWorld)}function we(){var ce;if(!ee)return;const ue=Fe.clone().add(new ge(0,.22,0)).normalize(),oe=te/Math.min(1,Math.max(.45,a.aspect)),B=ae.clone().addScaledVector(ue,oe),Me=ae.clone();window.matchMedia("(max-width: 900px)").matches&&(Me.y-=oe*.12,B.y-=oe*.12),z(B,Me),Z=!0,_=.18,R.classList.add("focused"),(ce=n.onTag)==null||ce.call(n,!0)}function Se(){var ue;z(O.pos.clone(),O.target.clone()),Z=!1,_=0,R.classList.remove("focused"),(ue=n.onTag)==null||ue.call(n,!1)}R.addEventListener("click",ue=>{ue.stopPropagation(),Z?Se():we()});let Ne=!0;const vt=new nh;(n.configUrl?fetch(n.configUrl).then(ue=>ue.ok?ue.json():{}).catch(()=>({})):Promise.resolve({})).then(ue=>{ip(vt,n.modelUrl,oe=>{var y,j;if(!Ne)return;const B=oe.scene;B.traverse(G=>{const J=G;J.isMesh&&(J.castShadow=!0,J.receiveShadow=!0)}),ue.yaw&&(B.rotation.y=ue.yaw),v.setFromObject(B);const Me=v.getSize(new ge);B.scale.multiplyScalar(2.4/Math.max(Me.x,Me.z,1e-6)),v.setFromObject(B);const ce=v.getCenter(new ge);if(B.position.x-=ce.x,B.position.z-=ce.z,B.position.y-=v.min.y,i.add(B),v.setFromObject(B),n.coat&&n.coat.scale!==1){B.scale.multiplyScalar(n.coat.scale),v.setFromObject(B);const G=v.getCenter(new ge);B.position.x-=G.x,B.position.z-=G.z,B.position.y-=v.min.y,v.setFromObject(B)}v.getSize(k),v.getCenter(N),n.coat&&(C=ac(B,v,n.coat)),x=B;let Ee=null;try{Ee=JSON.parse(localStorage.getItem(ha)??"null")}catch{}const g=Ee??ue.tag??[.888,.912,.8125],c=new ge(...ue.out??[.53,0,.85]).normalize();if(q=ue.tagScale??1,te=ue.dist??.42,Te(new ge(v.min.x+g[0]*k.x,v.min.y+g[1]*k.y,v.min.z+g[2]*k.z),c,!1),$(),n.hero){const G=m.getAzimuthalAngle(),J=m.getPolarAngle(),ie=a.position.distanceTo(m.target);m.minAzimuthAngle=G-.7,m.maxAzimuthAngle=G+.7,m.minPolarAngle=Math.max(.7,J-.3),m.maxPolarAngle=Math.min(Math.PI/2-.05,J+.15),m.minDistance=ie*.7,m.maxDistance=ie*1.3,Q={az:G,target:m.target.clone(),d:ie},R.style.display="none",(y=n.onState)==null||y.call(n,"model"),M&&St(M.list,M.pick);return}if(!n.reducedMotion){const G=O.pos.clone().sub(O.target).applyAxisAngle(K,-.45).multiplyScalar(1.35).add(O.target);G.y+=.4,a.position.copy(G),m.update(),z(O.pos.clone(),O.target.clone(),.55)}R.classList.add("on"),(j=n.onState)==null||j.call(n,"model"),M&&St(M.list,M.pick)},()=>{var oe;return Ne&&((oe=n.onState)==null?void 0:oe.call(n,"error"))})});const Ze=new $e,Xe=new ge,Ge=(ue,oe,B)=>{let Me=null,ce=Math.max(34,Math.min(B.width,B.height)*.075);for(const[Ee,g,c,y,j]of tp){const G=j?6:1;for(let J=0;J<G;J++){const ie=j?c+(j-c)*J/(G-1):c;Xe.set(v.min.x+g*k.x,v.min.y+ie*k.y,v.min.z+y*k.z).project(a);const H=Math.hypot((Xe.x+1)/2*B.width-ue,(1-Xe.y)/2*B.height-oe)*(Ee==="metabolic"||Ee==="uterus"?1.4:1);H<ce&&(ce=H,Me=Ee)}}return Me},ot={x:0,y:0};t.domElement.addEventListener("pointerdown",ue=>{ot.x=ue.clientX,ot.y=ue.clientY}),t.domElement.addEventListener("click",ue=>{var Ee,g;if(!x||Math.hypot(ue.clientX-ot.x,ue.clientY-ot.y)>6)return;const oe=t.domElement.getBoundingClientRect();if(Ze.set((ue.clientX-oe.left)/oe.width*2-1,-((ue.clientY-oe.top)/oe.height)*2+1),pe.setFromCamera(Ze,a),!n.calibrate){if(ee&&!n.hero&&pe.intersectObject(ee.group,!0).length)Z?Se():we();else{const c=d.length?Ge(ue.clientX-oe.left,ue.clientY-oe.top,oe):null;if(!c&&!pe.intersectObject(x,!0).length)return;c&&P?P(c):(ep(1/Math.sqrt(((Ee=n.coat)==null?void 0:Ee.scale)??1)),A=performance.now()/1e3+1.6)}return}const B=pe.intersectObject(x,!0)[0];if(!B)return;const Me=B.face?B.face.normal.clone().transformDirection(B.object.matrixWorld):new ge(0,0,1);Te(B.point,Me,!0,Me);const ce=[(B.point.x-v.min.x)/k.x,(B.point.y-v.min.y)/k.y,(B.point.z-v.min.z)/k.z].map(c=>+c.toFixed(3));try{localStorage.setItem(ha,JSON.stringify(ce))}catch{}(g=n.onCalib)==null||g.call(n,ce)});const st=()=>{const ue=e.clientWidth||1,oe=e.clientHeight||1;t.setSize(ue,oe,!1),a.aspect=ue/oe,a.updateProjectionMatrix(),x&&!w&&!Z&&$()},mt=new ResizeObserver(st);mt.observe(e),st();const Qe=new rc,_t=new ge,ct=new ge;let Rt=0;const At=ue=>1-Math.pow(1-ue,3);t.setAnimationLoop(()=>{if(!Ne)return;Qe.update();const ue=Math.min(Qe.getDelta(),.1);if(W.t<1&&W.to&&W.from){W.t=Math.min(1,W.t+ue*W.speed);const oe=At(W.t);a.position.lerpVectors(W.from.pos,W.to.pos,oe),m.target.lerpVectors(W.from.target,W.to.target,oe)}if(S.intensity+=(_-S.intensity)*Math.min(1,ue*(n.reducedMotion?60:3)),Q&&!w&&!n.reducedMotion){const oe=performance.now()/1e3,B=new ge().subVectors(a.position,m.target),Me=new Ci().setFromVector3(B);Me.theta=Q.az+Math.sin(oe*.22)*.35,a.position.copy(m.target).add(new ge().setFromSpherical(Me))}if(C){const oe=performance.now()/1e3,B=n.reducedMotion?0:Z?.12:oe<A?2.2:1;if(C.amount.value+=(B-C.amount.value)*Math.min(1,ue*2),C.time.value=oe,ee&&l.set){const Me=C.head(oe,C.amount.value);ee.group.position.copy(l.pos).sub(C.pivot).applyQuaternion(Me).add(C.pivot),ee.group.quaternion.copy(Me).multiply(l.quat)}}if(m.update(),t.render(i,a),d.length){const oe=e.clientWidth,B=e.clientHeight;for(const Me of d)_t.copy(Me.p).project(a),Me.el.style.transform=`translate(${(_t.x+1)/2*oe}px, ${(1-_t.y)/2*B}px)`}if(ee){const oe=e.clientWidth,B=e.clientHeight;if(_t.copy(Le).project(a),R.style.transform=`translate(${(_t.x+1)/2*oe}px, ${(1-_t.y)/2*B}px)`,x&&++Rt%8===0){ct.subVectors(a.position,Le).normalize(),pe.set(Le.clone().addScaledVector(ct,.03),ct);const Me=pe.intersectObject(x,!0)[0];R.classList.toggle("on",!(Me&&Me.distance<a.position.distanceTo(Le)-.05))}}}),n.calibrate&&(window.__stage={camera:a,controls:m,scene:i});function St(ue,oe){var B;if(!x){M={list:ue,pick:oe};return}if(p.replaceChildren(),d=[],P=ue?oe:void 0,!ue){i.fog.near=4.2,i.fog.far=10.5;return}for(const Me of ue){const ce=document.createElement("button");ce.type="button",ce.className=`mark ${Me.on?"on":""} ${Me.warn?"warn":""}`,ce.textContent=String(Me.count),ce.title=Me.label,ce.setAttribute("aria-label",`${Me.label}: ${Me.count}`),ce.addEventListener("click",Ee=>{Ee.stopPropagation(),oe==null||oe(Me.code)}),p.appendChild(ce),d.push({m:Me,el:ce,p:new ge(v.min.x+Me.pos[0]*k.x,v.min.y+Me.pos[1]*k.y,v.min.z+Me.pos[2]*k.z)})}if(!Z){const Me=((B=n.coat)==null?void 0:B.scale)??1,ce=new ge(N.x,k.y/Me*.36,N.z),Ee=Qn.degToRad(a.fov),g=2*Math.atan(Math.tan(Ee/2)*a.aspect),c=e.clientWidth,y=c>520?310:0,j=(c-y)/c,G=k.length()/2/Me,J=Math.atan(Math.tan(g/2)*j),ie=G/Math.sin(Math.min(Ee/2,J))*.92,H=new ge(.8,.2,.5).normalize(),X=new ge().crossVectors(H.clone().negate(),K).normalize();ce.addScaledVector(X,ie*Math.tan(g/2)*(y/c)*.8),i.fog.near=7,i.fog.far=18,z(ce.clone().addScaledVector(H,ie),ce,1.1)}}return{focusTag:we,reset:Se,setMarks:St,destroy(){Ne=!1,t.setAnimationLoop(null),Qe.dispose(),mt.disconnect(),m.dispose(),ee==null||ee.dispose(),t.dispose(),i.traverse(ue=>{var Me;const oe=ue;(Me=oe.geometry)==null||Me.dispose();const B=oe.material;(Array.isArray(B)?B:B?[B]:[]).forEach(ce=>ce.dispose())}),e.innerHTML=""}}}export{ap as createStage};
