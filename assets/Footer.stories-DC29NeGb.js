import{i as e}from"./preload-helper-xPQekRTU.js";import{$ as t,C as n,Ct as r,D as i,Gt as a,It as o,J as s,Lt as c,O as l,Wt as u,_t as d,a as f,at as p,b as ee,ct as m,dt as te,ft as h,i as g,jt as _,nn as v,s as y,t as b,tn as x,un as S,ut as C,vt as w,yn as T,yt as E,zt as D}from"./iframe-C4MCepU9.js";import{a as O,i as k,n as ne,r as A,t as re}from"./create-runtime-stories-CcLRdlYp.js";import{I as ie,K as ae,M as oe,W as se,X as ce,ft as le,u as ue}from"./tabler-icons-svelte-C0ynVINq.js";import{n as de,t as fe}from"./figmaDesign-BuxWJBGH.js";import{n as pe,t as j}from"./cn-HIWK6mZe.js";import{t as M}from"./icons-BcJUeXDE.js";import{r as me,t as N}from"./Button-BRm4bu_4.js";import{n as he,t as P}from"./ColorButton-CgC2QtCm.js";import{n as ge,t as _e}from"./ProgressiveBlur-DPox1g_r.js";function F(e,s){v(s,!0);let d=g(s,`showCloseButton`,3,!1),m=g(s,`closeAriaLabel`,3,`Close`),h=f(s,I),y=a(!1);var b=ve();ee(b,e=>({class:e,...h}),[()=>j(`fixed bottom-0 left-0 right-0 z-50 w-full flex items-center px-xl py-l pointer-events-none`,s.class)]);var T=o(b);_e(T,{edge:`bottom`,class:`-z-10`});var O=D(T,2),k=o(O),ne=e=>{var a=R(),f=o(a),ee=e=>{var t=L();ue(o(t),{class:`size-6`,stroke:1.5,"aria-hidden":`true`}),S(t),_(e=>{i(t,1,e),n(t,`aria-label`,m())},[()=>l(j(`size-12 shrink-0 inline-flex items-center justify-center rounded-rounded bg-layer-ghost text-icon backdrop-blur-[0.625rem]`,`cursor-pointer transition-transform duration-150 hover:opacity-90 outline-none focus-visible:kds-selected`,r(y)&&`scale-[0.98]`))]),w(`click`,t,function(...e){s.onCloseClick?.apply(this,e)}),w(`pointerdown`,t,()=>u(y,!0)),w(`pointerup`,t,()=>u(y,!1)),E(`pointerleave`,t,()=>u(y,!1)),E(`pointercancel`,t,()=>u(y,!1)),w(`keydown`,t,e=>{(e.key===`Enter`||e.key===` `)&&u(y,!0)}),w(`keyup`,t,()=>u(y,!1)),C(e,t)};t(f,e=>{d()&&e(ee)});var h=D(f,2),g=e=>{var t=te();p(c(t),()=>s.left),C(e,t)};t(h,e=>{s.left&&e(g)}),S(a),C(e,a)};t(k,e=>{(d()||s.left)&&e(ne)});var A=D(k,2),re=e=>{var t=z();p(o(t),()=>s.children),S(t),C(e,t)};t(A,e=>{s.children&&e(re)});var ie=D(A,2),ae=e=>{var t=B();p(o(t),()=>s.right),S(t),C(e,t)};t(ie,e=>{s.right&&e(ae)}),S(O),S(b),C(e,b),x()}var I,L,R,z,B,ve,ye=e((()=>{T(),b(),pe(),ge(),M(),I=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`left`,`right`,`showCloseButton`,`onCloseClick`,`closeAriaLabel`,`class`]),L=h(`<button type="button"><!></button>`),R=h(`<div class="flex items-center gap-s shrink-0"><!> <!></div>`),z=h(`<div class="absolute left-1/2 -translate-x-1/2 flex items-center gap-s"><!></div>`),B=h(`<div class="ml-auto flex items-center gap-s shrink-0"><!></div>`),ve=h(`<footer><!> <div class="pointer-events-auto relative flex items-center w-full max-w-full min-h-12"><!> <!> <!></div></footer>`),d([`click`,`pointerdown`,`pointerup`,`keydown`,`keyup`]),F.__docgen={data:[{name:`children`,visibility:`public`,description:`Main action, horizontally centered (e.g. a primary Button).`,keywords:[],kind:`let`,type:{kind:`function`,text:`Snippet<[]>`},static:!1,readonly:!1},{name:`left`,visibility:`public`,description:`Left-zone content (e.g. a label or extra buttons).`,keywords:[],kind:`let`,type:{kind:`function`,text:`Snippet<[]>`},static:!1,readonly:!1},{name:`right`,visibility:`public`,description:`Right-zone content (e.g. a danger button or an icon group).`,keywords:[],kind:`let`,type:{kind:`function`,text:`Snippet<[]>`},static:!1,readonly:!1},{name:`showCloseButton`,visibility:`public`,description:`Convenience: a close/back icon button at the start of the left zone.`,keywords:[],kind:`let`,type:{kind:`type`,type:`boolean`,text:`boolean`},static:!1,readonly:!1,defaultValue:`false`},{name:`onCloseClick`,visibility:`public`,description:`Close click handler.`,keywords:[],kind:`let`,type:{kind:`function`,text:`() => void`},static:!1,readonly:!1},{name:`closeAriaLabel`,visibility:`public`,description:`Aria label for the close button.`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1,defaultValue:`"Close"`},{name:`class`,visibility:`public`,description:`Additional classes.`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1}],name:`Footer.svelte`}}));function V(e,t){v(t,!1),y();var n=Z(),r=c(n);Y(r,{name:`Playground`,asChild:!0,children:(e,t)=>{F(e,{get left(){return q},children:(e,t)=>{N(e,{label:`Start workout`,kind:`primary`,size:`large`,onclick:()=>{}})},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Playground: the Default kind - a centered primary action with a maximize control.`}},__svelteCsf:{rawCode:`<Footer left={maximizeButton}>
  <Button label="Start workout" kind="primary" size="large" onclick={() => {}} />
</Footer>`}}});var i=D(r,2);Y(i,{name:`ScrollingContent`,asChild:!0,parameters:{controls:{disable:!0},docs:{description:{story:`ScrollingContent: verifies the blur-based fade against the real-world case
    (workout editor rows scrolling underneath the Save/Delete footer). Scroll the
    list - rows must blur and tint progressively, never get hard-covered.`}},__svelteCsf:{rawCode:`<div class="h-screen bg-layer-background">
  <div class="h-full overflow-y-auto px-m pt-6 pb-40">
    <div class="flex flex-col gap-2xs">
      {#each Array.from({ length: 18 }, (_, i) => i + 1) as n (n)}
        <div class="flex w-full items-center justify-between rounded-m bg-layer-01 px-l py-l">
          <div class="flex flex-col gap-3xs">
            <span class="typography-label-regular text-text-secondary">{n % 2 === 0 ? 'Break' : 'Interval'}</span>
            <span class="typography-body-bold text-text">{n}:00</span>
          </div>
          <span class="typography-body-regular text-text-secondary">Row {n} - scrolls under the footer</span>
        </div>
      {/each}
    </div>
  </div>

  <Footer showCloseButton onCloseClick={() => {}}>
    <Button label="Save" kind="primary" size="large" onclick={() => {}} />
    {#snippet right()}
      <Button label="Delete" kind="danger" size="large" onclick={() => {}} />
    {/snippet}
  </Footer>
</div>`}},children:(e,t)=>{var n=Se(),r=o(n),i=o(r);s(i,4,()=>Array.from({length:18},(e,t)=>t+1),e=>e,(e,t)=>{var n=xe(),r=o(n),i=o(r),a=o(i,!0);S(i);var s=D(i,2),c=o(s);S(s),S(r);var l=D(r,2),u=o(l);S(l),S(n),_(()=>{m(a,t%2==0?`Break`:`Interval`),m(c,`${t??``}:00`),m(u,`Row ${t??``} - scrolls under the footer`)}),C(e,n)}),S(i),S(r),F(D(r,2),{showCloseButton:!0,onCloseClick:()=>{},right:e=>{N(e,{label:`Delete`,kind:`danger`,size:`large`,onclick:()=>{}})},children:(e,t)=>{N(e,{label:`Save`,kind:`primary`,size:`large`,onclick:()=>{}})},$$slots:{right:!0,default:!0}}),S(n),C(e,n)},$$slots:{default:!0}}),Y(D(i,2),{name:`Overview`,asChild:!0,parameters:{controls:{disable:!0},docs:{description:{story:`Overview: every Figma footer kind (rendered in-flow so they stack).`}},__svelteCsf:{rawCode:`<div class="flex flex-col gap-6">
  <!-- Default: maximize control + centered primary action. -->
  <Footer class="relative bottom-auto" left={maximizeButton}>
    <Button label="Start workout" kind="primary" size="large" onclick={() => {}} />
  </Footer>

  <!-- Timer: settings (left), centered playback cluster, restart (right). -->
  <Footer class="relative bottom-auto">
    {#snippet left()}
      <Button kind="ghost-light" size="large" icon={settingsIcon} aria-label="Settings" onclick={() => {}} />
    {/snippet}
    <div class="flex items-center gap-xs">
      <Button kind="ghost-light" size="large" icon={prevIcon} aria-label="Previous" onclick={() => {}} />
      <Button kind="ghost-light" size="large" icon={pauseIcon} aria-label="Pause" onclick={() => {}} />
      <Button kind="ghost-light" size="large" icon={skipIcon} aria-label="Skip" onclick={() => {}} />
    </div>
    {#snippet right()}
      <Button kind="ghost-light" size="large" icon={restartIcon} aria-label="Restart" onclick={() => {}} />
    {/snippet}
  </Footer>

  <!-- Edit: back, centered Save, danger Delete on the right. -->
  <Footer class="relative bottom-auto" showCloseButton onCloseClick={() => {}}>
    <Button label="Save" kind="primary" size="large" onclick={() => {}} />
    {#snippet right()}
      <Button label="Delete" kind="danger" size="large" onclick={() => {}} />
    {/snippet}
  </Footer>

  <!-- Edit - Color: centered color swatches, settings on the right. -->
  <Footer class="relative bottom-auto">
    <div class="flex items-center gap-xs">
      <ColorButton color="var(--color-primary)" shape="circle" />
      <ColorButton color="var(--color-secondary)" shape="square" />
      <ColorButton color="var(--color-tertiary)" shape="triangle" />
    </div>
    {#snippet right()}
      <Button kind="ghost-light" size="large" icon={settingsIcon} aria-label="Settings" onclick={() => {}} />
    {/snippet}
  </Footer>

  <!-- Workout Complete: hint label (left), centered Close, playback group (right). -->
  <Footer class="relative bottom-auto">
    {#snippet left()}
      <span class="typography-label-regular text-text whitespace-nowrap">Tap twice to end</span>
    {/snippet}
    <Button label="Close" kind="ghost-light" size="large" onclick={() => {}} />
    {#snippet right()}
      <Button kind="ghost-light" size="large" icon={prevIcon} aria-label="Previous" onclick={() => {}} />
      <Button kind="ghost-light" size="large" icon={skipIcon} aria-label="Skip" onclick={() => {}} />
    {/snippet}
  </Footer>
</div>`}},children:(e,t)=>{var n=Te(),r=o(n);F(r,{class:`relative bottom-auto`,get left(){return q},children:(e,t)=>{N(e,{label:`Start workout`,kind:`primary`,size:`large`,onclick:()=>{}})},$$slots:{default:!0}});var i=D(r,2);F(i,{class:`relative bottom-auto`,left:e=>{N(e,{kind:`ghost-light`,size:`large`,get icon(){return K},"aria-label":`Settings`,onclick:()=>{}})},right:e=>{N(e,{kind:`ghost-light`,size:`large`,get icon(){return be},"aria-label":`Restart`,onclick:()=>{}})},children:(e,t)=>{var n=X(),r=o(n);N(r,{kind:`ghost-light`,size:`large`,get icon(){return U},"aria-label":`Previous`,onclick:()=>{}});var i=D(r,2);N(i,{kind:`ghost-light`,size:`large`,get icon(){return W},"aria-label":`Pause`,onclick:()=>{}}),N(D(i,2),{kind:`ghost-light`,size:`large`,get icon(){return G},"aria-label":`Skip`,onclick:()=>{}}),S(n),C(e,n)},$$slots:{left:!0,right:!0,default:!0}});var a=D(i,2);F(a,{class:`relative bottom-auto`,showCloseButton:!0,onCloseClick:()=>{},right:e=>{N(e,{label:`Delete`,kind:`danger`,size:`large`,onclick:()=>{}})},children:(e,t)=>{N(e,{label:`Save`,kind:`primary`,size:`large`,onclick:()=>{}})},$$slots:{right:!0,default:!0}});var s=D(a,2);F(s,{class:`relative bottom-auto`,right:e=>{N(e,{kind:`ghost-light`,size:`large`,get icon(){return K},"aria-label":`Settings`,onclick:()=>{}})},children:(e,t)=>{var n=X(),r=o(n);P(r,{color:`var(--color-primary)`,shape:`circle`});var i=D(r,2);P(i,{color:`var(--color-secondary)`,shape:`square`}),P(D(i,2),{color:`var(--color-tertiary)`,shape:`triangle`}),S(n),C(e,n)},$$slots:{right:!0,default:!0}}),F(D(s,2),{class:`relative bottom-auto`,left:e=>{C(e,Ce())},right:e=>{var t=we(),n=c(t);N(n,{kind:`ghost-light`,size:`large`,get icon(){return U},"aria-label":`Previous`,onclick:()=>{}}),N(D(n,2),{kind:`ghost-light`,size:`large`,get icon(){return G},"aria-label":`Skip`,onclick:()=>{}}),C(e,t)},children:(e,t)=>{N(e,{label:`Close`,kind:`ghost-light`,size:`large`,onclick:()=>{}})},$$slots:{left:!0,right:!0,default:!0}}),S(n),C(e,n)},$$slots:{default:!0}}),C(e,n),x()}var H,U,W,G,be,K,q,J,Y,xe,Se,X,Ce,we,Te,Z,Q,Ee,De,Oe,$;e((()=>{T(),O(),k(),de(),ye(),me(),he(),M(),b(),ne(),H=e=>{le(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},U=e=>{ae(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},W=e=>{ce(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},G=e=>{se(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},be=e=>{ie(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},K=e=>{oe(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},q=e=>{N(e,{kind:`ghost-light`,size:`large`,get icon(){return H},"aria-label":`Toggle fullscreen`,onclick:()=>{}})},J={title:`lib/components/Footer`,component:F,parameters:{layout:`fullscreen`,fullBleed:!0,design:fe(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=8-1291`)},argTypes:{showCloseButton:{control:`boolean`}}},{Story:Y}=A(J),xe=h(`<div class="flex w-full items-center justify-between rounded-m bg-layer-01 px-l py-l"><div class="flex flex-col gap-3xs"><span class="typography-label-regular text-text-secondary"> </span> <span class="typography-body-bold text-text"> </span></div> <span class="typography-body-regular text-text-secondary"> </span></div>`),Se=h(`<div class="h-screen bg-layer-background"><div class="h-full overflow-y-auto px-m pt-6 pb-40"><div class="flex flex-col gap-2xs"></div></div> <!></div>`),X=h(`<div class="flex items-center gap-xs"><!> <!> <!></div>`),Ce=h(`<span class="typography-label-regular text-text whitespace-nowrap">Tap twice to end</span>`),we=h(`<!> <!>`,1),Te=h(`<div class="flex flex-col gap-6"><!> <!> <!> <!> <!></div>`),Z=h(`<!> <!> <!>`,1),V.__docgen={data:[],name:`Footer.stories.svelte`},Q=re(V,J),Ee=[`Playground`,`ScrollingContent`,`Overview`],De={...Q.Playground,tags:[`svelte-csf-v5`]},Oe={...Q.ScrollingContent,tags:[`svelte-csf-v5`]},$={...Q.Overview,tags:[`svelte-csf-v5`]}}))();export{$ as Overview,De as Playground,Oe as ScrollingContent,Ee as __namedExportsOrder,J as default};