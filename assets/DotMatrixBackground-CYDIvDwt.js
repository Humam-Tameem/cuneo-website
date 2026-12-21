import{r,j as O}from"./index-l1QeFoxS.js";import{W as b,S as E,O as G,e as C,d as _,V as l,M as $}from"./three.module-wMpb0_up.js";const j=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`,D=`
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uGridScale;
uniform float uMouseAmount;
uniform float uPulseSpeed;
uniform float uRadius;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;
  uv += uMouse * uMouseAmount;
  vec2 grid = fract(uv * uGridScale);
  vec2 id = floor(uv * uGridScale);
  float dist = length(grid - vec2(0.5));
  float pulse = sin(uTime * uPulseSpeed + id.x * 0.05 + id.y * 0.05) * 0.5 + 0.5;
  float radius = 0.08 + pulse * uRadius;
  float alpha = smoothstep(radius, radius - 0.05, dist);
  vec2 center = vec2(0.5 * aspect, 0.5);
  float depthFade = smoothstep(1.2, 0.1, length(uv - center));
  vec3 color = vec3(0.0, 0.9, 1.0) * pulse;
  gl_FragColor = vec4(color, alpha * depthFade * uOpacity);
}
`,P={speed:1,gridScale:60,mouseAmount:.04,pulseSpeed:.4,radius:.15,opacity:.35,hue:0};function q({className:m="",...p}){const f=r.useRef(null),h=r.useRef(null),c=r.useRef({...P,...p});return c.current={...P,...p},r.useEffect(()=>{const i=f.current,o=h.current;if(!i||!o)return;const n=new b({canvas:o,antialias:!0,alpha:!0});n.setPixelRatio(Math.min(window.devicePixelRatio,2));const g=new E,R=new G(-1,1,1,-1,.1,10);R.position.z=1;const u={uTime:{value:0},uResolution:{value:new l},uMouse:{value:new l},uGridScale:{value:60},uMouseAmount:{value:.04},uPulseSpeed:{value:.4},uRadius:{value:.15},uOpacity:{value:.35}},S=new C(2,2),x=new _({uniforms:u,vertexShader:j,fragmentShader:D,transparent:!0,depthWrite:!1});g.add(new $(S,x));let w=new l,d=new l,a=0,s=!0,T=performance.now();const M=e=>{const t=o.getBoundingClientRect();d.x=(e.clientX-t.left)/Math.max(1,t.width)*2-1,d.y=-((e.clientY-t.top)/Math.max(1,t.height)*2-1)},y=()=>{const e=i.getBoundingClientRect();n.setSize(e.width,e.height,!1),u.uResolution.value.set(e.width,e.height)},v=e=>{const t=c.current;w.lerp(d,.05),u.uTime.value=(e-T)*.001*t.speed,u.uMouse.value=w,u.uGridScale.value=t.gridScale,u.uMouseAmount.value=t.mouseAmount,u.uPulseSpeed.value=t.pulseSpeed,u.uRadius.value=t.radius,u.uOpacity.value=t.opacity,n.render(g,R),a=s&&!document.hidden?requestAnimationFrame(v):0},A=new ResizeObserver(y),F=new IntersectionObserver(([e])=>{s=e?.isIntersecting??!0,s&&!a&&(a=requestAnimationFrame(v)),!s&&a&&(cancelAnimationFrame(a),a=0)});return A.observe(i),F.observe(i),o.addEventListener("pointermove",M,{passive:!0}),y(),a=requestAnimationFrame(v),()=>{a&&cancelAnimationFrame(a),A.disconnect(),F.disconnect(),o.removeEventListener("pointermove",M),S.dispose(),x.dispose(),n.dispose()}},[]),O.jsx("div",{ref:f,className:`threeui-background dot-matrix${m?` ${m}`:""}`,children:O.jsx("canvas",{ref:h,style:{filter:`hue-rotate(${c.current.hue}deg)`}})})}export{P as DOT_MATRIX_DEFAULTS,q as DotMatrixBackground};
