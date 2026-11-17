import{i as e}from"./preload-helper-xPQekRTU.js";import{Ct as t,D as n,It as r,J as i,Lt as a,O as o,ft as s,jt as c,nn as l,s as u,t as d,tn as f,un as p,ut as m,yn as h,zt as g}from"./iframe-C4MCepU9.js";import{a as _,i as v,n as y,r as b,t as x}from"./create-runtime-stories-CcLRdlYp.js";import{B as S}from"./tabler-icons-svelte-C0ynVINq.js";import{n as C,t as w}from"./figmaDesign-BuxWJBGH.js";import{t as T}from"./icons-BcJUeXDE.js";import{r as E,t as D}from"./Button-BRm4bu_4.js";function O(e,s){l(s,!1),u();var d=z(),h=a(d);P(h,{name:`Playground`,args:{kind:`primary`,size:`large`,width:`fixed`,label:`Start workout`,longPressDelay:600},parameters:{docs:{description:{story:`Playground: every prop wired to live controls.`}},__svelteCsf:{rawCode:`<Button {...args} />`}}}),P(g(h,2),{name:`Overview`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Overview: every kind × size, text and icon-only, plus the states. Hold a button to see pressed, keep holding for long-pressed.`}},__svelteCsf:{rawCode:`<div class="flex flex-col gap-6">
  {#each sizes as size (size)}
    <div class="flex flex-wrap items-center gap-6">
      {#each kinds as kind (kind)}
        <div class={kindGroup(kind)}>
          <Button {kind} {size} icon={plusIcon} label="Add" longPressDelay={600} />
          <Button {kind} {size} label="Button" longPressDelay={600} />
        </div>
      {/each}
    </div>
  {/each}
  <!-- Widths: fixed (56px side padding), hug (20px side padding), full (fills the 20rem column). -->
  {#each sizes as size (size)}
    <div class="flex flex-wrap items-center gap-6">
      <Button {size} width="fixed" label="Fixed" longPressDelay={600} />
      <Button {size} width="hug" label="Hug" longPressDelay={600} />
      <div class="w-80">
        <Button {size} width="full" label="Full" longPressDelay={600} />
      </div>
    </div>
  {/each}
  <div class="flex flex-wrap items-center gap-6">
    {#each kinds as kind (kind)}
      <div class={kindGroup(kind)}>
        <Button {kind} icon={plusIcon} label="Add" loading />
        <Button {kind} label="Button" loading />
      </div>
    {/each}
  </div>
  <div class="flex flex-wrap items-center gap-6">
    {#each kinds as kind (kind)}
      <div class={kindGroup(kind)}>
        <Button {kind} icon={plusIcon} label="Add" disabled />
        <Button {kind} label="Button" disabled />
      </div>
    {/each}
  </div>
  <!-- Ghosts without background: the surface only shows while pressed. -->
  <div class="flex flex-wrap items-center gap-6">
    <div class="flex items-center gap-3">
      <Button kind="ghost-light" background={false} icon={plusIcon} label="Add" longPressDelay={600} />
      <Button kind="ghost-light" background={false} label="Button" longPressDelay={600} />
    </div>
    <div class={kindGroup('ghost-dark')}>
      <Button kind="ghost-dark" background={false} icon={plusIcon} label="Add" longPressDelay={600} />
      <Button kind="ghost-dark" background={false} label="Button" longPressDelay={600} />
    </div>
  </div>
  <div class="flex flex-wrap items-center gap-3">
    <Button kind="ghost-light" size="small" label="I don't have a code" href="#" />
  </div>
  <!-- Button shapes: the \`--radius-button\` token as the floor timer sets it per organization; icon-only buttons stay circles. -->
  <div class="flex flex-wrap items-center gap-3">
    <div class="flex items-center gap-3" style="--radius-button: 0">
      <Button kind="primary" label="Sharp" longPressDelay={600} />
      <Button kind="primary" icon={plusIcon} label="Add" />
    </div>
    <div class="flex items-center gap-3" style="--radius-button: 0.1875rem">
      <Button kind="primary" label="Rounded" longPressDelay={600} />
      <Button kind="primary" icon={plusIcon} label="Add" />
    </div>
    <div class="flex items-center gap-3">
      <Button kind="primary" label="Pill" longPressDelay={600} />
      <Button kind="primary" icon={plusIcon} label="Add" />
    </div>
  </div>
</div>`}},children:(e,a)=>{var s=R(),l=r(s);i(l,1,()=>M,e=>e,(e,a)=>{var s=I();i(s,5,()=>A,e=>e,(e,i)=>{var s=F(),l=r(s);D(l,{get kind(){return t(i)},get size(){return t(a)},get icon(){return k},label:`Add`,longPressDelay:600}),D(g(l,2),{get kind(){return t(i)},get size(){return t(a)},label:`Button`,longPressDelay:600}),p(s),c(e=>n(s,1,e),[()=>o(j(t(i)))]),m(e,s)}),p(s),m(e,s)});var u=g(l,2);i(u,1,()=>M,e=>e,(e,n)=>{var i=L(),a=r(i);D(a,{get size(){return t(n)},width:`fixed`,label:`Fixed`,longPressDelay:600});var o=g(a,2);D(o,{get size(){return t(n)},width:`hug`,label:`Hug`,longPressDelay:600});var s=g(o,2);D(r(s),{get size(){return t(n)},width:`full`,label:`Full`,longPressDelay:600}),p(s),p(i),m(e,i)});var d=g(u,2);i(d,5,()=>A,e=>e,(e,i)=>{var a=F(),s=r(a);D(s,{get kind(){return t(i)},get icon(){return k},label:`Add`,loading:!0}),D(g(s,2),{get kind(){return t(i)},label:`Button`,loading:!0}),p(a),c(e=>n(a,1,e),[()=>o(j(t(i)))]),m(e,a)}),p(d);var f=g(d,2);i(f,5,()=>A,e=>e,(e,i)=>{var a=F(),s=r(a);D(s,{get kind(){return t(i)},get icon(){return k},label:`Add`,disabled:!0}),D(g(s,2),{get kind(){return t(i)},label:`Button`,disabled:!0}),p(a),c(e=>n(a,1,e),[()=>o(j(t(i)))]),m(e,a)}),p(f);var h=g(f,2),_=r(h),v=r(_);D(v,{kind:`ghost-light`,background:!1,get icon(){return k},label:`Add`,longPressDelay:600}),D(g(v,2),{kind:`ghost-light`,background:!1,label:`Button`,longPressDelay:600}),p(_);var y=g(_,2),b=r(y);D(b,{kind:`ghost-dark`,background:!1,get icon(){return k},label:`Add`,longPressDelay:600}),D(g(b,2),{kind:`ghost-dark`,background:!1,label:`Button`,longPressDelay:600}),p(y),p(h);var x=g(h,2);D(r(x),{kind:`ghost-light`,size:`small`,label:`I don't have a code`,href:`#`}),p(x);var S=g(x,2),C=r(S),w=r(C);D(w,{kind:`primary`,label:`Sharp`,longPressDelay:600}),D(g(w,2),{kind:`primary`,get icon(){return k},label:`Add`}),p(C);var T=g(C,2),E=r(T);D(E,{kind:`primary`,label:`Rounded`,longPressDelay:600}),D(g(E,2),{kind:`primary`,get icon(){return k},label:`Add`}),p(T);var O=g(T,2),N=r(O);D(N,{kind:`primary`,label:`Pill`,longPressDelay:600}),D(g(N,2),{kind:`primary`,get icon(){return k},label:`Add`}),p(O),p(S),p(s),c(e=>n(y,1,e),[()=>o(j(`ghost-dark`))]),m(e,s)},$$slots:{default:!0}}),m(e,d),f()}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;e((()=>{h(),_(),v(),C(),E(),T(),d(),y(),k=e=>{S(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},A=[`primary`,`outline`,`secondary`,`tertiary`,`primary-subtle`,`secondary-subtle`,`tertiary-subtle`,`ghost-light`,`ghost-dark`,`danger`,`danger-subtle`],j=e=>e===`ghost-dark`?`flex items-center gap-3 rounded-xl bg-layer-inverse p-xs`:`flex items-center gap-3`,M=[`large`,`medium`,`small`],N={title:`lib/components/Button`,component:D,parameters:{layout:`centered`,design:w(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=496-850`)},argTypes:{kind:{control:`select`,options:A},size:{control:`inline-radio`,options:M},width:{control:`inline-radio`,options:[`fixed`,`hug`,`full`]},disabled:{control:`boolean`},loading:{control:`boolean`},pressed:{control:`boolean`},longPressDelay:{control:`number`},background:{control:`boolean`}}},{Story:P}=b(N),F=s(`<div><!> <!></div>`),I=s(`<div class="flex flex-wrap items-center gap-6"></div>`),L=s(`<div class="flex flex-wrap items-center gap-6"><!> <!> <div class="w-80"><!></div></div>`),R=s(`<div class="flex flex-col gap-6"><!> <!> <div class="flex flex-wrap items-center gap-6"></div> <div class="flex flex-wrap items-center gap-6"></div> <div class="flex flex-wrap items-center gap-6"><div class="flex items-center gap-3"><!> <!></div> <div><!> <!></div></div> <div class="flex flex-wrap items-center gap-3"><!></div> <div class="flex flex-wrap items-center gap-3"><div class="flex items-center gap-3" style="--radius-button: 0"><!> <!></div> <div class="flex items-center gap-3" style="--radius-button: 0.1875rem"><!> <!></div> <div class="flex items-center gap-3"><!> <!></div></div></div>`),z=s(`<!> <!>`,1),O.__docgen={data:[],name:`Button.stories.svelte`},B=x(O,N),V=[`Playground`,`Overview`],H={...B.Playground,tags:[`svelte-csf-v5`]},U={...B.Overview,tags:[`svelte-csf-v5`]}}))();export{U as Overview,H as Playground,V as __namedExportsOrder,N as default};