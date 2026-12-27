import{i as e}from"./preload-helper-xPQekRTU.js";import{Lt as t,fn as n,ft as r,nn as i,o as a,s as o,t as s,tn as c,ut as l,yn as u,zt as d}from"./iframe-C4FndJ61.js";import{a as f,i as p,n as m,r as h,t as g}from"./create-runtime-stories-IljpA6sF.js";import{Pt as _}from"./tabler-icons-svelte-COq1Ec1p.js";import{t as v}from"./icons-CuoI_WWt.js";import{n as y,t as b}from"./Avatar-DLhhdaqw.js";import{n as x,t as S}from"./Badge-CfjlNEhX.js";import{n as C,t as w}from"./DataTable-Dw62xKh8.js";import{i as T,n as E,r as D,t as O}from"./DataTableCell-BVCxqS_a.js";function k(e,r){i(r,!1),o();var s=N(),u=t(s);j(u,{name:`Playground`,args:{kind:`title`,text:`Strength Circuit`,subtitle:`Coach Jonas · 60 min`,align:`start`},template:(e,t)=>{let r=()=>n(t?.(),[`children`]);w(e,{"aria-label":`Zelle`,columns:[`minmax(0,1fr)`],children:(e,t)=>{D(e,{children:(e,t)=>{O(e,a(r))},$$slots:{default:!0}})},$$slots:{default:!0}})},$$slots:{template:!0},parameters:{docs:{description:{story:`Playground: one cell in a 64px row.`}},__svelteCsf:{rawCode:`<DataTable aria-label="Zelle" columns={['minmax(0,1fr)']}>
  <DataTableRow><DataTableCell {...args} /></DataTableRow>
</DataTable>`}}}),j(d(u,2),{name:`Overview`,asChild:!0,parameters:{controls:{disable:!0},docs:{description:{story:`Overview: every kind, and leading / trailing / custom content.`}},__svelteCsf:{rawCode:`<DataTable class="max-w-[40rem]" aria-label="Zellen" columns={['10rem', 'minmax(0,1fr)']}>
  <DataTableRow><DataTableCell text="kind=text" /><DataTableCell text="Coach Jonas" /></DataTableRow>
  <DataTableRow><DataTableCell text="kind=title" /><DataTableCell kind="title" text="Strength Circuit" subtitle="Coach Jonas · 60 min" /></DataTableRow>
  <DataTableRow><DataTableCell text="kind=numeric" /><DataTableCell kind="numeric" text="12/16" /></DataTableRow>
  <DataTableRow><DataTableCell text="kind=display" /><DataTableCell kind="display" text="09:30" /></DataTableRow>
  <DataTableRow>
    <DataTableCell text="leading avatar" />
    <DataTableCell kind="title" text="Anna Schulz">
      {#snippet leading()}<Avatar name="Anna Schulz" size="small" />{/snippet}
    </DataTableCell>
  </DataTableRow>
  <DataTableRow>
    <DataTableCell text="leading icon" />
    <DataTableCell kind="numeric" text="45:00">
      {#snippet leading()}<ClockIcon class="size-4 text-icon" stroke={1.5} aria-hidden="true" />{/snippet}
    </DataTableCell>
  </DataTableRow>
  <DataTableRow>
    <DataTableCell text="trailing badge" />
    <DataTableCell kind="title" text="Hyrox Prep">
      {#snippet trailing()}<Badge label="Aktiv" />{/snippet}
    </DataTableCell>
  </DataTableRow>
  <DataTableRow>
    <DataTableCell text="custom children" />
    <DataTableCell><span class="typography-body-small-semibold text-primary">Läuft</span></DataTableCell>
  </DataTableRow>
</DataTable>`}},children:(e,n)=>{w(e,{class:`max-w-[40rem]`,"aria-label":`Zellen`,columns:[`10rem`,`minmax(0,1fr)`],children:(e,n)=>{var r=F(),i=t(r);D(i,{children:(e,n)=>{var r=M(),i=t(r);O(i,{text:`kind=text`}),O(d(i),{text:`Coach Jonas`}),l(e,r)},$$slots:{default:!0}});var a=d(i,2);D(a,{children:(e,n)=>{var r=M(),i=t(r);O(i,{text:`kind=title`}),O(d(i),{kind:`title`,text:`Strength Circuit`,subtitle:`Coach Jonas · 60 min`}),l(e,r)},$$slots:{default:!0}});var o=d(a,2);D(o,{children:(e,n)=>{var r=M(),i=t(r);O(i,{text:`kind=numeric`}),O(d(i),{kind:`numeric`,text:`12/16`}),l(e,r)},$$slots:{default:!0}});var s=d(o,2);D(s,{children:(e,n)=>{var r=M(),i=t(r);O(i,{text:`kind=display`}),O(d(i),{kind:`display`,text:`09:30`}),l(e,r)},$$slots:{default:!0}});var c=d(s,2);D(c,{children:(e,n)=>{var r=N(),i=t(r);O(i,{text:`leading avatar`}),O(d(i,2),{kind:`title`,text:`Anna Schulz`,leading:e=>{b(e,{name:`Anna Schulz`,size:`small`})},$$slots:{leading:!0}}),l(e,r)},$$slots:{default:!0}});var u=d(c,2);D(u,{children:(e,n)=>{var r=N(),i=t(r);O(i,{text:`leading icon`}),O(d(i,2),{kind:`numeric`,text:`45:00`,leading:e=>{_(e,{class:`size-4 text-icon`,stroke:1.5,"aria-hidden":`true`})},$$slots:{leading:!0}}),l(e,r)},$$slots:{default:!0}});var f=d(u,2);D(f,{children:(e,n)=>{var r=N(),i=t(r);O(i,{text:`trailing badge`}),O(d(i,2),{kind:`title`,text:`Hyrox Prep`,trailing:e=>{S(e,{label:`Aktiv`})},$$slots:{trailing:!0}}),l(e,r)},$$slots:{default:!0}}),D(d(f,2),{children:(e,n)=>{var r=N(),i=t(r);O(i,{text:`custom children`}),O(d(i,2),{children:(e,t)=>{l(e,P())},$$slots:{default:!0}}),l(e,r)},$$slots:{default:!0}}),l(e,r)},$$slots:{default:!0}})},$$slots:{default:!0}}),l(e,s),c()}var A,j,M,N,P,F,I,L,R,z;e((()=>{u(),f(),p(),C(),T(),E(),y(),x(),v(),s(),m(),A={title:`lib/components/DataTable/DataTableCell`,component:O,parameters:{layout:`padded`},argTypes:{kind:{control:`inline-radio`,options:[`text`,`title`,`numeric`,`display`]},text:{control:`text`},subtitle:{control:`text`},align:{control:`inline-radio`,options:[`start`,`center`,`end`]}}},{Story:j}=h(A),M=r(`<!><!>`,1),N=r(`<!> <!>`,1),P=r(`<span class="typography-body-small-semibold text-primary">Läuft</span>`),F=r(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),k.__docgen={data:[],name:`DataTableCell.stories.svelte`},I=g(k,A),L=[`Playground`,`Overview`],R={...I.Playground,tags:[`svelte-csf-v5`]},z={...I.Overview,tags:[`svelte-csf-v5`]}}))();export{z as Overview,R as Playground,L as __namedExportsOrder,A as default};