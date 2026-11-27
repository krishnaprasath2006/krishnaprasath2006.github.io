import{A as e,B as t,E as n,F as r,I as i,O as a,P as o,d as s,g as c,h as l,j as u,k as d,l as f,n as p,t as m}from"./index-C88mE056.js";import h from"./snapshot-BGHHIjq0.js";import{B as g,F as _,I as v,L as y,O as b,R as x,T as S,a as ee,b as C,c as w,d as T,f as E,g as D,h as O,j as te,k as ne,l as re,m as k,n as ie,o as ae,p as oe,r as A,s as j,t as M,u as se,v as ce,w as le,y as ue,z as N}from"./GL-CkikeC7P.js";import{t as P}from"./extends-CvVTau-c.js";import{t as de}from"./OrbitControls-COo_Uywp.js";var fe=parseInt(`186`.replace(/\D+/g,``)),pe=fe>=125?`uv1`:`uv2`,me=new j,F=new x,I=class extends oe{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new E([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new E([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new k(t,6,1);return this.setAttribute(`instanceStart`,new O(n,3,0)),this.setAttribute(`instanceEnd`,new O(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new k(n,t*2,1);return this.setAttribute(`instanceColorStart`,new O(r,t,0)),this.setAttribute(`instanceColorEnd`,new O(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new g(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new j);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),me.setFromBufferAttribute(t),this.boundingBox.union(me))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new te),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)F.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(F)),F.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(F));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},he=class extends I{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},L=class extends ne{constructor(e){super({type:`LineMaterial`,uniforms:v.clone(v.merge([ae.common,ae.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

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

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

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

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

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

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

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
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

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

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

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

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${fe>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},R=new N,ge=new x,_e=new x,z=new N,B=new N,V=new N,H=new x,U=new ue,W=new D,ve=new x,G=new j,K=new te,q=new N,J,Y;function ye(e,t,n){return q.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),q.multiplyScalar(1/q.w),q.x=Y/n.width,q.y=Y/n.height,q.applyMatrix4(e.projectionMatrixInverse),q.multiplyScalar(1/q.w),Math.abs(Math.max(q.x,q.y))}function be(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){W.start.fromBufferAttribute(i,r),W.end.fromBufferAttribute(a,r),W.applyMatrix4(n);let o=new x,s=new x;J.distanceSqToSegment(W.start,W.end,s,o),s.distanceTo(o)<Y*.5&&t.push({point:s,pointOnLine:o,distance:J.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[pe]:null})}}function xe(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;J.at(1,V),V.w=1,V.applyMatrix4(t.matrixWorldInverse),V.applyMatrix4(r),V.multiplyScalar(1/V.w),V.x*=i.x/2,V.y*=i.y/2,V.z=0,H.copy(V),U.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(z.fromBufferAttribute(s,t),B.fromBufferAttribute(c,t),z.w=1,B.w=1,z.applyMatrix4(U),B.applyMatrix4(U),z.z>u&&B.z>u)continue;if(z.z>u){let e=z.z-B.z,t=(z.z-u)/e;z.lerp(B,t)}else if(B.z>u){let e=B.z-z.z,t=(B.z-u)/e;B.lerp(z,t)}z.applyMatrix4(r),B.applyMatrix4(r),z.multiplyScalar(1/z.w),B.multiplyScalar(1/B.w),z.x*=i.x/2,z.y*=i.y/2,B.x*=i.x/2,B.y*=i.y/2,W.start.copy(z),W.start.z=0,W.end.copy(B),W.end.z=0;let o=W.closestPointToPointParameter(H,!0);W.at(o,ve);let l=ce.lerp(z.z,B.z,o),d=l>=-1&&l<=1,f=H.distanceTo(ve)<Y*.5;if(d&&f){W.start.fromBufferAttribute(s,t),W.end.fromBufferAttribute(c,t),W.start.applyMatrix4(a),W.end.applyMatrix4(a);let r=new x,i=new x;J.distanceSqToSegment(W.start,W.end,i,r),n.push({point:i,pointOnLine:r,distance:J.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[pe]:null})}}}var Se=class extends C{constructor(e=new I,t=new L({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)ge.fromBufferAttribute(t,e),_e.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+ge.distanceTo(_e);let i=new k(r,2,1);return e.setAttribute(`instanceDistanceStart`,new O(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new O(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;J=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;Y=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),K.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?Y*.5:ye(r,Math.max(r.near,K.distanceToPoint(J.origin)),s.resolution),K.radius+=c,J.intersectsSphere(K)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),G.copy(o.boundingBox).applyMatrix4(a);let l;l=n?Y*.5:ye(r,Math.max(r.near,G.distanceToPoint(J.origin)),s.resolution),G.expandByScalar(l),J.intersectsBox(G)!==!1&&(n?be(this,t):xe(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(R),this.material.uniforms.resolution.value.set(R.z,R.w))}},Ce=class extends Se{constructor(e=new he,t=new L({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type=`Line2`}},X=t(i()),we=X.forwardRef(function({points:e,color:t=16777215,vertexColors:n,linewidth:r,lineWidth:i,segments:a,dashed:o,...s},c){var l;let u=ee(e=>e.size),d=X.useMemo(()=>a?new Se:new Ce,[a]),[f]=X.useState(()=>new L),p=(n==null||(l=n[0])==null?void 0:l.length)===4?4:3,m=X.useMemo(()=>{let r=a?new I:new he,i=e.map(e=>{let t=Array.isArray(e);return e instanceof x||e instanceof N?[e.x,e.y,e.z]:e instanceof y?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=16777215;let e=n.map(e=>e instanceof T?e.toArray():e);r.setColors(e.flat(),p)}return r},[e,a,n,p]);return X.useLayoutEffect(()=>{d.computeLineDistances()},[e,d]),X.useLayoutEffect(()=>{o?f.defines.USE_DASH=``:delete f.defines.USE_DASH,f.needsUpdate=!0},[o,f]),X.useEffect(()=>()=>{m.dispose(),f.dispose()},[m]),X.createElement(`primitive`,P({object:d,ref:c},s),X.createElement(`primitive`,{object:m,attach:`geometry`}),X.createElement(`primitive`,P({object:f,attach:`material`,color:t,vertexColors:!!n,resolution:[u.width,u.height],linewidth:r??i??1,dashed:o,transparent:p===4},s)))});function Te(e,t,n,r){var i=class extends ne{constructor(i){super({vertexShader:t,fragmentShader:n,...i});for(let t in e)this.uniforms[t]=new _(e[t]),Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(e){this.uniforms[t].value=e}});this.uniforms=v.clone(this.uniforms),r?.(this)}};return i.key=ce.generateUUID(),i}var Ee=Te({cellSize:.5,sectionSize:1,fadeDistance:100,fadeStrength:1,fadeFrom:1,cellThickness:.5,sectionThickness:1,cellColor:new T,sectionColor:new T,infiniteGrid:!1,followCamera:!1,worldCamProjPosition:new x,worldPlanePosition:new x},`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform vec3 worldPlanePosition;
    uniform float fadeDistance;
    uniform bool infiniteGrid;
    uniform bool followCamera;

    void main() {
      localPosition = position.xzy;
      if (infiniteGrid) localPosition *= 1.0 + fadeDistance;
      
      worldPosition = modelMatrix * vec4(localPosition, 1.0);
      if (followCamera) {
        worldPosition.xyz += (worldCamProjPosition - worldPlanePosition);
        localPosition = (inverse(modelMatrix) * worldPosition).xyz;
      }

      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform float cellSize;
    uniform float sectionSize;
    uniform vec3 cellColor;
    uniform vec3 sectionColor;
    uniform float fadeDistance;
    uniform float fadeStrength;
    uniform float fadeFrom;
    uniform float cellThickness;
    uniform float sectionThickness;

    float getGrid(float size, float thickness) {
      vec2 r = localPosition.xz / size;
      vec2 grid = abs(fract(r - 0.5) - 0.5) / fwidth(r);
      float line = min(grid.x, grid.y) + 1.0 - thickness;
      return 1.0 - min(line, 1.0);
    }

    void main() {
      float g1 = getGrid(cellSize, cellThickness);
      float g2 = getGrid(sectionSize, sectionThickness);

      vec3 from = worldCamProjPosition*vec3(fadeFrom);
      float dist = distance(from, worldPosition.xyz);
      float d = 1.0 - min(dist / fadeDistance, 1.0);
      vec3 color = mix(cellColor, sectionColor, min(1.0, sectionThickness * g2));

      gl_FragColor = vec4(color, (g1 + g2) * pow(d, fadeStrength));
      gl_FragColor.a = mix(0.75 * gl_FragColor.a, gl_FragColor.a, g2);
      if (gl_FragColor.a <= 0.0) discard;

      #include <tonemapping_fragment>
      #include <${parseInt(`186`.replace(/\D+/g,``))>=154?`colorspace_fragment`:`encodings_fragment`}>
    }
  `),De=X.forwardRef(({args:e,cellColor:t=`#000000`,sectionColor:n=`#2080ff`,cellSize:r=.5,sectionSize:i=1,followCamera:a=!1,infiniteGrid:o=!1,fadeDistance:s=100,fadeStrength:c=1,fadeFrom:l=1,cellThickness:u=.5,sectionThickness:d=1,side:f=1,...p},m)=>{ie({GridMaterial:Ee});let h=X.useRef(null);X.useImperativeHandle(m,()=>h.current,[]);let g=new le,_=new x(0,1,0),v=new x(0,0,0);A(e=>{g.setFromNormalAndCoplanarPoint(_,v).applyMatrix4(h.current.matrixWorld);let t=h.current.material,n=t.uniforms.worldCamProjPosition,r=t.uniforms.worldPlanePosition;g.projectPoint(e.camera.position,n.value),r.value.set(0,0,0).applyMatrix4(h.current.matrixWorld)});let y={cellSize:r,sectionSize:i,cellColor:t,sectionColor:n,cellThickness:u,sectionThickness:d},b={fadeDistance:s,fadeStrength:c,fadeFrom:l,infiniteGrid:o,followCamera:a};return X.createElement(`mesh`,P({ref:h,frustumCulled:!1},p),X.createElement(`gridMaterial`,P({transparent:!0,"extensions-derivatives":!0,side:f},y,b)),X.createElement(`planeGeometry`,{args:e}))}),Z=c(),Oe=[`person`,`door`,`stairs ahead`,`car`,`sign: exit`,`chair`,`dog`],ke=[`"mind the step"`,`"person ahead, 2 m"`,`"door on your left"`,`"exit sign, straight on"`,`"car approaching"`],Ae=()=>({k:Oe[Math.random()*Oe.length|0],x:a(-.9,.9),z:a(.5,1),c:a(.82,.98)});function je(){let e=(0,X.useRef)(),t=(0,X.useRef)({x:0,y:0,sx:0,sy:0}),n=u(e),r=(0,X.useRef)(Array.from({length:6},(e,t)=>({...Ae(),z:.25+t*.13}))),i=d((e,n,i,a,o)=>{let s=t.current;s.sx+=(s.x-s.sx)*.08,s.sy+=(s.y-s.sy)*.08;let c=n/2-s.sx*n*.18,l=i*.46+s.sy*24;e.fillStyle=`#02070a`,e.fillRect(0,0,n,i);let u=e.createLinearGradient(0,0,0,l);u.addColorStop(0,`#04141a`),u.addColorStop(1,`#0b2a33`),e.fillStyle=u,e.fillRect(0,0,n,l),e.fillStyle=`#05100f`,e.fillRect(0,l,n,i-l),e.fillStyle=`#071d24`;for(let t of[-1,1]){e.beginPath(),e.moveTo(c+t*n*.06,l-i*.06),e.lineTo(c+t*n*.7,l-i*.55),e.lineTo(c+t*n*.7,i),e.lineTo(c+t*n*.06,l+i*.02),e.fill(),e.fillStyle=`rgba(94,242,255,.35)`;for(let r=0;r<14;r++){let o=(r/14+a*.04)%1,s=c+t*(n*.08+o*o*n*.6),u=l-i*.04-o*o*i*.28;e.fillRect(s,u,3+o*16,2+o*10)}e.fillStyle=`#071d24`}e.strokeStyle=`rgba(94,242,255,.18)`,e.lineWidth=1;for(let t=-3;t<=3;t++)e.beginPath(),e.moveTo(c,l),e.lineTo(c+t*n*.4,i),e.stroke();for(let t=0;t<9;t++){let r=(t/9+a*.12)%1,o=l+(i-l)*r*r;e.beginPath(),e.moveTo(c-r*n*.6,o),e.lineTo(c+r*n*.6,o),e.stroke()}for(let t of r.current){t.z-=o*.05,t.z<.06&&Object.assign(t,Ae(),{z:1});let r=1-t.z,a=18+r*r*i*.55,s=c+t.x*n*.5*(.12+r*.9),u=l+r*r*i*.2,d=r>.7;e.strokeStyle=d?`#ff8a3d`:`#5ef2ff`,e.lineWidth=1.5;let f=a*.8,p=a*1.1,m=Math.min(14,f/3);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let r=s+t*f/2,i=u+n*p/2;e.beginPath(),e.moveTo(r,i-n*m),e.lineTo(r,i),e.lineTo(r-t*m,i),e.stroke()}e.font=`11px "Share Tech Mono", monospace`,e.fillStyle=d?`#ff8a3d`:`#5ef2ff`,e.fillText(`${t.k} ${t.c.toFixed(2)}`,s-f/2,u-p/2-5)}e.strokeStyle=`rgba(94,242,255,.9)`,e.fillStyle=`rgba(94,242,255,.9)`,e.lineWidth=1,e.beginPath(),e.arc(n/2,i/2,14,0,6.283),e.moveTo(n/2-22,i/2),e.lineTo(n/2-8,i/2),e.moveTo(n/2+8,i/2),e.lineTo(n/2+22,i/2),e.stroke();let d=Math.round(((42+s.sx*90)%360+360)%360);e.font=`11px "Share Tech Mono", monospace`,e.textAlign=`center`;for(let t=-6;t<=6;t++){let r=n/2+t*26-d%5*5.2;e.fillRect(r,24,1,t%2?5:9)}e.fillText(`N ${String(d).padStart(3,`0`)}°`,n/2,20),e.textAlign=`left`,e.fillText(`SHOP NOVA · demo scene`,18,i-18),e.textAlign=`right`,e.fillText(`bat 78%  ▮▮▮▯`,n-18,i-18);let f=ke[Math.floor(a/3.2)%ke.length];e.textAlign=`center`,e.font=`13px "Share Tech Mono", monospace`;let p=e.measureText(f).width+24;e.fillStyle=`rgba(0,0,0,.6)`,e.fillRect(n/2-p/2,i-58,p,24),e.fillStyle=`#e7fdff`,e.fillText(f,n/2,i-41),e.fillStyle=`rgba(94,242,255,.08)`,e.fillRect(a*140%(n+60)-30,0,2,i)},n);return(0,Z.jsxs)(`div`,{className:`vis shopnova-vis`,ref:e,onPointerMove:e=>{let n=e.currentTarget.getBoundingClientRect();t.current.x=(e.clientX-n.left)/n.width*2-1,t.current.y=(e.clientY-n.top)/n.height*2-1},children:[(0,Z.jsx)(`canvas`,{ref:i}),(0,Z.jsx)(`i`,{className:`lens`,"aria-hidden":!0}),(0,Z.jsx)(`small`,{className:`vis-cap`,children:`↖ move your cursor. you're turning your head.`})]})}var Q=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Me(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Q(n,r),l=Q(n+1,r),u=Q(n,r+1),d=Q(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function Ne(e,t,n=5){let r=.5,i=1,a=0;for(let o=0;o<n;o++)a+=r*Me(e*i,t*i),i*=2,r*=.5;return a}function Pe(){let e=(0,X.useRef)(),t=(0,X.useRef)(),{geo:n,base:r}=(0,X.useMemo)(()=>{let e=typeof window<`u`&&window.innerWidth<820?2400:6500,t=new Float32Array(e*3),n=new Float32Array(e*3),r=new Float32Array(e*3),i=new x,a=new T;for(let o=0;o<e;o++){let e=o%2?1:-1;i.randomDirection();let s=1+(Ne(i.x*3+7,i.y*3+i.z*3)-.5)*.55,c=e*(.1+Math.abs(i.x))*.95*s+e*.18,l=i.y*.85*s,u=i.z*1.3*s;t.set([c,l,u],o*3),r.set([c,l,u],o*3),a.setHSL(.03+Math.random()*.04,.9,.45+Math.random()*.15),n.set([a.r,a.g,a.b],o*3)}let o=new re;return o.setAttribute(`position`,new w(t,3)),o.setAttribute(`color`,new w(n,3)),{geo:o,base:r}},[]),i=(0,X.useMemo)(()=>n.attributes.color.array.slice(),[n]),a=(0,X.useRef)(0);return A(t=>{let o=t.clock.elapsedTime;e.current.rotation.y=o*.2+t.pointer.x*.6,e.current.rotation.x=-t.pointer.y*.3;let s=new x(Math.sin(o*1.3)*1.2,Math.sin(o*.9)*.7,Math.cos(o*1.1)*1.3);if(window.innerWidth<820&&++a.current%3)return;let c=n.attributes.color.array;for(let e=0;e<c.length;e+=3){let t=(r[e]-s.x)**2+(r[e+1]-s.y)**2+(r[e+2]-s.z)**2,n=Math.exp(-t*2.4)*1.6;c[e]=Math.min(1,i[e]+n),c[e+1]=Math.min(1,i[e+1]+n*.85),c[e+2]=Math.min(1,i[e+2]+n*.6)}n.attributes.color.needsUpdate=!0}),(0,Z.jsx)(`group`,{ref:e,children:(0,Z.jsx)(`points`,{ref:t,geometry:n,children:(0,Z.jsx)(`pointsMaterial`,{size:.03,vertexColors:!0,sizeAttenuation:!0,transparent:!0,opacity:.95})})})}var Fe=[[`LEFT`,`←`],[`FORWARD`,`↑`],[`RIGHT`,`→`],[`STOP`,`■`]];function Ie({active:e,onIntent:t}){let n=(0,X.useRef)({spike:0,next:2.5,idx:0}),r=d((e,r,i,a,o)=>{let s=n.current;e.clearRect(0,0,r,i),s.spike=Math.max(0,s.spike-o*1.2),a>s.next&&(s.spike=1,s.next=a+3+Math.random()*2,s.idx=(s.idx+1)%Fe.length,t(s.idx));for(let t=0;t<8;t++){let n=(t+.5)/8*i;e.strokeStyle=`rgba(255,122,89,${.45+t%3*.18})`,e.lineWidth=1.3,e.beginPath();for(let i=0;i<r;i+=3){let o=i/r,c=a*2.2-o*7,l=n+(3+Math.sin(c*(1+t*.2)+t)*3+Math.sin(c*7.3+t*2)*1.5+(Math.random()-.5)*1.5+s.spike*Math.exp(-((o-.82)**2)*50)*14*Math.sin(c*18))*.9;i?e.lineTo(i,l):e.moveTo(i,l)}e.stroke()}e.fillStyle=`rgba(255,122,89,.4)`,e.fillRect(r*.82,0,1,i)},e);return(0,Z.jsx)(`canvas`,{ref:r,className:`eeg`})}function Le(){let e=(0,X.useRef)(),t=u(e),[n,r]=(0,X.useState)(0);return(0,Z.jsxs)(`div`,{className:`vis neuro-vis`,ref:e,children:[(0,Z.jsx)(M,{className:`neuro-gl`,camera:{position:[0,0,4.4],fov:42},gl:{alpha:!0},children:(0,Z.jsx)(Pe,{})}),(0,Z.jsxs)(`div`,{className:`neuro-bottom`,children:[(0,Z.jsx)(Ie,{active:t,onIntent:r}),(0,Z.jsxs)(`div`,{className:`intent`,children:[(0,Z.jsx)(`small`,{children:`decoded intent (demo)`}),(0,Z.jsxs)(`b`,{children:[Fe[n][1],` `,Fe[n][0]]}),(0,Z.jsx)(`small`,{children:`→ motor controller`})]})]})]})}var Re=(e,t)=>Math.max(0,Ne(e*.06+11,t*.06+4)-.36)*13,ze=[{name:`crux`,color:`#ff7a1a`,phase:0},{name:`oberon`,color:`#ffd23f`,phase:2.094},{name:`capella`,color:`#7dffb2`,phase:4.188}];function Be(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=64;let r=n.getContext(`2d`);r.fillStyle=`#0f140e`,r.fillRect(0,8,256,48),r.strokeStyle=t,r.lineWidth=3,r.strokeRect(2,10,252,44),r.fillStyle=t,r.font=`800 30px "Barlow Condensed", sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e.toUpperCase().split(``).join(` `),128,33);let i=new se(n);return i.colorSpace=b,i}function Ve(){let e=(0,X.useMemo)(()=>{let e=new S(80,80,100,100);e.rotateX(-Math.PI/2);let t=e.attributes.position,n=[],r=new T(`#1c2a1b`),i=new T(`#d8cfae`);for(let e=0;e<t.count;e++){let a=Re(t.getX(e),t.getZ(e));t.setY(e,a);let o=r.clone().lerp(i,Math.min(1,a/6));n.push(o.r,o.g,o.b)}return e.setAttribute(`color`,new E(n,3)),e.computeVertexNormals(),e},[]);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`mesh`,{geometry:e,children:(0,Z.jsx)(`meshStandardMaterial`,{vertexColors:!0,flatShading:!0,roughness:1})}),(0,Z.jsx)(`mesh`,{geometry:e,position:[0,.03,0],children:(0,Z.jsx)(`meshBasicMaterial`,{color:`#f2ecdf`,wireframe:!0,transparent:!0,opacity:.07})})]})}function He({d:e,i:t,trails:n}){let r=(0,X.useRef)(),i=(0,X.useRef)([]),a=(0,X.useRef)([]),o=(0,X.useMemo)(()=>Be(e.name,e.color),[e]);return A(o=>{let s=o.clock.elapsedTime*.4+e.phase,c=11+Math.sin(o.clock.elapsedTime*.4)*2.5,l=Math.cos(s)*c,u=Math.sin(s)*c*.75,d=7+Re(l,u)*.5+Math.sin(s*2+t)*.5;r.current.position.set(l,d,u),r.current.rotation.set(Math.sin(s*2)*.12,-s+Math.PI,Math.cos(s*2)*.12),i.current.forEach(e=>e&&(e.rotation.y+=1.4)),a.current.push(new x(l,d,u)),a.current.length>90&&a.current.shift(),n.current[t]=a.current}),(0,Z.jsxs)(`group`,{ref:r,scale:1.7,children:[(0,Z.jsxs)(`mesh`,{children:[(0,Z.jsx)(`boxGeometry`,{args:[.9,.18,.9]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#181a16`,roughness:.4})]}),(0,Z.jsxs)(`mesh`,{position:[0,.14,0],children:[(0,Z.jsx)(`boxGeometry`,{args:[.4,.14,.4]}),(0,Z.jsx)(`meshStandardMaterial`,{color:e.color,emissive:e.color,emissiveIntensity:.9})]}),[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].map(([e,t],n)=>(0,Z.jsxs)(`mesh`,{position:[e,.1,t],ref:e=>i.current[n]=e,children:[(0,Z.jsx)(`boxGeometry`,{args:[.9,.02,.1]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#bbb`})]},n)),(0,Z.jsx)(`pointLight`,{color:e.color,intensity:14,distance:8}),(0,Z.jsx)(`sprite`,{position:[0,1.3,0],scale:[2.6,.65,1],children:(0,Z.jsx)(`spriteMaterial`,{map:o,transparent:!0,depthTest:!1})})]})}function Ue({trails:e}){let t=(0,X.useRef)([]);return A(()=>{e.current.forEach((e,n)=>{let r=t.current[n];r&&e.length>2&&r.geometry.setPositions(e.flatMap(e=>[e.x,e.y,e.z]))})}),ze.map((e,n)=>(0,Z.jsx)(we,{ref:e=>t.current[n]=e,points:[[0,0,0],[0,.01,0]],color:e.color,lineWidth:1.6,transparent:!0,opacity:.75},e.name))}function We(){let e=(0,X.useRef)([]);return(0,Z.jsxs)(`div`,{className:`vis arc-vis`,children:[(0,Z.jsxs)(M,{camera:{position:[0,24,30],fov:42},children:[(0,Z.jsx)(`color`,{attach:`background`,args:[`#0f140e`]}),(0,Z.jsx)(`fog`,{attach:`fog`,args:[`#0f140e`,34,75]}),(0,Z.jsx)(`hemisphereLight`,{args:[`#fff6dc`,`#1a2518`,1.1]}),(0,Z.jsx)(`directionalLight`,{position:[10,18,6],intensity:2}),(0,Z.jsx)(Ve,{}),ze.map((t,n)=>(0,Z.jsx)(He,{d:t,i:n,trails:e},t.name)),(0,Z.jsx)(Ue,{trails:e})]}),(0,Z.jsx)(`small`,{className:`vis-cap`,children:`3 aircraft · 1 plan · formation: triangle`})]})}var Ge=[[`inbox-zero`,`reads your email so you don't have to`,`4.8`],[`pr-reviewer`,`leaves comments you'll pretend you thought of`,`4.7`],[`sql-whisperer`,`turns "uhh the users table?" into a query`,`4.9`],[`resume-roaster`,`brutal. accurate. free.`,`4.6`],[`bug-hunter`,`finds the semicolon. every time.`,`4.5`],[`meeting-ghost`,`attends for you, takes notes, says "great point"`,`4.4`]],Ke=()=>`agm_live_`+Array.from({length:24},()=>`abcdefghijklmnopqrstuvwxyz0123456789`[Math.random()*36|0]).join(``);function qe(){let[e,t]=(0,X.useState)(null),[n,i]=(0,X.useState)(``),[a,o]=(0,X.useState)(!1),[s,c]=(0,X.useState)(``),l=(0,X.useRef)(),u=e=>{t(e),o(!1),i(``);let n=Ke(),a={n:0};r.to(a,{n:n.length,duration:.9,ease:`none`,onUpdate:()=>i(n.slice(0,Math.floor(a.n)))}),requestAnimationFrame(()=>r.fromTo(l.current,{y:30,opacity:0,rotate:1.5},{y:0,opacity:1,rotate:0,duration:.45,ease:`back.out(1.7)`}))},d=Ge.filter(e=>e[0].includes(s.toLowerCase()));return(0,Z.jsxs)(`div`,{className:`vis market-vis`,children:[(0,Z.jsxs)(`div`,{className:`store`,children:[(0,Z.jsxs)(`div`,{className:`store-top`,children:[(0,Z.jsx)(`b`,{children:`agent store`}),(0,Z.jsx)(`input`,{placeholder:`search agents...`,value:s,onChange:e=>c(e.target.value),"aria-label":`search agents`})]}),(0,Z.jsxs)(`div`,{className:`store-grid`,children:[d.map((t,n)=>(0,Z.jsxs)(`div`,{className:`agent`+(e?.[0]===t[0]?` picked`:``),style:{"--tilt":(n%3-1)*.6+`deg`},children:[(0,Z.jsx)(`div`,{className:`agent-ico`,children:t[0][0]}),(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`h4`,{children:t[0]}),(0,Z.jsx)(`p`,{children:t[1]}),(0,Z.jsxs)(`small`,{children:[`★ `,t[2]]})]}),(0,Z.jsx)(`button`,{onClick:()=>u(t),children:`get`})]},t[0])),!d.length&&(0,Z.jsxs)(`p`,{className:`empty`,children:[`no agent called "`,s,`". build it. (that's literally the point.)`]})]})]}),e&&(0,Z.jsxs)(`div`,{className:`keypanel`,ref:l,children:[(0,Z.jsxs)(`small`,{children:[`installed: `,e[0]]}),(0,Z.jsxs)(`code`,{children:[n,(0,Z.jsx)(`i`,{className:`caret`})]}),(0,Z.jsx)(`button`,{onClick:()=>{navigator.clipboard?.writeText(n),o(!0)},children:a?`copied`:`copy key`}),(0,Z.jsx)(`small`,{children:`demo key. it opens nothing. the real flow does.`})]})]})}var Je=[{who:`a founder`,role:`ceo, stealth`,text:`i got rejected 47 times. then i got a coffee. here are 9 lessons about leadership. (thread) #grindset #humbled`},{who:`a recruiter`,role:`talent partner`,text:`thrilled to announce that i am humbled to be excited about this opportunity. agree? #blessed`},{who:`a dev`,role:`senior engineer`,text:`i deleted prod today. here is what it taught me about resilience. #buildinpublic`},{who:`krishna`,role:`builds the thing that writes these`,text:`this entire feed was written by a script i wrote at 3am. it has never once felt humbled.`}];function Ye({p:t,go:n,onDone:r}){let[i,a]=(0,X.useState)(0),[o,s]=(0,X.useState)(0),c=(0,X.useRef)(0),l=(0,X.useRef)(!1);return e((e,n)=>{c.current+=n*55;let u=Math.floor(c.current);u&&(c.current-=u,i<t.text.length?a(e=>Math.min(t.text.length,e+u)):o<9+t.text.length%40?s(e=>e+1+(e>8?2:0)):l.current||(l.current=!0,r()))},n),(0,Z.jsxs)(`article`,{className:`post`,children:[(0,Z.jsxs)(`header`,{children:[(0,Z.jsx)(`i`,{children:t.who[0]}),(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`b`,{children:t.who}),(0,Z.jsx)(`small`,{children:t.role})]})]}),(0,Z.jsxs)(`p`,{children:[t.text.slice(0,i),i<t.text.length&&(0,Z.jsx)(`span`,{className:`caret`})]}),(0,Z.jsxs)(`footer`,{children:[(0,Z.jsxs)(`span`,{children:[`▲ `,o]}),(0,Z.jsxs)(`span`,{children:[Math.floor(o/4),` comments`]}),(0,Z.jsxs)(`span`,{children:[Math.floor(o/9),` reposts`]})]})]})}function Xe(){let e=(0,X.useRef)(),t=u(e),[n,r]=(0,X.useState)(1);return(0,X.useEffect)(()=>{if(!t)return;let n=e.current.querySelector(`.feed`);n.scrollTop=n.scrollHeight},[n,t]),(0,Z.jsxs)(`div`,{className:`vis linked-vis`,ref:e,children:[(0,Z.jsxs)(`div`,{className:`li-top`,children:[(0,Z.jsxs)(`b`,{children:[`misttea`,(0,Z.jsx)(`span`,{children:`cafe`})]}),(0,Z.jsx)(`a`,{href:`https://krishnaprasath2006.github.io/projects/misttea-cafe`,target:`_blank`,rel:`noreferrer`,children:`open the case study ↗`})]}),(0,Z.jsx)(`div`,{className:`feed`,"data-lenis-prevent":!0,children:Je.slice(0,n).map((e,i)=>(0,Z.jsx)(Ye,{p:e,go:t&&i===n-1,onDone:()=>setTimeout(()=>r(e=>Math.min(Je.length,e+1)),600)},i))}),(0,Z.jsxs)(`small`,{className:`vis-cap`,children:[`posts: `,n,`/`,Je.length,` · typing speed: suspiciously human`]})]})}var $=[{id:`boiler-01`,pos:[-3,.6,-1.5]},{id:`pump-02`,pos:[.5,.5,-2.4]},{id:`turbine-03`,pos:[3.2,.9,-.6]},{id:`gate-04`,pos:[-2.2,.5,2.2]},{id:`belt-05`,pos:[1.8,.4,2.4]}];function Ze({sel:e,setSel:t,sim:n}){let r=(0,X.useRef)([]);return A(()=>{$.forEach((t,i)=>{let a=r.current[i];if(!a)return;let o=n.current[i].temp>82;a.material.color.set(o?`#ff4d4d`:`#4ade80`),a.material.emissive.set(o?`#ff2020`:`#14803a`),a.scale.setScalar(e===i?1.35:1)})}),(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`ambientLight`,{intensity:.7}),(0,Z.jsx)(`directionalLight`,{position:[5,8,4],intensity:2}),(0,Z.jsx)(De,{args:[14,14],cellColor:`#3a3a3a`,sectionColor:`#5a5a5a`,fadeDistance:22,infiniteGrid:!0}),(0,Z.jsxs)(`mesh`,{position:[0,.25,0],children:[(0,Z.jsx)(`boxGeometry`,{args:[7.4,.5,6]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#2a2d31`})]}),[[-3,.5,-1.5,1.2],[3.2,.75,-.6,1.5],[.5,.4,-2.4,.9]].map(([e,t,n,r],i)=>(0,Z.jsxs)(`mesh`,{position:[e,t+.5,n],children:[(0,Z.jsx)(`boxGeometry`,{args:[r,r,r]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#44484e`})]},i)),$.map((e,n)=>(0,Z.jsxs)(`mesh`,{ref:e=>r.current[n]=e,position:[e.pos[0],e.pos[1]+1.4,e.pos[2]],onClick:e=>{e.stopPropagation(),t(n)},onPointerOver:()=>document.body.style.cursor=`pointer`,onPointerOut:()=>document.body.style.cursor=``,children:[(0,Z.jsx)(`sphereGeometry`,{args:[.22,20,20]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#4ade80`,emissive:`#14803a`,emissiveIntensity:1})]},e.id)),(0,Z.jsxs)(`group`,{position:[$[e].pos[0],$[e].pos[1]+1.4,$[e].pos[2]],children:[(0,Z.jsxs)(`mesh`,{position:[.6,0,0],rotation:[0,0,-Math.PI/2],children:[(0,Z.jsx)(`coneGeometry`,{args:[.07,.3,8]}),(0,Z.jsx)(`meshBasicMaterial`,{color:`#ff4d4d`})]}),(0,Z.jsxs)(`mesh`,{position:[.3,0,0],rotation:[0,0,Math.PI/2],children:[(0,Z.jsx)(`cylinderGeometry`,{args:[.015,.015,.6]}),(0,Z.jsx)(`meshBasicMaterial`,{color:`#ff4d4d`})]}),(0,Z.jsxs)(`mesh`,{position:[0,.6,0],children:[(0,Z.jsx)(`coneGeometry`,{args:[.07,.3,8]}),(0,Z.jsx)(`meshBasicMaterial`,{color:`#4ade80`})]}),(0,Z.jsxs)(`mesh`,{position:[0,.3,0],children:[(0,Z.jsx)(`cylinderGeometry`,{args:[.015,.015,.6]}),(0,Z.jsx)(`meshBasicMaterial`,{color:`#4ade80`})]}),(0,Z.jsxs)(`mesh`,{position:[0,0,.6],rotation:[Math.PI/2,0,0],children:[(0,Z.jsx)(`coneGeometry`,{args:[.07,.3,8]}),(0,Z.jsx)(`meshBasicMaterial`,{color:`#4a90ff`})]}),(0,Z.jsxs)(`mesh`,{position:[0,0,.3],rotation:[Math.PI/2,0,0],children:[(0,Z.jsx)(`cylinderGeometry`,{args:[.015,.015,.6]}),(0,Z.jsx)(`meshBasicMaterial`,{color:`#4a90ff`})]})]}),(0,Z.jsx)(de,{enablePan:!1,enableZoom:!1,minPolarAngle:.5,maxPolarAngle:1.35,makeDefault:!0,enabled:!(typeof window<`u`&&window.matchMedia(`(hover: none)`).matches)})]})}function Qe(){let t=(0,X.useRef)(),n=u(t),[r,i]=(0,X.useState)(0),[a,o]=(0,X.useState)([`[info] twin online. 5 nodes.`]),s=(0,X.useRef)($.map((e,t)=>({temp:60+t*3,vib:1+t*.2,hot:!1}))),c=(0,X.useRef)({}),l=(0,X.useRef)(r);l.current=r;let d=(0,X.useRef)(0);return e((e,t)=>{d.current+=t,s.current.forEach((n,r)=>{n.temp+=(Math.sin(e*(.6+r*.13)+r)*.4+(n.hot?1.2:-.35))*t*6,n.temp=Math.max(55,Math.min(95,n.temp)),n.vib=1+Math.abs(Math.sin(e*1.7+r))*(n.temp>82?3:1),!n.hot&&Math.random()<t*.04&&(n.hot=!0,o(e=>[...e.slice(-3),`[warn] ${$[r].id} temp rising`])),n.hot&&n.temp>88&&(n.hot=!1,o(e=>[...e.slice(-3),`[error] ${$[r].id} out of range. go look at it.`]))});let n=s.current[l.current];c.current.t&&(c.current.t.textContent=n.temp.toFixed(1)+` °C`,c.current.v.textContent=n.vib.toFixed(2)+` mm/s`,c.current.bar.style.transform=`scaleX(${(n.temp-55)/40})`)},n),(0,Z.jsxs)(`div`,{className:`vis multi-vis`,ref:t,children:[(0,Z.jsxs)(`div`,{className:`uni-tool`,children:[(0,Z.jsx)(`span`,{children:`▶`}),(0,Z.jsx)(`span`,{children:`❚❚`}),(0,Z.jsx)(`span`,{children:`▮▶`}),(0,Z.jsx)(`em`,{children:`Scene`}),(0,Z.jsx)(`em`,{className:`dim`,children:`Game`}),(0,Z.jsx)(`em`,{className:`dim`,children:`Asset Store (no)`})]}),(0,Z.jsxs)(`div`,{className:`uni-body`,children:[(0,Z.jsxs)(`aside`,{className:`uni-hier`,children:[(0,Z.jsx)(`p`,{children:`Hierarchy`}),(0,Z.jsxs)(`ul`,{children:[(0,Z.jsx)(`li`,{children:`▾ Prompt Lab`}),$.map((e,t)=>(0,Z.jsx)(`li`,{children:(0,Z.jsxs)(`button`,{className:r===t?`on`:``,onClick:()=>i(t),children:[`◇ `,e.id]})},e.id))]})]}),(0,Z.jsxs)(M,{className:`uni-view`,camera:{position:[6.5,5,7.5],fov:45},children:[(0,Z.jsx)(`color`,{attach:`background`,args:[`#2b2b2b`]}),(0,Z.jsx)(Ze,{sel:r,setSel:i,sim:s})]}),(0,Z.jsxs)(`aside`,{className:`uni-insp`,children:[(0,Z.jsx)(`p`,{children:`Inspector`}),(0,Z.jsx)(`h4`,{children:$[r].id}),(0,Z.jsxs)(`dl`,{children:[(0,Z.jsx)(`dt`,{children:`Position`}),(0,Z.jsx)(`dd`,{children:$[r].pos.join(`, `)}),(0,Z.jsx)(`dt`,{children:`Temperature`}),(0,Z.jsx)(`dd`,{ref:e=>c.current.t=e,children:`--`}),(0,Z.jsx)(`dt`,{children:`Vibration`}),(0,Z.jsx)(`dd`,{ref:e=>c.current.v=e,children:`--`})]}),(0,Z.jsx)(`div`,{className:`uni-bar`,children:(0,Z.jsx)(`i`,{ref:e=>c.current.bar=e})}),(0,Z.jsx)(`small`,{children:`simulated telemetry. the click-through is real.`})]})]}),(0,Z.jsxs)(`div`,{className:`uni-console`,children:[(0,Z.jsx)(`p`,{children:`Console`}),a.map((e,t)=>(0,Z.jsx)(`div`,{className:e.startsWith(`[warn]`)?`w`:e.startsWith(`[error]`)?`e`:``,children:e},t))]})]})}var $e=[[`LAB RECEIPT #2291`,0,`doc`],[`ai & ml coursework`,1,`org`],[`bill to: krishna prasath`,2,`person`],[`date: 14 aug 2026`,3,`date`],[`coursework lab materials x 3`,4,``],[`total due: 0`,5,`amount`],[`signed: krishna prasath`,6,`person`]],et=[{id:`invoice`,x:.5,y:.5,r:13,c:`#1b1b1b`},{id:`acme`,x:.82,y:.22,r:9,c:`#e8412c`},{id:`krishna`,x:.2,y:.28,r:9,c:`#1d5fd1`},{id:`14 aug`,x:.84,y:.7,r:7,c:`#8a6a00`},{id:`41,500`,x:.52,y:.88,r:7,c:`#0f7a3a`},{id:`krishna`,x:.16,y:.72,r:8,c:`#1d5fd1`}],tt=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,5],[2,4]],nt=11;function rt(){let e=(0,X.useRef)(),t=u(e),r=d((e,t,r,i)=>{let a=i%nt;e.clearRect(0,0,t,r);let o=t>560?.48:1,s=t*o*.86,c=r*(t>560?.9:.5),l=t*o*.07,u=r*.05;e.fillStyle=`#fffdf5`,e.strokeStyle=`#1b1b1b`,e.lineWidth=2,e.save(),e.translate(l+s/2,u+c/2),e.rotate(-.025),e.translate(-s/2,-c/2),e.shadowColor=`#1b1b1b`,e.shadowOffsetX=7,e.shadowOffsetY=7,e.fillRect(0,0,s,c),e.shadowColor=`transparent`,e.strokeRect(0,0,s,c);let d=n(a/3.5,0,1);e.font=`${Math.max(11,s/22)}px "Courier Prime", monospace`,e.textBaseline=`top`;let f=c/($e.length+1.2);$e.forEach(([t,n,r])=>{let i=f*(n+.6);if(e.fillStyle=`#2a2a2a`,e.fillText(t,14,i),d*c>i+6&&r){let n=e.measureText(t).width,o=a>5.2;e.strokeStyle=o?`#e8412c`:`#1d5fd1`,e.lineWidth=1.6,e.strokeRect(10,i-3,n+8,f*.62),o&&(e.fillStyle=`rgba(255,224,0,.4)`,e.fillRect(10,i-3,n+8,f*.62),e.fillStyle=`#e8412c`,e.font=`10px "Share Tech Mono", monospace`,e.fillText(r.toUpperCase(),14+n+14,i),e.font=`${Math.max(11,s/22)}px "Courier Prime", monospace`)}}),a<4.2&&(e.fillStyle=`rgba(29,95,209,.25)`,e.fillRect(0,d*c-12,s,12),e.fillStyle=`#1d5fd1`,e.fillRect(0,d*c,s,2)),e.restore();let p=t>560?t*.52:0,m=t>560?0:r*.52,h=t>560?t*.46:t,g=t>560?r:r*.46,_=n((a-6)/3,0,1);tt.forEach(([t,r],i)=>{let a=n(_*3-i*.3,0,1);if(!a)return;let o=et[t],s=et[r];e.strokeStyle=`#1b1b1b`,e.lineWidth=1.5,e.beginPath(),e.moveTo(p+o.x*h,m+o.y*g),e.lineTo(p+(o.x+(s.x-o.x)*a)*h,m+(o.y+(s.y-o.y)*a)*g),e.stroke()}),et.forEach((t,r)=>{let a=n(_*3-r*.25,0,1);if(!a)return;let o=Math.sin(i*.8+r*2)*4,s=Math.cos(i*.7+r)*4;e.fillStyle=t.c,e.beginPath(),e.arc(p+t.x*h+o,m+t.y*g+s,t.r*a,0,6.283),e.fill(),e.fillStyle=`#1b1b1b`,e.font=`12px "Courier Prime", monospace`,e.textAlign=`center`,e.fillText(t.id,p+t.x*h+o,m+t.y*g+s+t.r+4),e.textAlign=`left`}),e.font=`11px "Share Tech Mono", monospace`,e.fillStyle=`#555`,e.fillText(a<4.2?`stage 1/3  scanning...`:a<6?`stage 2/3  ocr + entities`:`stage 3/3  knowledge graph`,12,r-14)},t);return(0,Z.jsx)(`div`,{className:`vis doc-vis`,ref:e,children:(0,Z.jsx)(`canvas`,{ref:r})})}var it=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``).slice(0,24)||`my-project`,at=e=>e.charAt(0).toUpperCase()+e.slice(1);function ot(e,t){let n=e.toLowerCase();if(/paper|research|study|abstract/.test(n)){let e=(n.match(/(?:on|about|regarding)\s+(.+)$/)?.[1]||t.topic||`rag grounding questions`).replace(/[.?!]$/,``);return t.topic=e,[{text:`drafting a short research paper on ${e}.`,say:`drafting a short research paper on ${e}.`},{text:`title      ${at(e)}: a short study`},{text:`abstract   this note frames the problem of ${e}, proposes a simple approach, and lists open questions.`},{text:`sections   1 problem  2 approach  3 results (to run)  4 open questions  5 references`},{text:`draft saved: paper.md`,say:`done. title, abstract and an outline are ready. references are left for you to verify.`}]}if(/deploy|publish|ship|launch|host/.test(n)){let e=t.project||`my-project`;return[{text:`on it. deploying to production.`,say:`on it. deploying to production.`},{text:`$ git push origin main`},{text:`$ vercel deploy --prod`},{text:`✓ live: https://${e}.krishnaprasath2006.github.io  (demo url)`,say:`done. ${e.replace(/-/g,` `)} is live.`}]}if(/create|build|make|new|generate|scaffold|app|website|page|project/.test(n)){let e=it(n.match(/(?:create|build|make|generate|scaffold)\s+(?:me\s+)?(?:an?\s+|the\s+)?(.+)$/)?.[1]||`landing page`);return t.project=e,[{text:`understood. creating ${e.replace(/-/g,` `)}.`,say:`understood. creating ${e.replace(/-/g,` `)}.`},{text:`$ npm create vite@latest ${e}`},{text:`✓ scaffolded  ✓ repo created  ✓ tests pass`},{text:`project ready: ./${e}`,say:`done. the project is created and the tests pass. say deploy when you want it live.`}]}return/hello|hi|hey|who are you|name/.test(n)?[{text:`hello. i am jarvis. i can create projects, deploy them, and write short research papers.`,say:`hello. i am jarvis. i can create projects, deploy them, and write short research papers.`}]:[{text:`i can create a project, deploy it, or draft a short research paper. try one.`,say:`i can create a project, deploy it, or draft a short research paper. try one.`}]}var st=[`create a landing page`,`deploy it`,`write a case study on rag grounding`];function ct(){let e=(0,X.useRef)(),t=(0,X.useRef)(),n=(0,X.useRef)({}),r=(0,X.useRef)(!0),i=(0,X.useRef)(null),a=u(e),[o,s]=(0,X.useState)([]),[c,l]=(0,X.useState)(``),[d,f]=(0,X.useState)(!1),[m,h]=(0,X.useState)(!1),[g,_]=(0,X.useState)(!0),[v,y]=(0,X.useState)(!1),b=(0,X.useRef)(!0);b.current=g;let x=typeof window<`u`&&`speechSynthesis`in window,S=typeof window<`u`&&(window.SpeechRecognition||window.webkitSpeechRecognition);(0,X.useEffect)(()=>()=>{r.current=!1;try{window.speechSynthesis?.cancel(),i.current?.abort()}catch{}},[]),(0,X.useEffect)(()=>{if(!a)try{window.speechSynthesis?.cancel()}catch{}},[a]),(0,X.useEffect)(()=>{let e=t.current;e&&(e.scrollTop=e.scrollHeight)},[o]);let ee=e=>new Promise(t=>{if(!x||!b.current)return t();p(e,{kind:`male`,onStart:()=>f(!0),onEnd:()=>{f(!1),t()}})}),C=e=>new Promise(t=>setTimeout(t,e)),w=async e=>{let t=e.trim();if(t&&!v){y(!0),l(``);try{window.speechSynthesis?.cancel()}catch{}s(e=>[...e,{who:`you`,text:t}]),await C(350);for(let e of ot(t,n.current)){if(!r.current)return;s(t=>[...t,{who:e.say?`jarvis`:`sys`,text:e.text}]),e.say?await ee(e.say):await C(450)}y(!1)}},T=()=>{if(!S||m||v)return;try{window.speechSynthesis?.cancel()}catch{}let e=new S;i.current=e,e.lang=`en-US`,e.interimResults=!1,e.maxAlternatives=1,e.onstart=()=>h(!0),e.onend=()=>h(!1),e.onerror=()=>h(!1),e.onresult=e=>w(e.results[0][0].transcript),e.start()},E=()=>w(`hello`),D=d||m;return(0,Z.jsxs)(`div`,{className:`vis jarvis-vis`,ref:e,children:[(0,Z.jsxs)(`div`,{className:`jv-top`,children:[(0,Z.jsx)(`span`,{children:`J.A.R.V.I.S`}),(0,Z.jsx)(`span`,{className:`jv-mic`+(D?` on`:``),children:m?`listening`:d?`speaking`:v?`working`:`standby`})]}),(0,Z.jsx)(`div`,{className:`jv-wave`,"aria-hidden":!0,children:Array.from({length:36},(e,t)=>(0,Z.jsx)(`i`,{className:D?`on`:``,style:{"--d":t*53%7,animationDelay:`${t%9*60}ms`}},t))}),(0,Z.jsxs)(`div`,{className:`jv-log`,ref:t,"data-lenis-prevent":!0,children:[!o.length&&(0,Z.jsx)(`p`,{className:`sys`,children:`press "say hello" and turn your sound on. it will talk back.`}),o.map((e,t)=>(0,Z.jsxs)(`p`,{className:e.who,children:[e.who!==`sys`&&(0,Z.jsx)(`b`,{children:e.who===`you`?`you >`:`jarvis >`}),` `,e.text]},t))]}),(0,Z.jsxs)(`div`,{className:`jv-chips`,children:[!o.length&&(0,Z.jsx)(`button`,{onClick:E,children:`say hello`}),st.map(e=>(0,Z.jsx)(`button`,{onClick:()=>w(e),disabled:v,children:e},e))]}),(0,Z.jsxs)(`form`,{className:`jv-form`,onSubmit:e=>{e.preventDefault(),w(c)},children:[(0,Z.jsx)(`input`,{value:c,onChange:e=>l(e.target.value),placeholder:`ask jarvis: create / deploy / write a paper on ...`,"aria-label":`ask jarvis`}),(0,Z.jsx)(`button`,{type:`submit`,disabled:v,children:`send`}),S&&(0,Z.jsx)(`button`,{type:`button`,className:m?`on`:``,onClick:T,"aria-label":`speak to jarvis`,children:m?`listening…`:`mic`}),x&&(0,Z.jsxs)(`button`,{type:`button`,onClick:()=>{_(e=>!e);try{window.speechSynthesis.cancel()}catch{}},children:[`voice `,g?`on`:`off`]})]}),(0,Z.jsx)(`small`,{className:`jv-foot`,children:`voice is real (your browser's speech engine). the skills are a scripted demo, not a live model. the jarvis is in progress on github.`})]})}r.registerPlugin(o);var lt={jarvis:ct,shopnova:je,modeleval:Le,dataprep:We,apiintegration:qe,misttea:Xe,promptlab:Qe,ragpipeline:rt},ut={jarvis:{opacity:0,x:-40,duration:.45,stagger:.12,ease:`steps(6)`},shopnova:{opacity:0,x:-30,skewX:24,duration:.5,stagger:.09,ease:`steps(5)`},modeleval:{opacity:0,scaleX:.6,transformOrigin:`0% 50%`,duration:1.3,stagger:.12,ease:`power3.out`},dataprep:{opacity:0,x:240,y:-140,rotate:7,duration:.9,stagger:.1,ease:`power4.out`},apiintegration:{opacity:0,scale:.4,duration:.7,stagger:.07,ease:`back.out(2.6)`},misttea:{opacity:0,duration:.01,stagger:.32},promptlab:{opacity:0,x:e=>e%2?160:-160,duration:.9,stagger:.08,ease:`expo.out`},ragpipeline:{opacity:0,rotate:-5,y:70,duration:.8,stagger:.1,ease:`power2.out`}};function dt({p:e,flip:t,open:n,onToggle:i,onVideo:a}){let o=(0,X.useRef)(),s=lt[e.id];return(0,X.useLayoutEffect)(()=>{if(!n)return;let t=r.context(()=>{r.from(`.p-info > *`,{...ut[e.id]}),r.from(`.vis`,{opacity:0,scale:.94,duration:.8,ease:`power2.out`})},o);return()=>t.revert()},[n,e.id]),(0,Z.jsxs)(`article`,{className:`proj ${e.cls}${t?` flip`:``}${n?` open`:``}`,ref:o,id:`proj-`+e.id,children:[(0,Z.jsxs)(`button`,{className:`p-row`,onClick:i,"aria-expanded":n,children:[(0,Z.jsx)(`span`,{className:`p-num`,children:e.n}),(0,Z.jsx)(`h3`,{className:`p-name`,children:e.name}),(0,Z.jsx)(`span`,{className:`p-tag`,children:e.tag}),(0,Z.jsx)(`span`,{className:`p-plus`,"aria-hidden":!0,children:n?`−`:`+`})]}),n&&(0,Z.jsxs)(`div`,{className:`p-body`,children:[(0,Z.jsxs)(`div`,{className:`p-info`,children:[(0,Z.jsxs)(`dl`,{children:[(0,Z.jsx)(`dt`,{children:`the problem`}),(0,Z.jsx)(`dd`,{children:e.problem}),(0,Z.jsx)(`dt`,{children:`what i built`}),(0,Z.jsx)(`dd`,{children:e.built}),(0,Z.jsx)(`dt`,{children:`so what`}),(0,Z.jsx)(`dd`,{children:e.impact})]}),e.photo&&(0,Z.jsxs)(`figure`,{className:`p-photo`,children:[(0,Z.jsx)(`img`,{src:e.photo.src,alt:e.photo.alt,loading:`lazy`,decoding:`async`}),(0,Z.jsx)(`figcaption`,{children:e.photo.cap})]}),(0,Z.jsx)(`ul`,{className:`p-tech`,children:e.tech.map(e=>(0,Z.jsx)(`li`,{children:e},e))}),(0,Z.jsxs)(`div`,{className:`p-links`,children:[e.video&&(0,Z.jsx)(`button`,{className:`p-play`,onClick:()=>a(e),children:`▶ watch demo`}),e.links.length?e.links.map(e=>(0,Z.jsxs)(`a`,{href:e.u,target:`_blank`,rel:`noreferrer`,children:[e.t,` ↗`]},e.t)):(0,Z.jsx)(`span`,{children:`repo: not public. ask me, i'll show you.`})]})]}),(0,Z.jsx)(s,{})]})]})}function ft(){let[e,t]=(0,X.useState)(s[0].id),[n,r]=(0,X.useState)(null),i=(0,X.useRef)(),a=n=>{let r=e===n?null:n;t(r),r&&setTimeout(()=>l(document.getElementById(`proj-`+n),!1,72),80)};return(0,Z.jsxs)(`section`,{className:`w-projects`,children:[(0,Z.jsxs)(m,{title:`projects.app`,barClass:`pr-bar`,children:[(0,Z.jsxs)(`header`,{className:`pr-head`,ref:i,children:[(0,Z.jsxs)(`h2`,{children:[`nine worlds.`,(0,Z.jsx)(`br`,{}),`one mood each.`]}),(0,Z.jsx)(`p`,{children:`pick one. each project opens into its own place with its own look, because a support bot and a cafe site should not feel the same. the visual scenes are interactive, so poke them.`})]}),(0,Z.jsx)(`div`,{className:`pr-list`,children:s.map((t,n)=>(0,Z.jsx)(dt,{p:t,flip:n%2==1,open:e===t.id,onToggle:()=>a(t.id),onVideo:r},t.id))}),(0,Z.jsxs)(`div`,{className:`pr-more`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsxs)(`b`,{children:[`+ more coursework`]}),(0,Z.jsxs)(`p`,{children:[`those were the headliners. the rest of my coursework labs and experiments are on github.`]}),(0,Z.jsxs)(`a`,{className:`pr-gh`,href:f.github+`?tab=repositories`,target:`_blank`,rel:`noreferrer`,children:[`see all projects on github ↗`]})]}),(0,Z.jsx)(`ul`,{"aria-label":`some of the other repositories`,children:h.repos.filter(e=>!e.fork).slice(0,28).map(e=>(0,Z.jsx)(`li`,{children:(0,Z.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,children:e.name})},e.name))})]})]}),n&&(0,Z.jsx)(`div`,{className:`vid-modal`,onClick:()=>r(null),role:`dialog`,"aria-modal":`true`,"aria-label":n.name+` demo video`,children:(0,Z.jsxs)(`div`,{className:`vid-box`,onClick:e=>e.stopPropagation(),children:[(0,Z.jsxs)(`header`,{children:[(0,Z.jsxs)(`b`,{children:[n.name,` — demo`]}),(0,Z.jsx)(`button`,{onClick:()=>r(null),"aria-label":`close`,children:`✕`})]}),(0,Z.jsx)(`iframe`,{src:`https://drive.google.com/file/d/${n.video}/preview`,allow:`autoplay; fullscreen`,allowFullScreen:!0,title:n.name+` demo`}),(0,Z.jsx)(`a`,{href:`https://drive.google.com/file/d/${n.video}/view`,target:`_blank`,rel:`noreferrer`,children:`can't see it? open in drive ↗`})]})})]})}export{ft as default};
//# sourceMappingURL=Projects-CjUDCXNA.js.map