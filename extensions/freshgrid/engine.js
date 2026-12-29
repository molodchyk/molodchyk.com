// FreshGrid v1.0.0 · GPL-3.0-only · https://github.com/molodchyk/FreshGrid/tree/v1.0.0
// Website adaptation by scripts/portfolio/bundle-freshgrid.mjs. Regenerate instead of editing.
export function mount(__LANG__, __STRINGS__, __LANGUAGE_PICKER__, __PRODUCT__) {
const __VERSION__ = '1.0.0';
const __IMAGES__ = { 'mark.svg': '/extensions/freshgrid/assets/mark.svg', 'sample.webp': '/extensions/freshgrid/assets/sample.webp' };
(()=>{var flags=["enabled","ads","repeats","ai","shopping","videos","suggestions","preview"];var lists=["words","sites","authors","keep"];var choices={layout:["compact","space","label"],shape:["any","portrait","landscape","square"],columns:["auto","2","3","4","5","6","7","8"],spacing:["narrow","\
normal","wide"],theme:["system","light","dark"]};var defaults=Object.freeze({enabled:true,ads:true,repeats:false,ai:false,shopping:false,videos:false,suggestions:false,preview:false,layout:"compact",shape:"any",theme:"system",columns:"auto",spacing:"normal",words:[],sites:[],authors:[],keep:[]});
var maxRules=200;var storageKey="preferences";var clean=text=>String(text??"").normalize("NFKC").replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/gu,"").replace(/\s+/gu," ").trim();var fold=text=>clean(text).toLowerCase();function domain(value){let text=fold(value);
if(!text||text.length>1e3||/[\s\\@%]/u.test(text.split(/[?#]/,1)[0]))return"";try{const url=new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text)?text:"https://"+text);if(!/^https?:$/.test(url.protocol)||url.username||url.password)return"";text=url.hostname.replace(/\.$/,"").replace(/^www\./,"");if(text.
length>253||!text.includes(".")||!/[a-z]/.test(text.split(".").at(-1)))return"";if(text.split(".").some(s=>!/^(?:[a-z0-9]|[a-z0-9][a-z0-9-]{0,61}[a-z0-9])$/.test(s)))return"";return text}catch{return""}}function asRule(key,value){if(typeof value!=="string"||!lists.includes(key))return"";const text=clean(
value);if(key==="sites")return domain(text);if(key==="authors"){const handle=text.replace(/^@/,"").toLowerCase();return/^[a-z0-9_][a-z0-9_.-]{0,63}$/.test(handle)?handle:""}return text.length<=100&&!/[\p{Cc}]/u.test(text)?text:""}function unique(key,values){const found=new Map;if(Array.isArray(
values))for(const raw of values){const display=asRule(key,raw);if(display&&!found.has(fold(display)))found.set(fold(display),display);if(found.size>=maxRules)break}return[...found.values()]}function normalize(data){const out={...defaults};for(const key of flags)if(typeof data?.[key]==="boo\
lean")out[key]=data[key];for(const[key,allowed]of Object.entries(choices))if(allowed.includes(data?.[key]))out[key]=data[key];for(const key of lists)out[key]=unique(key,data?.[key]);return out}function modify(previous,operation){const next=normalize(previous);const{type,key,value}=operation??
{};if(type==="reset")return normalize();if(type==="set"){if(flags.includes(key)&&typeof value==="boolean"||Object.hasOwn(choices,key)&&choices[key].includes(value)){next[key]=value;return next}}if((type==="add"||type==="remove")&&lists.includes(key)){const rule=asRule(key,value);if(!rule)throw new RangeError(
"invalidRule");const index=next[key].findIndex(x=>fold(x)===fold(rule));if(type==="add"&&index<0){if(next[key].length>=maxRules)throw new RangeError("listFull");next[key].push(rule)}if(type==="remove"&&index>=0)next[key].splice(index,1);return next}throw new RangeError("invalidRule")}function draft(key,value){
if(!lists.includes(key)||typeof value!=="string")return"";if(key!=="sites")return value.slice(0,100);return domain(value)||(/^[\p{Letter}\p{Number}.-]{0,253}$/u.test(value)?value:"")}function drafts(record){return Object.fromEntries(lists.map(k=>[k,draft(k,record?.drafts?.[k])]).filter(([,
v])=>v))}async function persist(area2,operation){const record=(await area2.get(storageKey))[storageKey]??{};const pending=drafts(record);const isDraft=operation?.type==="draft"&&lists.includes(operation.key);const next=isDraft?normalize(record):modify(record,operation);const key=operation.
key;if(isDraft){const text=draft(key,operation.value);if(text)pending[key]=text;else delete pending[key]}if(operation.type==="add"&&fold(asRule(key,pending[key]))===fold(asRule(key,operation.value)))delete pending[key];const write={...record,...next};if(Object.keys(pending).length&&operation.
type!=="reset")write.drafts=pending;else delete write.drafts;await area2.set({[storageKey]:write});const readBack=(await area2.get(storageKey))[storageKey];const stored=readBack?.drafts;const unfinished=write.drafts;if(!readBack||Object.keys(next).some(k=>JSON.stringify(write[k])!==JSON.stringify(
readBack[k]))||unfinished===void 0!==(stored===void 0)||Object.keys(unfinished||{}).length!==Object.keys(stored||{}).length||lists.some(k=>unfinished?.[k]!==stored?.[k])){throw new Error("writeFailed")}return next}var offline=true;var t=key=>__STRINGS__[key]||key;var lang=__LANG__;var version=__VERSION__;var assets=name=>__IMAGES__[name];var prefix="freshgrid.trial.v1.";var temp={};var durable=true;try{const probe=prefix+"test";localStorage.setItem(probe,"ok");if(localStorage.getItem(probe)!=="ok")throw new Error;
localStorage.removeItem(probe)}catch{durable=false}var isDurable=()=>durable;var area={async set(data){for(const[k,v]of Object.entries(data)){if(durable)localStorage.setItem(prefix+k,JSON.stringify(v));else temp[k]=v}},async get(k){if(!durable)return{[k]:temp[k]};const data=localStorage.getItem(
prefix+k);return{[k]:data?JSON.parse(data):null}}};var load=async()=>normalize((await area.get(storageKey))[storageKey]);var loadDrafts=async()=>drafts((await area.get(storageKey))[storageKey]);function listen(handler){window.addEventListener("storage",async event=>{if(event.key===prefix+storageKey)
handler(await load())})}async function save(operation){const run=()=>persist(area,operation);return navigator.locks?.request?navigator.locks.request(prefix,run):run()}var settingsLink=section=>"#"+section;/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ArrowRight=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ArrowUpRight=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ban=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M4.929 4.929 19.07 19.071"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var BookOpen=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Check=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ChevronRight=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var CircleAlert=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var CircleQuestionMark=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Compass=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Copy=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ExternalLink=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var EyeOff=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["pat\
h",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Eye=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Grid2x2=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Images=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Info=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var LayoutList=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}],["path",{d:"M14 4h7"}],["path",{d:"M14 9h7"}],["path",{d:"M14 15h7"}],["path",{d:"M14 20h7"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ListFilter=[["path",{d:"M2 5h20"}],["path",{d:"M6 12h12"}],["path",{d:"M9 19h6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var MessageCircle=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Monitor=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Play=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Plus=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var RotateCcw=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Search=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Settings2=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ShieldCheck=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ShoppingBag=[["path",{d:"M16 10a4 4 0 0 1-8 0"}],["path",{d:"M3.103 6.034h17.794"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var SlidersHorizontal=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Sparkles=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594\
z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var TextSearch=[["path",{d:"M21 5H3"}],["path",{d:"M10 12H3"}],["path",{d:"M10 19H3"}],["circle",{cx:"17",cy:"15",r:"3"}],["path",{d:"m21 19-1.9-1.9"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var X=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ZoomIn=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var icons={ads:Ban,repeats:Copy,ai:Sparkles,shopping:ShoppingBag,videos:Play,suggestions:LayoutList,preview:ZoomIn,show:Eye,hide:EyeOff,settings:Settings2,external:ArrowUpRight,chevron:ChevronRight,plus:Plus,x:X,check:Check,help:CircleQuestionMark,source:BookOpen,privacy:ShieldCheck,reset:RotateCcw,
rules:ListFilter,filters:SlidersHorizontal,display:Grid2x2,ideas:Compass,arrow:ArrowRight,theme:Monitor,search:Search,feedback:MessageCircle,custom:TextSearch,about:Info,sample:Images,open:ExternalLink,error:CircleAlert};function el(tag,cls="",...children){const node=document.createElement(
tag);if(cls)node.className=cls;node.append(...children.filter(c=>c!==void 0&&c!==null));return node}function icon(name,size=18){const namespace="http://www.w3.org/2000/svg";const make=(tag,attrs)=>{const node=document.createElementNS(namespace,tag);for(const[key,val]of Object.entries(attrs))
node.setAttribute(key,val);return node};const svg=make("svg",{width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false"});for(const[tag,attrs]of icons[name])svg.append(
make(tag,attrs));return svg}function button(cls,onClick,...children){const node=el("button",cls,...children);node.type="button";node.addEventListener("click",onClick);return node}function link(cls,url,...children){const node=el("a",cls,...children);node.href=url;if(!url.startsWith("#")){node.
target="_blank";node.rel="noopener noreferrer"}return node}function brand(){const image=el("img","logo");image.alt="";image.src=assets("mark.svg");image.width=36;image.height=36;return el("div","brand",image,el("span","wordmark","FreshGrid"))}function toggle(key,send,detail=false){const input=el(
"input","switch-input");input.type="checkbox";input.id="switch-"+key;input.setAttribute("role","switch");input.setAttribute("aria-label",t(key==="enabled"?"power":key));input.addEventListener("change",()=>send({type:"set",key,value:input.checked}));const rail=el("span","switch",input,el("s\
pan","track"));const label=el("span","toggle-name",key==="enabled"?"":t(key));const count=el("span","item-count");count.hidden=true;let root;if(key==="enabled")root=el("label","power",label,rail);else{const help=detail?el("span","hint",t(key+"Help")):null;if(help){help.id="hint-"+key;input.
setAttribute("aria-describedby",help.id)}root=el("label","toggle-row",icon(key,19),el("span","toggle-copy",label,help),count,rail)}return{root,update(value,number){input.checked=value;if(key==="enabled")label.textContent=t(value?"active":"paused");count.hidden=!number;count.textContent=number||
""}}}var filterKeys=["ads","repeats","ai","shopping","videos","suggestions"];function filterList(send,detail){const items=Object.fromEntries(filterKeys.map(key=>[key,toggle(key,send,detail)]));const root=el("div","switches",...Object.values(items).map(item=>item.root));root.setAttribute("role",
"group");root.setAttribute("aria-label",t("filterHeading"));return{root,update(prefs,status){for(const key of filterKeys)items[key].update(prefs[key],prefs.enabled?status?.reasons?.[key]:0)}}}function statusBox(toggleReveal,sample=false){const origin=el("span","origin");const count=el("str\
ong","count");const caption=el("span","summary-label");const line=el("div","summary-row",count,caption);const copy=el("div","summary-copy",origin,line);copy.setAttribute("aria-live","polite");copy.setAttribute("aria-atomic","true");const action=button("review",toggleReveal);const tryIt=link(
"review",settingsLink("filters"),t("trySample"),icon("arrow",15));const root=el("section","summary",copy,action,tryIt);return{root,update(prefs,status){const ready=!!status?.page;const reviewing=ready&&status.showing;const active=prefs.enabled&&ready;const total=active?status.total:0;const title=!prefs.
enabled?"paused":!status?"offPage":ready?status.page:"protectedPage";const description=!prefs.enabled?"turnOn":!status?"outside":!ready?"protectedNote":reviewing?"showing":total?"hiddenHere":"noMatches";if(origin.dataset.label!==title){origin.dataset.label=title;origin.replaceChildren(icon(
ready?sample?"sample":"display":"privacy",14),t(title))}if(caption.textContent!==t(description))caption.textContent=t(description);if(count.textContent!==String(total))count.textContent=String(total);count.hidden=!active||!total;root.classList.toggle("inactive",!active);root.classList.toggle(
"reviewing",!!reviewing);action.hidden=!active||!total&&!reviewing;action.setAttribute("aria-pressed",String(!!reviewing));action.title=t("toggleHidden");if(action.dataset.mode!==String(!!reviewing)){action.dataset.mode=String(!!reviewing);action.replaceChildren(icon(reviewing?"hide":"show",
16),t(reviewing?"hideAgain":"show"))}tryIt.hidden=sample||!prefs.enabled||ready}}}function saveNotice(){const words=el("span");let retry;const again=button("text-button",()=>retry?.(),t("retry"));const root=el("div","notice",icon("error",17),words,again);root.hidden=true;root.setAttribute("role","alert");return{root,show(key,fn){words.textContent=t(key);retry=fn;again.hidden=
!fn;root.hidden=false},clear(){root.hidden=true}}}async function connect(onChange,progress=()=>{}){const notice=saveNotice();const main=document.getElementById("app");document.documentElement.lang=lang;document.title=t(document.body.classList.contains("popup")?"name":"settingsPage");let pending=0,latest,ready=false,sequence=0;function apply(settings){
latest=settings;document.documentElement.dataset.theme=settings.theme;if(ready)onChange(settings)}listen(apply);try{const data=await load();apply(latest||data)}catch{main.replaceChildren(el("div","load-error",t("readFailed"),button("primary",()=>location.reload(),t("retry"))));return null}
async function send(operation){const request=++sequence;++pending;notice.clear();progress("saving");try{const confirmed=await save(operation);if(request===sequence&&JSON.stringify(confirmed)!==JSON.stringify(latest))apply(confirmed);return true}catch(error){const known=["listFull","invalid\
Rule"].includes(error.message);notice.show(known?error.message:"writeFailed",known?null:()=>send(operation));if(request===sequence){try{apply(await load())}catch{apply(latest)}}return false}finally{if(!--pending)progress(notice.root.hidden?"saved":"")}}return{notice:notice.root,send,get:()=>latest,
start(){ready=true;onChange(latest)}}}function rulePanel(send){const intro=el("p","body-copy",t("wordIntro")+" "+t("draftNote"));const root=el("section","panel rules",intro);const editors={};for(const[i,key]of lists.entries()){const label=el("label","field-name",t(key));const input=el("input","rule-input");input.type="text";input.
id="rule-"+key;input.name=key;input.maxLength=key==="sites"?512:100;input.placeholder=t(["wordExample","siteExample","authorExample","keepExample"][i]);input.autocomplete="off";input.spellcheck=false;input.dir="auto";const hint=el("span","hint",t(key+"Help"));hint.id=input.id+"-help";input.
setAttribute("aria-describedby",hint.id);label.htmlFor=input.id;const add=el("button","add",icon("plus",18));add.type="submit";add.title=t("add");add.setAttribute("aria-label",t("add")+" · "+t(key));const region=el("div","chips");region.setAttribute("role","list");region.setAttribute("ari\
a-label",t(key));const feedback=el("span","invalid",t("invalidRule"));feedback.hidden=true;feedback.setAttribute("role","alert");const form=el("form","rule-group",label,hint,el("div","entry",input,add),feedback,region);let edited=false;input.addEventListener("input",()=>{edited=true;feedback.
hidden=true;input.removeAttribute("aria-invalid");send({type:"draft",key,value:input.value})});form.addEventListener("submit",async e=>{e.preventDefault();const raw=input.value;const value=asRule(key,raw);if(!value){feedback.hidden=false;input.setAttribute("aria-invalid","true");input.focus();
return}add.disabled=true;const result=await send({type:"add",key,value});if(result&&input.value===raw)input.value="";add.disabled=false;input.focus()});let last="";editors[key]={recover(value){if(!edited&&value&&!input.value)input.value=value},render(values){const next=JSON.stringify(values);
if(next===last)return;last=next;const buttons=values.map((value,index)=>{const caption=key==="authors"?"@"+value:value;const remove=button("chip-x",async()=>{const result=await send({type:"remove",key,value});if(result){const chips=region.querySelectorAll("button");(chips[index]||chips[index-
1]||input).focus()}},icon("x",14));remove.setAttribute("aria-label",t("remove")+" "+caption);const bdi=el("bdi","",caption);const chip=el("span","chip",bdi,remove);chip.setAttribute("role","listitem");return chip});region.replaceChildren(...buttons);region.hidden=!buttons.length},reset(){edited=
true;input.value="";feedback.hidden=true;input.removeAttribute("aria-invalid")}};root.append(form)}loadDrafts().then(values=>{for(const key of lists)editors[key].recover(values[key])}).catch(()=>root.prepend(el("p","invalid",t("readFailed"))));return{root,update(prefs){for(const k of lists)
editors[k].render(prefs[k])},reset(){for(const k of lists)editors[k].reset()}}}function choice(key,send){const title=el("legend","field-name",t(key));const group=el("div","segmented");const root=el("fieldset","choice",title,group);const inputs=choices[key].map(value=>{const node=el("input");node.type="radio";node.name=key;node.value=value;node.addEventListener("chang\
e",()=>{if(node.checked)send({type:"set",key,value})});group.append(el("label","segment",node,el("span","",t(value))));return node});if(key!=="theme")root.append(el("p","hint",t(key+"Help")));return{root,update(prefs){for(const input of inputs)input.checked=prefs[key]===input.value}}}function displays(send,onReset){
const fields=["layout","shape","theme"].map(key=>choice(key,send));const magnify=toggle("preview",send,true);const dialog=el("dialog","reset-dialog");const cancel=button("secondary",()=>dialog.close(),t("cancel"));cancel.autofocus=true;const confirm=button("danger",async()=>{confirm.disabled=
true;const saved=await send({type:"reset"});confirm.disabled=false;dialog.close();if(saved)onReset()},t("reset"));const title=el("h2","",t("resetTitle"));title.id="reset-title";dialog.setAttribute("aria-labelledby",title.id);dialog.append(title,el("p","body-copy",t("resetNote")),el("div","\
dialog-actions",cancel,confirm));const reset=button("text-button reset",()=>dialog.showModal(),icon("reset",16),t("reset"));const root=el("section","panel displays",fields[0].root,fields[1].root,magnify.root,fields[2].root,reset,dialog);return{root,update(prefs){for(const field of fields)field.
update(prefs);magnify.update(prefs.preview)}}}function info(){const repo="https://github.com/molodchyk/FreshGrid";const section=(name,body,iconName)=>el("div","info-block",el("h2","field-name",icon(iconName,17),t(name)),el("p","body-copy",t(body)));return el("section","panel info",section(
"privacy","privacyBody","privacy"),el("p","body-copy",t("uninstall")),link("text-link",repo+"/blob/main/PRIVACY.md",t("privacyLink"),icon("external",16)),section("limits","limitsBody","help"),section("gallery","gridDisplayHelp","display"),el("p","body-copy",t("galleryShortcuts")),section("\
help","helpNote","feedback"),link("text-link",repo+"/issues",t("help"),icon("external",16)),el("div","about-footer",el("p","body-copy",t("independent")),el("small","hint",t("version")+" "+version+"  ·  GPL-3.0"),link("text-link",repo,t("source"),icon("external",16))))}var set=s=>new Set(s.split("|").map(fold));var adLabels=set(["Sponsored|Promoted|Sponsored Pin|Promoted Pin|Ad by Pinterest|Paid partnership","Anzeige|Werbung|Gesponsert|Gepromotet|Beworben|Bezahlte Partnerschaft","Sponsorisé|Sponsorisée|Sponsorisé(e)|Épingle sponsorisée|Publicité|Commandi\
té","Patrocinado|Patrocinada|Promocionado|Promocionada|Promovido|Promovida|Publicidad|Publicidade|Anuncio|Anúncio|Colaboración pagada|Parceria paga","Sponsorizzato|Sponsorizzata|Promosso|Annuncio|In evidenza a pagamento","Gesponsord|Gepromoot|Advertentie|Sponsrad|Sponsrat|Sponset|Sponso\
reret|Mainostettu","Sponsorowane|Promowane|Reklama|Sponzorováno|Propagováno|Sponzorované|Szponzorált|Hirdetés","Sponsorizat|Promovat|Χορηγούμενη|Χορηγούμενο|Sponsorlu|Tanıtılan|Реклама|Спонсоровано|Продвигается","إعلان|ممول|برعاية\
|ממומן|विज्ञापन|प्रायोजित|Được tài trợ|Quảng cáo|Disponsori|Dipromosikan|Ditaja","プロモート|プロモーション|広告|スポンサー|スポンサー提供|プロモピン|스폰서|광고|프로모션|赞助|廣告|广告|贊助|推广|สนับสนุน"].
join("|"));var attributed=/^(?:sponsored by|promoted by|paid partnership with|ad by|gesponsert von|anzeige von|beworben von|werbung von|sponsorisé(?:e)? par|publicité de|patrocinad[oa] (?:por|da)|promocionad[oa] por|gesponsord door|sponsorizzat[ao] da|sponsorowane przez|được tài trợ bởi|برعاية) [^\n]{1,90}$/u;
var aiLabels=set(["AI generated|AI-generated|Generated with AI|Generated by AI|AI modified|AI-modified|Modified with AI|AI-generated content|Made with AI|AI assisted","KI-generiert|KI generiert|Mit KI erstellt|Mit KI generiert|Von KI generiert|KI-modifiziert|Mit KI bearbeitet|Mit KI veränd\
ert","Généré par IA|Généré par l’IA|Généré par une IA|Modifié par IA|Généré avec l’IA|Modifié avec l’IA|Modifié par l’IA","Generado por IA|Generado con IA|Modificado con IA|Modificado por IA|Generada por IA|Generada con IA|Modificada con IA|Modificada por IA|Gerado p\
or IA|Modificado por IA|Criado com IA|Gerado com IA|Modificado com IA","Generato con IA|Generato dall’IA|Modificato con IA|Gegenereerd met AI|Aangepast met AI|Door AI gegenereerd|AI-gegenereerd|Wygenerowane przez AI","Создано ИИ|Сгенерировано ИИ|Изменено ИИ|Створено за допомогою ШІ|Згене\
ровано ШІ|Tạo bằng AI|Do AI tạo|Được tạo bằng AI|Đã chỉnh sửa bằng AI","AI 生成|AI生成|AIで生成|AI で生成|AI で変更|AI 생성|AI로 생성됨|由 AI 生成|由 AI 修改|Yapay zeka ile oluşturuldu|Dibuat dengan AI"].join("|").replaceAll("’","'"));
var shopLabels=set("Shop the look|Shop this Pin|Shop similar|Shop products|View products|Jetzt shoppen|Produkte ansehen|Acheter ce look|Comprar el look|Comprar este Pin|Voir les produits|Prodotti in questo Pin|Comprar produtos");var suggestionLabels=set("Ideas for you|More ideas for you|Id\
eas you might like|Related searches|People also search for|More to explore|Ideas to try|More like this|Suchvorschläge|Ähnliche Suchanfragen|Ideen für dich|Plus d’idées|Recherches associées|Más ideas para ti|Búsquedas relacionadas|Mais ideias para você|Altre idee per te");function labelType(text,metadata=false){
if(typeof text!=="string"||text.length>150)return"";const s=fold(text).replace(/[‐‑‒–]/gu,"-").replaceAll("’","'").replace(/[ ·:•|]+$/u,"");if(adLabels.has(s)||attributed.test(s)||metadata&&(s==="ad"||s==="ads"))return"ads";if(aiLabels.has(s))return"ai";if(shopLabels.has(s))return"\
shopping";if(suggestionLabels.has(s))return"suggestions";return""}function surface(pathname){const path=pathname.toLowerCase().replace(/\/+$/u,"")||"/";if(/^\/(?:home(?:feed)?|feed|following|today)?$/.test(path))return"home";if(/^\/search(?:\/(?:pins|visual|products|all))?$/.test(path))return"\
search";if(/^\/pin\/(?:[^/]+--)?\d+$/.test(path))return"related";if(/^\/(?:ideas|explore)(?:\/|$)/.test(path))return"ideas";return""}function pinId(value){return String(value||"").match(/^(?:\/pin\/(?:[^/]+--)?)?(\d{3,30})(?:\/|[?#]|$)/)?.[1]||""}function imageKey(src){if(!src||src.length>
4096)return"";try{const url=new URL(src);if(!/^(?:i|i\d+(?:-e)?)\.pinimg\.com$/.test(url.hostname))return"";return url.pathname.match(/^\/(?:\d+x(?:\d+)?(?:_\w+)?|originals)\/(?:[\da-f]{2}\/){3}([\da-f]{24,64})(?:[_.-]|$)/i)?.[1]?.toLowerCase()||""}catch{return""}}function shapeOf(width,height){
if(!(width>0&&height>0))return"";if(width>height*1.08)return"landscape";if(height>width*1.08)return"portrait";return"square"}function ruleSet(settings){const words=settings.words.map(fold);const keep=settings.keep.map(fold);const authors=new Set(settings.authors);return function decide(facts){
if(!settings.enabled||facts.protected)return"";if(keep.length&&keep.some(k=>facts.text.includes(k)))return"keep";for(const key of["ads","ai","shopping","videos","suggestions"]){if(settings[key]&&facts[key])return key}if(settings.shape!=="any"&&facts.shape&&facts.shape!==settings.shape)return"\
shape";if(authors.size&&facts.authors.some(x=>authors.has(x)))return"authors";if(settings.sites.length&&facts.sites.some(h=>settings.sites.some(s=>h===s||h.endsWith("."+s))))return"sites";if(words.length&&words.some(w=>facts.text.includes(w)))return"words";return""}}var gridItem='[data-grid-item]:not([data-grid-item="false"]),[class*="Masonry__Item"]';var pinMarker=['[data-test-id="pin"]',"[data-test-pin-id]",'[data-test-id="gated-pin-rep"]','[data-test-id="pinrep"]','[data-test-id="pinWrapper"]','[aria-label="Pin card" i]'].join(",");var feed='[data-\
test-id="feed"],[data-test-id="grid"],[data-test-id="homefeed-feed"],[data-test-id="relatedPins"],[data-test-id="masonry-container"],[role="list"]';var suggestion=['[data-test-id="related-searches"]','[data-test-id="search-suggestions"]','[data-test-id="related-interests"]','[data-test-id=\
"more-ideas"]','[data-test-id="shop-the-look"]','[data-test-id="ideas-for-you"]','[data-test-id="recommended-topics"]','[data-test-id="shopping-module"]'].join(",");var candidates=[gridItem,pinMarker,suggestion].join(",");var sensitive=["nav",'aside[role="navigation"]','[role="menu"]','[ro\
le="search"]',"form",'[data-test-id="CloseupMainPin" i]','[data-test-id="pin-closeup-image"]','[data-test-id="closeup-body"]','[data-test-id^="closeup-body-"]','[data-test-id="board-editor"]','[data-test-id="pin-builder"]','[data-test-id="pin-edit"]','[data-test-id="save-board-picker"]','[\
data-test-id="board-header"]','[data-test-id="board-feed"]','[data-test-id="user-profile"]','[data-test-id="board-rep-tap-area-link"]','[contenteditable="true"]'].join(",");var adMarker=['[data-test-id="promoted-pin" i]','[data-test-id="promotedPin" i]','[data-test-id="pinrep-promoted" i]',
'[data-test-id="sponsored-pin" i]','[data-test-id="sponsored-label" i]','[data-test-id="ad-label" i]','[data-test-id="promoted-label" i]','[data-test-id="ad-disclosure" i]','[data-test-id="ad-pin" i]','[data-test-id="promotedPinInfo" i]','[data-is-promoted="true"]','[data-promoted="true"]',
'[data-is-ad="true"]','[data-test-id="pinrep-footer"] a[rel~="sponsored" i]','[data-test-id="pinrep-attribution"] a[rel~="sponsored" i]','[data-ad-id]:not([data-ad-id=""]):not([data-ad-id="0"]):not([data-ad-id="false"])'].join(",");var products=['[data-test-id="pinrep-price"]','[data-test-\
id="pinrep-product-price"]','[data-test-id="product-price"]','[data-test-id="price-tag"]','[data-test-id="shopping-tag"]','[data-test-id="shopping-icon"]','[data-test-id="product-pin"]','[data-test-id="productPin"]','[data-test-id="shop-the-look"]','[data-test-id="shopping-module"]','[data\
-test-id="product-tag"]','[data-test-id="shop-pin"]','[data-test-id="shopping-pin"]','[data-test-id="product-availability"]','[data-is-product="true"]'].join(",");var video='video,[data-test-id="pinrep-video"],[data-test-id="gated-pin-video"],[data-test-id="video-pin"],[data-test-id="video\
-duration"],[data-test-id="web-video-player"]';var ai='[data-test-id="ai-generated-label"],[data-test-id="ai-modified-label"],[data-test-id="gen-ai-label"],[data-test-id="ai-generated-badge"]';var captions='[data-test-id="pinTitle" i],[data-test-id="pin-title"],[data-test-id="pinrep-title"\
],[data-test-id="pin-description"],[data-test-id="pinrep-description"],[data-test-id="pinrep-text"],[data-test-id="pinrep-alt-text"],[data-test-id="pin-description-text"],[data-test-id="pinrep-visual-content"] img,h2,h3';var attribution='[data-test-id="pinrep-attribution"],[data-test-id="p\
inrep-footer"],[data-test-id="pin-footer"],[data-test-id="pinrep-origin"],[data-test-id*="sponsor" i],[data-test-id*="promoted" i],[data-test-id*="ad-label" i]';var authorLink='[data-test-id="user-rep"],[data-test-id="pinrep-user"],[data-test-id="pinner-name"],[data-test-id="pinrep-attribu\
tion"],[data-test-id="pinrep-footer"]';var sourceName='[data-test-id="pin-domain-link"],[data-test-id="pinrep-domain"],[data-test-id="pinrep-source"],[data-test-id="domain-name"]';var notLabel=captions+',[data-test-id="pinner-name"],[data-test-id="user-rep"],[data-test-id="pinrep-user"],[r\
ole="menu"],[role="tooltip"],[data-test-id="comment"],[contenteditable],script,style,noscript,textarea,input';var select=(el3,selector)=>el3.matches(selector)?el3:el3.querySelector(selector);function rootFor(node){if(!node?.closest)return null;const grid=node.closest(gridItem);if(grid)return grid;
const item=node.closest(pinMarker+","+suggestion);if(!item||!item.parentElement?.closest(feed))return null;const owner=item.closest('[role="listitem"]');if(owner&&!owner.querySelector(gridItem))return owner;let root=item;for(let p=item.parentElement;p&&!p.matches(feed);p=p.parentElement){if(p.
matches(pinMarker))root=p}return root}function glyphDisclosure(svg){if(svg.parentElement?.localName!=="span"||svg.getAttribute("role")!=="img"||!svg.hasAttribute("aria-labelledby")||svg.closest("button,"+notLabel))return false;const insideCredit=svg.closest('[data-test-id="pinrep-attributi\
on"]')&&(svg.parentElement.getAttribute("style")||"").includes("--sema-color-text-subtle");const inlineHeight=/^1(?:\.0{1,2}|\.1|\.2|\.25|\.3|\.4)?em$/i.test(svg.getAttribute("height")||"");const width=svg.getAttribute("width")??"";const labelWidth=/^\d+(?:\.\d+)?(?:px)?$/.test(width)&&parseFloat(
width)>=26&&parseFloat(width)<=250;if(!insideCredit&&!(inlineHeight&&labelWidth))return false;for(const use of svg.querySelectorAll(":scope > use")){if(!/^#.+/.test(use.getAttribute("href")||use.getAttribute("xlink:href")||""))continue;if(insideCredit&&(!width||labelWidth))return true;if(/^(?:0?\.(?:9|95)|1(?:\.0)?)em$/i.
test(use.getAttribute("y")||"")&&use.getAttribute("fill")?.toLowerCase()==="currentcolor")return true}return false}function labels(root,facts,settings){if(!settings.ads&&!settings.ai&&!settings.shopping&&!settings.suggestions)return;const record=(text,meta)=>{const key=labelType(text,meta);
if(key&&settings[key]&&(key!=="suggestions"||facts.module))facts[key]=true};for(const el3 of root.querySelectorAll("[title],[aria-label],svg[aria-labelledby],svg title")){if(el3.matches("img,video,picture")||el3.closest(notLabel))continue;const meta=!!el3.closest(attribution);record(el3.getAttribute(
"aria-label"),meta);record(el3.getAttribute("title"),meta);if(el3.localName==="title")record(el3.textContent,true);if(el3.localName==="svg"&&el3.getAttribute("role")==="img"&&!el3.closest("button")){for(const id of(el3.getAttribute("aria-labelledby")||"").split(/\s+/).slice(0,3)){if(!id||id.
length>160)continue;const title=root.ownerDocument.getElementById(id);if(title?.localName==="title"&&title.ownerSVGElement&&!title.closest(notLabel)){record(title.textContent,true)}}if(settings.ads&&glyphDisclosure(el3))facts.ads=true}}if(facts.ads&&settings.ads)return;const walker=root.ownerDocument.
createTreeWalker(root,NodeFilter.SHOW_TEXT);for(let text;text=walker.nextNode();){const el3=text.parentElement;if(!el3||!text.nodeValue.trim()||text.nodeValue.length>150||el3.closest(notLabel))continue;const meta=!!el3.closest(attribution);if(el3.childElementCount===0||meta)record(text.nodeValue,
meta);if(el3.parentElement?.childElementCount>1&&el3.parentElement.childElementCount<24&&(meta||el3.parentElement.matches("span"))&&el3.parentElement.textContent.length<=110){record(el3.parentElement.textContent,meta)}if(facts.ads&&settings.ads)return}}function customFacts(root,img,settings,facts){
if(settings.words.length||settings.keep.length){const pieces=[img?.getAttribute("alt")||""];for(const node of root.querySelectorAll(captions))pieces.push(node.textContent.slice(0,1e3));for(const link3 of root.querySelectorAll('a[href*="/pin/"][title],a[href*="/pin/"][aria-label]')){pieces.
push(link3.getAttribute("title")||"",link3.getAttribute("aria-label")||"")}facts.text=pieces.map(fold).join("\n")}if(settings.sites.length||settings.authors.length){for(const a of root.querySelectorAll("a[href]")){const href=a.getAttribute("href");if(!href||href.length>2048)continue;try{const url=new URL(
href,root.ownerDocument.baseURI);if(!/^https?:$/.test(url.protocol))continue;if(url.hostname===location.hostname||/^(?:(?:www|[a-z]{2})\.)?pinterest\.(?:com|[a-z]{2}|co\.uk)$/.test(url.hostname)){const user=url.pathname.match(/^\/([a-z0-9_][a-z0-9_.-]{0,63})\/?$/i)?.[1];if(user&&!/^(?:pin|search|ideas|business|settings|login|today|help|explore)$/i.
test(user))facts.authors.push(fold(user))}else{const host=domain(url.origin);if(host)facts.sites.push(host)}}catch{}}for(const el3 of root.querySelectorAll(sourceName)){const host=domain(el3.textContent);if(host)facts.sites.push(host)}for(const el3 of root.querySelectorAll(authorLink)){const match=el3.
textContent.trim().match(/^@([\w.-]{1,64})$/);if(match)facts.authors.push(fold(match[1]))}}}function mainImage(root){return root.querySelector('img[src*="pinimg.com/"]:not([src*="/75x75"]):not([src*="/30x30"]):not([data-test-id*="avatar"]),[data-test-id="pinrep-image"] img,[data-test-id="g\
ated-pin-image"] img,a[href*="/pin/"] img,img[data-fg-sample]')}function inspect(root,settings,openId=""){if(root.closest('[hidden],[inert],[aria-hidden="true"]'))return null;if(!root.isConnected||root.closest(sensitive)||root.querySelector(sensitive)||root.querySelector(gridItem)||root.closest(
'[role="dialog"]:not(:has([data-test-id="relatedPins"]))'))return null;const link3=root.querySelector('a[href^="/pin/"],a[href*="pinterest.com/pin/"]');const id=pinId(select(root,"[data-test-pin-id]")?.getAttribute("data-test-pin-id"))||pinId(link3?.pathname);if(id&&id===openId)return null;
const module=!!select(root,suggestion);if(!module&&!select(root,pinMarker)&&!link3&&!select(root,adMarker))return null;if(root.querySelectorAll('[data-test-id="pin"]').length>1||new Set([...root.querySelectorAll("[data-test-pin-id]")].map(el3=>pinId(el3.dataset.testPinId)).filter(Boolean)).
size>1)return null;const img=mainImage(root);const facts={id,module,image:"",text:"",sites:[],authors:[],shape:"",ads:settings.ads&&!!select(root,adMarker),ai:settings.ai&&!!select(root,ai),shopping:settings.shopping&&!!select(root,products),videos:settings.videos&&!!select(root,video),suggestions:settings.
suggestions&&module};if(settings.repeats)facts.image=imageKey(img?.currentSrc||img?.src)||img?.getAttribute("data-fg-sample")||"";if(settings.shape!=="any"&&img){facts.shape=img.hasAttribute("data-fg-sample")?shapeOf(+img.getAttribute("width"),+img.getAttribute("height")):shapeOf(img.naturalWidth||
+img.getAttribute("width"),img.naturalHeight||+img.getAttribute("height"))}labels(root,facts,settings);customFacts(root,img,settings,facts);return facts}var near=(a,b)=>Math.abs(a-b)<3;var overlap=(a,b)=>a.x<b.x+b.w-2&&b.x<a.x+a.w-2;function compact(boxes,limit=Infinity){const raises2=new Map;const columns=[];const visible=boxes.filter(b=>b.w>1&&b.h>1&&Number.isFinite(b.x+b.y+b.w+b.h)).sort((a,b)=>a.y-b.y||a.x-b.x);for(const box of visible){
const movable=box.pos==="absolute"&&box.eligible&&box.span===1&&box.w>45;let lane;for(const column of columns){if(!overlap(column,box))continue;if(near(column.x,box.x)&&near(column.w,box.w))lane=column;else{column.last=null;column.ceiling=Math.max(column.ceiling,box.y+box.h)}}if(!lane){lane=
{x:box.x,w:box.w,last:null,ceiling:-Infinity};columns.push(lane)}const last=lane.last;const floor=Math.max(lane.ceiling,last?.floor??-Infinity);const gap=last?box.y-last.bottom:Infinity;const linked=movable&&last&&gap>=-2&&gap<=56;let y=box.y;if(linked)y=last.hidden?last.placed:last.floor+
Math.max(0,gap);else if(movable&&!last&&box.previous>0)y=box.y-box.previous;y=Math.min(box.y,Math.max(y,floor,box.y-limit));if(movable&&!box.hidden&&box.y-y>.5)raises2.set(box.key,Math.round((box.y-y)*100)/100);lane.last={bottom:box.y+box.h,hidden:!!box.hidden&&movable,placed:y,floor:box.hidden&&
movable?Math.max(floor,y):y+box.h};if(!movable)lane.ceiling=Math.max(lane.ceiling,box.y+box.h)}return raises2}function markRepeats(entries,seen,max=1200){const mounted=new Map;const duplicates=new Set;for(const{facts:{id,image},reason,group}of entries){if(!reason||reason==="keep")continue;
for(const key of[id&&"p:"+id,image&&"i:"+image]){const was=key&&seen.get(key);if(was&&was.group===group&&was.id===id)seen.delete(key)}}for(const entry of entries){if(entry.reason&&entry.reason!=="keep")continue;const{id,image}=entry.facts;const keys=[id&&"p:"+id,image&&"i:"+image].filter(Boolean);
if(!keys.length)continue;const earlier=keys.some(k=>{const known=seen.get(k);if(!known||known.group!==entry.group)return false;return known.id&&id&&known.id!==id&&entry.y>known.y+3});if(entry.reason!=="keep"&&(earlier||keys.some(k=>mounted.has(k)))){duplicates.add(entry.key);continue}for(const k of keys){
mounted.set(k,entry.key);const known=seen.get(k);if(!known||entry.y<=known.y||known.id===id||known.group!==entry.group){seen.set(k,{id,y:entry.y,group:entry.group})}}}while(seen.size>max)seen.delete(seen.keys().next().value);return duplicates}var attr=(node,key,value)=>{const name="data-fg-"+key;if(!value){if(node.hasAttribute(name))node.removeAttribute(name)}else if(node.getAttribute(name)!==value)node.setAttribute(name,value)};var raises=new WeakMap;function originalBox(node,eligible,hidden){const position=getComputedStyle(node);
const{x,y,width:w,height:h}=node.getBoundingClientRect();const previous=raises.get(node);const own=!!previous&&node.hasAttribute("data-fg-raised")&&node.style.getPropertyValue("--fg-raise")==="-"+previous.px+"px";const nativeY=y+window.scrollY+(own?previous.px:0);return{key:node,x,y:nativeY,
w,h,pos:position.position,span:Number(node.getAttribute("data-column-span")||1),eligible:eligible&&(own||position.translate==="none")&&position.visibility!=="collapse",previous:own&&Math.abs(previous.y-nativeY)<2&&Math.abs(previous.x-x)<2?previous.px:0,hidden}}function shifts(groups){const output=new Map;
for(const[parent,items]of groups){const siblings=[];for(const el3 of parent.children){if(items.has(el3))siblings.push(items.get(el3));else if(el3.hasAttribute("data-grid-item")||el3.getAttribute("role")==="listitem"){siblings.push(originalBox(el3,false,false))}}const bounded=parent.getAttribute(
"role")==="list"||siblings.length>35;for(const[node,px]of compact(siblings,bounded?Math.max(560,window.innerHeight*1.35):Infinity)){output.set(node,px)}}return output}function paint(node,box,lift,reason,mode,reveal,caption){const absolute=box?.pos==="absolute";const hide=reason&&!reveal;const label=mode===
"label";attr(node,"hidden",!hide?"":label?"label":mode==="compact"&&!absolute?"flow":"space");attr(node,"caption",reason&&(reveal||label)?caption:"");attr(node,"revealed",reveal&&reason?"yes":"");attr(node,"relative",reason&&(reveal||label)&&(box?.pos==="static"||node.hasAttribute("data-fg\
-relative"))&&!absolute?"yes":"");if(lift&&box){const value="-"+lift+"px";if(node.style.getPropertyValue("--fg-raise")!==value)node.style.setProperty("--fg-raise",value);attr(node,"raised","yes");raises.set(node,{px:lift,x:box.x,y:box.y})}else if(raises.has(node)||node.hasAttribute("data-f\
g-raised")){attr(node,"raised","");node.style.removeProperty("--fg-raise");raises.delete(node)}}function restore(node){paint(node,null,0,"","",false,"")}function watchFeed({scope=document,sample=false,settings,caption,report=()=>{}}){const handles=new AbortController;const listen2=(target,type,fn,capture=false)=>target?.addEventListener(type,fn,{capture,signal:handles.signal});const cache=new Map,dirty=new Set,branches=new Set,seen=new Map;
let allowed=[];const groups=new WeakMap,ownStyle=new WeakMap;let counter=0,frame=0,reset=true,rescan=true,reveal=false,stopped=false;let route="",current="",openId="",decide=ruleSet(settings);let state={page:"",showing:false,total:0,reasons:{},cards:0};const groupOf=parent=>{if(!groups.has(
parent))groups.set(parent,++counter);return groups.get(parent)};const routeId=()=>sample?"sample":location.pathname+location.search;const contains=node=>node.isConnected&&(scope===document||scope.contains(node));const observe=new ResizeObserver(()=>schedule());const collect=node=>{const card=rootFor(
node);if(card&&contains(card))dirty.add(card)};const search=branch=>{if(!contains(branch))return;if(branch.matches?.(candidates))collect(branch);for(const el3 of branch.querySelectorAll(candidates))collect(el3)};function schedule(){if(!frame&&!stopped)frame=requestAnimationFrame(update)}function fresh(){
rescan=true;schedule()}function forget(node){observe.unobserve(node);restore(node);cache.delete(node);ownStyle.delete(node)}function clear(){allowed=[];observe.disconnect();for(const node of cache.keys())restore(node);cache.clear();seen.clear();dirty.clear();branches.clear()}function changePage(){
clear();route=routeId();current=sample?"sample":surface(location.pathname);openId=current==="related"?pinId(location.pathname):"";reveal=false;reset=false;rescan=true}function publish(total,reasons,cards){state={page:current,total,reasons,cards,showing:reveal,gallery:allowed.length>0};report(
state)}function update(){if(frame)cancelAnimationFrame(frame);frame=0;if(stopped)return;try{refresh()}catch(error){clear();rescan=true;publish(0,{},0);console.warn("FreshGrid skipped this update.",error.name)}}function refresh(){if(reset||route!==routeId())changePage();if(!settings.enabled||
!current){clear();reveal=false;publish(0,{},0);return}const full=rescan;rescan=false;if(full)search(scope);else for(const branch of branches)search(branch);branches.clear();for(const node of cache.keys()){if(!contains(node)||full&&!dirty.has(node))forget(node)}for(const node of dirty){if(!contains(
node))continue;const facts=inspect(node,settings,openId);if(!facts){if(cache.has(node)||node.hasAttribute("data-fg-hidden"))forget(node);continue}if(!cache.has(node))observe.observe(node);cache.set(node,{facts,reason:decide(facts)})}dirty.clear();const rows=[],byParent=new Map,reasons={};let total=0;
const focused=document.activeElement;const useBoxes=settings.repeats||settings.layout==="compact";for(const[node,data]of cache){const parent=node.parentElement;if(!parent)continue;const reason=node.contains(focused)?"keep":data.reason;const box=useBoxes||reason?originalBox(node,true,false):
null;rows.push({key:node,facts:data.facts,reason,box,group:groupOf(parent),y:box?.y??0})}if(settings.repeats){rows.sort((a,b)=>a.key===b.key?0:a.key.compareDocumentPosition(b.key)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);const duplicates=markRepeats(rows,seen);for(const row of rows)if(duplicates.
has(row.key))row.reason="repeats"}for(const row of rows){if(row.reason==="keep")row.reason="";if(row.reason){++total;reasons[row.reason]=(reasons[row.reason]||0)+1}if(row.box?.pos==="absolute"&&settings.layout==="compact"&&!reveal){row.box.hidden=!!row.reason;const parent=row.key.parentElement;
if(!byParent.has(parent))byParent.set(parent,new Map);byParent.get(parent).set(row.key,row.box)}}allowed=rows.filter(r=>!r.reason&&(sample||r.facts.id&&!r.facts.module)).map(r=>r.key);const lift=total&&!reveal&&settings.layout==="compact"?shifts(byParent):new Map;for(const row of rows){const{
key,box,reason}=row;paint(key,box,lift.get(key),reason,settings.layout,reveal,reason?caption(reason):"");ownStyle.set(key,key.getAttribute("style"))}publish(total,reasons,rows.length)}const mutations=new MutationObserver(records=>{if(route!==routeId()){fresh();return}if(!settings.enabled||
!current)return;let changed=false;for(const{target,type,attributeName,addedNodes,removedNodes}of records){const element=target.nodeType===Node.ELEMENT_NODE?target:target.parentElement;if(!element)continue;if(["aria-hidden","hidden","inert"].includes(attributeName)){if(cache.has(element)||element.
matches(candidates)||element.querySelector(candidates))rescan=true;continue}if(type==="attributes"&&attributeName==="style"){if(element.matches("span")&&element.querySelector(":scope > svg[aria-labelledby]"))collect(element);if(!element.matches(gridItem)&&!cache.has(element))continue;if(ownStyle.
has(element)&&ownStyle.get(element)===element.getAttribute("style"))continue;changed=true;continue}if(cache.has(element))dirty.add(element);collect(element);if(type==="attributes"&&(attributeName==="data-test-id"||attributeName==="data-grid-item")){branches.add(element)}if(type==="childLis\
t"){for(const el3 of addedNodes)if(el3.nodeType===Node.ELEMENT_NODE)branches.add(el3);if(removedNodes.length)changed=true}}if(rescan||changed||dirty.size||branches.size)schedule()});mutations.observe(scope,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["sr\
c","srcset","alt","href","title","aria-label","aria-labelledby","data-test-id","data-test-pin-id","data-grid-item","data-column-span","data-ad-id","data-is-promoted","data-promoted","data-is-ad","data-is-product","style","role","rel","width","height","y","fill","aria-hidden","hidden","iner\
t"]});const onLoad=event=>{if(event.target?.localName==="img"&&(settings.repeats||settings.shape!=="any")){collect(event.target);if(dirty.size)schedule()}};listen2(scope,"load",onLoad,true);listen2(scope,"focusout",schedule,true);listen2(window,"resize",schedule);listen2(window,"pageshow",
fresh);listen2(window,"popstate",fresh);listen2(window.navigation,"currententrychange",fresh);listen2(document,"visibilitychange",()=>{if(!document.hidden)schedule()});schedule();return{status(){if(frame||route!==routeId())update();return state},images(){this.status();return allowed.slice()},
options(value){if(stopped)return;const changed=settings.repeats!==value.repeats||settings.enabled!==value.enabled;const onlyView=Object.keys(settings).every(k=>["theme","preview","spacing","columns"].includes(k)||JSON.stringify(settings[k])===JSON.stringify(value[k]));settings=value;if(onlyView)
return;decide=ruleSet(settings);if(changed||settings.repeats)seen.clear();reveal=false;fresh()},reveal(value){reveal=!!value;schedule();return this.status()},stop(){stopped=true;handles.abort();mutations.disconnect();if(frame)cancelAnimationFrame(frame);clear()}}}function frameOf(image){const tile=image.getAttribute("data-fg-sample")?.match(/^tile(\d{1,2})$/);if(tile&&Number(tile[1])<12){const index=Number(tile[1]);const width=image.naturalWidth/4,height=image.naturalHeight/3;const ratio=+image.getAttribute("height")/+image.getAttribute("width");const part=width*
.98*(ratio||1);return{image,sample:true,x:width*(index%4+.01),y:height*(Math.floor(index/4)+.5)-part/2,w:width*.98,h:part}}return{image,sample:false,x:0,y:0,w:image.naturalWidth,h:image.naturalHeight}}function paintPicture(canvas,frame,width,height){const{image,x,y,w,h}=frame;if(!(w>0&&h>0&&
image.complete&&image.naturalWidth))return false;canvas.width=Math.max(1,Math.min(2400,Math.round(width)));canvas.height=Math.max(1,Math.min(2400,Math.round(height)));const context=canvas.getContext("2d");if(!context)return false;try{context.drawImage(image,x,y,w,h,0,0,canvas.width,canvas.
height);return true}catch{return false}}function loupe(scope,enabled){let target,host,pressed=false,hovered,posX=0;const controller=new AbortController;const listen2=(on,type,fn)=>on.addEventListener(type,fn,{capture:true,passive:true,signal:controller.signal});function close(){target=null;host?.remove();host=null}function show(){
const node=hovered||document.activeElement;const root=enabled()&&pressed&&node&&rootFor(node);if(!root||!scope.contains(root)||root.hasAttribute("data-fg-hidden"))return close();const image=mainImage(root);if(!image?.complete||!image.naturalWidth||!image.naturalHeight)return close();if(image===
target&&host?.isConnected)return;close();const frame=frameOf(image);const rect=(frame.sample?image.parentElement:image).getBoundingClientRect();if(rect.width<60||rect.height<30)return;const right=(posX||rect.x+rect.width/2)<window.innerWidth/2;const space=right?innerWidth-rect.right-36:rect.
left-36;const ratio=Math.min(space/rect.width,(window.innerHeight-64)/rect.height,2.4);if(ratio<1.15)return;const w=Math.round(rect.width*ratio),h=Math.round(rect.height*ratio);const canvas=document.createElement("canvas");canvas.style.cssText="display:block;width:100%;height:100%;border-r\
adius:16px;box-shadow:0 10px 60px #10272055;background:Canvas";if(!paintPicture(canvas,frame,w*devicePixelRatio,h*devicePixelRatio))return close();target=image;host=document.createElement("div");host.setAttribute("aria-hidden","true");host.setAttribute("data-fg-loupe","");const x=right?rect.
right+16:rect.left-16-w;const y=Math.max(20,Math.min(innerHeight-h-20,rect.y+rect.height/2-h/2));host.style.cssText="all:initial!important;pointer-events:none!important;position:fixed!important;z-index:2147483646!important;inset:auto!important;left:"+x+"px!important;top:"+y+"px!important;w\
idth:"+w+"px!important;height:"+h+"px!important";host.attachShadow({mode:"closed"}).append(canvas);document.body.append(host)}listen2(scope,"pointerover",e=>{if(!enabled()||e.pointerType!=="mouse")return;hovered=e.target;posX=e.clientX;pressed=e.altKey&&!e.ctrlKey&&!e.metaKey;if(pressed||host)
show()});listen2(scope,"pointerout",e=>{if(!e.relatedTarget||!scope.contains(e.relatedTarget)){hovered=null;close()}});listen2(window,"keydown",e=>{if(e.key==="Escape"){pressed=false;close()}if(!e.repeat&&e.key==="Alt"&&!e.ctrlKey&&!e.metaKey&&!e.isComposing&&enabled()){pressed=true;show()}});
listen2(window,"keyup",e=>{if(!e.altKey){pressed=false;close()}});listen2(window,"blur",()=>{pressed=false;hovered=null;close()});listen2(scope,"focusin",()=>{hovered=null;posX=0;if(pressed)show()});listen2(scope,"focusout",close);for(const event of["scroll","resize","pagehide","pointerdow\
n"])listen2(window,event,close);return{close,stop:()=>{close();controller.abort()}}}var gallery_default="dialog { box-sizing:border-box; border:0; color-scheme:light; --bg:#f4f6f2;--ink:#172922;--dim:#516159;--paper:#fff;--line:#dce7dc;--green:#114533;\n  --inverse:#fff; --focus:#177acb; --hover:#e3f2e7; color:var(--ink); background:var(--bg); width:100vw;max-width:100vw;\n\
  height:100dvh;max-height:100dvh; padding:0;margin:0; position:fixed;inset:0;\n  font:500 14px/1.35 system-ui,sans-serif; text-align:left }\ndialog[open] {display:flex;flex-direction:column}\n* {box-sizing:border-box}\n[hidden] {display:none!important}\ndialog::backdrop {background:#142c22}\n@m\
edia (prefers-color-scheme:dark) {\n  dialog:not([data-theme=light]) {--bg:#101c18;--paper:#182923;--ink:#f2f6f1;--dim:#bfcec5;--line:#30433a;--green:#a4e7c7;--inverse:#163928;--hover:#264d3e;--focus:#87c7ff;color-scheme:dark}\n}\ndialog[data-theme=dark] {--bg:#101c18;--paper:#182923;--ink:#f\
2f6f1;--dim:#bfcec5;--line:#30433a;--green:#a4e7c7;--inverse:#163928;--hover:#264d3e;--focus:#87c7ff;color-scheme:dark}\nbutton,select,a {font:inherit;color:inherit;cursor:pointer;background:var(--paper);border:1px solid var(--line);border-radius:11px;padding:9px 14px;text-decoration:none}\n\
button:focus-visible,select:focus-visible,a:focus-visible {outline:3px solid var(--focus);outline-offset:3px}\nbutton:hover,a:hover {background:var(--hover)}\nbutton:disabled {opacity:.5;cursor:default}\nheader {display:flex;padding:14px clamp(14px,3vw,60px);justify-content:space-between;alig\
n-items:center;gap:14px;background:var(--paper);border-bottom:1px solid var(--line)}\n.brand,.tools,.pager,.links {display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.brand {font-weight:680;letter-spacing:-.3px;font-size:18px}\n.brand b {font-weight:740;letter-spacing:-.65px;color:var(\
--green)}\n.brand small,.tools label {color:var(--dim);font-size:13px;font-weight:500;letter-spacing:0}\n.tools {justify-content:flex-end}\nselect {padding:8px;margin-left:6px;max-width:160px}\n.close,.primary {background:var(--green);color:var(--inverse);border-color:transparent;font-weight:6\
20}\n.close:hover,.primary:hover {background:var(--green);opacity:.88}\nmain {min-height:0;flex:1;overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable}\n.grid {padding:8px clamp(14px,3vw,60px) 25px;columns:var(--cols,4);column-gap:var(--space,16px)}\n.card {display:inline-block;wi\
dth:100%;margin-bottom:var(--space,16px);padding:0;border:0;text-align:left;background:none;break-inside:avoid;vertical-align:top}\n.card:hover {background:none}\n.card:hover canvas {filter:brightness(.93)}\ncanvas {display:block;border-radius:clamp(7px,1vw,17px);width:100%;height:auto;backgr\
ound:var(--line)}\n.caption {display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px;margin:6px 3px 1px}\n.deck {padding:12px 3vw 8px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:12px;color:var(--dim)}\n.detail {display:flex;flex-\
direction:column;align-items:center;justify-content:center;gap:16px;flex:1;min-height:0;padding:16px}\n.picture {min-height:0;flex:1;display:grid;place-items:center;max-width:100%;overflow:hidden}\n.picture canvas {height:100%;width:100%;max-height:100%;max-width:100%;object-fit:contain;back\
ground:none;min-height:0;min-width:0}\n.detail strong {max-width:64ch;overflow-wrap:anywhere;text-align:center;max-height:13vh;overflow:auto}\n.links:empty {display:none}\n.error {padding:5px 3vw;color:var(--ink);background:var(--hover)}\n@media(max-width:850px) {header {flex-wrap:wrap}.tools \
{order:3;justify-content:start;width:100%}.tools label {font-size:12px}.brand {gap:6px;font-size:16px}button,a,select {font-size:12px;padding:7px 10px}.brand small {display:none}.deck {font-size:11px}}\n@media(max-width:440px){header {gap:8px}.brand {font-size:14px}.tools {gap:7px}.tools la\
bel {display:flex;flex-direction:column;gap:2px}.tools select {margin:0}.tools {align-items:end}.close {margin-left:auto}.detail {gap:8px}}\n@media(forced-colors:active){button,a,select {border:1px solid ButtonText}}\n";function publicImage(address){try{const url=new URL(address);if(url.protocol!=="https:"||!/^(?:i|i\d+(?:-e)?)\.pinimg\.com$/.test(url.hostname)||url.username||url.password||url.port||!/\.(?:jpe?g|png|gif|webp|avif)$/i.test(url.pathname))return"";return url.href}catch{return""}}function galleryItems(nodes,sample=false,firstOnly=false){
if(!sample&&document.querySelector('[aria-modal=true]:not([aria-hidden=true]),[data-test-id="fullPageSignupModal"]'))return[];const list=[];for(const root of nodes){if(!root.isConnected||root.closest("[hidden],[inert],[aria-hidden=true]")||root.querySelector('[data-test-id="gated-pin-rep"]\
,[data-test-id="gated-pin-image"],[data-test-id="gated-pin-video"]'))continue;const image=mainImage(root);if(!image?.complete||image.naturalWidth<50||image.naturalHeight<40)continue;const bounds=(sample?image.parentElement:image).getBoundingClientRect();if(bounds.width<50||bounds.height<40)
continue;const link3=root.querySelector('a[href^="/pin/"],a[href*="pinterest.com/pin/"]');const id=pinId(link3?.pathname);const address=publicImage(image.currentSrc||image.src);if(!sample&&(!id||link3.origin!==location.origin||!address))continue;if(firstOnly)return[root];const frame=frameOf(
image);const title=clean(root.querySelector('[data-test-id="pinTitle" i],h3,h2')?.textContent||image.getAttribute("alt")||link3?.getAttribute("title")||"").slice(0,170);list.push({frame,title,top:bounds.top,x:bounds.x,image:sample?"":address,pin:sample?"":location.origin+"/pin/"+id+"/"})}return list.
sort((a,b)=>a.top-b.top||a.x-b.x).slice(0,80)}var el2=(tag,cls,...children)=>{const node=document.createElement(tag);if(cls)node.className=cls;node.append(...children);return node};var btn=(text,handler,cls="")=>{const node=el2("button",cls,text);node.type="button";node.addEventListener("click",handler);return node};var link2=(text,href,cls="")=>{
const node=el2("a",cls,text+" ↗");node.href=href;node.rel="noopener noreferrer";node.target="_blank";return node};function startGallery({nodes,prefs,t:t2,sample=false,save:save2,released}){const tiles=galleryItems(nodes,sample);if(!tiles.length)return null;const host=el2("div");host.setAttribute(
"data-fg-gallery","");const shadow=host.attachShadow({mode:sample?"open":"closed"});const sheet=new CSSStyleSheet;sheet.replaceSync(gallery_default);shadow.adoptedStyleSheets=[sheet];const dialog=el2("dialog");dialog.setAttribute("aria-label",t2("gallery"));dialog.lang=sample?document.documentElement.
lang:chrome.i18n.getUILanguage();dialog.dataset.theme=prefs.theme;const controls=el2("div","tools");const brand2=el2("div","brand",el2("b","","FreshGrid"),el2("span","",t2("gallery")),el2("small","",String(tiles.length)));const alert=el2("div","error");alert.setAttribute("role","alert");alert.
hidden=true;const main=el2("main");const grid=el2("div","grid");const details=el2("section","detail");const deck=el2("div","deck",el2("span","",t2("galleryTip")),el2("span","",t2("galleryLimit")));main.append(deck,grid);let current=-1,motion=0,closing=false;const events=new AbortController;
const listen2=(target,type,fn)=>target?.addEventListener(type,fn,{signal:events.signal});const auto=btn(t2("autoScroll"),()=>motion?pause():play());const back=btn(t2("back"),()=>choose(-1));const close=btn(t2("close"),dispose,"close");const options={};for(const key of["columns","spacing"]){
const input=el2("select");input.setAttribute("aria-label",t2(key));for(const value of choices[key]){const o=el2("option","",/^\d+$/.test(value)?value:t2(value));o.value=value;input.append(o)}input.value=prefs[key];input.addEventListener("change",async()=>{const next2=input.value;pause();redraw();
input.disabled=true;alert.hidden=true;let ok=false;try{ok=await save2({type:"set",key,value:next2})}catch{}if(!ok){input.value=prefs[key];alert.textContent=t2("writeFailed");alert.hidden=false;redraw()}input.disabled=false;input.focus()});controls.append(el2("label","",t2(key),input));options[key]=
input}controls.append(auto);const header=el2("header","",brand2,controls,back,close);dialog.append(header,alert,main,details);shadow.append(dialog);const entries=[];const picture=el2("div","picture");const title=el2("strong");const links=el2("div","links");const previous=btn("← "+t2("pre\
vious"),()=>choose(current-1));const next=btn(t2("next")+" →",()=>choose(current+1));const count=el2("span");count.setAttribute("aria-live","polite");details.append(picture,title,links,el2("div","pager",previous,count,next));for(const tile of tiles){const{w,h}=tile.frame;const scale=Math.
min(1,640/w,820/h);const canvas=el2("canvas");if(!paintPicture(canvas,tile.frame,w*scale,h*scale))continue;const index=entries.length;const action=btn("",()=>choose(index),"card");action.setAttribute("aria-label",t2("enlarge")+" · "+(tile.title||t2("noTitle")));action.append(canvas,el2("s\
pan","caption",tile.title||t2("noTitle")));entries.push({tile,canvas,action});grid.append(action)}if(!entries.length)return null;function redraw(){const room=Math.max(1,Math.floor((window.innerWidth-14)/138));const preferred=options.columns.value==="auto"?Math.max(1,Math.floor(window.innerWidth/
260)):+options.columns.value;grid.style.setProperty("--cols",String(Math.min(room,preferred,entries.length,8)));grid.style.setProperty("--space",{narrow:"6px",normal:"16px",wide:"30px"}[options.spacing.value]);if(motion&&main.scrollHeight<=main.clientHeight)pause();auto.disabled=main.scrollHeight<=
main.clientHeight}function pause(){if(motion)cancelAnimationFrame(motion);motion=0;auto.textContent=t2("autoScroll");auto.setAttribute("aria-pressed","false")}function play(){if(document.hidden||current!==-1)return;if(main.scrollTop+main.clientHeight>=main.scrollHeight-1)main.scrollTop=0;let last=performance.
now(),y=main.scrollTop;const step=time=>{if(closing||!host.isConnected||document.hidden){pause();return}y+=Math.max(0,Math.min(64,time-last))*.035;main.scrollTop=y;last=time;if(y+main.clientHeight>=main.scrollHeight-1)pause();else motion=requestAnimationFrame(step)};auto.textContent=t2("st\
opScroll");auto.setAttribute("aria-pressed","true");motion=requestAnimationFrame(step)}function choose(index){pause();const prior=current;current=index;back.hidden=details.hidden=index<0;controls.hidden=main.hidden=index>=0;if(index<0){redraw();if(prior>=0)entries[prior].action.focus({preventScroll:true});
return}const{tile,canvas}=entries[index];const full=el2("canvas");const{w,h}=tile.frame;const scale=Math.min(1,2048/w,2048/h);if(!paintPicture(full,tile.frame,w*scale,h*scale)){full.width=canvas.width;full.height=canvas.height;full.getContext("2d").drawImage(canvas,0,0)}picture.replaceChildren(
full);title.textContent=tile.title||t2("noTitle");links.replaceChildren();if(tile.pin)links.append(link2(t2("openPin"),tile.pin,"primary"));if(tile.image)links.append(link2(t2("openImage"),tile.image));count.textContent=index+1+" / "+entries.length;previous.disabled=index===0;next.disabled=
index===entries.length-1;if(prior<0)back.focus()}function dispose(){if(closing)return;closing=true;pause();events.abort();if(dialog.open)dialog.close();host.remove();released()}function update(value){if(!value.enabled||Object.keys(value).some(k=>!["theme","preview","spacing","columns"].includes(
k)&&JSON.stringify(value[k])!==JSON.stringify(prefs[k]))){dispose();return}prefs=value;dialog.dataset.theme=prefs.theme;for(const key of Object.keys(options))options[key].value=prefs[key];redraw()}listen2(window,"resize",redraw);listen2(window,"pagehide",dispose);listen2(window.navigation,
"currententrychange",dispose);listen2(window,"popstate",dispose);listen2(document,"visibilitychange",pause);listen2(dialog,"wheel",pause);listen2(dialog,"touchstart",pause);listen2(dialog,"close",dispose);listen2(dialog,"cancel",event=>{event.preventDefault();if(current>=0)choose(-1);else dispose()});
listen2(dialog,"keydown",event=>{event.stopPropagation();if(event.ctrlKey||event.metaKey||event.altKey||event.target.localName==="select")return;if(current<0){if(["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"].includes(event.key))pause()}else if(event.key==="ArrowRight"||event.key===
"ArrowLeft"){event.preventDefault();const i=current+(event.key==="ArrowRight"?1:-1);if(i>=0&&i<entries.length)choose(i)}});document.body.append(host);try{dialog.showModal();choose(-1);close.focus()}catch{dispose();return null}return{update,close:dispose}}var examples=[[0,1.31,"","studio"],[1,.99,"ads","light"],[4,.81,"shopping","studio"],[8,1.18,"","coast"],[7,1.29,"","bloom"],[2,1.04,"ai","print"],[5,.82,"videos","alps"],[6,1.22,"","print"],[9,.89,"ads","baker"],[2,1.04,"","print"],[3,1.12,"","coast"],[10,1.15,"suggestions","studio"],[11,
.94,"","print"],[4,.81,"shopping","studio"],[5,.82,"videos","alps"]];var titles=[0,1,4,8,7,2,5,6,9,12,3,10,11,13,14];var labels2={ads:"badgeAds",ai:"badgeAI",videos:"badgeVideo",shopping:"badgeShop",suggestions:"badgeIdeas"};var marks={ads:"sponsored-label",ai:"ai-generated-label",videos:"\
video-duration",shopping:"product-price",suggestions:"related-searches"};var marker=(el3,id)=>{el3.dataset.testId=id;return el3};function sampleGrid(){const grid=marker(el("div","sample-grid"),"feed");grid.setAttribute("role","list");for(const[i,[tile,ratio,kind,account]]of examples.entries()){
const title=t("sample_"+titles[i]);const image=el("img","art");image.alt=title;image.width=310;image.height=Math.round(310*ratio);image.dataset.fgSample="tile"+tile;image.src=assets("sample.webp");image.style.left=-102*(tile%4)-1+"%";image.style.top="50%";image.style.transform="translateY(\
-"+100*(Math.floor(tile/4)+.5)/3+"%)";const picture=el("div","art-frame",image);picture.style.aspectRatio="1 / "+ratio;if(kind){const badge=marker(el("span","pin-tag tag-"+kind,icon(kind,12),t(labels2[kind])),marks[kind]);picture.append(badge)}const attribution2=marker(el("span","byline","\
@"+account),"pinrep-user");const body=el("div","pin-copy",marker(el("strong","pin-title",title),"pinTitle"),attribution2);if(account==="studio")body.append(marker(el("span","byline","example.com"),"pin-domain-link"));const pin=marker(el("article","pin",picture,body),"pin");pin.dataset.testPinId=
String(1e3+i);const slot=el("div","slot",pin);slot.setAttribute("role","listitem");slot.dataset.gridItem="true";grid.append(slot)}return grid}function attachSample(scope,settings,report,save2){let prefs=settings,gallery;const filter=watchFeed({scope,settings,sample:true,caption:key=>"Fresh\
Grid · "+t("reason_"+key),report});const zoom=loupe(scope,()=>!gallery&&prefs.enabled&&prefs.preview);return{status:()=>filter.status(),reveal:value=>filter.reveal(value),gallery(){zoom.close();if(gallery)gallery.close();gallery=startGallery({nodes:filter.images(),prefs,t,sample:true,save:save2,
released:()=>{gallery=null}});return!!gallery},options(value){prefs=value;zoom.close();gallery?.update(value);filter.options(value)},stop(){gallery?.close();zoom.stop();filter.stop()}}}async function open(){const saveText=el("span");const note=el("div","save-state",icon("check",15),saveText);note.setAttribute("role","status");const progress=key=>{note.hidden=!key&&isDurable();note.dataset.state=key;saveText.textContent=!isDurable()?t("temporary"):key?t(offline&&key==="sa\
ved"?"localSaved":key):""};const state=await connect(changed,progress);if(!state)return;if(offline)document.title=t("offlineTitle");const power=toggle("enabled",state.send);const heading=el("header","mast",el("div","mast-inner",brand(),el("div","mast-actions",note,__LANGUAGE_PICKER__,link(
"primary",__PRODUCT__,t("getFreshGrid"),icon("external",16)))));const controls=filterList(state.send,true);const edit=rulePanel(state.send);const view=displays(state.send,()=>{edit.reset();progress("resetDone")});const badge=el("span","count-chip");const pages={filters:el("section","panel \
filter-panel",controls.root),rules:edit.root,display:view.root,about:info()};const nav=el("nav","page-switch");nav.setAttribute("aria-label",t("menuLabel"));const tabs=new Map;for(const[key,page]of Object.entries(pages)){const tab=link("section-tab","#"+key,icon(key,17),el("span","",t(key)),
key==="rules"?badge:null);tab.id="tab-"+key;page.id="panel-"+key;page.setAttribute("aria-labelledby",tab.id);nav.append(tab);tabs.set(key,tab)}const sectionTitle=el("h1","");const card=el("aside","controls",el("div","controls-title",sectionTitle,power.root),nav,state.notice,...Object.values(
pages));const grid=sampleGrid();const empty=el("p","empty",t("sampleEmpty"));empty.hidden=true;let engine,current;const box=statusBox(()=>engine.reveal(!current?.showing),true);const lead=el("div","sample-title",el("h2","",t("sampleTitle")),el("p","body-copy",t(offline?"localTrial":"sample\
Help")));const gallery=button("text-link",()=>{if(!engine.gallery())empty.hidden=false},icon("display",16),t("openGallery"),icon("arrow",15));gallery.title=t("gridIntro");lead.append(gallery);const art=el("section","sample-section",el("div","sample-toolbar",lead,box.root),empty,grid,el("p",
"credit",t("sampleCredit")));document.getElementById("app").replaceChildren(heading,el("main","workspace",card,art));let active="";function route(){const requested=location.hash.slice(1);active=Object.hasOwn(pages,requested)?requested:"filters";for(const[key,page]of Object.entries(pages)){
page.hidden=key!==active;if(key===active)tabs.get(key).setAttribute("aria-current","page");else tabs.get(key).removeAttribute("aria-current")}sectionTitle.textContent=t({filters:"filterHeading",rules:"rules",display:"display",about:"about"}[active]);card.scrollTop=0;if(card.getBoundingClientRect().
top<0)window.scrollTo({top:0})}function report(status){current=status;box.update(state.get(),status);controls.update(state.get(),status);empty.hidden=!status.cards||status.showing||status.total<status.cards;gallery.hidden=!status.gallery}function changed(prefs){power.update(prefs.enabled);
controls.update(prefs,current);view.update(prefs);edit.update(prefs);const n=lists.reduce((sum,key)=>sum+prefs[key].length,0);badge.hidden=n===0;badge.textContent=String(n);engine?.options(prefs)}window.addEventListener("hashchange",route);route();progress("");state.start();engine=attachSample(
grid,state.get(),report,state.send)}open();})();
}
