import{i as e}from"./preload-helper-xPQekRTU.js";import{Ct as t,It as n,J as r,Lt as i,ft as a,nn as o,qt as s,s as c,t as l,tn as u,un as d,ut as f,yn as p,zt as m}from"./iframe-C4FndJ61.js";import{a as h,i as g,n as _,r as v,t as y}from"./create-runtime-stories-IljpA6sF.js";import{H as b,J as x,X as S}from"./tabler-icons-svelte-COq1Ec1p.js";import{n as C,t as w}from"./figmaDesign-BuxWJBGH.js";import{t as T}from"./icons-CuoI_WWt.js";import{n as E,t as D}from"./SegmentedControl-DXVwUFqp.js";function O(e,a){o(a,!1);let l=[{value:`one`,label:`Play`,icon:k},{value:`two`,label:`Pause`,icon:A},{value:`three`,label:`Stop`,icon:j}];c();var p=z(),h=i(p);{let e=s(()=>({items:l,value:`one`,size:`large`,density:`default`,content:`label`,shape:`pill`,appearance:`primary`}));P(h,{name:`Playground`,get args(){return t(e)},parameters:{docs:{description:{story:`Playground: every prop wired to live controls.`}},__svelteCsf:{rawCode:`<SegmentedControl {...args} />`}}})}P(m(h,2),{name:`Overview`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Overview: all common variants composed in a single story.`}},__svelteCsf:{rawCode:`<div class="flex flex-col items-start gap-6">
  <div class="flex items-start gap-8">
    {#each ['primary', 'subtle'] as const as appearance (appearance)}
      <div class="flex flex-col items-start gap-6">
        {#each ['default', 'compact'] as const as density (density)}
          <div class="flex flex-col items-start gap-4">
            {#each ['large', 'medium', 'small'] as const as size (size)}
              <SegmentedControl aria-label="{appearance} {size} {density}" {items} value="one" {size} {density} {appearance} />
            {/each}
          </div>
        {/each}
      </div>
    {/each}
  </div>
  {#each ['pill', 'circle'] as const as shape (shape)}
    <div class="flex items-start gap-8">
      {#each ['primary', 'subtle'] as const as appearance (appearance)}
        <div class="flex flex-col items-start gap-4">
          {#each ['large', 'medium', 'small'] as const as size (size)}
            <SegmentedControl aria-label="{appearance} {size} icon only {shape}" items={iconItems} value="one" {size} {appearance} content="icon-only" {shape} />
          {/each}
        </div>
      {/each}
    </div>
  {/each}
  <SegmentedControl
    aria-label="View"
    items={[
      { value: 'day', label: 'Day' },
      { value: 'week', label: 'Week' },
      { value: 'month', label: 'Month' },
    ]}
    value="day"
  />
  <SegmentedControl
    aria-label="Two options"
    items={[
      { value: 'on', label: 'On' },
      { value: 'off', label: 'Off' },
    ]}
    value="off"
  />
  <SegmentedControl
    aria-label="With disabled item"
    items={[
      { value: 'a', label: 'Enabled' },
      { value: 'b', label: 'Selected' },
      { value: 'c', label: 'Disabled', disabled: true },
    ]}
    value="b"
  />
  <SegmentedControl aria-label="Fully disabled" {items} value="one" disabled />
</div>`}},children:(e,t)=>{var i=R(),a=n(i);r(a,4,()=>[`primary`,`subtle`],e=>e,(e,t)=>{var n=I();r(n,4,()=>[`default`,`compact`],e=>e,(e,n)=>{var i=F();r(i,4,()=>[`large`,`medium`,`small`],e=>e,(e,r)=>{D(e,{get"aria-label"(){return`${t??``} ${r??``} ${n??``}`},get items(){return M},value:`one`,get size(){return r},get density(){return n},get appearance(){return t}})}),d(i),f(e,i)}),d(n),f(e,n)}),d(a);var o=m(a,2);r(o,0,()=>[`pill`,`circle`],e=>e,(e,t)=>{var n=L();r(n,4,()=>[`primary`,`subtle`],e=>e,(e,n)=>{var i=F();r(i,4,()=>[`large`,`medium`,`small`],e=>e,(e,r)=>{D(e,{get"aria-label"(){return`${n??``} ${r??``} icon only ${t??``}`},get items(){return l},value:`one`,get size(){return r},get appearance(){return n},content:`icon-only`,get shape(){return t}})}),d(i),f(e,i)}),d(n),f(e,n)});var s=m(o,2);D(s,{"aria-label":`View`,items:[{value:`day`,label:`Day`},{value:`week`,label:`Week`},{value:`month`,label:`Month`}],value:`day`});var c=m(s,2);D(c,{"aria-label":`Two options`,items:[{value:`on`,label:`On`},{value:`off`,label:`Off`}],value:`off`});var u=m(c,2);D(u,{"aria-label":`With disabled item`,items:[{value:`a`,label:`Enabled`},{value:`b`,label:`Selected`},{value:`c`,label:`Disabled`,disabled:!0}],value:`b`}),D(m(u,2),{"aria-label":`Fully disabled`,get items(){return M},value:`one`,disabled:!0}),d(i),f(e,i)},$$slots:{default:!0}}),f(e,p),u()}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;e((()=>{p(),h(),g(),C(),E(),T(),l(),_(),k=e=>{x(e,{"aria-hidden":`true`})},A=e=>{S(e,{"aria-hidden":`true`})},j=e=>{b(e,{"aria-hidden":`true`})},M=[{value:`one`,label:`Item`},{value:`two`,label:`Item`},{value:`three`,label:`Item`}],N={title:`lib/components/SegmentedControl`,component:D,parameters:{layout:`centered`,design:w(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=286-5`)},argTypes:{size:{control:`inline-radio`,options:[`large`,`medium`,`small`]},density:{control:`inline-radio`,options:[`default`,`compact`]},content:{control:`inline-radio`,options:[`label`,`icon-only`]},shape:{control:`inline-radio`,options:[`pill`,`circle`]},appearance:{control:`inline-radio`,options:[`primary`,`subtle`]},disabled:{control:`boolean`}}},{Story:P}=v(N),F=a(`<div class="flex flex-col items-start gap-4"></div>`),I=a(`<div class="flex flex-col items-start gap-6"></div>`),L=a(`<div class="flex items-start gap-8"></div>`),R=a(`<div class="flex flex-col items-start gap-6"><div class="flex items-start gap-8"></div> <!> <!> <!> <!> <!></div>`),z=a(`<!> <!>`,1),O.__docgen={data:[],name:`SegmentedControl.stories.svelte`},B=y(O,N),V=[`Playground`,`Overview`],H={...B.Playground,tags:[`svelte-csf-v5`]},U={...B.Overview,tags:[`svelte-csf-v5`]}}))();export{U as Overview,H as Playground,V as __namedExportsOrder,N as default};