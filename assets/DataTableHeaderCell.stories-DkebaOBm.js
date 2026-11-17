import{i as e}from"./preload-helper-xPQekRTU.js";import{Ct as t,J as n,Lt as r,ft as i,hn as a,nn as o,o as s,qt as c,s as l,t as u,tn as d,un as f,ut as p,yn as m,zt as h}from"./iframe-C4MCepU9.js";import{a as g,i as _,n as v,r as y,t as b}from"./create-runtime-stories-CcLRdlYp.js";import{n as x,r as S,t as C,u as w}from"./DataTable-ckNzDcpX.js";import{n as T,t as E}from"./DataTableHeaderCell-CgUwdAJv.js";function D(e,i){o(i,!1),l();var u=M(),m=r(u);k(m,{name:`Playground`,args:{label:`Kurs`,align:`start`},template:(e,n=a)=>{C(e,{"aria-label":`Kurse`,columns:[`minmax(0,1fr)`],header:e=>{{let r=c(()=>n().label??`Kurs`);E(e,s(n,{get label(){return t(r)}}))}},$$slots:{header:!0}})},$$slots:{template:!0},parameters:{docs:{description:{story:`Playground: one header cell.`}},__svelteCsf:{rawCode:`<DataTable aria-label="Kurse" columns={['minmax(0,1fr)']}>
  {#snippet header()}
    <DataTableHeaderCell {...args} label={args.label ?? 'Kurs'} />
  {/snippet}
</DataTable>`}}}),k(h(m,2),{name:`Overview`,asChild:!0,parameters:{controls:{disable:!0},docs:{description:{story:`Overview: start, center and end alignment, at the compact (xs) and regular (xl) label size.`}},__svelteCsf:{rawCode:`<div class="flex max-w-[46rem] flex-col gap-xl">
  {#each [DATA_TABLE_SIZES[0], DATA_TABLE_SIZES[4]] as size (size)}
    <DataTable aria-label="Header {size}" columns={['repeat(3, minmax(0,1fr))']} {size}>
      {#snippet header()}
        <DataTableHeaderCell label="Start" />
        <DataTableHeaderCell label="Center" align="center" />
        <DataTableHeaderCell label="End" align="end" />
      {/snippet}
    </DataTable>
  {/each}
</div>`}},children:(e,i)=>{var a=j();n(a,5,()=>[S[0],S[4]],e=>e,(e,n)=>{C(e,{get"aria-label"(){return`Header ${t(n)??``}`},columns:[`repeat(3, minmax(0,1fr))`],get size(){return t(n)},header:e=>{var t=A(),n=r(t);E(n,{label:`Start`});var i=h(n,2);E(i,{label:`Center`,align:`center`}),E(h(i,2),{label:`End`,align:`end`}),p(e,t)},$$slots:{header:!0}})}),f(a),p(e,a)},$$slots:{default:!0}}),p(e,u),d()}var O,k,A,j,M,N,P,F,I;e((()=>{m(),g(),_(),x(),T(),w(),u(),v(),O={title:`lib/components/DataTable/DataTableHeaderCell`,component:E,parameters:{layout:`padded`},argTypes:{label:{control:`text`},align:{control:`inline-radio`,options:[`start`,`center`,`end`]}}},{Story:k}=y(O),A=i(`<!> <!> <!>`,1),j=i(`<div class="flex max-w-[46rem] flex-col gap-xl"></div>`),M=i(`<!> <!>`,1),D.__docgen={data:[],name:`DataTableHeaderCell.stories.svelte`},N=b(D,O),P=[`Playground`,`Overview`],F={...N.Playground,tags:[`svelte-csf-v5`]},I={...N.Overview,tags:[`svelte-csf-v5`]}}))();export{I as Overview,F as Playground,P as __namedExportsOrder,O as default};