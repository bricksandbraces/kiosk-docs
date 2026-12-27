import{i as e}from"./preload-helper-xPQekRTU.js";import{$ as t,Ct as n,Gt as r,It as i,J as a,Lt as o,Wt as s,Yt as c,a as l,at as u,ct as d,ft as f,hn as p,i as m,jt as ee,l as te,nn as h,o as g,t as _,tn as v,un as y,ut as b,yn as x,zt as S}from"./iframe-C4FndJ61.js";import{i as C,n as w,r as T,t as E}from"./create-runtime-stories-IljpA6sF.js";import{R as ne,bn as re,gt as D,ut as ie}from"./tabler-icons-svelte-COq1Ec1p.js";import{n as ae,t as oe}from"./figmaDesign-BuxWJBGH.js";import{n as se,t as ce}from"./icons-CuoI_WWt.js";import{r as le,t as O}from"./Button-CwkuoTjB.js";import{n as ue,t as k}from"./Card-CkG2sW4m.js";import{n as de,t as fe}from"./Drawer-BUadJGip.js";import{n as pe,t as me}from"./Header-BDHHzdzt.js";import{n as he,t as ge}from"./MenuItem-ClAVzCyJ.js";function A(e,c){h(c,!0);let f=e=>{var n=N(),r=o(n),a=i(r,!0);y(r);var s=S(r,2),l=e=>{var t=M();u(i(t),()=>c.actions),y(t),b(e,t)};t(s,e=>{c.actions&&e(l)}),ee(()=>d(a,c.version??``)),b(e,n)},p=m(c,`title`,3,`Orapulse Apps`),_=m(c,`ariaLabel`,3,`Menu`),x=m(c,`closeAriaLabel`,3,`Close menu`),C=l(c,j),w=r(null),T=r(null);function E(e){if(!n(T))return;let t=Array.from(n(T).querySelectorAll(`button:not(:disabled)`));if(t.length===0)return;let r=document.activeElement,i=r?t.indexOf(r):-1,a=null;switch(e.key){case`ArrowDown`:a=i<0?0:(i+1)%t.length;break;case`ArrowUp`:a=i<0?t.length-1:(i-1+t.length)%t.length;break;case`Home`:a=0;break;case`End`:a=t.length-1;break}a!==null&&(e.preventDefault(),t[a].focus())}te(fe(e,g({get open(){return c.open},get onClose(){return c.onClose},get title(){return p()},get ariaLabel(){return _()},get closeAriaLabel(){return x()},get footer(){return f},get class(){return c.class},onkeydown:E},()=>C,{get ref(){return n(T)},set ref(e){s(T,e,!0)},children:(e,t)=>{var r=P();a(r,21,()=>c.items,e=>e.id,(e,t)=>{ge(e,{get label(){return n(t).label},get description(){return n(t).description},get icon(){return n(t).icon},get selected(){return n(t).selected},get disabled(){return n(t).disabled},get tag(){return n(t).tag},onclick:()=>{c.onItemClick?.(n(t).id),n(w)?.close()}})}),y(r),b(e,r)},$$slots:{default:!0}})),e=>s(w,e,!0),()=>n(w)),v()}var j,M,N,P,_e=e((()=>{x(),_(),de(),he(),j=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`onClose`,`title`,`items`,`onItemClick`,`version`,`actions`,`ariaLabel`,`closeAriaLabel`,`class`]),M=f(`<div class="pointer-events-auto relative flex items-center gap-2xs"><!></div>`),N=f(`<span class="pointer-events-auto relative typography-label-regular text-text"> </span> <!>`,1),P=f(`<div class="flex flex-col gap-2xs pl-2xs"></div>`),A.__docgen={data:[{name:`open`,visibility:`public`,keywords:[{name:`required`,description:``}],kind:`let`,type:{kind:`type`,type:`boolean`,text:`boolean`},static:!1,readonly:!1},{name:`onClose`,visibility:`public`,keywords:[{name:`required`,description:``}],kind:`let`,type:{kind:`function`,text:`() => void`},static:!1,readonly:!1},{name:`title`,visibility:`public`,description:`Drawer heading.`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1,defaultValue:`"Orapulse Apps"`},{name:`items`,visibility:`public`,keywords:[{name:`required`,description:``}],kind:`let`,type:{kind:`type`,type:`array`,text:`MenuItemConfig[]`},static:!1,readonly:!1},{name:`onItemClick`,visibility:`public`,description:`Fired for enabled items; the drawer closes afterwards.`,keywords:[],kind:`let`,type:{kind:`function`,text:`(id: string) => void`},static:!1,readonly:!1},{name:`version`,visibility:`public`,description:`Version string in the footer (e.g. "v.1.0").`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1},{name:`actions`,visibility:`public`,description:`Footer action buttons (rendered bottom-right).`,keywords:[],kind:`let`,type:{kind:`function`,text:`Snippet<[]>`},static:!1,readonly:!1},{name:`ariaLabel`,visibility:`public`,description:`Aria label for the dialog.`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1,defaultValue:`"Menu"`},{name:`closeAriaLabel`,visibility:`public`,description:`Aria label for the close button.`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1,defaultValue:`"Close menu"`},{name:`class`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1}],name:`Menu.svelte`}}));function F(e,a){h(a,!0);function l(e,t){I.getChannel().emit(`updateStoryArgs`,{storyId:e,updatedArgs:{open:t}})}let u=r(!1);var d=q(),f=o(d);K(f,{name:`Playground`,args:{open:!0,items:[],onClose:()=>{}},template:(e,r=p,a=p)=>{var s=q(),u=o(s);{let e=c(()=>[{id:`workouts`,label:`Workouts`,description:`All your predesigned workouts.`,icon:L},{id:`session-timer`,label:`Session Timer`,description:`Set a one-time-timer.`,icon:R},{id:`session-workout`,label:`Session Workout`,description:`Design a one-time-workout.`,icon:z,selected:!0},{id:`loop`,label:`Loop`,description:`Display information within your studio.`,icon:B,disabled:!0,tag:`SOON`}]);A(u,g(r,{onClose:()=>l(a().id,!1),version:`v.1.0`,get actions(){return W},get items(){return n(e)}}))}var d=S(u,2),f=e=>{var t=J();O(i(t),{label:`Open menu`,kind:`primary`,size:`large`,onclick:()=>l(a().id,!0)}),y(t),b(e,t)};t(d,e=>{r().open||e(f)}),b(e,s)},$$slots:{template:!0},parameters:{docs:{description:{story:`Playground: the apps drawer wired to controls; close writes back to the arg.`}},__svelteCsf:{rawCode:`<Menu
  {...args}
  onClose={() => setOpen(context.id, false)}
  version="v.1.0"
  actions={footerActions}
  items={[
    {
      id: 'workouts',
      label: 'Workouts',
      description: 'All your predesigned workouts.',
      icon: workoutsIcon,
    },
    {
      id: 'session-timer',
      label: 'Session Timer',
      description: 'Set a one-time-timer.',
      icon: sessionTimerIcon,
    },
    {
      id: 'session-workout',
      label: 'Session Workout',
      description: 'Design a one-time-workout.',
      icon: sessionWorkoutIcon,
      selected: true,
    },
    {
      id: 'loop',
      label: 'Loop',
      description: 'Display information within your studio.',
      icon: loopIcon,
      disabled: true,
      tag: 'SOON',
    },
  ]}
/>
{#if !args.open}
  <div class="flex h-screen items-center justify-center bg-layer-background">
    <Button label="Open menu" kind="primary" size="large" onclick={() => setOpen(context.id, true)} />
  </div>
{/if}`}}}),K(S(f,2),{name:`Overview`,asChild:!0,parameters:{controls:{disable:!0},docs:{description:{story:`Overview: drawer over a realistic page - open it via the header's menu button
    to verify the slide-in/out animation against real content.`}},__svelteCsf:{rawCode:`<div class="relative h-screen overflow-hidden bg-layer-background">
  <Header title="Workouts">
    {#snippet right()}
      <Button kind="ghost-light" size="large" icon={menuIcon} aria-label="Menu" onclick={() => (overviewOpen = true)} />
    {/snippet}
  </Header>
  <div class="flex gap-s px-m pt-24">
    <Card title="Storm 50" duration="50:00" onclick={() => {}} />
    <Card title="HIIT Bootcamp" duration="45:00" onclick={() => {}} />
  </div>

  <Menu
    open={overviewOpen}
    onClose={() => (overviewOpen = false)}
    version="v.1.0"
    actions={footerActions}
    items={[
      {
        id: 'workouts',
        label: 'Workouts',
        description: 'All your predesigned workouts.',
        icon: workoutsIcon,
      },
      {
        id: 'session-timer',
        label: 'Session Timer',
        description: 'Set a one-time-timer.',
        icon: sessionTimerIcon,
      },
      {
        id: 'session-workout',
        label: 'Session Workout',
        description: 'Design a one-time-workout.',
        icon: sessionWorkoutIcon,
        selected: true,
      },
      {
        id: 'loop',
        label: 'Loop',
        description: 'Display information within your studio.',
        icon: loopIcon,
        disabled: true,
        tag: 'SOON',
      },
    ]}
  />
</div>`}},children:(e,t)=>{var r=Y(),a=i(r);me(a,{title:`Workouts`,right:e=>{O(e,{kind:`ghost-light`,size:`large`,get icon(){return V},"aria-label":`Menu`,onclick:()=>s(u,!0)})},$$slots:{right:!0}});var o=S(a,2),l=i(o);k(l,{title:`Storm 50`,duration:`50:00`,onclick:()=>{}}),k(S(l,2),{title:`HIIT Bootcamp`,duration:`45:00`,onclick:()=>{}}),y(o);var d=S(o,2);{let e=c(()=>[{id:`workouts`,label:`Workouts`,description:`All your predesigned workouts.`,icon:L},{id:`session-timer`,label:`Session Timer`,description:`Set a one-time-timer.`,icon:R},{id:`session-workout`,label:`Session Workout`,description:`Design a one-time-workout.`,icon:z,selected:!0},{id:`loop`,label:`Loop`,description:`Display information within your studio.`,icon:B,disabled:!0,tag:`SOON`}]);A(d,{get open(){return n(u)},onClose:()=>s(u,!1),version:`v.1.0`,get actions(){return W},get items(){return n(e)}})}y(r),b(e,r)},$$slots:{default:!0}}),b(e,d),v()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{x(),C(),ae(),_e(),_(),le(),pe(),ue(),ce(),w(),{addons:I}=__STORYBOOK_MODULE_PREVIEW_API__,L=e=>{D(e,{stroke:1.5,"aria-hidden":`true`})},R=e=>{D(e,{stroke:1.5,"aria-hidden":`true`})},z=e=>{se(e,{class:`size-6`,stroke:1.5,"aria-hidden":`true`})},B=e=>{D(e,{stroke:1.5,"aria-hidden":`true`})},V=e=>{ie(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},H=e=>{re(e,{class:`size-full`,stroke:1.5,"aria-hidden":`true`})},U=e=>{ne(e,{class:`size-full text-layer-error`,stroke:1.5,"aria-hidden":`true`})},W=e=>{var t=q(),n=o(t);O(n,{kind:`ghost-light`,size:`large`,get icon(){return H},"aria-label":`Settings`,onclick:()=>{}}),O(S(n,2),{kind:`ghost-light`,size:`large`,get icon(){return U},"aria-label":`Power`,onclick:()=>{}}),b(e,t)},G={title:`lib/components/Menu`,component:A,parameters:{layout:`fullscreen`,design:oe(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=390-839`)},argTypes:{open:{control:`boolean`}}},{Story:K}=T(G),q=f(`<!> <!>`,1),J=f(`<div class="flex h-screen items-center justify-center bg-layer-background"><!></div>`),Y=f(`<div class="relative h-screen overflow-hidden bg-layer-background"><!> <div class="flex gap-s px-m pt-24"><!> <!></div> <!></div>`),F.__docgen={data:[],name:`Menu.stories.svelte`},X=E(F,G),Z=[`Playground`,`Overview`],Q={...X.Playground,tags:[`svelte-csf-v5`]},$={...X.Overview,tags:[`svelte-csf-v5`]}}))();export{$ as Overview,Q as Playground,Z as __namedExportsOrder,G as default};