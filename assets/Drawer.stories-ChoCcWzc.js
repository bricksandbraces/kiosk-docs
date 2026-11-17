import{i as e}from"./preload-helper-xPQekRTU.js";import{$ as t,Ct as n,Gt as r,It as i,Lt as a,P as o,Wt as s,ft as c,hn as l,nn as u,o as d,t as f,tn as p,un as m,ut as h,yn as g,zt as _}from"./iframe-C4MCepU9.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-CcLRdlYp.js";import{R as S,bn as ee,ut as te}from"./tabler-icons-svelte-C0ynVINq.js";import{n as ne,t as re}from"./figmaDesign-BuxWJBGH.js";import{t as C}from"./icons-BcJUeXDE.js";import{r as w,t as T}from"./Button-BRm4bu_4.js";import{n as E,t as D}from"./Card-Dk-FbZmx.js";import{n as O,t as k}from"./Drawer-CqZ2ZGXO.js";import{n as A,t as j}from"./Header-C5B97i-_.js";import{n as M,t as N}from"./List-D5lDjrhJ.js";function P(e,c){u(c,!0);function f(e,t){F.getChannel().emit(`updateStoryArgs`,{storyId:e,updatedArgs:{open:t}})}let g=r(!1);function v(e){let t=e.parentElement;t&&requestAnimationFrame(()=>{t.scrollTop=(t.scrollHeight-t.clientHeight)/2})}let y=Array.from({length:12},(e,t)=>({id:`w${t+1}`,title:`Workout ${t+1}`,subtitle:`${30+t*5}:00`}));var b=J(),x=a(b);V(x,{name:`Playground`,args:{open:!0,title:`Title`,onClose:()=>{}},template:(e,n=l,r=l)=>{var o=G(),s=a(o);k(s,d(n,{onClose:()=>f(r().id,!1),get footer(){return z},children:(e,t)=>{var n=U();N(i(n),{get items(){return y},onItemClick:()=>{}}),m(n),h(e,n)},$$slots:{default:!0}}));var c=_(s,2),u=e=>{var t=W();T(i(t),{label:`Open drawer`,kind:`primary`,size:`large`,onclick:()=>f(r().id,!0)}),m(t),h(e,t)};t(c,e=>{n().open||e(u)}),h(e,o)},$$slots:{template:!0},parameters:{docs:{description:{story:`Playground: the drawer wired to controls; close writes back to the arg.`}},__svelteCsf:{rawCode:`<Drawer {...args} onClose={() => setOpen(context.id, false)} {footer}>
  <div class="flex flex-col gap-2xs px-2xs">
    <List items={workouts} onItemClick={() => {}} />
  </div>
</Drawer>
{#if !args.open}
  <div class="flex h-screen items-center justify-center bg-layer-background">
    <Button label="Open drawer" kind="primary" size="large" onclick={() => setOpen(context.id, true)} />
  </div>
{/if}`}}});var S=_(x,2);V(S,{name:`Overview`,asChild:!0,parameters:{controls:{disable:!0},docs:{description:{story:`Overview: drawer over a realistic page - open it via the header's menu button
    to verify the slide-in/out animation against real content, with a body long
    enough to scroll under the footer fade.`}},__svelteCsf:{rawCode:`<div class="relative h-screen overflow-hidden bg-layer-background">
  <Header title="Workouts">
    {#snippet right()}
      <Button kind="ghost-light" size="large" icon={menuIcon} aria-label="Menu" onclick={() => (overviewOpen = true)} />
    {/snippet}
  </Header>
  <div class="flex gap-s px-m pt-24">
    <Card title="Storm 50" duration="50:00" onclick={() => {}} />
    <Card title="HIIT Bootcamp" duration="45:00" onclick={() => {}} />
  </div>

  <Drawer open={overviewOpen} onClose={() => (overviewOpen = false)} title="Title" {footer}>
    <div class="flex flex-col gap-2xs px-2xs">
      <List items={workouts} onItemClick={() => {}} />
    </div>
  </Drawer>
</div>`}},children:(e,t)=>{var r=K(),a=i(r);j(a,{title:`Workouts`,right:e=>{T(e,{kind:`ghost-light`,size:`large`,get icon(){return I},"aria-label":`Menu`,onclick:()=>s(g,!0)})},$$slots:{right:!0}});var o=_(a,2),c=i(o);D(c,{title:`Storm 50`,duration:`50:00`,onclick:()=>{}}),D(_(c,2),{title:`HIIT Bootcamp`,duration:`45:00`,onclick:()=>{}}),m(o),k(_(o,2),{get open(){return n(g)},onClose:()=>s(g,!1),title:`Title`,get footer(){return z},children:(e,t)=>{var n=U();N(i(n),{get items(){return y},onItemClick:()=>{}}),m(n),h(e,n)},$$slots:{default:!0}}),m(r),h(e,r)},$$slots:{default:!0}}),V(_(S,2),{name:`Scrolled`,asChild:!0,parameters:{controls:{disable:!0},docs:{description:{story:`Scrolled: body scrolled to the middle, so the list runs under the title row and
    the footer and both blur fades are visible at once.`}},__svelteCsf:{rawCode:`<div class="relative h-screen overflow-hidden bg-layer-background">
  <Drawer open onClose={() => {}} title="Title" {footer}>
    <div class="flex flex-col gap-2xs px-2xs" use:scrollBodyToMiddle>
      <List items={workouts} onItemClick={() => {}} />
    </div>
  </Drawer>
</div>`}},children:(e,t)=>{var n=q();k(i(n),{open:!0,onClose:()=>{},title:`Title`,get footer(){return z},children:(e,t)=>{var n=U();N(i(n),{get items(){return y},onItemClick:()=>{}}),m(n),o(n,e=>v?.(e)),h(e,n)},$$slots:{default:!0}}),m(n),h(e,n)},$$slots:{default:!0}}),h(e,b),p()}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{g(),v(),ne(),O(),f(),w(),E(),A(),M(),C(),y(),{addons:F}=__STORYBOOK_MODULE_PREVIEW_API__,I=e=>{te(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},L=e=>{ee(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},R=e=>{S(e,{class:`size-full text-layer-error`,stroke:1.5,"aria-hidden":`true`})},z=e=>{var t=H(),n=_(a(t),2),r=i(n);T(r,{kind:`ghost-light`,size:`large`,get icon(){return L},"aria-label":`Settings`,onclick:()=>{}}),T(_(r,2),{kind:`ghost-light`,size:`large`,get icon(){return R},"aria-label":`Power`,onclick:()=>{}}),m(n),h(e,t)},B={title:`lib/components/Drawer`,component:k,parameters:{layout:`fullscreen`,design:re(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=390-839`)},argTypes:{open:{control:`boolean`},title:{control:`text`},ariaLabel:{control:`text`},closeAriaLabel:{control:`text`}}},{Story:V}=b(B),H=c(`<span class="pointer-events-auto relative typography-label-regular text-text">v.1.0</span> <div class="pointer-events-auto relative flex items-center gap-2xs"><!> <!></div>`,1),U=c(`<div class="flex flex-col gap-2xs px-2xs"><!></div>`),W=c(`<div class="flex h-screen items-center justify-center bg-layer-background"><!></div>`),G=c(`<!> <!>`,1),K=c(`<div class="relative h-screen overflow-hidden bg-layer-background"><!> <div class="flex gap-s px-m pt-24"><!> <!></div> <!></div>`),q=c(`<div class="relative h-screen overflow-hidden bg-layer-background"><!></div>`),J=c(`<!> <!> <!>`,1),P.__docgen={data:[],name:`Drawer.stories.svelte`},Y=x(P,B),X=[`Playground`,`Overview`,`Scrolled`],Z={...Y.Playground,tags:[`svelte-csf-v5`]},Q={...Y.Overview,tags:[`svelte-csf-v5`]},$={...Y.Scrolled,tags:[`svelte-csf-v5`]}}))();export{Q as Overview,Z as Playground,$ as Scrolled,X as __namedExportsOrder,B as default};