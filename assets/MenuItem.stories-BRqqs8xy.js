import{i as e}from"./preload-helper-xPQekRTU.js";import{It as t,Lt as n,ft as r,hn as i,nn as a,o,s,t as c,tn as l,un as u,ut as d,yn as f,zt as p}from"./iframe-C4FndJ61.js";import{a as m,i as h,n as g,r as _,t as v}from"./create-runtime-stories-IljpA6sF.js";import{gt as y}from"./tabler-icons-svelte-COq1Ec1p.js";import{n as b,t as x}from"./figmaDesign-BuxWJBGH.js";import{n as S,t as C}from"./icons-CuoI_WWt.js";import{n as w,t as T}from"./MenuItem-ClAVzCyJ.js";function E(e,r){a(r,!1),s();var c=P(),f=n(c);j(f,{name:`Playground`,args:{label:`Workouts`,description:`All your predesigned workouts.`},template:(e,n=i)=>{var r=M();T(t(r),o(n,{get icon(){return D}})),u(r),d(e,r)},$$slots:{template:!0},parameters:{docs:{description:{story:`Playground: every prop wired to live controls, on the drawer's layer-02 surface
    with the panel's left-only inset.`}},__svelteCsf:{rawCode:`<div class="w-[25rem] max-w-full bg-layer-02 py-2xs pl-2xs">
  <MenuItem {...args} icon={workoutsIcon} />
</div>`}}}),j(p(f,2),{name:`Overview`,asChild:!0,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{story:`Overview: default, selected and disabled-with-tag, as they stack in the drawer.`}},__svelteCsf:{rawCode:`<div class="flex w-[25rem] max-w-full flex-col gap-2xs bg-layer-02 py-2xs pl-2xs">
  <MenuItem label="Workouts" description="All your predesigned workouts." icon={workoutsIcon} />
  <MenuItem
    label="Session Workout"
    description="Design a one-time-workout."
    icon={sessionWorkoutIcon}
    selected
  />
  <MenuItem
    label="Loop"
    description="Display information within your studio."
    icon={loopIcon}
    disabled
    tag="SOON"
  />
</div>`}},children:(e,n)=>{var r=N(),i=t(r);T(i,{label:`Workouts`,description:`All your predesigned workouts.`,get icon(){return D}});var a=p(i,2);T(a,{label:`Session Workout`,description:`Design a one-time-workout.`,get icon(){return O},selected:!0}),T(p(a,2),{label:`Loop`,description:`Display information within your studio.`,get icon(){return k},disabled:!0,tag:`SOON`}),u(r),d(e,r)},$$slots:{default:!0}}),d(e,c),l()}var D,O,k,A,j,M,N,P,F,I,L,R;e((()=>{f(),m(),h(),b(),w(),C(),c(),g(),D=e=>{y(e,{stroke:1.5,"aria-hidden":`true`})},O=e=>{S(e,{class:`size-6`,stroke:1.5,"aria-hidden":`true`})},k=e=>{y(e,{stroke:1.5,"aria-hidden":`true`})},A={title:`lib/components/MenuItem`,component:T,parameters:{layout:`padded`,design:x(`https://www.figma.com/design/T6TXRdKEdKc1oKiIs0zZiD/Kiosk-Design-System?node-id=390-157`)}},{Story:j}=_(A),M=r(`<div class="w-[25rem] max-w-full bg-layer-02 py-2xs pl-2xs"><!></div>`),N=r(`<div class="flex w-[25rem] max-w-full flex-col gap-2xs bg-layer-02 py-2xs pl-2xs"><!> <!> <!></div>`),P=r(`<!> <!>`,1),E.__docgen={data:[],name:`MenuItem.stories.svelte`},F=v(E,A),I=[`Playground`,`Overview`],L={...F.Playground,tags:[`svelte-csf-v5`]},R={...F.Overview,tags:[`svelte-csf-v5`]}}))();export{R as Overview,L as Playground,I as __namedExportsOrder,A as default};