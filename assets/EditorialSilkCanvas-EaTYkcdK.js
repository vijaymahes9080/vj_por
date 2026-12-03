import{j as e}from"./vendor-motion-DiqTcug1.js";import{a as r}from"./vendor-react-5pHjfJs7.js";import{C as l,V as s,u as v}from"./vendor-three-BfoKiUis.js";const c=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,u=`
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.08;
    float n1 = noise(uv * 2.6 + vec2(t, -t * 0.7) + uMouse * 0.15);
    float n2 = noise(uv * 4.2 - vec2(t * 0.6, uScroll * 1.4));
    float blend = smoothstep(0.2, 0.85, n1 * 0.65 + n2 * 0.35);

    vec3 voidCol = vec3(0.022, 0.028, 0.048);
    vec3 slateCol = vec3(0.055, 0.075, 0.125);
    vec3 indigoTint = vec3(0.09, 0.07, 0.16);

    vec3 col = mix(voidCol, slateCol, blend);
    col = mix(col, indigoTint, smoothstep(0.45, 0.95, n2) * 0.45);

    // Subtle film grain to prevent gradient banding
    float grain = (hash(uv * 900.0 + fract(uTime)) - 0.5) * 0.022;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;function f({reducedMotion:t}){const o=r.useMemo(()=>({uTime:{value:0},uScroll:{value:0},uMouse:{value:new s(0,0)}}),[]);return r.useEffect(()=>{const i=()=>{const n=Math.max(document.documentElement.scrollHeight-window.innerHeight,1);o.uScroll.value=window.scrollY/n},a=n=>{o.uMouse.value.set(n.clientX/Math.max(window.innerWidth,1)*2-1,-(n.clientY/Math.max(window.innerHeight,1))*2+1)};return window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("pointermove",a,{passive:!0}),()=>{window.removeEventListener("scroll",i),window.removeEventListener("pointermove",a)}},[o]),v(i=>{t||(o.uTime.value=i.clock.getElapsedTime())}),e.jsxs("mesh",{frustumCulled:!1,children:[e.jsx("planeGeometry",{args:[2,2]}),e.jsx("shaderMaterial",{vertexShader:c,fragmentShader:u,uniforms:o,depthWrite:!1})]})}function p({reducedMotion:t}){return e.jsx("div",{"aria-hidden":"true",className:"pointer-events-none fixed inset-0 z-0",children:e.jsx(l,{dpr:[1,1.25],frameloop:t?"demand":"always",gl:{antialias:!1,powerPreference:"low-power"},children:e.jsx(f,{reducedMotion:t})})})}export{p as default};
