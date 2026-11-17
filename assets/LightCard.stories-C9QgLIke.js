import{i as e}from"./preload-helper-xPQekRTU.js";import{Ct as t,It as n,J as r,Lt as i,Y as a,ft as o,hn as s,nn as c,o as l,qt as u,s as d,t as f,tn as p,un as m,ut as h,yn as g,zt as _}from"./iframe-C4MCepU9.js";import{a as v,i as y,n as b,r as x,t as S}from"./create-runtime-stories-CcLRdlYp.js";import{n as C,t as w}from"./figmaDesign-BuxWJBGH.js";import{n as T,t as E}from"./LightCard-rn2mF3cX.js";function D(e,t){k.getChannel().emit(`updateStoryArgs`,{storyId:e,updatedArgs:{selected:t}})}function O(e,o){c(o,!1),d();var f=z(),g=i(f);j(g,{name:`Playground`,args:{title:`Warm up`,subtitle:`Subtitle`,layout:`large`,selected:!1},template:(e,t=s,n=s)=>{E(e,l(t,{onchange:e=>D(n().id,e)}))},$$slots:{template:!0},parameters:{docs:{description:{story:`Playground: tap the card to toggle selection - the light switches on and off with it.`}},__svelteCsf:{rawCode:`<LightCard {...args} onchange={(selected) => setSelected(context.id, selected)} />`}}}),j(_(g,2),{name:`Overview`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Overview: every layout in enabled, disabled and selected, for both kinds, then custom light colors,
    the rainbow light and a danger subtitle. Tap a card to toggle it - the glow grows out of the light.`}},__svelteCsf:{rawCode:`<div class="flex flex-wrap gap-3xl">
  {#each kinds as kind (kind)}
    <div class="flex flex-col gap-2xl">
      {#each layouts as layout (layout)}
        <div class="flex items-start gap-2xl">
          {#each states as state, i (i)}
            <LightCard
              {kind}
              {layout}
              title="Title"
              subtitle="Subtitle"
              selected={state.selected}
              disabled={state.disabled}
            />
          {/each}
        </div>
      {/each}
    </div>
  {/each}
  <div class="flex flex-col gap-2xl">
    <div class="flex items-start gap-2xl">
      {#each colors as { title, color }, i (title)}
        <LightCard {title} subtitle="Light color" lightColor={color} selected={i % 2 === 0} />
      {/each}
    </div>
    <div class="flex items-start gap-2xl">
      <LightCard title="Rainbow" subtitle="Rainbow light" lightVariant="rainbow" selected />
      <LightCard title="Rainbow" subtitle="Rainbow light" lightVariant="rainbow" layout="vertical" selected />
      <LightCard title="Hall 2" subtitle="Not reachable" subtitleTone="danger" layout="horizontal" />
      <LightCard title="Hall 3" subtitle="Not reachable" subtitleTone="danger" layout="horizontal" selected />
    </div>
  </div>
</div>`}},children:(e,i)=>{var o=R(),s=n(o);r(s,1,()=>N,e=>e,(e,n)=>{var i=L();r(i,5,()=>M,e=>e,(e,i)=>{var o=I();r(o,5,()=>P,a,(e,r)=>{E(e,{get kind(){return t(n)},get layout(){return t(i)},title:`Title`,subtitle:`Subtitle`,get selected(){return t(r).selected},get disabled(){return t(r).disabled}})}),m(o),h(e,o)}),m(i),h(e,i)});var c=_(s,2),l=n(c);r(l,7,()=>F,({title:e,color:t})=>e,(e,n,r)=>{let i=()=>t(n).title,a=()=>t(n).color;{let n=u(()=>t(r)%2==0);E(e,{get title(){return i()},subtitle:`Light color`,get lightColor(){return a()},get selected(){return t(n)}})}}),m(l);var d=_(l,2),f=n(d);E(f,{title:`Rainbow`,subtitle:`Rainbow light`,lightVariant:`rainbow`,selected:!0});var p=_(f,2);E(p,{title:`Rainbow`,subtitle:`Rainbow light`,lightVariant:`rainbow`,layout:`vertical`,selected:!0});var g=_(p,2);E(g,{title:`Hall 2`,subtitle:`Not reachable`,subtitleTone:`danger`,layout:`horizontal`}),E(_(g,2),{title:`Hall 3`,subtitle:`Not reachable`,subtitleTone:`danger`,layout:`horizontal`,selected:!0}),m(d),m(c),m(o),h(e,o)},$$slots:{default:!0}}),h(e,f),p()}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;e((()=>{g(),v(),y(),C(),T(),f(),b(),{addons:k}=__STORYBOOK_MODULE_PREVIEW_API__,A={title:`lib/components/LightCard`,component:E,parameters:{layout:`centered`,design:w(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=642-4155`)},argTypes:{tilt:{control:`boolean`},pressEffect:{control:`inline-radio`,options:[`tilt`,`shrink`]},title:{control:`text`},subtitle:{control:`text`},layout:{control:`inline-radio`,options:[`large`,`medium`,`medium-reversed`,`horizontal`,`vertical`]},kind:{control:`inline-radio`,options:[`default`,`variant`]},selected:{control:`boolean`},disabled:{control:`boolean`},lightVariant:{control:`inline-radio`,options:[`solid`,`rainbow`]},lightOn:{control:`boolean`},lightColor:{control:`color`},subtitleTone:{control:`inline-radio`,options:[`default`,`danger`]}}},{Story:j}=x(A),M=[`large`,`medium`,`medium-reversed`,`horizontal`,`vertical`],N=[`default`,`variant`],P=[{selected:!1,disabled:!1},{selected:!1,disabled:!0},{selected:!0,disabled:!1}],F=[{title:`Warm up`,color:`#f3b9a0`},{title:`Interval`,color:`#ace7cb`},{title:`Break`,color:`#f6e03a`},{title:`Cool down`,color:`#7fb4f0`}],I=o(`<div class="flex items-start gap-2xl"></div>`),L=o(`<div class="flex flex-col gap-2xl"></div>`),R=o(`<div class="flex flex-wrap gap-3xl"><!> <div class="flex flex-col gap-2xl"><div class="flex items-start gap-2xl"></div> <div class="flex items-start gap-2xl"><!> <!> <!> <!></div></div></div>`),z=o(`<!> <!>`,1),O.__docgen={data:[],name:`LightCard.stories.svelte`},B=S(O,A),V=[`Playground`,`Overview`],H={...B.Playground,tags:[`svelte-csf-v5`]},U={...B.Overview,tags:[`svelte-csf-v5`]}}))();export{U as Overview,H as Playground,V as __namedExportsOrder,A as default};