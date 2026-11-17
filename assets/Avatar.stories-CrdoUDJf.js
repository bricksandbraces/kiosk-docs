import{i as e}from"./preload-helper-xPQekRTU.js";import{Ct as t,Gt as n,It as r,J as i,Lt as a,Vt as o,Wt as s,Yt as c,ft as l,nn as u,t as d,tn as f,un as p,ut as m,yn as h,zt as g}from"./iframe-C4MCepU9.js";import{i as _,n as v,r as y,t as b}from"./create-runtime-stories-CcLRdlYp.js";import{n as x,t as S}from"./figmaDesign-BuxWJBGH.js";import{n as C,t as w}from"./Avatar-CeZWz3Z6.js";function T(e,l){u(l,!0);let d=[`Lena Hoffmann`,`Jonas Weber`,`Aylin Demir`,`Malik Osei`],h=n(o([`Jonas Weber`]));function _(e){s(h,t(h).includes(e)?t(h).filter(t=>t!==e):[...t(h),e],!0)}var v=N(),y=a(v);k(y,{name:`Playground`,args:{name:`Lena Hoffmann`,size:`medium`,selected:!1,longPressDelay:600,onclick:()=>{}},parameters:{docs:{description:{story:`Playground: every prop wired to live controls.`}},__svelteCsf:{rawCode:`<Avatar {...args} />`}}}),k(g(y,2),{name:`Overview`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Overview: initials, photo, broken photo (falls back to initials) and selected, in every size; then the interactive ones - hold one to see pressed, keep holding for long-pressed, tap to toggle.`}},__svelteCsf:{rawCode:`<div class="flex flex-col gap-6">
  {#each sizes as size (size)}
    <div class="flex flex-wrap items-center gap-6">
      <Avatar {size} name="Lena Hoffmann" />
      <Avatar {size} name="Jonas Weber" src={photo} />
      <Avatar {size} name="Aylin Demir" src="/missing-photo.jpg" />
      <Avatar {size} name="Malik Osei" selected />
      <Avatar {size} name="Sophie" />
    </div>
  {/each}
  {#each sizes as size (size)}
    <div class="flex flex-wrap items-center gap-6">
      {#each people as name (name)}
        <Avatar
          {size}
          {name}
          src={name === 'Aylin Demir' ? photo : undefined}
          selected={checkedIn.includes(name)}
          longPressDelay={600}
          onclick={() => toggle(name)}
        />
      {/each}
      <Avatar {size} name="Paul Richter" href="#" />
      <Avatar {size} name="Emma Schulz" onclick={() => {}} disabled />
    </div>
  {/each}
</div>`}},children:(e,n)=>{var a=M(),o=r(a);i(o,16,()=>E,e=>e,(e,t)=>{var n=A(),i=r(n);w(i,{get size(){return t},name:`Lena Hoffmann`});var a=g(i,2);w(a,{get size(){return t},name:`Jonas Weber`,get src(){return D}});var o=g(a,2);w(o,{get size(){return t},name:`Aylin Demir`,src:`/missing-photo.jpg`});var s=g(o,2);w(s,{get size(){return t},name:`Malik Osei`,selected:!0}),w(g(s,2),{get size(){return t},name:`Sophie`}),p(n),m(e,n)}),i(g(o,2),16,()=>E,e=>e,(e,n)=>{var a=j(),o=r(a);i(o,16,()=>d,e=>e,(e,r)=>{{let i=c(()=>r===`Aylin Demir`?D:void 0),a=c(()=>t(h).includes(r));w(e,{get size(){return n},get name(){return r},get src(){return t(i)},get selected(){return t(a)},longPressDelay:600,onclick:()=>_(r)})}});var s=g(o,2);w(s,{get size(){return n},name:`Paul Richter`,href:`#`}),w(g(s,2),{get size(){return n},name:`Emma Schulz`,onclick:()=>{},disabled:!0}),p(a),m(e,a)}),p(a),m(e,a)},$$slots:{default:!0}}),m(e,v),f()}var E,D,O,k,A,j,M,N,P,F,I,L;e((()=>{h(),_(),x(),C(),d(),v(),E=[`large`,`medium`,`small`],D=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b8a0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%237a4fd6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2225%22%20r%3D%2211%22%20fill%3D%22%23fbe3d6%22%2F%3E%3Cpath%20d%3D%22M10%2064c2-14%2011-21%2022-21s20%207%2022%2021z%22%20fill%3D%22%23fbe3d6%22%2F%3E%3C%2Fsvg%3E`,O={title:`lib/components/Avatar`,component:w,parameters:{layout:`centered`,design:S(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=730-98`)},argTypes:{size:{control:`inline-radio`,options:E},selected:{control:`boolean`},disabled:{control:`boolean`},longPressDelay:{control:`number`},src:{control:`text`}}},{Story:k}=y(O),A=l(`<div class="flex flex-wrap items-center gap-6"><!> <!> <!> <!> <!></div>`),j=l(`<div class="flex flex-wrap items-center gap-6"><!> <!> <!></div>`),M=l(`<div class="flex flex-col gap-6"><!> <!></div>`),N=l(`<!> <!>`,1),T.__docgen={data:[],name:`Avatar.stories.svelte`},P=b(T,O),F=[`Playground`,`Overview`],I={...P.Playground,tags:[`svelte-csf-v5`]},L={...P.Overview,tags:[`svelte-csf-v5`]}}))();export{L as Overview,I as Playground,F as __namedExportsOrder,O as default};