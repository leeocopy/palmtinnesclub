import{C as H,S as Q,at as X,an as Z,r as J,Q as K,O as ee}from"./booking.js";import{e as te,g as ae,m as ne,a as g,b as re}from"./systems.js";import{a as oe}from"./adorn.js";import{I as se,f as ie,a8 as le,Q as A,au as ce,aa as de,u as ue,m as fe,Y as I,d as me,B as O,$ as ve,V as U,ax as he,g as ge,M as pe,aq as u,S as D,t as we}from"./lightmaps.js";import"./pixel-reveal.js";import"./tournaments-data.js";import"./coaches-data.js";const xe=2.5,k=9,Me=2.2,l=2.25;function Se(){const s="#b7bbbf";return ne([g(new u(.34,.38,.07,16).translate(0,.035,0),"#3b3d3f"),g(new u(.2,.3,.12,16).translate(0,.13,0),"#25272a"),g(new u(.06,.07,l-.55,10).translate(0,.19+(l-.55)/2,0),s),g(new u(.12,.1,.34,12).translate(0,l-.52,0),"#d8dadc"),g(new u(.78,.1,.4,20,1,!0).translate(0,l-.1,0),s),re(.1,.12,.08,.26,.55,0,"#8d9094")])}const be=()=>new u(.26,.26,.06,14).translate(0,l-.3,0);function j(s,p){return new D({uniforms:s,transparent:!0,depthWrite:!1,toneMapped:!1,blending:we,vertexShader:`
      varying vec2 vUv;
      varying float vSeed;
      void main() {
        vUv = uv * 2.0 - 1.0;
        mat4 m = modelMatrix * instanceMatrix;
        vSeed = fract(sin(m[3].x * 12.9898 + m[3].z * 78.233) * 43758.5453);
        gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uLevel, uTime, uNight;
      varying vec2 vUv;
      varying float vSeed;
      void main() {
        float r = length(vUv);
        float flick = 0.9 + 0.1 * sin(uTime * 7.0 + vSeed * 40.0) * sin(uTime * 3.1 + vSeed * 9.0);
        float g = exp(-r * r * ${p?"3.2":"5.5"}) * (1.0 - smoothstep(0.85, 1.0, r));
        float k = ${p?"0.22":"0.5"} * (1.0 + 1.2 * uNight) * uLevel * flick;
        if (g * k < 0.002) discard;
        gl_FragColor = vec4(vec3(1.0, 0.5, 0.18) * g * k, 1.0);
      }`})}function ye(s){return new D({uniforms:s,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      attribute vec4 aSeed; // heater x, z, phase, size
      uniform float uTime, uPx, uLevel;
      varying float vA;
      void main() {
        float t = fract(uTime * (0.18 + 0.08 * fract(aSeed.z * 7.3)) + aSeed.z);
        vec3 p = vec3(aSeed.x + sin(uTime * 0.7 + aSeed.z * 20.0) * 0.18 * t, ${(l-.1).toFixed(2)} + t * ${Me.toFixed(1)}, aSeed.y + cos(uTime * 0.6 + aSeed.z * 11.0) * 0.14 * t);
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = max(2.0, (0.35 + t * 0.9) * aSeed.w * uPx / -mv.z);
        vA = sin(t * 3.1416) * uLevel;
      }`,fragmentShader:`
      uniform float uNight;
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d) * vA * 0.16;
        if (a < 0.003) discard;
        gl_FragColor = vec4(mix(vec3(1.0, 0.86, 0.7), vec3(1.0, 0.6, 0.3), uNight), a);
      }`})}function Le(s,{still:p}){const{scene:w,root:P,camera:C,renderer:F,rig:R,refreshShadows:$}=s,B=te(w),z=J(49181),o=[],W=(e,r,t)=>B.some(([n,a])=>Math.hypot(n-e,a-r)<t)||o.some(([n,,a])=>Math.hypot(n-e,a-r)<t);for(const{id:e,type:r}of H){if(r==="grass")continue;const t=r==="padel"?null:ae(P,e,B),n=P.getObjectByName(e);if(!t&&!n)continue;const a=new se().setFromObject(n),V=t?(v,h)=>t.world(v,h):(v,h)=>new U((a.min.x+a.max.x)/2+v,a.max.y,(a.min.z+a.max.z)/2+h),Y=t?t.W:(a.max.x-a.min.x)/2+1.6;for(const v of[-1,1])for(const h of t?[1.6,3.2,-1.6,4.8]:[0,2.4,-2.4]){const i=V(v*(Y-1.1),h);if(!(!(!(t!=null&&t.inside)||t.inside(i.x,i.z))||W(i.x,i.z,1.3))){o.push([i.x,i.y,i.z]);break}}}if(!o.length)return null;const x=new ie,f=new le;f.name="cold_heaters";const M=new A(Se(),new ce({vertexColors:!0,roughness:.4,metalness:.6,side:de}),o.length);o.forEach(([e,r,t],n)=>M.setMatrixAt(n,x.makeRotationY(z()*Math.PI*2).setPosition(e,r,t))),M.castShadow=!0,M.computeBoundingSphere(),f.add(M),f.visible=!1,w.add(f);const c={uTime:ee,uLevel:{value:0},uNight:{value:0},uPx:{value:800}},S=(e,r)=>(e.frustumCulled=!1,e.layers.set(K),e.userData.noAO=!0,e.renderOrder=r,e.visible=!1,w.add(e),e),L=S(new A(be(),Q(new ue({color:new fe(1.8,.62,.2),toneMapped:!1})),o.length),4),G=S(new A(new I(2.2,2.2).rotateX(-R.pitch),j(c,!1),o.length),5),N=S(new A(new I(4.4,4.4).rotateX(-Math.PI/2),j(c,!0),o.length),1),_=new Float32Array(o.length*k*4);o.forEach(([e,r,t],n)=>{L.setMatrixAt(n,x.makeTranslation(e,r,t)),G.setMatrixAt(n,x.makeTranslation(e,r+l-.32,t)),N.setMatrixAt(n,x.makeTranslation(e,r+.03,t));for(let a=0;a<k;a++)_.set([e,t,z(),.8+z()*.6],(n*k+a)*4)});const b=new me;b.setAttribute("position",new O(new Float32Array(o.length*k*3),3)),b.setAttribute("aSeed",new O(_,4)),b.boundingSphere=new ve(new U,1e6);const q=S(new he(b,ye(c)),6),m=oe(s);let y=!1,d=0,T=!1;const E=new ge;return X(e=>{y=e,m.set({jackets:e}),f.visible=e,$(),T=!0,e&&F.compileAsync(w,C).catch(()=>{})}),{name:"cold",tick(e,r){const t=m.tick(e);d+=Math.sign((y?1:0)-d)*Math.min(Math.abs((y?1:0)-d),Math.min(r,.1)/xe);const n=d>.002;for(const a of[L,G,N,q])a.visible=n;return n?(c.uLevel.value=d,c.uNight.value=Z.uNight.value,F.getDrawingBufferSize(E),c.uPx.value=E.y/(2*Math.tan(pe.degToRad(C.fov)/2)),!p||t):t},takeStaticChange(){const e=T;return T=!1,e},debug:()=>{var e;return{cold:y,level:+d.toFixed(2),heaters:o.length,dressed:(e=m.on)==null?void 0:e.call(m)}}}}export{Le as createCold};
