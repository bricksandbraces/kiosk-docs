import{i as e}from"./preload-helper-xPQekRTU.js";import{Ct as t,Gt as n,It as r,Lt as i,Wt as a,Yt as o,ft as s,nn as c,t as l,tn as u,un as d,ut as f,yn as p,zt as m}from"./iframe-C4MCepU9.js";import{i as h,n as g,r as _,t as v}from"./create-runtime-stories-CcLRdlYp.js";import{g as y,in as b,m as x,nn as S,t as C}from"./tabler-icons-svelte-C0ynVINq.js";import{n as w,t as T}from"./figmaDesign-BuxWJBGH.js";import{n as E,t as D}from"./Slider-D4LgMHEY.js";function O(e,s){c(s,!0);let l=n(60),p=n(0),h=n(60),g=n(4500);var _=F(),v=i(_);{let e=o(()=>({value:60,orientation:`horizontal`,"aria-label":`Brightness`,icon:k,offIcon:A}));M(v,{name:`Playground`,get args(){return t(e)},parameters:{docs:{description:{story:`Playground: every prop wired to live controls.`}},__svelteCsf:{rawCode:`<Slider {...args} />`}}})}M(m(v,2),{name:`Overview`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Overview: both orientations, on/off icons at min, without icon, gradient and disabled.`}},__svelteCsf:{rawCode:`<div class="flex items-start gap-12 typography-body-small-semibold text-text-secondary">
  <div class="flex flex-col gap-3">
    <span>Horizontal</span>
    <Slider aria-label="Brightness" icon={bulb} offIcon={bulbOff} bind:value={brightness} />
    <span>Muted (at min)</span>
    <Slider aria-label="Volume" bind:value={volume}>
      {#snippet icon()}
        <IconVolume stroke={1.5} />
      {/snippet}
      {#snippet offIcon()}
        <IconVolumeOff stroke={1.5} />
      {/snippet}
    </Slider>
    <span>Without icon</span>
    <Slider aria-label="Brightness" bind:value={brightness} />
    <span>Temperature</span>
    <Slider
      aria-label="Color temperature"
      min={2700}
      max={9000}
      step={100}
      fill={KELVIN}
      track={KELVIN}
      formatValue={(k) => \`\${k} K\`}
      bind:value={kelvin}
    />
    <span>Disabled</span>
    <Slider aria-label="Brightness" icon={bulb} value={60} disabled />
  </div>
  <div class="flex flex-col gap-3">
    <span>Vertical</span>
    <Slider orientation="vertical" aria-label="Light" icon={bulb} offIcon={bulbOff} bind:value={light} />
  </div>
</div>`}},children:(e,n)=>{var i=P(),o=r(i),s=m(r(o),2);D(s,{"aria-label":`Brightness`,get icon(){return k},get offIcon(){return A},get value(){return t(l)},set value(e){a(l,e,!0)}});var c=m(s,4);D(c,{"aria-label":`Volume`,get value(){return t(p)},set value(e){a(p,e,!0)},icon:e=>{x(e,{stroke:1.5})},offIcon:e=>{y(e,{stroke:1.5})},$$slots:{icon:!0,offIcon:!0}});var u=m(c,4);D(u,{"aria-label":`Brightness`,get value(){return t(l)},set value(e){a(l,e,!0)}});var _=m(u,4);D(_,{"aria-label":`Color temperature`,min:2700,max:9e3,step:100,fill:N,track:N,formatValue:e=>`${e} K`,get value(){return t(g)},set value(e){a(g,e,!0)}}),D(m(_,4),{"aria-label":`Brightness`,get icon(){return k},value:60,disabled:!0}),d(o);var v=m(o,2);D(m(r(v),2),{orientation:`vertical`,"aria-label":`Light`,get icon(){return k},get offIcon(){return A},get value(){return t(h)},set value(e){a(h,e,!0)}}),d(v),d(i),f(e,i)},$$slots:{default:!0}}),f(e,_),u()}var k,A,j,M,N,P,F,I,L,R,z;e((()=>{p(),h(),C(),w(),E(),l(),g(),k=e=>{S(e,{stroke:1.5})},A=e=>{b(e,{stroke:1.5})},j={title:`lib/components/Slider`,component:D,parameters:{layout:`centered`,design:T(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=744-71`)},argTypes:{value:{control:{type:`range`,min:0,max:100}},min:{control:`number`},max:{control:`number`},step:{control:`number`},orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},fill:{control:`text`},track:{control:`text`},disabled:{control:`boolean`}}},{Story:M}=_(j),N=`linear-gradient(to right, #ffa957, #ffc58f, #ffe4ce, #fff6ed, #f3f2ff, #d6e1ff)`,P=s(`<div class="flex items-start gap-12 typography-body-small-semibold text-text-secondary"><div class="flex flex-col gap-3"><span>Horizontal</span> <!> <span>Muted (at min)</span> <!> <span>Without icon</span> <!> <span>Temperature</span> <!> <span>Disabled</span> <!></div> <div class="flex flex-col gap-3"><span>Vertical</span> <!></div></div>`),F=s(`<!> <!>`,1),O.__docgen={data:[],name:`Slider.stories.svelte`},I=v(O,j),L=[`Playground`,`Overview`],R={...I.Playground,tags:[`svelte-csf-v5`]},z={...I.Overview,tags:[`svelte-csf-v5`]}}))();export{z as Overview,R as Playground,L as __namedExportsOrder,j as default};