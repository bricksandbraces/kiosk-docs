import{i as e}from"./preload-helper-xPQekRTU.js";import{Ct as t,Gt as n,It as r,J as i,Lt as a,Wt as o,ct as s,ft as c,jt as l,ln as u,nn as d,t as f,tn as p,un as m,ut as h,yn as g,zt as _}from"./iframe-C4MCepU9.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-CcLRdlYp.js";import{n as S,t as C}from"./figmaDesign-BuxWJBGH.js";import{n as w,t as T}from"./LightGlow-CaH9C-UW.js";import{n as E,t as D}from"./Toggle-C9vA8jUE.js";function O(e,c){d(c,!0);let f=n(!0);var g=L(),v=a(g);A(v,{name:`Playground`,args:{variant:`solid`,size:48,on:!0},parameters:{docs:{description:{story:`Playground: every prop wired to live controls.`}},__svelteCsf:{rawCode:`<LightGlow {...args} />`}}}),A(_(v,2),{name:`Overview`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Overview: on, off and switching in every size, then light colors from dark to bright, off, to show the icon flipping between white and black.`}},__svelteCsf:{rawCode:`<div class="flex flex-col gap-8 typography-body-small-semibold text-text-secondary">
  <div class="sticky top-0 z-10 -mx-12 flex items-center gap-4 bg-layer-background px-12 py-4">
    <Toggle id="light-glow-switch" bind:checked={on} />
    <label for="light-glow-switch" class="typography-body-regular text-text">Switch the lights on</label>
  </div>
  {#each variants as variant (variant)}
    <div class="grid grid-cols-[auto_repeat(6,3rem)] place-items-center gap-x-4 gap-y-6">
      <span class="justify-self-start typography-body-regular text-text capitalize">{variant}</span>
      {#each sizes as size (size)}
        <span>{size}</span>
      {/each}

      <span class="justify-self-start">On</span>
      {#each sizes as size (size)}
        <LightGlow {variant} {size} />
      {/each}

      <span class="justify-self-start">Off</span>
      {#each sizes as size (size)}
        <LightGlow {variant} {size} on={false} />
      {/each}

      <span class="justify-self-start">Switch</span>
      {#each sizes as size (size)}
        <LightGlow {variant} {size} {on} />
      {/each}
    </div>
  {/each}
  <div class="flex flex-col gap-4">
    <span class="text-regular text-text">Icon contrast, off</span>
    <div class="flex gap-4">
      {#each colors as color (color)}
        <LightGlow {color} size={48} on={false} />
      {/each}
    </div>
  </div>
</div>`}},children:(e,n)=>{var a=I(),c=r(a);D(r(c),{id:`light-glow-switch`,get checked(){return t(f)},set checked(e){o(f,e,!0)}}),u(2),m(c);var d=_(c,2);i(d,16,()=>M,e=>e,(e,n)=>{var a=F(),o=r(a),c=r(o,!0);m(o);var u=_(o,2);i(u,16,()=>j,e=>e,(e,t)=>{var n=P(),i=r(n,!0);m(n),l(()=>s(i,t)),h(e,n)});var d=_(u,4);i(d,16,()=>j,e=>e,(e,t)=>{T(e,{get variant(){return n},get size(){return t}})});var p=_(d,4);i(p,16,()=>j,e=>e,(e,t)=>{T(e,{get variant(){return n},get size(){return t},on:!1})}),i(_(p,4),16,()=>j,e=>e,(e,r)=>{T(e,{get variant(){return n},get size(){return r},get on(){return t(f)}})}),m(a),l(()=>s(c,n)),h(e,a)});var p=_(d,2),g=_(r(p),2);i(g,20,()=>N,e=>e,(e,t)=>{T(e,{get color(){return t},size:48,on:!1})}),m(g),m(p),m(a),h(e,a)},$$slots:{default:!0}}),h(e,g),p()}var k,A,j,M,N,P,F,I,L,R,z,B,V;e((()=>{g(),v(),S(),w(),E(),f(),y(),k={title:`lib/components/LightGlow`,component:T,parameters:{layout:`centered`,design:C(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=629-3826`)},argTypes:{color:{control:`color`},variant:{control:`inline-radio`,options:[`solid`,`rainbow`]},size:{control:`select`,options:[16,20,24,32,40,48]},on:{control:`boolean`}}},{Story:A}=b(k),j=[16,20,24,32,40,48],M=[`solid`,`rainbow`],N=[`#1a1a19`,`#3d0b20`,`#3f7be0`,`#7a5ce0`,`#f0443e`,`#b796f2`,`#ff7a2a`,`#ace7cb`,`#f6e03a`,`#fbfbf9`],P=c(`<span> </span>`),F=c(`<div class="grid grid-cols-[auto_repeat(6,3rem)] place-items-center gap-x-4 gap-y-6"><span class="justify-self-start typography-body-regular text-text capitalize"> </span> <!> <span class="justify-self-start">On</span> <!> <span class="justify-self-start">Off</span> <!> <span class="justify-self-start">Switch</span> <!></div>`),I=c(`<div class="flex flex-col gap-8 typography-body-small-semibold text-text-secondary"><div class="sticky top-0 z-10 -mx-12 flex items-center gap-4 bg-layer-background px-12 py-4"><!> <label for="light-glow-switch" class="typography-body-regular text-text">Switch the lights on</label></div> <!> <div class="flex flex-col gap-4"><span class="text-regular text-text">Icon contrast, off</span> <div class="flex gap-4"></div></div></div>`),L=c(`<!> <!>`,1),O.__docgen={data:[],name:`LightGlow.stories.svelte`},R=x(O,k),z=[`Playground`,`Overview`],B={...R.Playground,tags:[`svelte-csf-v5`]},V={...R.Overview,tags:[`svelte-csf-v5`]}}))();export{V as Overview,B as Playground,z as __namedExportsOrder,k as default};