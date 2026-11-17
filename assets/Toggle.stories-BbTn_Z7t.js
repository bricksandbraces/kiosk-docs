import{i as e}from"./preload-helper-xPQekRTU.js";import{$ as t,It as n,J as r,Lt as i,ct as a,dt as o,ft as s,hn as c,jt as l,ln as u,nn as d,s as f,t as p,tn as m,un as h,ut as g,yn as _,zt as v}from"./iframe-C4MCepU9.js";import{a as y,i as b,n as x,r as S,t as C}from"./create-runtime-stories-CcLRdlYp.js";import{R as w,Xt as T,u as E}from"./tabler-icons-svelte-C0ynVINq.js";import{n as D,t as O}from"./figmaDesign-BuxWJBGH.js";import{t as k}from"./icons-BcJUeXDE.js";import{n as A,t as j}from"./Toggle-C9vA8jUE.js";function M(e,t){d(t,!1),f();var o=B(),s=i(o);I(s,{name:`Playground`,args:{checked:!0,label:`Sound`},parameters:{docs:{description:{story:`Playground: every prop wired to live controls.`}},__svelteCsf:{rawCode:`<Toggle {...args} />`}}});var c=v(s,2);I(c,{name:`Overview`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Overview: all common variants composed in a single story.`}},__svelteCsf:{rawCode:`<div class="grid grid-cols-[auto_auto_auto] items-center gap-x-8 gap-y-6 typography-body-small-semibold text-text-secondary">
  <span></span>
  <span>Enabled</span>
  <span>Disabled</span>

  <span>On</span>
  <Toggle aria-label="On" checked />
  <Toggle aria-label="On, disabled" checked disabled />

  <span>Off</span>
  <Toggle aria-label="Off" />
  <Toggle aria-label="Off, disabled" disabled />

  <span>Icon per state</span>
  <Toggle aria-label="Icon per state" icon={checkIcon} checked />
  <Toggle aria-label="Icon per state, disabled" icon={checkIcon} disabled />

  <span>Same icon</span>
  <Toggle aria-label="Same icon" icon={powerIcon} checked />
  <Toggle aria-label="Same icon, disabled" icon={powerIcon} disabled />

  <span>Label</span>
  <Toggle label="Sound" checked />
  <Toggle label="Sound" disabled />

  <span>Label at end</span>
  <Toggle label="Sound" labelPosition="end" checked />
  <span></span>

  <label for="toggle-sound" class="typography-body-regular text-text">External label</label>
  <Toggle id="toggle-sound" checked />
  <span></span>
</div>`}},children:(e,t)=>{var r=L(),i=v(n(r),8);j(i,{"aria-label":`On`,checked:!0});var a=v(i,2);j(a,{"aria-label":`On, disabled`,checked:!0,disabled:!0});var o=v(a,4);j(o,{"aria-label":`Off`});var s=v(o,2);j(s,{"aria-label":`Off, disabled`,disabled:!0});var c=v(s,4);j(c,{"aria-label":`Icon per state`,get icon(){return N},checked:!0});var l=v(c,2);j(l,{"aria-label":`Icon per state, disabled`,get icon(){return N},disabled:!0});var d=v(l,4);j(d,{"aria-label":`Same icon`,get icon(){return P},checked:!0});var f=v(d,2);j(f,{"aria-label":`Same icon, disabled`,get icon(){return P},disabled:!0});var p=v(f,4);j(p,{label:`Sound`,checked:!0});var m=v(p,2);j(m,{label:`Sound`,disabled:!0});var _=v(m,4);j(_,{label:`Sound`,labelPosition:`end`,checked:!0}),j(v(_,6),{id:`toggle-sound`,checked:!0}),u(2),h(r),g(e,r)},$$slots:{default:!0}}),I(v(c,2),{name:`Sizes`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Sizes: small (52x32), medium (65x40) and large (78x48), on and off.`}},__svelteCsf:{rawCode:`<div class="grid grid-cols-[auto_auto_auto_auto] items-center gap-x-8 gap-y-6 typography-body-small-semibold text-text-secondary">
  <span></span>
  <span>On</span>
  <span>Off</span>
  <span>Disabled</span>
  {#each ['small', 'medium', 'large'] as const as size (size)}
    <span class="capitalize">{size}</span>
    <Toggle aria-label="{size}, on" {size} checked />
    <Toggle aria-label="{size}, off" {size} />
    <Toggle aria-label="{size}, disabled" {size} checked disabled />
  {/each}
  {#each ['small', 'medium', 'large'] as const as size (size)}
    <span class="capitalize">{size}, icon</span>
    <Toggle aria-label="{size}, icon, on" {size} icon={checkIcon} checked />
    <Toggle aria-label="{size}, icon, off" {size} icon={checkIcon} />
    <Toggle aria-label="{size}, icon, disabled" {size} icon={checkIcon} checked disabled />
  {/each}
</div>`}},children:(e,t)=>{var o=z(),s=v(n(o),8);r(s,0,()=>[`small`,`medium`,`large`],e=>e,(e,t)=>{var r=R(),o=i(r),s=n(o,!0);h(o);var c=v(o,2);j(c,{get"aria-label"(){return`${t??``}, on`},get size(){return t},checked:!0});var u=v(c,2);j(u,{get"aria-label"(){return`${t??``}, off`},get size(){return t}}),j(v(u,2),{get"aria-label"(){return`${t??``}, disabled`},get size(){return t},checked:!0,disabled:!0}),l(()=>a(s,t)),g(e,r)}),r(v(s,2),0,()=>[`small`,`medium`,`large`],e=>e,(e,t)=>{var r=R(),o=i(r),s=n(o);h(o);var c=v(o,2);j(c,{get"aria-label"(){return`${t??``}, icon, on`},get size(){return t},get icon(){return N},checked:!0});var u=v(c,2);j(u,{get"aria-label"(){return`${t??``}, icon, off`},get size(){return t},get icon(){return N}}),j(v(u,2),{get"aria-label"(){return`${t??``}, icon, disabled`},get size(){return t},get icon(){return N},checked:!0,disabled:!0}),l(()=>a(s,`${t??``}, icon`)),g(e,r)}),h(o),g(e,o)},$$slots:{default:!0}}),g(e,o),m()}var N,P,F,I,L,R,z,B,V,H,U,W,G;e((()=>{_(),y(),b(),D(),A(),k(),p(),x(),N=(e,n=c)=>{var r=o(),a=i(r),s=e=>{T(e,{stroke:2})},l=e=>{E(e,{stroke:2})};t(a,e=>{n()?e(s):e(l,-1)}),g(e,r)},P=e=>{w(e,{stroke:2})},F={title:`lib/components/Toggle`,component:j,parameters:{layout:`centered`,design:O(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=595-1712`)},argTypes:{size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},checked:{control:`boolean`},disabled:{control:`boolean`},label:{control:`text`},labelPosition:{control:`inline-radio`,options:[`start`,`end`]}}},{Story:I}=S(F),L=s(`<div class="grid grid-cols-[auto_auto_auto] items-center gap-x-8 gap-y-6 typography-body-small-semibold text-text-secondary"><span></span> <span>Enabled</span> <span>Disabled</span> <span>On</span> <!> <!> <span>Off</span> <!> <!> <span>Icon per state</span> <!> <!> <span>Same icon</span> <!> <!> <span>Label</span> <!> <!> <span>Label at end</span> <!> <span></span> <label for="toggle-sound" class="typography-body-regular text-text">External label</label> <!> <span></span></div>`),R=s(`<span class="capitalize"> </span> <!> <!> <!>`,1),z=s(`<div class="grid grid-cols-[auto_auto_auto_auto] items-center gap-x-8 gap-y-6 typography-body-small-semibold text-text-secondary"><span></span> <span>On</span> <span>Off</span> <span>Disabled</span> <!> <!></div>`),B=s(`<!> <!> <!>`,1),M.__docgen={data:[],name:`Toggle.stories.svelte`},V=C(M,F),H=[`Playground`,`Overview`,`Sizes`],U={...V.Playground,tags:[`svelte-csf-v5`]},W={...V.Overview,tags:[`svelte-csf-v5`]},G={...V.Sizes,tags:[`svelte-csf-v5`]}}))();export{W as Overview,U as Playground,G as Sizes,H as __namedExportsOrder,F as default};