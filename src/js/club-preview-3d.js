import{n as Jt,g as Et}from"./pixel-reveal.js";import{S as Qt}from"./site.js";import{a2 as te,w as Nt,v as ee,a3 as Mt,m as ne,y as oe,ad as se,z as ie,P as ae,a4 as re,a5 as le,a6 as ce,a7 as de,c as B,Y as yt,S as Gt,ae as fe,K as $,af as pe,e as At,ag as mt,ah as j,ai as ue,I as xt,$ as Ht,V as M,aj as it,U as qt,g as jt,ak as at,al as he,f as me,M as we,C as ve,a8 as X,am as ge,u as Y,an as ye,ao as $t,ap as xe,a1 as Vt,aq as Se,ar as be}from"./lightmaps.js";const _e="/models/clay_courts.glb",Tt=new ne("#a8c4dc"),Ee=/^(car_|.*_fence$|.*_sign_post$)/,wt=4,tt=new Gt({uniforms:{uZone:{value:Array.from({length:wt},()=>new $)},uAmt:{value:new Array(wt).fill(0)}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv;
    uniform vec4 uZone[4];
    uniform float uAmt[4];
    void main() {
      vec2 d = vUv - 0.5;
      float vig = smoothstep(0.35, 0.85, length(d * vec2(1.1, 1.0)));
      float top = pow(smoothstep(0.55, 1.0, vUv.y), 1.4);
      float bot = pow(smoothstep(0.5, 0.0, vUv.y), 1.3);
      // fine grain: a little light and dark noise, so flat colour reads as a photographed surface
      float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
      vec3 base = vec3(0.07, 0.05, 0.04);
      vec3 tone = base + (n - 0.5) * 0.06;
      float word = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 q = (vUv - uZone[i].xy) / (uZone[i].zw * 1.7 + 0.04);
        word = max(word, uAmt[i] * (1.0 - smoothstep(0.2, 1.0, length(q))));
      }
      float a = clamp(vig * 0.45 + top * 0.5 + bot * 0.55 + word * 0.34, 0.0, 0.8) + 0.012;
      gl_FragColor = vec4(tone, a);
    }`});async function Me(s,t){const n=new te({canvas:s,antialias:!0,powerPreference:"default"});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.outputColorSpace=Nt,n.toneMapping=ee,n.toneMappingExposure=1.2;const o=new Mt;o.background=Tt,o.fog=new oe(Tt,.006),o.add(new se(14478071,9075302,1.5));const e=new ie(16769720,2.6);e.position.set(.7,.5,.5).multiplyScalar(100),o.add(e);const c=new ae(40,1,.1,600),f=()=>{const d=s.clientWidth,i=s.clientHeight;return n.setSize(d,i,!1),c.aspect=d/i,c.updateProjectionMatrix(),[d,i]};f();const p=new re().setMeshoptDecoder(le),l=ce().catch(()=>({})),m=(await p.loadAsync(_e,d=>d.lengthComputable&&(t==null?void 0:t(d.loaded/d.total)))).scene;de(m,m.userData.lightmaps,await l);const w=[];m.traverse(d=>{d.name&&Ee.test(d.name)&&w.push(d)}),w.forEach(d=>d.removeFromParent());const v=Math.min(8,n.capabilities.getMaxAnisotropy());m.traverse(d=>{if(d.isMesh){d.matrixAutoUpdate=!1;for(const i of[d.material].flat())if(i)for(const a of Object.values(i))a!=null&&a.isTexture&&(a.anisotropy=v)}}),o.add(m),await n.compileAsync(o,c);const b=new B(new yt(2,2),tt);b.frustumCulled=!1,b.renderOrder=999;const x=new Mt;x.add(b);const S=new fe;return m.updateMatrixWorld(!0),{scene:o,camera:c,renderer:n,resize:f,setZones(d,i,a){const u=tt.uniforms.uZone.value,r=tt.uniforms.uAmt.value;for(let g=0;g<wt;g++){const y=d[g];if(!y){r[g]=0;continue}u[g].set(y.x/i,1-y.y/a,y.w/2/i,y.h/2/a),r[g]=y.a}},render(){n.autoClear=!0,n.render(o,c),n.autoClear=!1,n.render(x,S)},dispose(){tt.dispose(),o.traverse(d=>{var i;(i=d.geometry)==null||i.dispose();for(const a of[d.material].flat())if(a){for(const u of Object.values(a))u!=null&&u.isTexture&&u.dispose();a.dispose()}}),n.dispose(),n.forceContextLoss()}}}const zt=new xt,et=new M;class Zt extends pe{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],o=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(o),this.setAttribute("position",new At(t,3)),this.setAttribute("uv",new At(n,2))}applyMatrix4(t){const n=this.attributes.instanceStart,o=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(t),o.applyMatrix4(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));const o=new mt(n,6,1);return this.setAttribute("instanceStart",new j(o,3,0)),this.setAttribute("instanceEnd",new j(o,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));const o=new mt(n,6,1);return this.setAttribute("instanceColorStart",new j(o,3,0)),this.setAttribute("instanceColorEnd",new j(o,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ue(t.geometry)),this}fromLineSegments(t){const n=t.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xt);const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;t!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(t),zt.setFromBufferAttribute(n),this.boundingBox.union(zt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(t!==void 0&&n!==void 0){const o=this.boundingSphere.center;this.boundingBox.getCenter(o);let e=0;for(let c=0,f=t.count;c<f;c++)et.fromBufferAttribute(t,c),e=Math.max(e,o.distanceToSquared(et)),et.fromBufferAttribute(n,c),e=Math.max(e,o.distanceToSquared(et));this.boundingSphere.radius=Math.sqrt(e),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}at.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new jt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};it.line={uniforms:qt.merge([at.common,at.fog,at.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class St extends Gt{constructor(t){super({type:"LineMaterial",uniforms:qt.clone(it.line.uniforms),vertexShader:it.line.vertexShader,fragmentShader:it.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const ct=new $,Ut=new M,Lt=new M,T=new $,z=new $,O=new $,dt=new M,ft=new me,U=new he,Ct=new M,nt=new xt,ot=new Ht,k=new $;let I,q;function Pt(s,t,n){return k.set(0,0,-t,1).applyMatrix4(s.projectionMatrix),k.multiplyScalar(1/k.w),k.x=q/n.width,k.y=q/n.height,k.applyMatrix4(s.projectionMatrixInverse),k.multiplyScalar(1/k.w),Math.abs(Math.max(k.x,k.y))}function Ae(s,t){const n=s.matrixWorld,o=s.geometry,e=o.attributes.instanceStart,c=o.attributes.instanceEnd,f=Math.min(o.instanceCount,e.count);for(let p=0,l=f;p<l;p++){U.start.fromBufferAttribute(e,p),U.end.fromBufferAttribute(c,p),U.applyMatrix4(n);const h=new M,m=new M;I.distanceSqToSegment(U.start,U.end,m,h),m.distanceTo(h)<q*.5&&t.push({point:m,pointOnLine:h,distance:I.origin.distanceTo(m),object:s,face:null,faceIndex:p,uv:null,uv1:null})}}function Te(s,t,n){const o=t.projectionMatrix,c=s.material.resolution,f=s.matrixWorld,p=s.geometry,l=p.attributes.instanceStart,h=p.attributes.instanceEnd,m=Math.min(p.instanceCount,l.count),w=-t.near;I.at(1,O),O.w=1,O.applyMatrix4(t.matrixWorldInverse),O.applyMatrix4(o),O.multiplyScalar(1/O.w),O.x*=c.x/2,O.y*=c.y/2,O.z=0,dt.copy(O),ft.multiplyMatrices(t.matrixWorldInverse,f);for(let v=0,b=m;v<b;v++){if(T.fromBufferAttribute(l,v),z.fromBufferAttribute(h,v),T.w=1,z.w=1,T.applyMatrix4(ft),z.applyMatrix4(ft),T.z>w&&z.z>w)continue;if(T.z>w){const u=T.z-z.z,r=(T.z-w)/u;T.lerp(z,r)}else if(z.z>w){const u=z.z-T.z,r=(z.z-w)/u;z.lerp(T,r)}T.applyMatrix4(o),z.applyMatrix4(o),T.multiplyScalar(1/T.w),z.multiplyScalar(1/z.w),T.x*=c.x/2,T.y*=c.y/2,z.x*=c.x/2,z.y*=c.y/2,U.start.copy(T),U.start.z=0,U.end.copy(z),U.end.z=0;const S=U.closestPointToPointParameter(dt,!0);U.at(S,Ct);const d=we.lerp(T.z,z.z,S),i=d>=-1&&d<=1,a=dt.distanceTo(Ct)<q*.5;if(i&&a){U.start.fromBufferAttribute(l,v),U.end.fromBufferAttribute(h,v),U.start.applyMatrix4(f),U.end.applyMatrix4(f);const u=new M,r=new M;I.distanceSqToSegment(U.start,U.end,r,u),n.push({point:r,pointOnLine:u,distance:I.origin.distanceTo(r),object:s,face:null,faceIndex:v,uv:null,uv1:null})}}}class ze extends B{constructor(t=new Zt,n=new St({color:Math.random()*16777215})){super(t,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,n=t.attributes.instanceStart,o=t.attributes.instanceEnd,e=new Float32Array(2*n.count);for(let f=0,p=0,l=n.count;f<l;f++,p+=2)Ut.fromBufferAttribute(n,f),Lt.fromBufferAttribute(o,f),e[p]=p===0?0:e[p-1],e[p+1]=e[p]+Ut.distanceTo(Lt);const c=new mt(e,2,1);return t.setAttribute("instanceDistanceStart",new j(c,1,0)),t.setAttribute("instanceDistanceEnd",new j(c,1,1)),this}raycast(t,n){const o=this.material.worldUnits,e=t.camera;if(e===null&&!o&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),o===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const c=t.params.Line2!==void 0&&t.params.Line2.threshold||0;I=t.ray;const f=this.matrixWorld,p=this.geometry,l=this.material;q=l.linewidth+c,p.boundingSphere===null&&p.computeBoundingSphere(),ot.copy(p.boundingSphere).applyMatrix4(f);let h;if(o)h=q*.5;else{const w=Math.max(e.near,ot.distanceToPoint(I.origin));h=Pt(e,w,l.resolution)}if(ot.radius+=h,I.intersectsSphere(ot)===!1)return;p.boundingBox===null&&p.computeBoundingBox(),nt.copy(p.boundingBox).applyMatrix4(f);let m;if(o)m=q*.5;else{const w=Math.max(e.near,nt.distanceToPoint(I.origin));m=Pt(e,w,l.resolution)}nt.expandByScalar(m),I.intersectsBox(nt)!==!1&&(o?Ae(this,n):Te(this,e,n))}onBeforeRender(t){const n=this.material.uniforms;n&&n.resolution&&(t.getViewport(ct),this.material.uniforms.resolution.value.set(ct.z,ct.w))}}class vt extends Zt{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const n=t.length-3,o=new Float32Array(2*n);for(let e=0;e<n;e+=3)o[2*e]=t[e],o[2*e+1]=t[e+1],o[2*e+2]=t[e+2],o[2*e+3]=t[e+3],o[2*e+4]=t[e+4],o[2*e+5]=t[e+5];return super.setPositions(o),this}setColors(t){const n=t.length-3,o=new Float32Array(2*n);for(let e=0;e<n;e+=3)o[2*e]=t[e],o[2*e+1]=t[e+1],o[2*e+2]=t[e+2],o[2*e+3]=t[e+3],o[2*e+4]=t[e+4],o[2*e+5]=t[e+5];return super.setColors(o),this}setFromPoints(t){const n=t.length-1,o=new Float32Array(6*n);for(let e=0;e<n;e++)o[6*e]=t[e].x,o[6*e+1]=t[e].y,o[6*e+2]=t[e].z||0,o[6*e+3]=t[e+1].x,o[6*e+4]=t[e+1].y,o[6*e+5]=t[e+1].z||0;return super.setPositions(o),this}fromLine(t){const n=t.geometry;return this.setPositions(n.attributes.position.array),this}}class Dt extends ze{constructor(t=new vt,n=new St({color:Math.random()*16777215})){super(t,n),this.isLine2=!0,this.type="Line2"}}const G={x:0,z:19.5},W=.11,Ue=[{id:"toss",p:[1.4,1,12.6]},{id:"k0",p:[1.7,2.85,12.3],T:1.1,kind:"rise"},{id:"b0",p:[-2.6,W,-4.9],T:.55,h:.5},{id:"k1",p:[-3.2,.95,-12.4],T:.65,h:.55},{id:"b1",p:[3,W,9.6],T:.8,h:1},{id:"k2",p:[3.4,.9,12.2],T:.55,h:.5},{id:"b2",p:[-2,W,-10.6],T:.75,h:.9},{id:"k3",p:[-3.6,1.1,-12.5],T:.6,h:.5},{id:"b3",p:[1,W,3.2],T:1,h:1.6},{id:"k4",p:[2.2,1,2],T:.5,h:.5},{id:"b4",p:[-3.92,W,-5.4],T:.55,h:.5},{id:"b5",p:[-5.1,W,-9.6],T:.5,h:.3},{id:"end",p:[-5.5,W,-10.9],T:.6,h:.08}];let gt=0;const N=Ue.map(s=>(gt+=s.T??0,{...s,p:new M(...s.p),t:gt})),lt=gt,rt=s=>N.find(t=>t.id===s),Le=["k0","k1","k2","k3","k4"].map(s=>rt(s).t),pt=["b0","b1","b2","b3","b4"].map(s=>rt(s));function K(s,t=new M){const n=Math.min(Math.max(s,0),lt);let o=1;for(;o<N.length-1&&N[o].t<n;)o++;const e=N[o-1],c=N[o],f=(n-e.t)/(c.t-e.t);return c.kind==="rise"?(t.lerpVectors(e.p,c.p,1-(1-f)*(1-f)),t):(t.lerpVectors(e.p,c.p,f),t.y+=4*(c.h??0)*f*(1-f),t)}const F=[{T:[0,1.9],p:[.1,.3]},{T:[1.9,3.4],p:[.3,.48]},{T:[3.4,4.9],p:[.48,.64]},{T:[4.9,6.4],p:[.64,.8]},{T:[6.4,lt],p:[.8,1]}],J=F[0].p[0],Ce=-3,Pe=[...Le.map(s=>[s,.18,.4]),[rt("b2").t,.45,.3],[rt("b4").t,.2,.45]],De=s=>Pe.reduce((t,[n,o,e])=>{const c=Math.min(1,Math.abs(s-n)/e);return Math.min(t,o+(1-o)*c*c*(3-2*c))},1),Be=F.map(({T:[s,t]})=>{const o=[0];for(let e=1;e<=120;e++)o.push(o[e-1]+(t-s)/120/De(s+(e-.5)/120*(t-s)));return o.map(e=>e/o[120])});function Yt(s){if(s<J)return Ce*(1-s/J);let t=F.findIndex(m=>s<m.p[1]);t<0&&(t=F.length-1);const{T:[n,o],p:[e,c]}=F[t],f=Math.min(1,Math.max(0,(s-e)/(c-e))),p=Be[t];let l=1;for(;l<p.length-1&&p[l]<f;)l++;const h=(f-p[l-1])/(p[l]-p[l-1]||1);return n+(l-1+h)/(p.length-1)*(o-n)}const H=[{T:-3,pos:[-46,52,52],at:[8,0,-8],follow:0,fov:34},{T:-1.5,pos:[-24,22,40],at:[2,.5,2],follow:0,fov:36},{T:0,pos:[.4,2.6,23.5],at:[1.2,1.4,11],follow:.7,fov:40},{T:1.1,pos:[-2.8,3.2,18],at:[1.7,2.8,12.3],follow:1,fov:36},{T:1.65,pos:[1.2,2.4,6],at:[-2.6,0,-4.9],follow:.7,fov:42},{T:2.3,pos:[3.4,1.5,-4.8],at:[-3.2,1,-12.4],follow:1,fov:36},{T:3.1,pos:[8.5,5,-1],at:[3,.5,9.6],follow:.8,fov:40},{T:3.65,pos:[-7.2,2.2,14.5],at:[3.4,.9,12.2],follow:1,fov:36},{T:4.4,pos:[.6,.6,-6],at:[-2,.1,-10.6],follow:.6,fov:34},{T:5,pos:[4.6,1.8,-5.5],at:[-3.6,1.1,-12.5],follow:1,fov:36},{T:5.7,pos:[3.4,3.4,-2.2],at:[1.2,1,1.5],follow:.6,fov:40},{T:6.1,pos:[-2.6,2.3,.4],at:[1.4,.8,2.6],follow:.8,fov:42},{T:6.5,pos:[-1.6,2.4,7.5],at:[2.2,1,2],follow:1,fov:38},{T:7.05,pos:[-2.4,5.2,-2.2],at:[-3.9,0,-5.4],follow:.3,fov:38},{T:lt,pos:[-3.9,9.5,-3.6],at:[-4.9,0,-4.4],follow:.05,fov:34}],Oe=s=>s.map((t,n)=>n===0?t+G.x:n===2?t+G.z:t),Kt=s=>new ve(H.map(t=>new M(...Oe(t[s]))),!1,"centripetal"),ke=Kt("pos"),Ie=Kt("at");function Xt(s,t,n){const o=Math.min(Math.max(s,H[0].T),lt);let e=1;for(;e<H.length-1&&H[e].T<o;)e++;const c=H[e-1],f=H[e],p=(o-c.T)/(f.T-c.T),l=p*p*(3-2*p),h=(e-1+l)/(H.length-1);return ke.getPoint(h,n.pos),Ie.getPoint(h,n.at),n.at.lerp(t,c.follow+(f.follow-c.follow)*l),n.fov=c.fov+(f.fov-c.fov)*l,n}const Bt=921101,Re=16774106,We=16185075,Ot=1/60;function Fe(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");t.fillStyle="#f6f6f3",t.fillRect(0,0,256,128),t.strokeStyle="#0e0e0d",t.lineWidth=9,t.lineCap="round";for(const o of[0,128]){t.beginPath();for(let e=0;e<=128;e+=4){const c=64+Math.sin(e/128*Math.PI*2)*34;e?t.lineTo(e+o,c):t.moveTo(e+o,c)}t.stroke()}const n=new Vt(s);return n.colorSpace=Nt,n.anisotropy=4,n}function Ne(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);return n.addColorStop(0,"rgba(14,14,13,0.7)"),n.addColorStop(1,"rgba(14,14,13,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),new Vt(s)}const ut=(s,t=new M)=>t.set(s.x+G.x,s.y,s.z+G.z),Ge=s=>1+2.2*(s-1)**3+1.2*(s-1)**2;function He(s){const t=new X;s.add(t);const n=[],o=i=>(n.push(i),i),e=new X,c=o(Fe()),f=new ge(W,24,16);e.add(new B(o(f),o(new Y({map:c}))));const p=new B(f,o(new Y({color:Bt,side:ye})));p.scale.setScalar(1.14),e.add(p),t.add(e);const l=new B(o(new yt(1,1)),o(new Y({map:o(Ne()),transparent:!0,depthWrite:!1})));l.rotation.x=-Math.PI/2,l.renderOrder=2,t.add(l);const h=new M,m=[],w=(i,a,u)=>o(new St({color:i,opacity:a,transparent:!0,linewidth:.02,worldUnits:!0,dashed:!0,dashSize:u,gapSize:u*.75}));for(let i=1;i<N.length;i++){const{t:a}=N[i-1],{t:u}=N[i],r=Math.round((u-a)/Ot),g=[];for(let _=0;_<=r;_++)g.push(...ut(K(a+_/r*(u-a),h)).toArray());const y=new Dt(o(new vt().setPositions(g)),w(16777215,.35,.16)),A=new Dt(o(new vt().setPositions(g)),w(16777215,1,.2));for(const _ of[y,A])_.computeLineDistances(),_.frustumCulled=!1,_.visible=!1,t.add(_);m.push({a,b:u,n:r,full:y,flown:A})}const v=o(new $t(1,32)),b=o(new xe(.84,1,32)),x=(i,a)=>o(new Y({color:i,transparent:!0,opacity:a,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),S=pt.map((i,a)=>{const u=a===pt.length-1,r=new X,g=new B(v,x(u?Re:We,.95)),y=new B(b,x(u?10241055:Bt,1));y.position.z=.001,r.add(g,y);const A=K(i.t-.05),_=K(i.t+.05);return r.rotation.order="YXZ",r.rotation.set(-Math.PI/2,Math.atan2(_.x-A.x,_.z-A.z),0),r.position.set(i.p.x+G.x,.03,i.p.z+G.z),r.renderOrder=1,r.traverse(E=>{E.renderOrder=1}),r.visible=!1,t.add(r),{m:r,t:i.t,base:u?.36:.24}}),d=new jt;return{marks:pt.map(i=>({t:i.t,pos:ut(i.p,new M)})),ballWorld:new M,setResolution(i,a){d.set(i,a);for(const u of m)u.full.material.resolution.copy(d),u.flown.material.resolution.copy(d)},update(i){const a=this.ballWorld;ut(K(i,h),a),e.position.copy(a),e.rotation.set(i*9,i*4,0),l.position.set(a.x,.03,a.z),l.scale.setScalar(W*(5+a.y*1.2)),l.material.opacity=Math.max(.15,1-a.y/5),e.visible=i>-.05,l.visible=e.visible;let u=m.findIndex(r=>i<r.b);u<0&&(u=m.length-1),m.forEach((r,g)=>{const y=Math.max(0,Math.min(r.n,Math.floor((i-r.a)/Ot)));r.full.visible=g===u||g===u+1,r.flown.visible=(g===u||g===u-1)&&y>0,r.flown.geometry.instanceCount=g===u?y:r.n,r.flown.material.opacity=g===u?1:.3});for(const r of S){const g=(i-r.t)/.5;if(r.m.visible=g>0,g>0){const y=r.base*Ge(Math.min(1,g));r.m.scale.set(y*.55,y,1)}}},dispose(){t.removeFromParent(),n.forEach(i=>{var a;return(a=i.dispose)==null?void 0:a.call(i)})}}}const P=(s,t=0,n=1)=>Math.min(n,Math.max(t,s)),R=s=>s*s*(3-2*s),kt=.16,qe=120,It=.55,je=6,$e=.72,Ve=90,ht=160,Ze=4;function Rt(s,t,n,o){const e=`${t.toFixed(3)}|${n.toFixed(1)}`;s._k!==e&&(s._k=e,s.style.opacity=t,s.style.transform=`translate3d(0, ${n}px, 0)`,o&&(s.style.visibility=t<.01?"hidden":"visible"))}function Ye(s,t){const n=[...s.querySelectorAll("[data-chapter]")].map(l=>({el:l,items:[...l.querySelectorAll("[data-d]")].map(h=>{const m=h.classList.contains("rc__big");if(m){Jt(h,{mode:"chars"});const w=[...h.querySelectorAll(".tr-char")],v=w.map(b=>b.getBoundingClientRect().width);v.some(Boolean)&&w.forEach((b,x)=>{b.style.width=`${v[x]}px`})}return{el:h,d:+h.dataset.d,depth:+h.dataset.depth||0,link:!!h.querySelector("a"),chars:m?[...h.querySelectorAll(".tr-char")]:null,pool:m?[...h.textContent.replace(/\s+/g,"")]:null}}),counts:[...l.querySelectorAll("[data-count]")].map(h=>({el:h,to:+h.dataset.count})),words:[...l.querySelectorAll("[data-word]")]})),o=s.querySelector("[data-rally-intro]"),e=s.querySelector("[data-rally-rail]"),c=e?[...e.children]:[];c.forEach((l,h)=>l.addEventListener("click",()=>t(h))),e&&(e.hidden=!1);let f=-1,p=0;return{update(l){p=l,Rt(o,1-R(P(l/(J*.85))),-P(l/J)*60,!1);let h=-1;n.forEach((m,w)=>{const[v,b]=F[w].p,x=(l-v)/(b-v),S=w===n.length-1,d=R(P(x/kt))*(S?1:R(P((1-x)/kt)));x>=0&&x<1&&(h=w);for(const i of m.items){const a=R(P((d-i.d*.14)/(1-i.d*.14)));if(i.w=a,Rt(i.el,i.chars?a>.001?1:0:a,(.5-P(x,-.2,1.2))*i.depth*qe+(1-a)*28,i.link),i.chars){const u=i.chars.length;i.chars.forEach((r,g)=>{const y=R(P((a-g/u*It)/(1-It))),A=y>0&&y<$e,_=performance.now();if(A&&_-(r._t||0)>=Ve){r._t=_;const C=i.pool;r.textContent=C[Math.random()*C.length|0],r._k=null}else!A&&r.textContent!==r.dataset.char&&(r.textContent=r.dataset.char);const E=y.toFixed(2);r._k!==E&&(r._k=E,r.style.opacity=y,r.style.filter=y>=1?"":`blur(${(je*(1-y)).toFixed(1)}px)`)})}}m.words.forEach((i,a)=>{const u=P(x)*m.words.length-a,r=R(P(u/.55)),g=R(P((u-.82)/.18)),y=(u>0&&u<1?1:0)*(1-g)*d;i._o=y;const A=`${r.toFixed(3)}|${y.toFixed(3)}`;i._k!==A&&(i._k=A,i.style.opacity=y,i.style.clipPath=`inset(-${ht}px ${((1-r)*100).toFixed(1)}% -${ht}px -${ht}px)`)});for(const i of m.counts){const a=Math.round(i.to*R(P((x-.12)/.5)));i.v!==a&&(i.v=a,i.el.textContent=a)}}),h!==f&&(f=h,c.forEach((m,w)=>m.classList.toggle("is-on",w===h)))},zones(l){l.length=0;const h=s.getBoundingClientRect(),m=(w,...v)=>{if(w<.01||l.length>=Ze)return;let b=1/0,x=1/0,S=-1/0,d=-1/0;for(const i of v){const a=i.getBoundingClientRect();a.width&&(b=Math.min(b,a.left),x=Math.min(x,a.top),S=Math.max(S,a.right),d=Math.max(d,a.bottom))}b<S&&l.push({x:(b+S)/2-h.left,y:(x+d)/2-h.top,w:S-b,h:d-x,a:w})};return m(Math.max(0,1-R(P(p/(J*.85)))),o.querySelector(".rally__title")),n.forEach(w=>{w.items.forEach(v=>{v.chars&&m(v.w||0,v.el)}),w.words.forEach(v=>m(v._o||0,v.querySelector("b"),v.querySelector(".rc__cap")))}),l},reset(){[o,...n.flatMap(l=>[...l.items.map(h=>h.el),...l.words])].forEach(l=>l.removeAttribute("style")),n.forEach(l=>l.items.forEach(h=>{var m;return(m=h.chars)==null?void 0:m.forEach(w=>{w.style.opacity="",w.style.filter="",w._k=null})})),n.forEach(l=>l.counts.forEach(h=>{h.el.textContent=h.to})),e&&(e.hidden=!0)}}}const[Wt,Ke]=F[2].p,st=s=>s*s*(3-2*s),Ft=s=>Math.min(1,Math.max(0,s)),D=3;function Xe(s){const t=new X;s.add(t);const n=[],o=(d,i)=>{const a=new Y({color:d,transparent:!0,opacity:i,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});return n.push(a),a},e=(d,i,a,u)=>{const r=new yt(d,i);u&&r.translate(d/2,0,0),n.push(r);const g=new B(r,a);return g.rotation.x=-Math.PI/2,g.renderOrder=1,g},c=new M,f={pos:new M,at:new M,fov:0},p=[0,1,2,3].map(d=>{const i=Yt(Wt+(d+.5)/4*(Ke-Wt)),a=K(i);c.set(a.x+G.x,a.y,a.z+G.z),Xt(i,c,f);const u=new M().subVectors(f.at,f.pos).setY(0).normalize(),r=new X;return r.position.copy(f.pos).addScaledVector(u,6.5).setY(.04),r.rotation.y=Math.atan2(u.x,u.z),r.visible=!1,t.add(r),r}),l=e(2*D,2*D,o(3875350,.4));p[0].add(l);const h=new Se(.34,.34,2.4,20);h.rotateX(Math.PI/2),n.push(h);const m=new B(h,o(9277590,1));m.material.transparent=!1,m.position.y=.34;const w=e(1,2.4,o(7023122,.38),!0);p[1].add(m,w);const v=new B(new be(.9,.08,.14),o(2760472,1));v.material.transparent=!1,n.push(v.geometry),v.position.y=.06,p[2].add(v);const b=Array.from({length:7},(d,i)=>{const a=e(2*D,.3,o(15913640,.3));return a.position.z=-1.2+i*.4,p[2].add(a),a}),x=e(2*D,.07,o(16777215,1),!0);x.position.x=-D,x.scale.x=.001;const S=new B(new $t(.22,16),o(16777215,.5));return S.rotation.x=-Math.PI/2,n.push(S.geometry),p[3].add(x,S),{update(d){const i=d*4;p.forEach((_,E)=>{_.visible=i>=E&&i<4.2});const a=_=>Ft(i-_),u=a(0);l.scale.setScalar(.3+.7*st(u)),l.material.opacity=.4*st(Ft(u*2));const r=st(a(1)),g=-D+2*D*r;m.position.x=g,m.rotation.z=-g/.34,w.position.x=-D,w.scale.x=Math.max(.001,g+D);const y=a(2);v.position.x=Math.sin(y*Math.PI*3.5)*(D-.5),v.position.z=-1.2+y*2.4,b.forEach((_,E)=>{_.visible=y>E/7});const A=st(a(3));x.scale.x=Math.max(.001,A),S.position.set(-D+2*D*A,.02,0),S.visible=A>0&&A<1},dispose(){t.removeFromParent(),n.forEach(d=>{var i;return(i=d.dispose)==null?void 0:i.call(d)})}}}const Je=.8;async function nn({section:s}){const t=s.querySelector("[data-rally-stage]"),n=s.querySelector("[data-rally-canvas]"),o=s.querySelector("[data-rally-tags]"),c=Ye(t,E=>{const C=s.offsetHeight-innerHeight,L=s.getBoundingClientRect().top+scrollY+C*(F[E].p[0]+.01),Q=window.__lenis;Q?Q.scrollTo(L,{duration:2.4}):scrollTo({top:L,behavior:"smooth"})});c.update(0);let f;try{f=await Me(n)}catch(E){throw c.reset(),E}const p=He(f.scene),l=Xe(f.scene),h=p.marks.map((E,C)=>{const L=document.createElement("span");return L.className="rally__tag",L.textContent="In",o.append(L),{el:L,...E,last:C===p.marks.length-1}}),m=[];let w=1,v=1;const b=()=>{[w,v]=f.resize(),p.setResolution(w,v),x=!0};let x=!0,S=0,d=0,i=!0;const a={pos:new M,at:new M,fov:40},u=new M;function r(E){const C=Yt(E);p.update(C),Xt(C,p.ballWorld,a);const[L,Q]=F[2].p,V=(E-L)/(Q-L);l.update(Math.min(1,Math.max(0,V))),V>0&&V<1&&(a.pos.x+=Math.sin(V*Math.PI*4)*.9*Math.sin(V*Math.PI)),f.camera.position.copy(a.pos),f.camera.lookAt(a.at),f.camera.fov!==a.fov&&(f.camera.fov=a.fov,f.camera.updateProjectionMatrix()),f.camera.updateMatrixWorld(),c.update(E),f.setZones(c.zones(m),w,v),f.render();for(const Z of h){const bt=C-Z.t,_t=bt>=.05&&(Z.last||bt<Je);Z.el.classList.toggle("is-on",_t),_t&&(u.copy(Z.pos).project(f.camera),Z.el.style.transform=`translate3d(${(u.x+1)/2*w}px, ${(1-u.y)/2*v}px, 0)`)}}const g=(E,C)=>{if(!i)return;const L=S-d;Math.abs(L)>1e-4?(d+=L*(1-Math.exp(-6*Math.min(C,100)/1e3)),x=!0):d!==S&&(d=S,x=!0),x&&(x=!1,r(d))};b(),r(0),s.classList.add("is-live"),Et.ticker.add(g);const y=Qt.create({trigger:s,start:"top top",end:"bottom bottom",onUpdate:E=>{S=E.progress}}),A=new IntersectionObserver(([E])=>{i=E.isIntersecting,x=!0,document.documentElement.classList.toggle("in-rally",i)},{rootMargin:"10% 0px"});A.observe(s),S=d=y.progress,x=!0,addEventListener("resize",b);const _=()=>{Et.ticker.remove(g),removeEventListener("resize",b),A.disconnect(),document.documentElement.classList.remove("in-rally"),y.kill(),p.dispose(),l.dispose(),f.dispose()};return addEventListener("pagehide",_,{once:!0}),{dispose:_}}export{nn as startRally};
