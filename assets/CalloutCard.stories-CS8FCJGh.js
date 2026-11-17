import{i as e}from"./preload-helper-xPQekRTU.js";import{$ as t,Ct as n,Gt as r,It as i,J as a,Kt as o,Lt as s,Mt as c,Wt as l,Yt as u,a as d,at as ee,b as f,ct as p,ft as m,hn as h,i as g,jt as _,l as v,ln as y,nn as b,o as x,s as S,t as C,tn as w,un as T,ut as E,y as te,yn as D,zt as O}from"./iframe-C4MCepU9.js";import{a as k,i as A,n as j,r as M,t as N}from"./create-runtime-stories-CcLRdlYp.js";import{n as P,t as ne}from"./cn-HIWK6mZe.js";import{a as F,o as re}from"./spring-Chbl86hd.js";import{i as I,n as L,r as ie,t as ae}from"./TiltGlare-CpC7aSvg.js";function R(e,t,n){let r=e.createShader(t);if(!r)throw Error(`CalloutCard: could not create shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`CalloutCard: shader compile failed: ${e.getShaderInfoLog(r)??`unknown error`}`);return r}function oe(e){let t=e.createProgram();if(!t)throw Error(`CalloutCard: could not create program`);if(e.attachShader(t,R(e,e.VERTEX_SHADER,H)),e.attachShader(t,R(e,e.FRAGMENT_SHADER,U)),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(`CalloutCard: program link failed: ${e.getProgramInfoLog(t)??`unknown error`}`);return t}function se(e,t){e.style.color=t;let n=getComputedStyle(e).color.match(/[\d.]+/g);return!n||n.length<3?[0,0,0]:[Number(n[0])/255,Number(n[1])/255,Number(n[2])/255]}function z(e,a){b(a,!0);let p=g(a,`colors`,3,B),m=g(a,`surface`,3,`silk`),_=g(a,`speed`,3,1),x=g(a,`scale`,3,1),S=g(a,`tilt`,3,!0),C=d(a,W),D=r(void 0),k=r(void 0),A=r(void 0),j=r(!1),M=u(()=>m()===`silk`),N=ie(()=>({disabled:!S()})),P=r(0);c(()=>{let e=new MutationObserver(()=>o(P));return e.observe(document.documentElement,{attributes:!0}),()=>e.disconnect()});let F=u(()=>(n(P),n(A)?p().map(e=>se(n(A),e)):null));c(()=>{if(!n(k)||!n(D)||!n(F))return;let e=n(k).getContext(`webgl`,{antialias:!1,premultipliedAlpha:!1});if(!e){l(j,!0);return}let t;try{t=oe(e)}catch(e){console.error(e),l(j,!0);return}e.useProgram(t);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let i=e.getAttribLocation(t,`a_pos`);e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0);let a=e.getUniformLocation(t,`u_res`),o=e.getUniformLocation(t,`u_time`),s=e.getUniformLocation(t,`u_scale`),[c,u,d]=n(F);e.uniform3fv(e.getUniformLocation(t,`u_c0`),c),e.uniform3fv(e.getUniformLocation(t,`u_c1`),u),e.uniform3fv(e.getUniformLocation(t,`u_c2`),d),e.uniform1f(s,x());let ee=re()||_()===0,f=40,p=performance.now(),m=0,h=!0,g=()=>{e.viewport(0,0,n(k).width,n(k).height),e.uniform2f(a,n(k).width,n(k).height),e.uniform1f(o,f),e.drawArrays(e.TRIANGLES,0,3)},v=e=>{f+=(e-p)/1e3*_(),p=e,g(),m=requestAnimationFrame(v)},y=()=>{ee||m||!h||(p=performance.now(),m=requestAnimationFrame(v))},b=()=>{cancelAnimationFrame(m),m=0},S=()=>{let e=Math.min(devicePixelRatio,V),{width:t,height:r}=n(D).getBoundingClientRect();n(k).width=Math.max(1,Math.round(t*e)),n(k).height=Math.max(1,Math.round(r*e)),g()},C=new ResizeObserver(S);C.observe(n(D));let w=new IntersectionObserver(([e])=>{h=e.isIntersecting,h?y():b()});return w.observe(n(D)),S(),y(),()=>{b(),C.disconnect(),w.disconnect(),e.deleteBuffer(r),e.deleteProgram(t)}});var I=ce();f(I,e=>({class:e,...N.handlers,...C,[te]:{transform:N.transform,"--callout-card-fallback":`linear-gradient(160deg, ${p()[2]??``}, ${p()[1]??``} 45%, ${p()[0]??``})`}}),[()=>ne(`relative isolate aspect-[3/4] overflow-hidden rounded-xl`,n(M)?`text-[#fff]`:`text-text`,m()===`raised`&&`bg-layer-01`,n(M)&&n(j)&&`bg-(--callout-card-fallback)`,a.class)]);var L=i(I);v(L,e=>l(A,e),()=>n(A));var R=O(L,2),z=e=>{var r=K(),i=s(r),a=e=>{var t=G();v(t,e=>l(k,e),()=>n(k)),E(e,t)};t(i,e=>{n(j)||e(a)}),y(2),E(e,r)};t(R,e=>{n(M)&&e(z)});var H=O(R,2);ae(H,{get glare(){return N.glare},class:`-z-10`});var U=O(H,4);ee(i(U),()=>a.children??h),T(U),T(I),v(I,e=>l(D,e),()=>n(D)),E(e,I),w()}var B,V,H,U,W,G,K,ce,le=e((()=>{D(),C(),P(),F(),I(),L(),B=[`var(--color-primary)`,`var(--color-secondary)`,`var(--color-tertiary)`],V=1.5,H=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,U=`
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_scale;
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.0 + 17.0;
    a *= 0.45;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (uv - 0.5) * vec2(u_res.x / u_res.y, 1.0) * u_scale * 1.6;
  float t = u_time * 0.12;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t * 0.8));
  vec2 r = vec2(fbm(p + 3.2 * q + vec2(1.7, 9.2) + t * 1.2),
                fbm(p + 3.2 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p + 3.6 * r);

  float fold = smoothstep(0.15, 0.95, length(q));
  float sheen = pow(clamp(r.x * r.x * 1.8 + f * 0.5 - 0.22, 0.0, 1.0), 2.2);

  vec3 col = mix(u_c0, u_c1, smoothstep(0.18, 0.78, f * f * 2.6));
  col = mix(col, u_c0 * 0.55, fold * 0.4);
  col = mix(col, u_c2, sheen);
  gl_FragColor = vec4(col, 1.0);
}
`,W=new Set([`$$slots`,`$$events`,`$$legacy`,`colors`,`surface`,`speed`,`scale`,`tilt`,`children`,`class`]),G=m(`<canvas class="absolute inset-0 -z-10 size-full rounded-[inherit]" aria-hidden="true"></canvas>`),K=m(`<!> <span class="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-linear-to-t from-[#000]/35 via-transparent to-[#000]/10" aria-hidden="true"></span>`,1),ce=m(`<div><span class="hidden" aria-hidden="true"></span> <!> <!> <span class="pointer-events-none absolute inset-0 rounded-[inherit] border-[0.03125rem] border-border" aria-hidden="true"></span> <div class="relative h-full"><!></div></div>`),z.__docgen={data:[{name:`children`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`function`,text:`Snippet<[]>`},static:!1,readonly:!1},{name:`colors`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`array`,text:`CalloutCardColors`},static:!1,readonly:!1,defaultValue:`...`},{name:`surface`,visibility:`public`,description:"`silk` paints the flowing shader, `raised` the layer surface, `none` leaves the card transparent.",keywords:[],kind:`let`,type:{kind:`union`,type:[{kind:`const`,type:`string`,value:`none`,text:`"none"`},{kind:`const`,type:`string`,value:`silk`,text:`"silk"`},{kind:`const`,type:`string`,value:`raised`,text:`"raised"`}],text:`"none" | "silk" | "raised"`},static:!1,readonly:!1,defaultValue:`"silk"`},{name:`speed`,visibility:`public`,description:`Flow speed multiplier; 0 freezes the silk.`,keywords:[],kind:`let`,type:{kind:`type`,type:`number`,text:`number`},static:!1,readonly:!1,defaultValue:`1`},{name:`scale`,visibility:`public`,description:`Size of the folds; larger values give more, smaller folds.`,keywords:[],kind:`let`,type:{kind:`type`,type:`number`,text:`number`},static:!1,readonly:!1,defaultValue:`1`},{name:`tilt`,visibility:`public`,description:`Tilt towards the pointer while pressed.`,keywords:[],kind:`let`,type:{kind:`type`,type:`boolean`,text:`boolean`},static:!1,readonly:!1,defaultValue:`true`},{name:`class`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1}],name:`CalloutCard.svelte`}}));function ue(e,t){b(t,!1),S();var r=he(),o=s(r);Y(o,{name:`Playground`,args:{surface:`silk`,speed:1,scale:1,tilt:!0},template:(e,t=h)=>{z(e,x(t,{class:`w-[16rem]`,children:(e,t)=>{q(e)},$$slots:{default:!0}}))},$$slots:{template:!0},parameters:{docs:{description:{story:`Playground: press and drag on the card to tilt it.`}},__svelteCsf:{rawCode:`<CalloutCard {...args} class="w-[16rem]">
  {@render invite()}
</CalloutCard>`}}}),Y(O(o,2),{name:`Overview`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Overview: an event invite on the default palette (primary, secondary, tertiary), three pricing tiers on reordered token palettes, and the same invite on the raised surface and without surface.`}},__svelteCsf:{rawCode:`<div class="flex flex-wrap items-start gap-l">
  <CalloutCard class="w-[14rem]">
    {@render invite()}
  </CalloutCard>
  {#each tiers as tier (tier.name)}
    <CalloutCard colors={tier.colors} class="w-[11rem]">
      <div class="flex h-full flex-col justify-between p-l">
        <span class="typography-body-semibold">{tier.name}</span>
        <div class="flex items-baseline gap-3xs">
          <span class="typography-display-04-bold">{tier.price}</span>
          <span class="typography-body-small-regular opacity-80">/ month</span>
        </div>
      </div>
    </CalloutCard>
  {/each}
  <CalloutCard surface="raised" class="w-[14rem]">
    {@render invite()}
  </CalloutCard>
  <CalloutCard surface="none" class="w-[14rem]">
    {@render invite()}
  </CalloutCard>
</div>`}},children:(e,t)=>{var r=me(),o=i(r);z(o,{class:`w-[14rem]`,children:(e,t)=>{q(e)},$$slots:{default:!0}});var s=O(o,2);a(s,1,()=>de,e=>e.name,(e,t)=>{z(e,{get colors(){return n(t).colors},class:`w-[11rem]`,children:(e,r)=>{var a=pe(),o=i(a),s=i(o,!0);T(o);var c=O(o,2),l=i(c),u=i(l,!0);T(l),y(2),T(c),T(a),_(()=>{p(s,n(t).name),p(u,n(t).price)}),E(e,a)},$$slots:{default:!0}})});var c=O(s,2);z(c,{surface:`raised`,class:`w-[14rem]`,children:(e,t)=>{q(e)},$$slots:{default:!0}}),z(O(c,2),{surface:`none`,class:`w-[14rem]`,children:(e,t)=>{q(e)},$$slots:{default:!0}}),T(r),E(e,r)},$$slots:{default:!0}}),E(e,r),w()}var q,J,Y,X,Z,Q,de,fe,pe,me,he,$,ge,_e,ve;e((()=>{D(),k(),A(),le(),C(),j(),q=e=>{E(e,fe())},J={title:`lib/components/CalloutCard`,component:z,parameters:{layout:`centered`},argTypes:{speed:{control:{type:`range`,min:0,max:4,step:.1}},scale:{control:{type:`range`,min:.4,max:3,step:.1}},surface:{control:`inline-radio`,options:[`silk`,`raised`,`none`]},tilt:{control:`boolean`},colors:{control:`object`}}},{Story:Y}=M(J),X=`var(--color-primary)`,Z=`var(--color-secondary)`,Q=`var(--color-tertiary)`,de=[{name:`Starter`,price:`€19`,colors:[Q,X,Z]},{name:`Studio`,price:`€39`,colors:[Z,Q,X]},{name:`Chain`,price:`€99`,colors:[X,Z,Q]}],fe=m(`<div class="flex h-full flex-col justify-between p-xl"><span class="typography-label-semibold tracking-[0.2em] uppercase opacity-80">You're invited</span> <div class="flex flex-col gap-s"><span class="typography-display-03-bold">After<br/>Dark</span> <div class="flex flex-col"><span class="typography-body-semibold">October 14</span> <span class="typography-body-small-regular opacity-80">10 AM · Storm Studio</span></div></div></div>`),pe=m(`<div class="flex h-full flex-col justify-between p-l"><span class="typography-body-semibold"> </span> <div class="flex items-baseline gap-3xs"><span class="typography-display-04-bold"> </span> <span class="typography-body-small-regular opacity-80">/ month</span></div></div>`),me=m(`<div class="flex flex-wrap items-start gap-l"><!> <!> <!> <!></div>`),he=m(`<!> <!>`,1),ue.__docgen={data:[],name:`CalloutCard.stories.svelte`},$=N(ue,J),ge=[`Playground`,`Overview`],_e={...$.Playground,tags:[`svelte-csf-v5`]},ve={...$.Overview,tags:[`svelte-csf-v5`]}}))();export{ve as Overview,_e as Playground,ge as __namedExportsOrder,J as default};