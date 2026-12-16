function I(a,i){customElements.get(a)||customElements.define(a,i)}var ft=globalThis,_t=ft.ShadowRoot&&(ft.ShadyCSS===void 0||ft.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,zt=Symbol(),Se=new WeakMap,rt=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==zt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(_t&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=Se.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&Se.set(t,i))}return i}toString(){return this.cssText}},Ce=a=>new rt(typeof a=="string"?a:a+"",void 0,zt),k=(a,...i)=>{let t=a.length===1?a[0]:i.reduce((e,s,r)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+a[r+1],a[0]);return new rt(t,a,zt)},Le=(a,i)=>{if(_t)a.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),s=ft.litNonce;s!==void 0&&e.setAttribute("nonce",s),e.textContent=t.cssText,a.appendChild(e)}},Bt=_t?a=>a:a=>a instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return Ce(t)})(a):a;var{is:Ei,defineProperty:Si,getOwnPropertyDescriptor:Ci,getOwnPropertyNames:Li,getOwnPropertySymbols:Hi,getPrototypeOf:Ai}=Object,bt=globalThis,He=bt.trustedTypes,Mi=He?He.emptyScript:"",Pi=bt.reactiveElementPolyfillSupport,nt=(a,i)=>a,qt={toAttribute(a,i){switch(i){case Boolean:a=a?Mi:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,i){let t=a;switch(i){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Me=(a,i)=>!Ei(a,i),Ae={attribute:!0,type:String,converter:qt,reflect:!1,useDefault:!1,hasChanged:Me};Symbol.metadata??=Symbol("metadata"),bt.litPropertyMetadata??=new WeakMap;var N=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=Ae){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),s=this.getPropertyDescriptor(i,e,t);s!==void 0&&Si(this.prototype,i,s)}}static getPropertyDescriptor(i,t,e){let{get:s,set:r}=Ci(this.prototype,i)??{get(){return this[t]},set(n){this[t]=n}};return{get:s,set(n){let o=s?.call(this);r?.call(this,n),this.requestUpdate(i,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Ae}static _$Ei(){if(this.hasOwnProperty(nt("elementProperties")))return;let i=Ai(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(nt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(nt("properties"))){let t=this.properties,e=[...Li(t),...Hi(t)];for(let s of e)this.createProperty(s,t[s])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,s]of t)this.elementProperties.set(e,s)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let s=this._$Eu(t,e);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let s of e)t.unshift(Bt(s))}else i!==void 0&&t.push(Bt(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Le(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,e);if(s!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:qt).toAttribute(t,e.type);this._$Em=i,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(i,t){let e=this.constructor,s=e._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let r=e.getPropertyOptions(s),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:qt;this._$Em=s;let o=n.fromAttribute(t,r.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(i,t,e,s=!1,r){if(i!==void 0){let n=this.constructor;if(s===!1&&(r=this[i]),e??=n.getPropertyOptions(i),!((e.hasChanged??Me)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(i)&&!this.hasAttribute(n._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:s,wrapped:r},n){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,n??t??this[i]),r!==!0||n!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[s,r]of e){let{wrapped:n}=r,o=this[s];n!==!0||this._$AL.has(s)||o===void 0||this.C(s,void 0,r,o)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};N.elementStyles=[],N.shadowRootOptions={mode:"open"},N[nt("elementProperties")]=new Map,N[nt("finalized")]=new Map,Pi?.({ReactiveElement:N}),(bt.reactiveElementVersions??=[]).push("2.1.2");var jt=globalThis,Pe=a=>a,$t=jt.trustedTypes,Re=$t?$t.createPolicy("lit-html",{createHTML:a=>a}):void 0,Ut="$lit$",O=`lit$${Math.random().toFixed(9).slice(2)}$`,Ft="?"+O,Ri=`<${Ft}>`,W=document,ot=()=>W.createComment(""),lt=a=>a===null||typeof a!="object"&&typeof a!="function",Wt=Array.isArray,De=a=>Wt(a)||typeof a?.[Symbol.iterator]=="function",Dt=`[ 	
\f\r]`,at=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ne=/-->/g,Oe=/>/g,U=RegExp(`>|${Dt}(?:([^\\s"'>=/]+)(${Dt}*=${Dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ze=/'/g,Be=/"/g,je=/^(?:script|style|textarea|title)$/i,Vt=a=>(i,...t)=>({_$litType$:a,strings:i,values:t}),l=Vt(1),Ds=Vt(2),js=Vt(3),z=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),qe=new WeakMap,F=W.createTreeWalker(W,129);function Ue(a,i){if(!Wt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Re!==void 0?Re.createHTML(i):i}var Fe=(a,i)=>{let t=a.length-1,e=[],s,r=i===2?"<svg>":i===3?"<math>":"",n=at;for(let o=0;o<t;o++){let d=a[o],h,m,p=-1,g=0;for(;g<d.length&&(n.lastIndex=g,m=n.exec(d),m!==null);)g=n.lastIndex,n===at?m[1]==="!--"?n=Ne:m[1]!==void 0?n=Oe:m[2]!==void 0?(je.test(m[2])&&(s=RegExp("</"+m[2],"g")),n=U):m[3]!==void 0&&(n=U):n===U?m[0]===">"?(n=s??at,p=-1):m[1]===void 0?p=-2:(p=n.lastIndex-m[2].length,h=m[1],n=m[3]===void 0?U:m[3]==='"'?Be:ze):n===Be||n===ze?n=U:n===Ne||n===Oe?n=at:(n=U,s=void 0);let u=n===U&&a[o+1].startsWith("/>")?" ":"";r+=n===at?d+Ri:p>=0?(e.push(h),d.slice(0,p)+Ut+d.slice(p)+O+u):d+O+(p===-2?o:u)}return[Ue(a,r+(a[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},dt=class a{constructor({strings:i,_$litType$:t},e){let s;this.parts=[];let r=0,n=0,o=i.length-1,d=this.parts,[h,m]=Fe(i,t);if(this.el=a.createElement(h,e),F.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=F.nextNode())!==null&&d.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(Ut)){let g=m[n++],u=s.getAttribute(p).split(O),y=/([.?@])?(.*)/.exec(g);d.push({type:1,index:r,name:y[2],strings:u,ctor:y[1]==="."?xt:y[1]==="?"?wt:y[1]==="@"?kt:K}),s.removeAttribute(p)}else p.startsWith(O)&&(d.push({type:6,index:r}),s.removeAttribute(p));if(je.test(s.tagName)){let p=s.textContent.split(O),g=p.length-1;if(g>0){s.textContent=$t?$t.emptyScript:"";for(let u=0;u<g;u++)s.append(p[u],ot()),F.nextNode(),d.push({type:2,index:++r});s.append(p[g],ot())}}}else if(s.nodeType===8)if(s.data===Ft)d.push({type:2,index:r});else{let p=-1;for(;(p=s.data.indexOf(O,p+1))!==-1;)d.push({type:7,index:r}),p+=O.length-1}r++}}static createElement(i,t){let e=W.createElement("template");return e.innerHTML=i,e}};function V(a,i,t=a,e){if(i===z)return i;let s=e!==void 0?t._$Co?.[e]:t._$Cl,r=lt(i)?void 0:i._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(a),s._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=s:t._$Cl=s),s!==void 0&&(i=V(a,s._$AS(a,i.values),s,e)),i}var yt=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,s=(i?.creationScope??W).importNode(t,!0);F.currentNode=s;let r=F.nextNode(),n=0,o=0,d=e[0];for(;d!==void 0;){if(n===d.index){let h;d.type===2?h=new Q(r,r.nextSibling,this,i):d.type===1?h=new d.ctor(r,d.name,d.strings,this,i):d.type===6&&(h=new It(r,this,i)),this._$AV.push(h),d=e[++o]}n!==d?.index&&(r=F.nextNode(),n++)}return F.currentNode=W,s}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},Q=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,s){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=V(this,i,t),lt(i)?i===c||i==null||i===""?(this._$AH!==c&&this._$AR(),this._$AH=c):i!==this._$AH&&i!==z&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):De(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==c&&lt(this._$AH)?this._$AA.nextSibling.data=i:this.T(W.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,s=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=dt.createElement(Ue(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new yt(s,this),n=r.u(this.options);r.p(t),this.T(n),this._$AH=r}}_$AC(i){let t=qe.get(i.strings);return t===void 0&&qe.set(i.strings,t=new dt(i)),t}k(i){Wt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,s=0;for(let r of i)s===t.length?t.push(e=new a(this.O(ot()),this.O(ot()),this,this.options)):e=t[s],e._$AI(r),s++;s<t.length&&(this._$AR(e&&e._$AB.nextSibling,s),t.length=s)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=Pe(i).nextSibling;Pe(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},K=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,s,r){this.type=1,this._$AH=c,this._$AN=void 0,this.element=i,this.name=t,this._$AM=s,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=c}_$AI(i,t=this,e,s){let r=this.strings,n=!1;if(r===void 0)i=V(this,i,t,0),n=!lt(i)||i!==this._$AH&&i!==z,n&&(this._$AH=i);else{let o=i,d,h;for(i=r[0],d=0;d<r.length-1;d++)h=V(this,o[e+d],t,d),h===z&&(h=this._$AH[d]),n||=!lt(h)||h!==this._$AH[d],h===c?i=c:i!==c&&(i+=(h??"")+r[d+1]),this._$AH[d]=h}n&&!s&&this.j(i)}j(i){i===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},xt=class extends K{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===c?void 0:i}},wt=class extends K{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==c)}},kt=class extends K{constructor(i,t,e,s,r){super(i,t,e,s,r),this.type=5}_$AI(i,t=this){if((i=V(this,i,t,0)??c)===z)return;let e=this._$AH,s=i===c&&e!==c||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,r=i!==c&&(e===c||s);s&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},It=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){V(this,i)}},We={M:Ut,P:O,A:Ft,C:1,L:Fe,R:yt,D:De,V,I:Q,H:K,N:wt,U:kt,B:xt,F:It},Ni=jt.litHtmlPolyfillSupport;Ni?.(dt,Q),(jt.litHtmlVersions??=[]).push("3.3.3");var Ve=(a,i,t)=>{let e=t?.renderBefore??i,s=e._$litPart$;if(s===void 0){let r=t?.renderBefore??null;e._$litPart$=s=new Q(i.insertBefore(ot(),r),r,void 0,t??{})}return s._$AI(a),s};var Kt=globalThis,$=class extends N{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Ve(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return z}};$._$litElement$=!0,$.finalized=!0,Kt.litElementHydrateSupport?.({LitElement:$});var Oi=Kt.litElementPolyfillSupport;Oi?.({LitElement:$});(Kt.litElementVersions??=[]).push("4.2.2");var Ke={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Tt=a=>(...i)=>({_$litDirective$:a,values:i}),Z=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,e){this._$Ct=i,this._$AM=t,this._$Ci=e}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};var{I:sr}=We;var zi={},Ge=(a,i=zi)=>a._$AH=i;var Gt=Tt(class extends Z{constructor(){super(...arguments),this.key=c}render(a,i){return this.key=a,i}update(a,[i,t]){return i!==this.key&&(Ge(a),this.key=i),t}});function St(a){return a?.band_photo_id??a?.photo_ids?.[0]}var ct=["first","second","final"],Yt=8*1024*1024,v={data:a=>a.callWS({type:"vitola/data"}),subscribe:(a,i)=>a.connection.subscribeMessage(i,{type:"vitola/subscribe"}),create:(a,i,t)=>a.callWS({type:"vitola/create",record_type:i,values:t}),update:(a,i,t,e)=>a.callWS({type:"vitola/update",record_type:i,record_id:t,values:e}),remove:(a,i,t)=>a.callWS({type:"vitola/delete",record_type:i,record_id:t}),addPurchase:(a,i,t,e)=>a.callWS({type:"vitola/add_purchase",purchase:i,placements:t,...e?{new_cigar:e}:{}}),addOrder:(a,i)=>a.callWS({type:"vitola/add_order",lines:i}),move:(a,i,t,e,s,r)=>a.callWS({type:"vitola/move",holding_id:i,humidor_id:t,shelf:e,compartment:s,quantity:r}),takeOut:(a,i,t,e,s)=>a.callWS({type:"vitola/remove",holding_id:i,quantity:t,reason:e,...s?{to:s}:{}}),adjust:(a,i,t)=>a.callWS({type:"vitola/adjust",holding_id:i,quantity:t}),logReview:(a,i,t={})=>a.callWS({type:"vitola/log_review",review:i,...t}),conditions:(a,i)=>a.callWS({type:"vitola/conditions",...i}),settings:(a,i)=>a.callWS({type:"vitola/settings",values:i}),tagLink:(a,i,t,e=!0)=>a.callWS({type:"vitola/tag_link",tag_id:i,target:t,open_on_phone:e}),readLink:(a,i)=>a.callWS({type:"vitola/read_link",url:i}),linkImage:(a,i)=>a.callWS({type:"vitola/link_image",url:i}),importStart:a=>a.callWS({type:"vitola/import/start"}),importPreview:(a,i)=>a.callWS({type:"vitola/import/preview",session:i}),importCommit:(a,i,t)=>a.callWS({type:"vitola/import/commit",session:i,...t}),importCancel:(a,i)=>a.callWS({type:"vitola/import/cancel",session:i}),importUndo:(a,i)=>a.callWS({type:"vitola/import/undo",import_id:i}),async importFile(a,i,t,e){for(let s=0;s<t.size||s===0;s+=Yt){let r=t.slice(s,s+Yt),n=`/api/vitola/import/${i}?name=${encodeURIComponent(t.name)}&offset=${s}`,o=await a.fetchWithAuth(n,{method:"POST",body:r});if(!o.ok){let d=await o.json().catch(()=>({}));throw new Error(d.message||o.statusText)}if(e(Math.min(s+Yt,t.size)),t.size===0)break}},async download(a,i){let{path:t}=await a.callWS({type:"auth/sign_path",path:`/api/vitola/export/${i}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(a,i,t,e="photo.jpg"){let s=new FormData;s.append("file",i,e),s.append("kind",t);let r=await a.fetchWithAuth("/api/vitola/photos",{method:"POST",body:s});if(!r.ok){let n=await r.json().catch(()=>({}));throw new Error(n.message||(r.status===413?"The photo is too large":r.statusText))}return r.json()}},Et=class{constructor(i){this.data=i;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;i.humidors.forEach(t=>this.humidors.set(t.id,t)),i.stores.forEach(t=>this.stores.set(t.id,t)),i.cigars.forEach(t=>this.cigars.set(t.id,t)),i.purchases.forEach(t=>this.purchases.set(t.id,t)),i.places.forEach(t=>this.places.set(t.id,t)),i.reviews.forEach(t=>this.reviews.set(t.id,t)),i.photos.forEach(t=>this.photos.set(t.id,t)),i.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(i){return this.data.reviews.filter(t=>!i||t.cigar_id===i).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(i){let t=i.filter(e=>e.score!=null);return t.length?t.reduce((e,s)=>e+(s.score??0),0)/t.length:null}get flavorGroups(){let i=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...i,["mine",t]]:i}cigarOf(i){let t=this.purchases.get(i.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(i){return this.data.holdings.filter(t=>t.humidor_id===i)}holdingsOf(i){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===i)}stock(i){return this.holdingsOf(i).reduce((t,e)=>t+e.quantity,0)}};var _=a=>a?[a.brand,a.line,a.vitola_name].filter(Boolean).join(" "):"Unknown cigar",Qt=a=>a.config.unit_system.length==="mi";function Lt(a,i){return i==null?"":Qt(a)?`${R(i/25.4,2)}\u2033`:`${R(i,0)} mm`}function Ye(a,i){return[Lt(a,i.length_mm),i.ring_gauge?`${i.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var R=(a,i)=>{let t=10**i;return Math.round(a*t)/t},b=a=>a?a.replace(/_/g," ").replace(/^\w/,i=>i.toUpperCase()):"";function Bi(a){return a.into_humidor_on||a.received_on||a.created_at.slice(0,10)}function Qe(a){let i=new Date(Bi(a)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-i.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function A(a,i,t){if(i==null)return"";try{return new Intl.NumberFormat(a.locale?.language||a.language,{style:"currency",currency:t||a.config.currency||"USD"}).format(i)}catch{return`${i} ${t??""}`.trim()}}function M(a,i){return i?new Date(i+"T00:00:00").toLocaleDateString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric"}):""}var ht=()=>{let a=new Date,i=t=>String(t).padStart(2,"0");return`${a.getFullYear()}-${i(a.getMonth()+1)}-${i(a.getDate())}`},Ze=a=>{try{return new URL(a).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function x(a){return a&&typeof a=="object"&&"message"in a?String(a.message):String(a)}function G(a,i){if(i==null)return"";let t=Number(a.score_scale),e=R(i*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var Ht=(a,i)=>i==null?null:R(i*Number(a.score_scale)/100,1),Je=(a,i)=>i==null?null:i*100/Number(a.score_scale),Ct=a=>String(a).padStart(2,"0");function Zt(a){let i=a?new Date(a):new Date;return`${i.getFullYear()}-${Ct(i.getMonth()+1)}-${Ct(i.getDate())}T${Ct(i.getHours())}:${Ct(i.getMinutes())}`}var Jt=a=>new Date(a).toISOString();function At(a,i){return i?new Date(i).toLocaleString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var J={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function ut(a,i){if(i.value==null||i.value==="")return"";if(a==="condition")return b(String(i.value).replace(/-/g,"_"));let t=i.unit?i.unit==="%"||i.unit.startsWith("\xB0")?i.unit:` ${i.unit}`:"",e=`${i.value}${t}`;return i.min!=null&&i.max!=null&&i.min!==i.max&&(e+=` (${i.min}\u2013${i.max})`),e}var Xt="/vitola";function te(a){switch(a.view){case"humidors":return"";case"cigar":return`/cigar/${a.id}`;case"purchase":return a.cigarId?`/purchase/cigar/${a.cigarId}`:a.humidorId?`/purchase/humidor/${a.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${a.id}/edit`;case"humidor-form":return a.id?`/humidor/${a.id}`:"/humidor/new";case"cigar-form":return`/cigar/${a.id}/edit`;case"journal":return"/journal";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return a.id?`/place/${a.id}`:"/place/new";case"review":return`/review/${a.id}`;case"review-form":return a.id?`/review/${a.id}/edit`:a.holdingId?`/review/new/holding/${a.holdingId}`:a.purchaseId?`/review/new/purchase/${a.purchaseId}${a.humidorId?`/${a.humidorId}`:""}`:a.cigarId?`/review/new/cigar/${a.cigarId}`:"/review/new";case"humidor":return`/humidors/${a.id}${a.shelf!=null?`/shelf/${encodeURIComponent(a.shelf)}`:""}`;case"box":return`/box/${a.id}${a.smoke?"/smoke":""}`;case"labels":return a.humidorId?`/labels/humidor/${a.humidorId}`:"/labels"}}function Xe(a){let i=a.split("/").filter(Boolean);if(i[0]==="cigar"&&i[1])return i[2]==="edit"?{view:"cigar-form",id:i[1]}:{view:"cigar",id:i[1]};if(i[0]==="purchase")return i[1]==="cigar"&&i[2]?{view:"purchase",cigarId:i[2]}:i[1]==="humidor"&&i[2]?{view:"purchase",humidorId:i[2]}:i[1]&&i[2]==="edit"?{view:"purchase-edit",id:i[1]}:{view:"purchase"};if(i[0]==="journal")return{view:"journal"};if(i[0]==="settings")return i[1]==="import"?{view:"import"}:{view:"settings"};if(i[0]==="place"&&i[1])return i[1]==="new"?{view:"place-form"}:{view:"place-form",id:i[1]};if(i[0]==="review"&&i[1]==="new")return i[2]==="holding"&&i[3]?{view:"review-form",holdingId:i[3]}:i[2]==="purchase"&&i[3]?{view:"review-form",purchaseId:i[3],humidorId:i[4]}:i[2]==="cigar"&&i[3]?{view:"review-form",cigarId:i[3]}:{view:"review-form"};if(i[0]==="review"&&i[1])return i[2]==="edit"?{view:"review-form",id:i[1]}:{view:"review",id:i[1]};if(i[0]==="humidors"&&i[1]){let t=i[2]==="shelf"&&i[3]!=null?qi(i[3]):void 0;return t!=null?{view:"humidor",id:i[1],shelf:t}:{view:"humidor",id:i[1]}}return i[0]==="box"&&i[1]?i[2]==="smoke"?{view:"box",id:i[1],smoke:!0}:{view:"box",id:i[1]}:i[0]==="labels"?i[1]==="humidor"&&i[2]?{view:"labels",humidorId:i[2]}:{view:"labels"}:i[0]==="humidor"&&i[1]?i[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:i[1]}:{view:"humidors"}}function qi(a){try{return decodeURIComponent(a)}catch{return a}}function f(a,i,t=!1){let e=Xt+te(i);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function E(a){history.state?.vitola?history.back():f(a,{view:"humidors"},!0)}function B(a,i,t){return l`<div class="card gone">
    <h2>${i}</h2>
    <p class="muted">${t}</p>
    <div class="row wrap">
      <button class="primary" @click=${()=>f(a,{view:"humidors"},!0)}>All humidors</button>
      <button @click=${()=>f(a,{view:"journal"},!0)}>Journal</button>
    </div>
  </div>`}var ti="",X=(a,i)=>`${a}${ti}${i}`;function Di(a){let[i="",t=""]=a.split(ti);return{shelf:i,compartment:t}}var pt=(a,i)=>i&&a?.compartments?.[i]||[],tt=(a,i)=>[a,a?i:null].filter(Boolean).join(" \xB7 ");function Mt(a,i,t){if(!a?.shelves.length)return c;let e=X(i.shelf,i.shelf?i.compartment:"");return l`<label class="field">
    Shelf
    <select @change=${s=>t(Di(s.target.value))}>
      <option value=${X("","")} ?selected=${!i.shelf}>No shelf</option>
      ${a.shelves.map(s=>l`<option value=${X(s,"")} ?selected=${e===X(s,"")}>${s}</option>
          ${pt(a,s).map(r=>l`<option value=${X(s,r)} ?selected=${e===X(s,r)}>${s} › ${r}</option>`)}`)}
    </select>
  </label>`}var T=k`
  :host {
    display: block;
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, sans-serif));
  }
  .card {
    background: var(--ha-card-background, var(--card-background-color));
    border-radius: var(--ha-card-border-radius, 12px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color));
    box-shadow: var(--ha-card-box-shadow, none);
    padding: 16px;
    margin-bottom: 12px;
  }
  h2 {
    font-size: 20px;
    font-weight: 500;
    margin: 0 0 4px;
  }
  h3 {
    font-size: 15px;
    font-weight: 500;
    margin: 16px 0 8px;
    color: var(--secondary-text-color);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .muted {
    color: var(--secondary-text-color);
    font-size: 14px;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  .wrap {
    flex-wrap: wrap;
  }
  .bad {
    color: var(--error-color, #db4437);
    font-weight: 500;
  }
  .ok {
    color: var(--success-color, #43a047);
  }
  .error-box {
    background: rgba(219, 68, 55, 0.12);
    color: var(--error-color, #db4437);
    border-radius: 8px;
    padding: 10px 12px;
    margin: 8px 0;
  }
  button {
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    border-radius: 18px;
    padding: 8px 16px;
    min-height: 36px;
    cursor: pointer;
    border: 1px solid var(--divider-color);
    background: transparent;
    color: var(--primary-color);
  }
  button.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    border-color: var(--primary-color);
  }
  button.danger {
    color: var(--error-color, #db4437);
  }
  button.link {
    border: none;
    padding: 4px 8px;
    min-height: 0;
  }
  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  .actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
    flex-wrap: wrap;
    margin-top: 16px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
    color: var(--secondary-text-color);
    margin-bottom: 12px;
    min-width: 0;
  }
  .fields {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    column-gap: 12px;
  }
  .fields .wide {
    grid-column: 1 / -1;
  }
  input,
  select,
  textarea {
    font: inherit;
    font-size: 16px; /* 16px stops iOS from zooming in on focus */
    color: var(--primary-text-color);
    background: var(--input-fill-color, var(--secondary-background-color));
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    padding: 9px 10px;
    width: 100%;
    box-sizing: border-box;
  }
  input:focus,
  select:focus,
  textarea:focus {
    outline: 2px solid var(--primary-color);
    outline-offset: -1px;
  }
  textarea {
    min-height: 70px;
    resize: vertical;
  }
  .chip {
    display: inline-block;
    font-size: 12px;
    padding: 2px 8px;
    border-radius: 10px;
    background: var(--secondary-background-color);
    color: var(--secondary-text-color);
  }
  a {
    color: var(--primary-color);
  }
  /* A row of choices where one (or none) is picked. */
  .segmented {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .segmented button {
    color: var(--primary-text-color);
    padding: 6px 12px;
  }
  .segmented button[aria-pressed="true"] {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .score {
    display: inline-block;
    min-width: 2.2em;
    text-align: center;
    font-weight: 500;
    padding: 2px 8px;
    border-radius: 12px;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .star {
    color: var(--warning-color, #ffa600);
  }
  .tabs {
    display: flex;
    gap: 4px;
    margin-bottom: 12px;
    border-bottom: 1px solid var(--divider-color);
  }
  .tabs button {
    border: none;
    border-radius: 0;
    border-bottom: 2px solid transparent;
    color: var(--secondary-text-color);
    flex: 1;
  }
  .tabs button[aria-selected="true"] {
    color: var(--primary-color);
    border-bottom-color: var(--primary-color);
  }
`;var ji=24*3600,Ui=12*3600*1e3,ee=new Map;function ei(a,i,t){let e=`/api/vitola/photos/${i}${t==="thumb"?"/thumb":""}`,s=ee.get(e);if(s&&Date.now()-s.at<Ui)return s.url;let r=a.callWS({type:"auth/sign_path",path:e,expires:ji}).then(n=>n.path);return r.catch(()=>ee.delete(e)),ee.set(e,{at:Date.now(),url:r}),r}var Fi=/image\/avif/i,Wi=15*1024*1024;async function Vi(a){if(!Fi.test(a.type)&&a.size<=Wi)return a;try{return await Ki(a)}catch{return a}}async function Ki(a){let i=await createImageBitmap(a),t=Math.min(1,3e3/Math.max(i.width,i.height)),e=document.createElement("canvas");return e.width=Math.round(i.width*t),e.height=Math.round(i.height*t),e.getContext("2d").drawImage(i,0,0,e.width,e.height),new Promise((s,r)=>e.toBlob(n=>n?s(n):r(new Error("Could not read the photo")),"image/jpeg",.9))}var ie=class extends ${constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",ei(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await ei(this.hass,this.photoId,"full")}render(){return l`
      ${this._src?l`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:l`<div class="blank"></div>`}
      ${this._full?l`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:c}
    `}static{this.styles=k`
    :host {
      display: block;
    }
    img,
    .blank {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 8px;
      display: block;
      cursor: zoom-in;
      background: var(--secondary-background-color);
    }
    .lightbox {
      position: fixed;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: zoom-out;
    }
    .lightbox img {
      max-width: 100vw;
      max-height: 100vh;
      width: auto;
      height: auto;
      object-fit: contain;
      border-radius: 0;
      background: none;
    }
  `}};I("vitola-photo",ie);var se=class extends ${constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,s=[...e.files??[]];this.max&&(s=s.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let r of s){this._busy++;try{let n=await v.upload(this.hass,await Vi(r),this.kind,r.name);this.emit([...this.photoIds,n.id])}catch(n){this._error=x(n)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?c:l`
      <div class="grid">
        ${this.photoIds.map(t=>l`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?l`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(e=>e!==t))}>✕</button>`:c}
          </div>`)}
        ${this._busy?l`<div class="cell busy muted">Uploading…</div>`:c}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?l`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:c}
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:c}
    `}static{this.styles=[T,k`
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
        gap: 8px;
      }
      .cell {
        position: relative;
        aspect-ratio: 1;
      }
      vitola-photo {
        height: 100%;
      }
      .remove {
        position: absolute;
        top: 4px;
        right: 4px;
        min-height: 0;
        width: 28px;
        height: 28px;
        padding: 0;
        border-radius: 50%;
        border: none;
        background: rgba(0, 0, 0, 0.6);
        color: #fff;
      }
      .add,
      .busy {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        border: 1px dashed var(--divider-color);
        border-radius: 8px;
        color: var(--primary-color);
        font-size: 13px;
        cursor: pointer;
      }
      .add input {
        display: none;
      }
      .add svg {
        width: 28px;
        height: 28px;
        fill: currentColor;
      }
    `]}};I("vitola-photos",se);var re=class extends ${constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await v.remove(this.hass,"cigar",this.cigarId),E(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=x(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return B(this,"This cigar was deleted","It is no longer in Vitola, so this link points nowhere now.");let e=this.index.holdingsOf(t.id),s=e.reduce((o,d)=>o+d.quantity,0),r=this.index.data.purchases.filter(o=>o.cigar_id===t.id).sort((o,d)=>(d.received_on??d.created_at).localeCompare(o.received_on??o.created_at)),n=[["Shape",[b(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",b(t.cap)],["Size",Ye(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",b(t.strength)]].filter(([,o])=>o);return l`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?l`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:c}
          <div class="grow">
            <h2>${_(t)}</h2>
            <span class="muted">${s} in stock${t.low_stock_threshold!=null&&s<=t.low_stock_threshold?l` · <span class="bad">low</span>`:c}</span>
          </div>
          <button class="link" @click=${()=>f(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${n.length?l`<dl>${n.map(([o,d])=>l`<dt>${o}</dt><dd>${d}</dd>`)}</dl>`:c}
        ${t.notes?l`<p class="notes">${t.notes}</p>`:c}
        ${t.photo_ids.length?l`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:c}
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:c}
      ${this._smoked?l`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${()=>f(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              Review it
            </button>
          </div>`:c}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${()=>f(this,{view:"purchase",cigarId:t.id})}>Add more</button>
        </div>
        ${e.length?e.map(o=>this.renderHolding(o)):l`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${r.map(o=>{let d=o.store_id?this.index.stores.get(o.store_id):void 0,h=o.price_total!=null?o.price_total/o.quantity:null;return l`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${o.quantity} × ${b(o.packaging)}${d?l` · ${d.name}`:c}
              </span>
              <span>${A(this.hass,o.price_total,o.currency)}</span>
            </div>
            <div class="muted">
              ${M(this.hass,o.received_on??o.ordered_on??o.created_at.slice(0,10))}
              ${h!=null?l` · ${A(this.hass,h,o.currency)} each`:c}
              ${o.smoked_count?l` · ${o.smoked_count} smoked`:c}
              ${o.given_away_count?l` · ${Gi(o)}`:c}
              ${o.order_id?l` · ${Yi(this.index,o)}`:c}
              ${o.box_code?l` · box ${o.box_code}`:c}
              ${o.product_url?l` · <a href=${o.product_url} target="_blank" rel="noreferrer">link</a>`:c}
            </div>
            <div class="actions small">
              <button class="link" @click=${()=>f(this,{view:"purchase-edit",id:o.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(o.id,o.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!r.length&&!this.index.reviewsOf(t.id).length?l`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:c}
    `}renderHolding(t){let e=this.index.humidors.get(t.humidor_id),s=this.index.purchases.get(t.purchase_id),r=this._open?.holdingId===t.id?this._open.action:null;return l`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${e?.name??"?"}${t.shelf?l` · ${tt(t.shelf,t.compartment)}`:c}</div>
          <div class="muted">${Qe(s)}</div>
        </div>
        <span class="count">${t.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>f(this,{view:"review-form",holdingId:t.id})}>
          Smoke and review
        </button>
        <button ?disabled=${this._busy} @click=${()=>this.smoke(t)}>
          ${this._confirmSmoke===t.id?"Confirm":"Smoke one"}
        </button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"move")}>Move</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"give")}>Give away</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"count")}>Fix count</button>
      </div>
      ${r==="move"?this.renderMove(t):c}
      ${r==="give"?this.renderGive(t):c}
      ${r==="count"?this.renderCount(t):c}
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await v.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),s=this.index.averageScore(e),r=this.index.settings;return l`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${s!=null?l` <span class="muted normal">· average ${G(r,s)}</span>`:c}
        </h3>
        <button class="link" @click=${()=>f(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(n=>l`<div class="review" @click=${()=>f(this,{view:"review",id:n.id})}>
              <div class="grow">
                <div>${n.favorite?l`<span class="star">★</span> `:c}${M(this.hass,n.started_at.slice(0,10))}${n.place_id?l` · ${this.index.places.get(n.place_id)?.name??""}`:c}</div>
                ${n.summary?l`<div class="muted clip">${n.summary}</div>`:c}
              </div>
              ${n.score!=null?l`<span class="score">${G(r,n.score)}</span>`:c}
            </div>`):l`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),s=(e?.shelves??[]).flatMap(d=>[{shelf:d,compartment:""},...pt(e,d).map(h=>({shelf:d,compartment:h}))]),r=d=>d.shelf===(t.shelf??"")&&d.compartment===(t.compartment??""),n=s.find(d=>d.shelf===t.shelf&&!r(d))??s.find(d=>!r(d));if(n)return{humidorId:t.humidor_id,...n};let o=this.index.data.humidors.find(d=>!d.archived&&d.id!==t.humidor_id);return o?{humidorId:o.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let s=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...s,quantity:e==="give"?1:t.quantity},this._giveTo=""}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return l`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${s=>this._moveTo={...this._moveTo,humidorId:s.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(s=>!s.archived).map(s=>l`<option value=${s.id} ?selected=${s.id===this._moveTo.humidorId}>${s.name}</option>`)}
        </select>
      </label>
      ${Mt(e,this._moveTo,s=>this._moveTo={...this._moveTo,...s})}
      ${this.quantityField(t.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>v.move(this.hass,t.id,this._moveTo.humidorId,this._moveTo.shelf||null,this._moveTo.shelf&&this._moveTo.compartment||null,this._moveTo.quantity))}
        >
          Move ${this._moveTo.quantity}
        </button>
      </div>
    </div>`}renderGive(t){return l`<div class="drawer fields">
      ${this.quantityField(t.quantity)}
      <label class="field">
        To
        <input
          placeholder="Who got them (optional)"
          .value=${this._giveTo}
          @input=${e=>this._giveTo=e.target.value}
        />
      </label>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>v.takeOut(this.hass,t.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
        >
          Give away ${this._moveTo.quantity}
        </button>
      </div>
    </div>`}renderCount(t){return l`<div class="drawer fields">
      <label class="field">
        Actual count here
        <input
          type="number"
          inputmode="numeric"
          min="0"
          .value=${String(this._moveTo.quantity)}
          @input=${e=>this._moveTo={...this._moveTo,quantity:parseInt(e.target.value,10)||0}}
        />
      </label>
      <p class="muted wide">For a hand count. The purchase's total changes to match; nothing is marked smoked.</p>
      <div class="actions wide">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>v.adjust(this.hass,t.id,this._moveTo.quantity))}>
          Set to ${this._moveTo.quantity}
        </button>
      </div>
    </div>`}quantityField(t){return l`<label class="field">
      How many (of ${t})
      <input
        type="number"
        inputmode="numeric"
        min="1"
        max=${t}
        .value=${String(this._moveTo.quantity)}
        @input=${e=>this._moveTo={...this._moveTo,quantity:parseInt(e.target.value,10)||1}}
      />
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>v.remove(this.hass,"purchase",t))}static{this.styles=[T,k`
      dl {
        display: grid;
        grid-template-columns: max-content 1fr;
        gap: 4px 16px;
        margin: 12px 0 0;
      }
      dt {
        color: var(--secondary-text-color);
      }
      dd {
        margin: 0;
      }
      .notes {
        white-space: pre-wrap;
      }
      .band {
        width: 64px;
        height: 64px;
        flex: none;
      }
      .gallery {
        display: block;
        margin-top: 12px;
      }
      h3 {
        margin-top: 0;
      }
      .holding,
      .purchase,
      .review {
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .holding:last-child,
      .purchase:last-child,
      .review:last-child {
        border-bottom: none;
      }
      .review {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .normal {
        text-transform: none;
        letter-spacing: 0;
        font-weight: 400;
      }
      .smoked {
        background: var(--secondary-background-color);
      }
      .count {
        font-size: 22px;
      }
      .buttons {
        margin-top: 8px;
      }
      /* "Smoke one" and "Confirm" keep one width, so the second tap lands. */
      .buttons button:nth-child(2) {
        min-width: 112px;
      }
      .drawer {
        margin-top: 12px;
        padding: 12px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .drawer .actions {
        margin-top: 0;
      }
      .actions.small {
        margin-top: 4px;
        justify-content: flex-start;
      }
    `]}};function Gi(a){let i=[...new Set((a.given_away??[]).map(t=>t.to).filter(Boolean))];return`${a.given_away_count} given away${i.length?` (to ${i.join(", ")})`:""}`}function Yi(a,i){let t=a.data.purchases.filter(s=>s.order_id===i.order_id&&s.id!==i.id).length,e=i.order_number?`order ${i.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}I("vitola-cigar-view",re);function Pt(a,i){return a.data.holdings.filter(t=>t.purchase_id===i&&t.quantity>0).sort((t,e)=>(a.humidors.get(t.humidor_id)?.name??"").localeCompare(a.humidors.get(e.humidor_id)?.name??"")||(t.shelf??"").localeCompare(e.shelf??""))[0]}var ne=class extends ${constructor(){super(...arguments);this.smoke=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},smoke:{type:Boolean}}}render(){let t=this.index.purchases.get(this.purchaseId);if(!t)return B(this,"This box is no longer in Vitola","Its purchase was deleted, so the label points nowhere now.");let e=this.index.cigars.get(t.cigar_id),s=this.index.data.holdings.filter(d=>d.purchase_id===t.id),r=s.reduce((d,h)=>d+h.quantity,0),n=Pt(this.index,t.id),o=[b(t.packaging),t.box_code?`code ${t.box_code}`:"",t.box_date?`box date ${M(this.hass,t.box_date)}`:"",t.received_on?`received ${M(this.hass,t.received_on)}`:""].filter(Boolean);return l`
      <div class="card">
        <h2>${_(e)}</h2>
        <span class="muted">${o.join(" \xB7 ")}</span>
        ${r?l`<div class="spots">
              ${s.map(d=>l`<div class="row">
                  <span class="grow">${this.index.humidors.get(d.humidor_id)?.name??"?"}${d.shelf?` \xB7 ${tt(d.shelf,d.compartment)}`:""}</span>
                  <span class="count">${d.quantity}</span>
                </div>`)}
            </div>`:l`<p class="muted">
              No sticks left from this box (${t.smoked_count} smoked${t.given_away_count?`, ${t.given_away_count} given away`:""}).
              ${this.smoke?"Pick another stick of this cigar below, or one from your humidors.":""}
            </p>`}
        ${n?l`<div class="row wrap">
              <button class="primary" @click=${()=>f(this,{view:"review-form",holdingId:n.id})}>Log a smoke from this box</button>
            </div>`:c}
      </div>
      <vitola-cigar-view .hass=${this.hass} .index=${this.index} .cigarId=${t.cigar_id}></vitola-cigar-view>
    `}static{this.styles=[T,k`
      .spots {
        margin: 12px 0;
      }
      .spots .row {
        padding: 6px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .count {
        font-weight: 500;
      }
    `]}};I("vitola-box-view",ne);var oe=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],Qi=["triple_cap","pigtail","flag","sweet_tip"],Zi=["mild","mild_medium","medium","medium_full","full"],ae=class extends ${constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,e){this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}text(t,e,s="",r=!1){return l`<label class="field ${r?"wide":""}">
      ${e}
      <input
        .value=${this.values[t]??""}
        placeholder=${s}
        @input=${n=>this.set(t,n.target.value)}
      />
    </label>`}select(t,e,s,r="\u2014"){let n=this.values[t]??"";return l`<label class="field">
      ${e}
      <select @change=${o=>this.set(t,o.target.value||null)}>
        <option value="" ?selected=${!n}>${r}</option>
        ${s.map(o=>l`<option value=${o} ?selected=${o===n}>${b(o)}</option>`)}
      </select>
    </label>`}render(){let t=Qt(this.hass),e=this.values.length_mm,s=e==null?"":String(t?R(e/25.4,3):R(e,1));return l`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",oe)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${s}
          @input=${r=>{let n=r.target.value,o=parseFloat(n);this.set("length_mm",n===""||isNaN(o)?null:R(t?o*25.4:o,1))}}
        />
      </label>
      <label class="field">
        Ring gauge
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${this.values.ring_gauge==null?"":String(this.values.ring_gauge)}
          @input=${r=>{let n=parseInt(r.target.value,10);this.set("ring_gauge",isNaN(n)?null:n)}}
        />
      </label>
      ${this.select("cap","Cap",Qi,"Plain")}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.values.box_pressed??!1}
          @change=${r=>this.set("box_pressed",r.target.checked)}
        />
        Box-pressed
      </label>
      ${this.text("wrapper","Wrapper","Habano, Ecuador")} ${this.text("binder","Binder")}
      <label class="field">
        Filler
        <input
          .value=${(this.values.filler??[]).join(", ")}
          placeholder="Nicaragua, Dominican Republic"
          @change=${r=>this.set("filler",r.target.value.split(",").map(n=>n.trim()).filter(Boolean))}
        />
      </label>
      ${this.text("country_of_origin","Country of origin","Nicaragua")}
      ${this.select("strength","Strength",Zi)}
      <label class="field">
        Low-stock warning at
        <input
          type="number"
          inputmode="numeric"
          min="0"
          placeholder="Off"
          .value=${this.values.low_stock_threshold==null?"":String(this.values.low_stock_threshold)}
          @input=${r=>{let n=parseInt(r.target.value,10);this.set("low_stock_threshold",isNaN(n)?null:n)}}
        />
      </label>
      <div class="field">
        Band
        <vitola-photos
          class="band"
          .hass=${this.hass}
          .photoIds=${this.values.band_photo_id?[this.values.band_photo_id]:[]}
          kind="band"
          max="1"
          addLabel="Add band"
          editable
          @photos-changed=${r=>this.set("band_photo_id",r.detail[0]??null)}
        ></vitola-photos>
      </div>
      <div class="field wide">
        Photos
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${this.values.photo_ids??[]}
          kind="cigar"
          editable
          @photos-changed=${r=>this.set("photo_ids",r.detail)}
        ></vitola-photos>
      </div>
      <label class="field wide">
        Notes
        <textarea
          .value=${this.values.notes??""}
          @input=${r=>this.set("notes",r.target.value)}
        ></textarea>
      </label>
    </div>`}static{this.styles=[T,k`
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        align-self: end;
        min-height: 40px;
        margin-bottom: 12px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      vitola-photos.band {
        max-width: 120px;
      }
    `]}};I("vitola-cigar-fields",ae);var le=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await v.update(this.hass,"cigar",this.cigarId,e),E(this)}catch(t){this._error=x(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:s,updated_at:r,...n}=t;this._values={...n}}}render(){return this._values?l`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:l`<div class="card">This cigar was deleted.</div>`}static{this.styles=[T]}};I("vitola-cigar-form",le);var Ji=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],Xi=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],ii=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,notes:"",archived:!1}),de=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((r,n)=>{let o=r.trim();if(!o)return;t.push(o);let d=(this._comps[n]??[]).map(h=>h.trim()).filter(Boolean);d.length&&(e[o]=d)});let s={...this._v,shelves:t,compartments:e};if(!s.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await v.update(this.hass,"humidor",this.humidorId,s):await v.create(this.hass,"humidor",s),E(this)}catch(r){this._error=x(r)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await v.remove(this.hass,"humidor",this.humidorId),E(this)}catch(t){this._error=x(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:s,updated_at:r,...n}=t;this._v={...ii(),...n,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(o=>[...t.compartments?.[o]??[]])}else this._v=ii()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,s)=>e.name.localeCompare(s.name))}entitySelect(t,e,s){let r=this._v[t],n=this.sensors(s);return r&&!n.some(o=>o.id===r)&&n.unshift({id:r,name:r}),l`<label class="field wide">
      ${e}
      <select @change=${o=>this.set(t,o.target.value||null)}>
        <option value="" ?selected=${!r}>None</option>
        ${n.map(o=>l`<option value=${o.id} ?selected=${o.id===r}>${o.name}</option>`)}
      </select>
    </label>`}number(t,e,s=""){let r=this._v[t];return l`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${s}
        .value=${r==null?"":String(r)}
        @input=${n=>{let o=n.target.value;this.set(t,o===""?t==="capacity"?null:0:Number(o))}}
      />
    </label>`}render(){let t=this._v,e=!!this.humidorId;return l`
      <div class="card">
        <div class="fields">
          <label class="field">
            Name *
            <input .value=${t.name} placeholder="Cabinet" @input=${s=>this.set("name",s.target.value)} />
          </label>
          <label class="field">
            Type
            <select @change=${s=>this.set("type",s.target.value)}>
              ${Ji.map(s=>l`<option value=${s} ?selected=${s===t.type}>${b(s)}</option>`)}
            </select>
          </label>
          ${this.number("capacity","Capacity (sticks)","Optional")}
        </div>
      </div>

      <div class="card">
        <h3>Climate</h3>
        <div class="fields">
          ${this.entitySelect("humidity_entity","Humidity sensor","humidity")}
          ${this.entitySelect("temperature_entity","Temperature sensor","temperature")}
          ${this.number("target_humidity_min","Target min %")} ${this.number("target_humidity_max","Target max %")}
          ${this.number("out_of_range_minutes","Alert after (minutes)")}
        </div>
        <p class="muted">The humidity alert turns on when humidity stays outside the target range this long.</p>
      </div>

      <div class="card">
        <h3>Shelves</h3>
        ${t.shelves.map((s,r)=>l`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${s}
                placeholder="Shelf name"
                @input=${n=>{let o=[...t.shelves];o[r]=n.target.value,this.set("shelves",o)}}
              />
              <button class="link" ?disabled=${r===0} aria-label="Move up" @click=${()=>this.moveShelf(r,-1)}>↑</button>
              <button class="link danger" aria-label="Remove shelf" @click=${()=>this.removeShelf(r)}>✕</button>
            </div>
            ${(this._comps[r]??[]).map((n,o)=>l`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${n}
                  placeholder="Compartment name"
                  @input=${d=>this.setComp(r,o,d.target.value)}
                />
                <button class="link" ?disabled=${o===0} aria-label="Move up" @click=${()=>this.moveComp(r,o)}>↑</button>
                <button class="link danger" aria-label="Remove compartment" @click=${()=>this.removeComp(r,o)}>✕</button>
              </div>`)}
            <button class="link compartment-add" @click=${()=>this.addComp(r)}>Add compartment</button>
          </div>`)}
        <button class="link" @click=${this.addShelf}>Add shelf</button>
      </div>

      <div class="card">
        <h3>Humidification</h3>
        <div class="fields">
          <label class="field">
            Kind
            <select @change=${s=>this.set("humidification",s.target.value)}>
              ${Xi.map(s=>l`<option value=${s} ?selected=${s===t.humidification}>${b(s).replace("Boveda ","Boveda ")}</option>`)}
            </select>
          </label>
          ${t.humidification!=="none"&&t.humidification!=="active"?l`<label class="field">
                Last changed
                <input
                  type="date"
                  .value=${t.humidification_changed_on??""}
                  @input=${s=>this.set("humidification_changed_on",s.target.value||null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${()=>this.set("humidification_changed_on",ht())}>Changed today</button>
              </div>`:c}
        </div>
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${s=>this.set("notes",s.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        ${e?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>Delete</button>`:c}
        <span class="grow"></span>
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${e?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,e){let s=[...this._v.shelves];[s[t+e],s[t]]=[s[t],s[t+e]];let r=[...this._comps];[r[t+e],r[t]]=[r[t]??[],r[t+e]??[]],this._comps=r,this.set("shelves",s)}removeShelf(t){this._comps=this._comps.filter((e,s)=>s!==t),this.set("shelves",this._v.shelves.filter((e,s)=>s!==t))}setComps(t,e){let s=[...this._comps];for(;s.length<=t;)s.push([]);s[t]=e,this._comps=s}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,s){this.setComps(t,(this._comps[t]??[]).map((r,n)=>n===e?s:r))}moveComp(t,e){let s=[...this._comps[t]??[]];[s[e-1],s[e]]=[s[e],s[e-1]],this.setComps(t,s)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((s,r)=>r!==e))}static{this.styles=[T,k`
      h3 {
        margin-top: 0;
      }
      .shelf {
        margin-bottom: 12px;
      }
      .shelf > .row {
        margin-bottom: 4px;
      }
      .compartment {
        margin-left: 16px;
      }
      .compartment-add {
        margin-left: 16px;
      }
      .actions .grow {
        flex: 1;
      }
    `]}};I("vitola-humidor-form",de);var si=a=>[...a.values()].sort((i,t)=>i.name.localeCompare(t.name));function ri(a,i){let t=new Map;for(let e of[...i.shelves,""]){let s=new Map([["",new Map]]);for(let r of pt(i,e))s.set(r,new Map);t.set(e,s)}for(let e of a.holdingsIn(i.id)){let s=a.cigarOf(e);if(!s)continue;let r=t.get(e.shelf??"")??t.get(""),n=r.get(e.compartment??"")??r.get(""),o=n.get(s.id)??{cigarId:s.id,name:_(s),count:0};o.count+=e.quantity,n.set(s.id,o)}return[...t.entries()].filter(([e,s])=>e!==""||s.get("").size).map(([e,s])=>({name:e,loose:si(s.get("")),compartments:[...s.entries()].filter(([r])=>r!=="").map(([r,n])=>({name:r,lines:si(n)}))}))}var ni=(a,i)=>a.holdingsIn(i.id).reduce((t,e)=>t+e.quantity,0);function ai(a,i){if(!i.humidity_entity)return null;let t=parseFloat(a[i.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<i.target_humidity_min||t>i.target_humidity_max)}}function oi(a,i){if(!i.temperature_entity)return null;let t=a[i.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var ce=class extends ${static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},shelf:{attribute:!1}}}firstUpdated(){this.renderRoot.querySelector(".marked")?.scrollIntoView({block:"center"})}render(){if(this.humidorId)return this.renderOne(this.humidorId);let i=this.index.data.humidors.filter(e=>!e.archived);if(!i.length)return l`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>f(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let t=this.index.data.holdings.reduce((e,s)=>e+s.quantity,0);return l`
      <div class="row summary">
        <span class="muted grow">${t} sticks in ${i.length} ${i.length===1?"humidor":"humidors"}</span>
        <button class="link" @click=${()=>f(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${i.map(e=>this.renderHumidor(e))}
    `}renderOne(i){let t=this.index.humidors.get(i);if(!t)return B(this,"This humidor is no longer in Vitola","It was deleted, so the label or tag points nowhere now.");let e=this.shelf!=null&&!t.shelves.includes(this.shelf);return l`
      <div class="row summary">
        <span class="muted grow">${t.archived?"Archived humidor":""}</span>
        <button class="link" @click=${()=>f(this,{view:"humidors"},!0)}>All humidors</button>
      </div>
      ${e?l`<div class="card notice">
            ${t.name} has no shelf called “${this.shelf}” any more; it was renamed or removed. Here is the whole humidor.
          </div>`:c}
      ${this.renderHumidor(t)}
    `}renderHumidor(i){let t=ni(this.index,i);return l`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${i.name}</h2>
          ${b(i.type).toLowerCase()!==i.name.toLowerCase()?l`<span class="muted">${b(i.type)}</span>`:c}
        </div>
        <button class="link" @click=${()=>f(this,{view:"labels",humidorId:i.id})}>Labels</button>
        <button class="link" @click=${()=>f(this,{view:"humidor-form",id:i.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(i)} ${this.renderTemperature(i)}
        <div class="stat">
          <span class="value">${t}${i.capacity?l`<small> / ${i.capacity}</small>`:c}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${ri(this.index,i).map(e=>l`
          ${i.shelves.length?l`<h3 class=${this.humidorId&&this.shelf!=null&&e.name===this.shelf?"marked":""}>${e.name||"No shelf"}</h3>`:c}
          ${e.loose.length||!e.compartments.length?this.renderLines(e.loose):c}
          ${e.compartments.map(s=>l`<div class="compartment">
              <h4>${s.name}</h4>
              ${this.renderLines(s.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>f(this,{view:"purchase",humidorId:i.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(i){if(!i.length)return l`<div class="muted empty-shelf">Empty</div>`;let t=s=>St(this.index.cigars.get(s.cigarId)),e=i.some(t);return i.map(s=>l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>f(this,{view:"cigar",id:s.cigarId})}
          @keydown=${r=>r.key==="Enter"&&f(this,{view:"cigar",id:s.cigarId})}
        >
          ${e?t(s)?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(s)}></vitola-photo>`:l`<span class="thumb"></span>`:c}
          <span class="grow">${s.name}</span><span class="count">${s.count}</span>
        </div>`)}renderHumidity(i){let t=ai(this.hass.states,i);if(!t)return c;let{value:e,out:s}=t;return l`<div class="stat">
      <span class="value ${s?"bad":""}">${isNaN(e)?"\u2014":`${Math.round(e)}%`}</span>
      <span class="muted">humidity · ${i.target_humidity_min}–${i.target_humidity_max}%</span>
    </div>`}renderTemperature(i){let t=oi(this.hass.states,i);if(!t)return c;let{value:e,unit:s}=t;return l`<div class="stat">
      <span class="value">${isNaN(e)?"\u2014":`${Math.round(e*10)/10}${s}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[T,k`
      .summary {
        margin: 0 4px 8px;
      }
      h3.marked {
        color: var(--primary-color);
        border-left: 4px solid var(--primary-color);
        padding-left: 8px;
      }
      .notice {
        color: var(--secondary-text-color);
      }
      .stats {
        display: flex;
        gap: 24px;
        flex-wrap: wrap;
        margin: 12px 0 4px;
      }
      .stat {
        display: flex;
        flex-direction: column;
      }
      .stat .value {
        font-size: 26px;
        font-weight: 400;
      }
      .stat small {
        font-size: 15px;
        color: var(--secondary-text-color);
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 4px;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .thumb {
        width: 36px;
        height: 36px;
        flex: none;
        pointer-events: none; /* a tap opens the cigar, not the photo */
      }
      .line:last-of-type {
        border-bottom: none;
      }
      .line:hover {
        background: var(--secondary-background-color);
      }
      .count {
        font-weight: 500;
        min-width: 2ch;
        text-align: right;
      }
      .empty-shelf {
        padding: 4px;
      }
      .compartment {
        margin-left: 12px;
        padding-left: 10px;
        border-left: 2px solid var(--divider-color);
      }
      h4 {
        margin: 8px 0 2px;
        font-size: 14px;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
    `]}};I("vitola-humidors-view",ce);function li(a,i){return new Intl.DateTimeFormat("en-CA",{timeZone:a.config.time_zone}).format(new Date(i))}var he=class extends ${constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&v.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,s=[...e.files??[]];if(e.value="",!!s.length){this._error="",this._step="upload",this._total=s.reduce((r,n)=>r+n.size,0),this._sent=0;try{this._session&&await v.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await v.importStart(this.hass)).session;let r=0;for(let n of s)await v.importFile(this.hass,this._session,n,o=>this._sent=r+o),r+=n.size;this.start(await v.importPreview(this.hass,this._session))}catch(r){this._error=x(r),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${_(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let s=li(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(n=>n.started_at&&li(this.hass,n.started_at)===s)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,s=!1){return s?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(o=>this.ticked(o.key,this.stockReason(o),o.quantity<1)),s=t.smokes.filter(o=>this.ticked(o.key,this.smokeReason(o))),r=new Set([...e.map(o=>o.cigar),...s.map(o=>o.cigar)]),n=new Set(e.map(o=>o.box??""));return{stock:e,smokes:s,cigarKeys:r,boxKeys:n}}cigarFills(t,e){let s=this.index.cigars.get(e);if(!s)return[];let r=[];return!s.shape&&t.shape&&t.shape!=="other"&&r.push(`shape ${b(t.shape)}`),!s.vitola_name&&t.vitola_name&&r.push(`vitola name ${t.vitola_name}`),s.length_mm==null&&t.length_mm&&r.push(`length ${Lt(this.hass,t.length_mm)}`),s.ring_gauge==null&&t.ring_gauge&&r.push(`ring ${t.ring_gauge}`),!s.strength&&t.strength&&r.push(`strength ${b(t.strength)}`),!s.photo_ids.length&&!s.band_photo_id&&t.has_photo&&r.push("a photo"),r}async commit(){let{stock:t,smokes:e,cigarKeys:s,boxKeys:r}=this.chosen,n={currency:this._currency||null,boxes:Object.fromEntries([...r].map(o=>[o,{humidor_id:this._boxes[o]?.humidorId??null,shelf:this._boxes[o]?.shelf??null}])),cigars:Object.fromEntries([...s].map(o=>{let d=this._cigars[o];return[o,d.cigarId?{cigar_id:d.cigarId}:{brand:d.brand.trim(),line:d.line.trim(),vitola_name:d.vitolaName.trim(),shape:d.shape}]})),stock:t.map(o=>o.key),smokes:e.map(o=>o.key)};this._error="",this._step="saving";try{this._result=await v.importCommit(this.hass,this._session,n),this._step="done"}catch(o){this._error=x(o),this._step="preview"}}async undo(){if(this._result){this._error="";try{await v.importUndo(this.hass,this._result.id),f(this,{view:"settings"},!0)}catch(t){this._error=x(t)}}}render(){let t=this._error?l`<div class="error-box">${this._error}</div>`:c;switch(this._step){case"pick":return l`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return l`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return l`${t}${this.renderPreview()}`;case"done":return l`${t}${this.renderDone()}`}}renderPick(){return l`<div class="card">
      <h3>Pick the backup</h3>
      <p>
        In My Humidor, make a backup with photos and save it to Files. Then pick
        <strong>all</strong> its files here: the metadata file and every chunk file
        (<code>humidor-backup-…json</code>), or a zip of them.
      </p>
      <p class="muted">
        Nothing is saved until you check the preview and press Import. Cigars, reviews and humidors already in
        Vitola are never overwritten: only fields that are empty get filled in.
      </p>
      <label class="pick">
        <input type="file" multiple accept=".json,.zip,application/json,application/zip" @change=${this.pick} />
        <span class="button primary">Choose files</span>
      </label>
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:s,cigarKeys:r,boxKeys:n}=this.chosen,o=[...r].filter(u=>!this._cigars[u].cigarId).length,d=e.reduce((u,y)=>u+y.quantity,0),h=[...r].some(u=>!this._cigars[u].cigarId&&!this._cigars[u].brand.trim()),m=this._step==="saving",p=this.index.data.humidors.filter(u=>!u.archived),g=[...this.index.cigars.values()].sort((u,y)=>_(u).localeCompare(_(y)));return l`
      ${n.size?l`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(u=>n.has(u.key)).map(u=>{let y=this._boxes[u.key],S=y.humidorId?this.index.humidors.get(y.humidorId):void 0;return l`<div class="item">
                  <div class="row"><strong class="grow">${u.name}</strong><span class="muted">${u.size?`${u.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${w=>this.setBox(u.key,{humidorId:w.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!y.humidorId}>New humidor “${u.name}”</option>
                        ${p.map(w=>l`<option value=${w.id} ?selected=${w.id===y.humidorId}>${w.name}</option>`)}
                      </select>
                    </label>
                    ${S?.shelves.length?l`<label class="field">
                          Shelf
                          <select @change=${w=>this.setBox(u.key,{...y,shelf:w.target.value||null})}>
                            <option value="" ?selected=${!y.shelf}>No shelf</option>
                            ${S.shelves.map(w=>l`<option value=${w} ?selected=${w===y.shelf}>${w}</option>`)}
                          </select>
                        </label>`:c}
                  </div>
                  ${S&&S.capacity==null&&u.size?l`<p class="muted fill">Fills in: capacity ${u.size}</p>`:c}
                </div>`})}
          </div>`:c}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(u=>r.has(u.key)).map(u=>{let y=this._cigars[u.key],S=y.cigarId?this.cigarFills(u,y.cigarId):[];return l`<div class="item">
              <div class="row"><strong class="grow">${u.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${w=>this.setCigar(u.key,{cigarId:w.target.value||null})}>
                    <option value="" ?selected=${!y.cigarId}>New cigar</option>
                    ${g.map(w=>l`<option value=${w.id} ?selected=${w.id===y.cigarId}>${_(w)}</option>`)}
                  </select>
                </label>
                ${y.cigarId?c:l`
                      ${this.text(u.key,"brand","Brand")} ${this.text(u.key,"line","Line")}
                      ${this.text(u.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${w=>this.setCigar(u.key,{shape:w.target.value||null})}>
                          <option value="" ?selected=${!y.shape}>—</option>
                          ${oe.map(w=>l`<option value=${w} ?selected=${w===y.shape}>${b(w)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${y.cigarId?l`<p class="muted fill">${S.length?`Fills in: ${S.join(", ")}`:"Nothing on it changes."}</p>`:u.length_mm||u.ring_gauge?l`<p class="muted fill">${[u.length_mm?Lt(this.hass,u.length_mm):"",u.ring_gauge?`ring ${u.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:c}
            </div>`})}
        ${r.size?c:l`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${u=>this._currency=u.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(u=>{let y=this.stockReason(u),S=t.boxes.find(w=>w.key===u.box);return this.tickRow(u.key,y,u.quantity<1,l`
            <span class="grow">${u.name}</span>
            <span class="muted">${u.quantity} · ${S?.name??"\u2014"}${u.added_on?` \xB7 ${M(this.hass,u.added_on)}`:""}${u.price?` \xB7 ${A(this.hass,u.price,this._currency||null)}`:""}${u.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(u=>this.tickRow(u.key,this.smokeReason(u),!1,l`
            <span class="grow">${u.name}</span>
            <span class="muted">${u.smoked_on?M(this.hass,u.smoked_on):""}${u.score!=null?` \xB7 ${u.score}`:""}${u.photos?" \xB7 photo":""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          Adds ${o} new cigar${o===1?"":"s"}, ${e.length} purchase${e.length===1?"":"s"}
          (${d} stick${d===1?"":"s"}) and ${s.length} review${s.length===1?"":"s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${()=>f(this,{view:"settings"},!0)}>Cancel</button>
          <button class="primary" ?disabled=${m||h||!(e.length+s.length)} @click=${this.commit}>
            ${m?"Importing\u2026":"Import"}
          </button>
        </div>
        ${h?l`<p class="bad">Every new cigar needs a brand.</p>`:c}
      </div>
    `}renderDone(){let t=this._result.counts;return l`<div class="card">
      <h3>Imported</h3>
      <p>
        ${t.humidors?`${t.humidors} humidor${t.humidors===1?"":"s"}, `:""}${t.cigars} cigar${t.cigars===1?"":"s"},
        ${t.purchases} purchase${t.purchases===1?"":"s"} (${t.sticks} sticks), ${t.reviews} review${t.reviews===1?"":"s"}
        and ${t.photos} photo${t.photos===1?"":"s"}${t.fields_filled?`; ${t.fields_filled} empty field${t.fields_filled===1?"":"s"} filled`:""}.
      </p>
      ${t.photos_skipped?l`<p class="muted">${t.photos_skipped} photo${t.photos_skipped===1?"":"s"} could not be read and ${t.photos_skipped===1?"was":"were"} left out.</p>`:c}
      <div class="actions">
        <button class="danger" @click=${this.undo}>Undo import</button>
        <button class="primary" @click=${()=>f(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,s,r){let n=this.ticked(t,e,s);return l`<label class="tick ${s?"off":""}">
      <input type="checkbox" .checked=${n} ?disabled=${s} @change=${o=>this._ticks={...this._ticks,[t]:o.target.checked}} />
      <span class="grow">
        <span class="row wrap">${r}</span>
        ${e?l`<span class="reason">${e}</span>`:c}
      </span>
    </label>`}text(t,e,s){return l`<label class="field">
      ${s}
      <input .value=${this._cigars[t][e]} @input=${r=>this.setCigar(t,{[e]:r.target.value})} />
    </label>`}setCigar(t,e){this._cigars={...this._cigars,[t]:{...this._cigars[t],...e}}}setBox(t,e){this._boxes={...this._boxes,[t]:e}}static{this.styles=[T,k`
      h3 {
        margin-top: 0;
      }
      .item {
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .item:last-child {
        border-bottom: none;
      }
      .item .fields {
        margin-top: 8px;
      }
      .fill {
        margin: 0;
      }
      .narrow {
        max-width: 120px;
      }
      .tick {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .tick:last-child {
        border-bottom: none;
      }
      .tick input {
        width: 20px;
        height: 20px;
        margin: 2px 0 0;
        flex: none;
      }
      .tick.off {
        opacity: 0.55;
        cursor: default;
      }
      .reason {
        display: block;
        font-size: 13px;
        color: var(--warning-color, #ffa600);
      }
      .pick input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
      }
      .pick .button {
        display: inline-block;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        cursor: pointer;
      }
      .button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      progress {
        width: 100%;
      }
      .summary {
        position: sticky;
        bottom: 8px;
      }
      .summary p {
        margin-top: 0;
      }
    `]}};I("vitola-import-view",he);var ue=class extends ${constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),s=this.index.reviewsOf().filter(r=>{if(this._favorites&&!r.favorite||this._place&&r.place_id!==this._place||e!=null&&(Ht(this.index.settings,r.score)??-1)<e)return!1;if(t){let n=this.index.cigars.get(r.cigar_id);if(![_(n),n?.wrapper,r.summary,r.pairing_drink,...r.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&s.sort((r,n)=>(n.score??-1)-(r.score??-1)),s}render(){if(!this.index.data.reviews.length)return l`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>f(this,{view:"review-form"})}>Log a smoke</button>
      </div>`;let e=this.filtered(),s=this.index.averageScore(e),r=Number(this.index.settings.score_scale),n=r===100?[95,90,85,80]:r===10?[9,8,7]:[4.5,4,3];return l`
      <div class="filters">
        <input type="search" placeholder="Search cigars, notes, drinks" .value=${this._q} @input=${o=>this._q=o.target.value} />
        <div class="filter-grid">
          <select @change=${o=>this._place=o.target.value}>
            <option value="">All places</option>
            ${this.index.data.places.map(o=>l`<option value=${o.id} ?selected=${o.id===this._place}>${o.name}</option>`)}
          </select>
          <select @change=${o=>this._min=o.target.value}>
            <option value="">Any score</option>
            ${n.map(o=>l`<option value=${o} ?selected=${String(o)===this._min}>${o}+</option>`)}
          </select>
          <select @change=${o=>this._sort=o.target.value}>
            <option value="newest" ?selected=${this._sort==="newest"}>Newest</option>
            <option value="score" ?selected=${this._sort==="score"}>Best</option>
          </select>
          <button class="fav" aria-pressed=${this._favorites?"true":"false"} @click=${()=>this._favorites=!this._favorites}>
            ${this._favorites?"\u2605":"\u2606"} Favorites
          </button>
        </div>
      </div>
      <div class="muted summary">
        ${e.length} ${e.length===1?"smoke":"smokes"}${s!=null?l` · average ${r===100?Math.round(s*r/100):R(s*r/100,1)}`:c}
      </div>
      ${e.map(o=>this.renderRow(o))}
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,r=t.photo_ids[0]??St(e);return l`<div class="card review" @click=${()=>f(this,{view:"review",id:t.id})}>
      ${r?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${n=>n.stopPropagation()}></vitola-photo>`:c}
      <div class="grow">
        <div class="name">${t.favorite?l`<span class="star">★</span> `:c}${_(e)}</div>
        <div class="muted">${[M(this.hass,t.started_at.slice(0,10)),s?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?l`<div class="muted clip">${t.summary}</div>`:c}
      </div>
      ${t.score!=null?l`<span class="score">${G(this.index.settings,t.score)}</span>`:c}
    </div>`}static{this.styles=[T,k`
      .filters {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 8px;
      }
      .filter-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
      }
      @media (max-width: 600px) {
        .filter-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .fav {
        color: var(--primary-text-color);
      }
      .fav[aria-pressed="true"] {
        border-color: var(--warning-color, #ffa600);
      }
      .summary {
        margin: 4px 2px 10px;
      }
      .review {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        padding: 12px;
      }
      .thumb {
        width: 56px;
        height: 56px;
        flex: none;
      }
      .name {
        font-weight: 500;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `]}};I("vitola-journal-view",ue);var mt=class extends Z{constructor(i){if(super(i),this.it=c,i.type!==Ke.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(i){if(i===c||i==null)return this._t=void 0,this.it=i;if(i===z)return i;if(typeof i!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(i===this.it)return this._t;this.it=i;let t=[i];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};mt.directiveName="unsafeHTML",mt.resultType=1;var gt=Tt(mt);function ts(a){switch(a.target){case"humidor":return{view:"humidor",id:a.humidor_id??""};case"shelf":return{view:"humidor",id:a.humidor_id??"",shelf:a.shelf??""};case"cigar":return{view:"cigar",id:a.cigar_id??""};case"box":return{view:"box",id:a.purchase_id??""}}}function di(a){return Xt+te(ts(a))}function P(a){return[a.target,a.humidor_id,a.shelf,a.cigar_id,a.purchase_id].filter(i=>i!=null).join("|")}function et(a,i){switch(i.target){case"humidor":return a.humidors.get(i.humidor_id??"")?.name??null;case"shelf":{let t=a.humidors.get(i.humidor_id??"");return t&&i.shelf!=null&&t.shelves.includes(i.shelf)?`${t.name} \xB7 ${i.shelf}`:null}case"cigar":{let t=a.cigars.get(i.cigar_id??"");return t?_(t):null}case"box":{let t=a.purchases.get(i.purchase_id??"");return t?_(a.cigars.get(t.cigar_id)):null}}}function vt(a,i){if(i.target!=="box")return"";let t=a.purchases.get(i.purchase_id??"");return t?[t.box_code,t.box_date??t.received_on??t.ordered_on??""].filter(Boolean).join(" \xB7 "):""}function pe(a){let t=[{label:"This address",url:a.auth?.data?.hassUrl||window.location.origin},{label:"Home Assistant's internal URL",url:a.config.internal_url??""},{label:"Home Assistant's external URL",url:a.config.external_url??""}],e=new Set;return t.map(s=>({...s,url:s.url.replace(/\/+$/,"")})).filter(s=>/^https?:\/\//i.test(s.url)&&!e.has(s.url)&&e.add(s.url))}function ci(a,i,t){return i==="app"?`homeassistant://navigate${a}`:`${t.replace(/\/+$/,"")}${a}`}var es={L:1,M:0,Q:3,H:2},hi={L:[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],M:[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],Q:[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],H:[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]},ui={L:[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],M:[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],Q:[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],H:[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]};function pi(a){let i=(16*a+128)*a+64;if(a>=2){let t=Math.floor(a/7)+2;i-=(25*t-10)*t-55,a>=7&&(i-=36)}return i}function mi(a,i){return Math.floor(pi(a)/8)-hi[i][a]*ui[i][a]}function is(a,i){let t=mi(a,i)*8-4-(a<=9?8:16);return Math.floor(t/8)}function me(a,i){let t=0;for(let e=7;e>=0;e--)t=t<<1^(t>>>7)*285,t^=(i>>>e&1)*a;return t&255}function ss(a){let i=new Array(a).fill(0);i[a-1]=1;let t=1;for(let e=0;e<a;e++){for(let s=0;s<i.length;s++)i[s]=me(i[s],t),s+1<i.length&&(i[s]^=i[s+1]);t=me(t,2)}return i}function rs(a,i){let t=i.map(()=>0);for(let e of a){let s=e^t.shift();t.push(0),i.forEach((r,n)=>t[n]^=me(r,s))}return t}function ns(a,i,t){let e=ui[t][i],s=hi[t][i],r=Math.floor(pi(i)/8),n=e-r%e,o=Math.floor(r/e),d=ss(s),h=[];for(let p=0,g=0;p<e;p++){let u=a.slice(g,g+o-s+(p<n?0:1));g+=u.length;let y=u.concat(rs(u,d));p<n&&y.splice(o-s,0,-1),h.push(y)}let m=[];for(let p=0;p<h[0].length;p++)h.forEach((g,u)=>{(p!==o-s||u>=n)&&m.push(g[p])});return m}function as(a){if(a===1)return[];let i=Math.floor(a/7)+2,t=a===32?26:Math.ceil((a*4+4)/(i*2-2))*2,e=[6];for(let s=a*4+10;e.length<i;s-=t)e.splice(1,0,s);return e}var ge=class{constructor(i){this.ver=i,this.size=i*4+17,this.dark=Array.from({length:this.size},()=>new Array(this.size).fill(!1)),this.fixed=Array.from({length:this.size},()=>new Array(this.size).fill(!1))}set(i,t,e){this.dark[t][i]=e,this.fixed[t][i]=!0}drawPatterns(){let{size:i}=this;for(let s=0;s<i;s++)this.set(6,s,s%2===0),this.set(s,6,s%2===0);this.finder(3,3),this.finder(i-4,3),this.finder(3,i-4);let t=as(this.ver),e=t.length;for(let s=0;s<e;s++)for(let r=0;r<e;r++)if(!(s===0&&r===0||s===0&&r===e-1||s===e-1&&r===0))for(let n=-2;n<=2;n++)for(let o=-2;o<=2;o++)this.set(t[s]+o,t[r]+n,Math.max(Math.abs(o),Math.abs(n))!==1);this.drawFormat("M",0),this.drawVersion()}finder(i,t){for(let e=-4;e<=4;e++)for(let s=-4;s<=4;s++){let r=Math.max(Math.abs(s),Math.abs(e)),n=i+s,o=t+e;n>=0&&n<this.size&&o>=0&&o<this.size&&this.set(n,o,r!==2&&r!==4)}}drawFormat(i,t){let e=es[i]<<3|t,s=e;for(let o=0;o<10;o++)s=s<<1^(s>>>9)*1335;let r=(e<<10|s)^21522,n=o=>(r>>>o&1)!==0;for(let o=0;o<=5;o++)this.set(8,o,n(o));this.set(8,7,n(6)),this.set(8,8,n(7)),this.set(7,8,n(8));for(let o=9;o<15;o++)this.set(14-o,8,n(o));for(let o=0;o<8;o++)this.set(this.size-1-o,8,n(o));for(let o=8;o<15;o++)this.set(8,this.size-15+o,n(o));this.set(8,this.size-8,!0)}drawVersion(){if(this.ver<7)return;let i=this.ver;for(let e=0;e<12;e++)i=i<<1^(i>>>11)*7973;let t=this.ver<<12|i;for(let e=0;e<18;e++){let s=(t>>>e&1)!==0,r=this.size-11+e%3,n=Math.floor(e/3);this.set(r,n,s),this.set(n,r,s)}}drawCodewords(i){let t=0;for(let e=this.size-1;e>=1;e-=2){e===6&&(e=5);for(let s=0;s<this.size;s++)for(let r=0;r<2;r++){let n=e-r,d=(e+1&2)===0?this.size-1-s:s;!this.fixed[d][n]&&t<i.length*8&&(this.dark[d][n]=(i[t>>>3]>>>7-(t&7)&1)!==0,t++)}}}applyMask(i){for(let t=0;t<this.size;t++)for(let e=0;e<this.size;e++){if(this.fixed[t][e])continue;let s;switch(i){case 0:s=(e+t)%2===0;break;case 1:s=t%2===0;break;case 2:s=e%3===0;break;case 3:s=(e+t)%3===0;break;case 4:s=(Math.floor(e/3)+Math.floor(t/2))%2===0;break;case 5:s=e*t%2+e*t%3===0;break;case 6:s=(e*t%2+e*t%3)%2===0;break;default:s=((e+t)%2+e*t%3)%2===0;break}s&&(this.dark[t][e]=!this.dark[t][e])}}penalty(){let{size:i,dark:t}=this,e=0,s=d=>{for(let h=0;h<i;h++){let m=!1,p=0,g=[0,0,0,0,0,0,0];for(let u=0;u<i;u++)d(h,u)===m?(p++,p===5?e+=3:p>5&&e++):(this.addHistory(p,g),m||(e+=this.finderCount(g)*40),m=d(h,u),p=1);e+=this.finderTerminate(m,p,g)*40}};s((d,h)=>t[d][h]),s((d,h)=>t[h][d]);for(let d=0;d<i-1;d++)for(let h=0;h<i-1;h++){let m=t[d][h];m===t[d][h+1]&&m===t[d+1][h]&&m===t[d+1][h+1]&&(e+=3)}let r=0;for(let d of t)for(let h of d)h&&r++;let n=i*i,o=Math.ceil(Math.abs(r*20-n*10)/n)-1;return e+=o*10,e}addHistory(i,t){t[0]===0&&(i+=this.size),t.pop(),t.unshift(i)}finderCount(i){let t=i[1],e=t>0&&i[2]===t&&i[3]===t*3&&i[4]===t&&i[5]===t;return(e&&i[0]>=t*4&&i[6]>=t?1:0)+(e&&i[6]>=t*4&&i[0]>=t?1:0)}finderTerminate(i,t,e){return i&&(this.addHistory(t,e),t=0),t+=this.size,this.addHistory(t,e),this.finderCount(e)}};function gi(a,i={}){let t=i.ecc??"M",e=Array.from(new TextEncoder().encode(a)),s=Math.max(1,i.minVersion??1);for(;s<=40&&e.length>is(s,t);)s++;if(s>40)throw new Error("Text too long for a QR code");let r=[],n=(p,g)=>{for(let u=g-1;u>=0;u--)r.push(p>>>u&1)};n(4,4),n(e.length,s<=9?8:16),e.forEach(p=>n(p,8));let o=mi(s,t)*8;n(0,Math.min(4,o-r.length)),n(0,(8-r.length%8)%8);for(let p=236;r.length<o;p^=253)n(p,8);let d=[];for(let p=0;p<r.length;p+=8)d.push(r.slice(p,p+8).reduce((g,u)=>g<<1|u,0));let h=new ge(s);h.drawPatterns(),h.drawCodewords(ns(d,s,t));let m=i.mask??-1;if(m<0){let p=1/0;for(let g=0;g<8;g++){h.applyMask(g),h.drawFormat(t,g);let u=h.penalty();u<p&&(p=u,m=g),h.applyMask(g)}}return h.applyMask(m),h.drawFormat(t,m),{version:s,ecc:t,mask:m,size:h.size,modules:h.dark}}function vi(a,i={}){let t=i.border??4,e=a.size+t*2,s="";a.modules.forEach((n,o)=>n.forEach((d,h)=>{d&&(s+=`M${h+t},${o+t}h1v1h-1z`)}));let r=i.title?`<title>${os(i.title)}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${e}" shape-rendering="crispEdges">${r}<rect width="${e}" height="${e}" fill="#fff"/><path d="${s}" fill="#000"/></svg>`}function os(a){return a.replace(/[&<>"']/g,i=>`&#${i.charCodeAt(0)};`)}function L(a,i,t,e={}){let s=e.label??(n=>b(String(n))),r=e.clearable??!0;return l`<div class="segmented" role="group">
    ${a.map(n=>l`<button
        type="button"
        aria-pressed=${n===i?"true":"false"}
        @click=${()=>t(n===i&&r?null:n)}
      >
        ${s(n)}
      </button>`)}
  </div>`}var ls=["small","medium","large"],_i={small:[40,25],medium:[60,35],large:[90,50]},ds={small:"Small 40\xD725 mm",medium:"Medium 60\xD735 mm",large:"Large 90\xD750 mm"},cs=["app","web"],hs={app:"Home Assistant app",web:"Web address"},bi="vitola-labels";function us(){try{return{style:"app",base:"",size:"medium",...JSON.parse(localStorage.getItem(bi)??"{}")}}catch{return{style:"app",base:"",size:"medium"}}}function fi(a){return a.replace(/[&<>"']/g,i=>`&#${i.charCodeAt(0)};`)}function ve(a){return`<div class="label"><div class="qr">${vi(a.code,{title:a.name})}</div><div class="text"><div class="name">${fi(a.name)}</div>`+(a.detail?`<div class="detail">${fi(a.detail)}</div>`:"")+'<div class="mark">Vitola</div></div></div>'}function fe(a,i=".sheet"){let[t,e]=_i[a],s=a==="small"?2:2.5,r=e-s*2,n=a==="small"?2.6:a==="medium"?3.4:4.6;return`
    ${i} { display: grid; grid-template-columns: repeat(auto-fill, ${t}mm); gap: 0; background: #fff; color: #000; }
    ${i} .label { box-sizing: border-box; width: ${t}mm; height: ${e}mm; padding: ${s}mm; display: flex; gap: ${s}mm;
      align-items: stretch; border: 0.25mm dashed #000; margin: -0.125mm; background: #fff; color: #000;
      break-inside: avoid; page-break-inside: avoid; overflow: hidden; font-family: Helvetica, Arial, sans-serif; }
    ${i} .qr { flex: none; width: ${r}mm; height: ${r}mm; }
    ${i} .qr svg { display: block; width: 100%; height: 100%; }
    ${i} .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    ${i} .name { font-size: ${n}mm; line-height: 1.15; font-weight: 700; overflow: hidden; overflow-wrap: anywhere;
      display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; }
    ${i} .detail { font-size: ${n*.75}mm; margin-top: 0.8mm; overflow-wrap: anywhere; }
    ${i} .mark { margin-top: auto; font-size: ${Math.max(2,n*.6)}mm; letter-spacing: 0.08em; text-transform: uppercase; }
  `}var _e=class extends ${constructor(){super(...arguments);this._prefs=us();this._picked=new Set;this._big=null;this._tags=null;this._error="";this._copied=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_prefs:{state:!0},_picked:{state:!0},_big:{state:!0},_tags:{state:!0},_error:{state:!0},_copied:{state:!0}}}get tagLoaded(){return!!this.hass.config.components?.includes("tag")}connectedCallback(){super.connectedCallback(),this.humidorId&&this.targetsOf(this.humidorId).forEach(t=>t.target!=="box"&&this._picked.add(P(t))),this.tagLoaded&&this.loadTags()}async loadTags(){try{this._tags=await this.hass.callWS({type:"tag/list"})}catch(t){this._error=`Couldn't read Home Assistant's tags: ${x(t)}`,this._tags=[]}}targetsOf(t){let e=this.index.humidors.get(t);if(!e)return[];let s=this.index.data.purchases.filter(r=>{let n=this.index.data.holdings.filter(o=>o.purchase_id===r.id&&o.quantity>0);return n.length&&n[0].humidor_id===e.id}).sort((r,n)=>_(this.index.cigars.get(r.cigar_id)).localeCompare(_(this.index.cigars.get(n.cigar_id))));return[{target:"humidor",humidor_id:e.id},...e.shelves.map(r=>({target:"shelf",humidor_id:e.id,shelf:r})),...s.map(r=>({target:"box",purchase_id:r.id}))]}get humidors(){return this.index.data.humidors.filter(t=>!t.archived||t.id===this.humidorId)}base(){let t=pe(this.hass);return t.find(e=>e.url===this._prefs.base)?.url??t[0]?.url??window.location.origin}makeLabel(t){let e=et(this.index,t);if(e==null)return null;let s=ci(di(t),this._prefs.style,this.base());return{key:P(t),target:t,name:e,detail:vt(this.index,t),link:s,code:gi(s)}}get labels(){return this.humidors.flatMap(t=>this.targetsOf(t.id)).filter(t=>this._picked.has(P(t))).map(t=>this.makeLabel(t)).filter(t=>t!=null)}setPrefs(t){this._prefs={...this._prefs,...t},localStorage.setItem(bi,JSON.stringify(this._prefs))}toggle(t,e){let s=new Set(this._picked);t.forEach(r=>e?s.add(r):s.delete(r)),this._picked=s}print(t){let e=document.createElement("iframe");e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;",e.srcdoc='<!DOCTYPE html><html><head><meta charset="utf-8"><title>Vitola labels</title><style>@page { margin: 10mm; } html, body { margin: 0; background: #fff; color: #000; }* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }'+fe(this._prefs.size)+`</style></head><body><div class="sheet">${t.map(ve).join("")}</div></body></html>`,e.onload=()=>{e.contentWindow?.focus(),e.contentWindow?.print(),window.setTimeout(()=>e.remove(),6e4)},document.body.appendChild(e)}async saveImage(t){let[e,s]=_i.large,r=12,n=document.createElement("canvas");n.width=e*r,n.height=s*r;let o=n.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,n.width,n.height);let d=3*r,h=Math.floor((n.height-d*2)/(t.code.size+8)),m=h*(t.code.size+8),p=Math.round((n.height-m)/2);o.fillStyle="#000",t.code.modules.forEach((st,ki)=>st.forEach((Ii,Ti)=>Ii&&o.fillRect(d+(Ti+4)*h,p+(ki+4)*h,h,h)));let g=d*2+m,u=n.width-g-d,y=d+5*r;o.font=`bold ${5*r}px Helvetica, Arial, sans-serif`;for(let st of ps(o,t.name,u).slice(0,4))o.fillText(st,g,y),y+=6*r;t.detail&&(o.font=`${3.6*r}px Helvetica, Arial, sans-serif`,o.fillText(t.detail,g,y,u)),o.font=`${3*r}px Helvetica, Arial, sans-serif`,o.fillText("VITOLA",g,n.height-d);let S=await new Promise(st=>n.toBlob(st,"image/png"));if(!S)return;let w=document.createElement("a");w.href=URL.createObjectURL(S),w.download=`vitola-${t.name.replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"").toLowerCase()||"label"}.png`,document.body.appendChild(w),w.click(),w.remove(),window.setTimeout(()=>URL.revokeObjectURL(w.href),1e4)}async copy(t){try{await navigator.clipboard.writeText(t),this._copied=!0,window.setTimeout(()=>this._copied=!1,2e3)}catch{this._error="Couldn't copy; select the link and copy it by hand."}}render(){let t=this.labels;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:c}
      <div class="card">
        <h2>QR labels</h2>
        <p class="muted">
          Stick a label on a humidor, a shelf or a box. Scanning it with a phone opens that place in Vitola; it never
          changes your stock. A label holds only a link (no password, no token), and opening it still needs your Home
          Assistant login.
        </p>
        <h3>The code opens</h3>
        ${L(cs,this._prefs.style,e=>e&&this.setPrefs({style:e}),{clearable:!1,label:e=>hs[e]})}
        ${this._prefs.style==="app"?l`<p class="muted">
              The Home Assistant app on the phone, at home or away. Works on iPhone and Android wherever the app is
              set up (with several servers, the app asks which). A phone without the app can't open it.
            </p>`:l`<div class="fields">
                <label class="field wide">
                  Address
                  <select @change=${e=>this.setPrefs({base:e.target.value})}>
                    ${pe(this.hass).map(e=>l`<option value=${e.url} ?selected=${e.url===this.base()}>${e.label}: ${e.url}</option>`)}
                  </select>
                </label>
              </div>
              <p class="muted">
                Opens in any browser or camera app, but only where that address works: an address inside your home
                only at home. Use the external URL (or the app) for labels you scan away from home.
              </p>`}
        <h3>Size</h3>
        ${L(ls,this._prefs.size,e=>e&&this.setPrefs({size:e}),{clearable:!1,label:e=>ds[e]})}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">What to label</h2>
          <button class="link" @click=${()=>this._picked=new Set}>None</button>
        </div>
        ${this.humidors.length?this.humidors.map(e=>this.renderPicker(e.id)):l`<p class="muted">Add a humidor first.</p>`}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">${t.length} ${t.length===1?"label":"labels"}</h2>
          <button class="primary" ?disabled=${!t.length} @click=${()=>this.print(t)}>Print</button>
        </div>
        <p class="muted">Tap a label to see it large, save it as an image or copy its link. Print uses the browser's print dialog; cut along the dashed lines.</p>
        <div class="preview">
          ${gt(`<style>${fe(this._prefs.size)}</style>`)}
          <div class="sheet">
            ${t.map(e=>l`<div class="pick" role="button" tabindex="0" @click=${()=>this._big=e} @keydown=${s=>s.key==="Enter"&&(this._big=e)}>
                ${gt(ve(e))}
              </div>`)}
          </div>
        </div>
      </div>

      ${this.renderTags()} ${this._big?this.renderBig(this._big):c}
    `}renderPicker(t){let e=this.targetsOf(t),s=e.map(P),r=s.every(o=>this._picked.has(o)),n=this.index.humidors.get(t);return l`<div class="group">
      <div class="row">
        <h3 class="grow">${n.name}</h3>
        <button class="link" @click=${()=>this.toggle(s,!r)}>${r?"None":"All"}</button>
      </div>
      ${e.map(o=>{let d=P(o),h=o.target==="humidor"?"The humidor":o.target==="shelf"?`Shelf: ${o.shelf}`:`Box: ${et(this.index,o)}${vt(this.index,o)?` \xB7 ${vt(this.index,o)}`:""}`;return l`<label class="check">
          <input type="checkbox" .checked=${this._picked.has(d)} @change=${m=>this.toggle([d],m.target.checked)} />
          ${h}
        </label>`})}
    </div>`}renderBig(t){return l`<div class="overlay" @click=${e=>e.target===e.currentTarget&&(this._big=null)}>
      <div class="big card">
        <div class="big-label">
          ${gt(`<style>${fe("large",".big-label")}</style>`)}
          ${gt(ve(t))}
        </div>
        <p class="muted">This code opens:</p>
        <code class="link-text">${t.link}</code>
        <div class="row wrap">
          <button class="primary" @click=${()=>this.saveImage(t)}>Save image</button>
          <button @click=${()=>this.copy(t.link)}>${this._copied?"Copied":"Copy link"}</button>
          <span class="grow"></span>
          <button @click=${()=>this._big=null}>Close</button>
        </div>
        <p class="muted">The link can also be written onto an NFC tag with any NFC writer app.</p>
      </div>
    </div>`}get tagTargets(){let t=Object.values(this.index.settings.tag_links??{}),e=[];for(let s of this.humidors)for(let r of this.targetsOf(s.id)){let n=et(this.index,r)??"",o=vt(this.index,r);e.push({key:P(r),target:r,text:r.target==="box"?`Box: ${n}${o?` \xB7 ${o}`:""}`:n})}for(let s of t){let r={...s};delete r.open_on_phone,r.target==="box"&&!e.some(n=>n.key===P(r))&&e.push({key:P(r),target:r,text:`Box: ${et(this.index,r)??"deleted"}`})}return[...this.index.data.cigars].sort((s,r)=>_(s).localeCompare(_(r))).forEach(s=>{let r={target:"cigar",cigar_id:s.id};e.push({key:P(r),target:r,text:`Cigar: ${_(s)}`})}),e}async link(t,e,s){this._error="";try{let r=e?this.tagTargets.find(n=>n.key===e)?.target??null:null;await v.tagLink(this.hass,t,r,s)}catch(r){this._error=x(r)}}renderTags(){if(!this.tagLoaded)return l`<div class="card">
        <h2>NFC tags</h2>
        <p class="muted">Home Assistant's Tags integration isn't loaded here, so NFC tags can't be linked. It comes with Home Assistant's default setup.</p>
      </div>`;let t=this.index.settings.tag_links??{},e=this._tags??[],s=this.tagTargets;return l`<div class="card">
      <h2>NFC tags</h2>
      <p class="muted">
        Write a tag with the Home Assistant app (Settings → Tags → Add tag → Write), then link it here. When it is
        scanned, Vitola fires “Tag scanned” on its Activity event (for automations) and, if you leave it on, sends the
        phone that scanned it a notification that opens the page. A scan alone never opens a page: that's up to the
        phone, see the README.
      </p>
      ${this._tags==null?l`<p class="muted">Loading tags…</p>`:c}
      ${this._tags!=null&&!e.length?l`<p class="muted">No tags yet.</p>`:c}
      ${e.map(r=>{let n=t[r.id],o=n?P(n):"",d=n&&et(this.index,n)==null;return l`<div class="tag">
          <div class="field">
            ${r.name||r.id}
            <select @change=${h=>this.link(r.id,h.target.value,n?.open_on_phone??!0)}>
              <option value="" ?selected=${!n}>Not linked</option>
              ${d&&!s.some(h=>h.key===o)?l`<option value=${o} selected>(deleted)</option>`:c}
              ${s.map(h=>l`<option value=${h.key} ?selected=${h.key===o}>${h.text}</option>`)}
            </select>
          </div>
          ${n?l`<label class="check">
                <input
                  type="checkbox"
                  .checked=${n.open_on_phone??!0}
                  @change=${h=>this.link(r.id,o,h.target.checked)}
                />
                Send the phone that scans it a notification that opens the page
              </label>`:c}
        </div>`})}
    </div>`}static{this.styles=[T,k`
      .group {
        margin-bottom: 8px;
      }
      .group h3 {
        margin: 12px 0 4px;
      }
      label.check {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
        font-size: 15px;
      }
      label.check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .preview {
        overflow-x: auto;
        background: #fff;
        border-radius: 8px;
        padding: 8px;
      }
      .pick {
        cursor: pointer;
      }
      .tag {
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .tag:last-child {
        border-bottom: none;
      }
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 10;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }
      .big {
        max-width: 560px;
        width: 100%;
        max-height: 100%;
        overflow: auto;
      }
      .big-label {
        background: #fff;
        padding: 8px;
        border-radius: 8px;
        display: flex;
        justify-content: center;
        overflow: hidden;
        zoom: 1.5;
      }
      @media (max-width: 500px) {
        .big-label {
          zoom: 0.85;
        }
      }
      .link-text {
        display: block;
        font-size: 13px;
        overflow-wrap: anywhere;
        margin: 4px 0 12px;
        user-select: all;
      }
    `]}};I("vitola-labels-view",_e);function ps(a,i,t){let e=[],s="";for(let r of i.split(/\s+/)){let n=s?`${s} ${r}`:r;a.measureText(n).width>t&&s?(e.push(s),s=r):s=n}return s&&e.push(s),e}function it(a,i,t,e,s){let r=Object.values(a.states).filter(n=>e(n.entity_id,n.attributes)).map(n=>({id:n.entity_id,name:n.attributes.friendly_name||n.entity_id})).sort((n,o)=>n.name.localeCompare(o.name));return t&&!r.some(n=>n.id===t)&&r.unshift({id:t,name:t}),l`<label class="field wide">
    ${i}
    <select @change=${n=>s(n.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${r.map(n=>l`<option value=${n.id} ?selected=${n.id===t}>${n.name}</option>`)}
    </select>
  </label>`}var Rt=(...a)=>(i,t)=>i.startsWith("sensor.")&&a.includes(t.device_class);var ms=["indoor","outdoor","covered_outdoor"],$i=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),be=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await v.update(this.hass,"place",this.placeId,this._v):await v.create(this.hass,"place",this._v),E(this)}catch(t){this._error=x(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await v.remove(this.hass,"place",this.placeId),E(this)}catch(t){this._error=x(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:s,updated_at:r,...n}=t;this._v={...$i(),...n}}else this._v=$i()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return l`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[t]==null?"":String(this._v[t])}
        @input=${s=>{let r=s.target.value;this.set(t,r===""?null:Number(r))}}
      />
    </label>`}render(){let t=this._v,e=this.placeId?this.index.data.reviews.filter(s=>s.place_id===this.placeId).length:0;return l`
      <div class="card">
        <label class="field">
          Name *
          <input .value=${t.name} placeholder="Veranda" @input=${s=>this.set("name",s.target.value)} />
        </label>
        ${L(ms,t.setting,s=>s&&this.set("setting",s),{clearable:!1})}
        <label class="check">
          <input type="checkbox" .checked=${t.is_home} @change=${s=>this.set("is_home",s.target.checked)} />
          At home
        </label>
      </div>

      ${t.is_home?l`<div class="card">
            <h3>Sensors</h3>
            <p class="muted">
              Read for the time of each smoke here. ${t.setting==="indoor"?"Indoors only these are used.":"Outdoors these take precedence over the weather entity set in Vitola's settings."}
            </p>
            <div class="fields">
              ${it(this.hass,"Temperature",t.temperature_entity,Rt("temperature"),s=>this.set("temperature_entity",s))}
              ${it(this.hass,"Humidity",t.humidity_entity,Rt("humidity"),s=>this.set("humidity_entity",s))}
              ${it(this.hass,"PM2.5",t.pm25_entity,Rt("pm25"),s=>this.set("pm25_entity",s))}
            </div>
          </div>`:l`<div class="card">
            <h3>Location</h3>
            <p class="muted">Optional. With "Weather away from home" turned on in Vitola's settings, outdoor smokes here get the weather from Open-Meteo for these coordinates. In a map app, press and hold the spot to copy them.</p>
            <div class="fields">${this.coordinate("latitude","Latitude")} ${this.coordinate("longitude","Longitude")}</div>
          </div>`}

      <div class="card">
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${s=>this.set("notes",s.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        ${this.placeId?l`<button class="danger" ?disabled=${this._busy||e>0} title=${e?`${e} reviews were smoked here`:""} @click=${this.deletePlace}>Delete</button>`:c}
        <span class="grow"></span>
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?"Save":"Add place"}</button>
      </div>
    `}static{this.styles=[T,k`
      h3 {
        margin-top: 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 14px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      .actions .grow {
        flex: 1;
      }
    `]}};I("vitola-place-form",be);var gs=["single","pack","box","sampler","gift"],Nt=["pack","box","sampler"],vs={pack:"Packs",box:"Boxes",sampler:"Samplers"},fs=["online","brick_and_mortar","duty_free","private"],C="__new__",Y="__auto__",q="__given__",_s=1,H=a=>parseInt(a,10)||0,$e=class extends ${constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===C&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===C||t.store===Y?null:t.store,s=[];for(let[r,n]of this._lines.entries()){let o=this.toLine(n,r,e);if(typeof o=="string")return void(this._error=o);s.push(o)}this._busy=!0;try{if(t.store===C){let o=await v.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});s.forEach(d=>d.purchase.store_id=o.id),this._order={...t,store:o.id}}let{purchases:r}=await v.addOrder(this.hass,s),n=new Set(r.map(o=>o.cigar_id));f(this,n.size===1?{view:"cigar",id:r[0].cigar_id}:{view:"humidors"},!0)}catch(r){this._error=x(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._order&&(this._order={store:Y,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:ht(),into_humidor_on:ht()},this._lines=[this.newLine(this.cigarId??"")])}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}newLine(t=""){return{key:_s++,product_url:"",cigar:t||(this.index.data.cigars.length?"":C),newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((s,r)=>{if(r!==t)return s;let n={...s,...e};if(("packs"in e||"pack_size"in e||"packaging"in e)&&!n.quantityTyped){let o=H(n.pack_size);Nt.includes(n.packaging)&&o&&(n.quantity=String((H(n.packs)||1)*o))}return n.quantity!==s.quantity&&n.places.length===1&&(n={...n,places:[{...n.places[0],quantity:n.quantity}]}),n})}setPlace(t,e,s){let r=this._lines[t];this.setLine(t,{places:r.places.map((n,o)=>o===e?{...n,...s}:n)})}addPlace(t,e){let s=this._lines[t],r=s.places.reduce((h,m)=>h+H(m.quantity),0),n=Math.max(0,H(s.quantity)-r),o=s.places;if(e&&!n&&o.length===1){let h=Nt.includes(s.packaging)?H(s.pack_size):0,m=h&&h<H(o[0].quantity)?h:1;H(o[0].quantity)>m&&(o=[{...o[0],quantity:String(H(o[0].quantity)-m)}],n=m)}let d=e?q:s.places.find(h=>h.humidor_id!==q)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...o,{humidor_id:d,shelf:"",compartment:"",quantity:n?String(n):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((s,r)=>r!==e)})}removeLine(t){this._lines=this._lines.filter((e,s)=>s!==t)}input(t,e,s,r="text",n={}){return l`<label class="field ${n.class??""}">
      ${s}
      <input
        type=${r}
        inputmode=${n.inputmode??(r==="number"?"decimal":"text")}
        placeholder=${n.placeholder??""}
        min=${n.min??""}
        step=${n.step??"any"}
        .value=${t}
        @input=${o=>e(o.target.value)}
      />
    </label>`}orderInput(t,e,s="text",r={}){return this.input(this._order[t],n=>this.setOrder(t,n),e,s,r)}lineInput(t,e,s,r="text",n={}){return this.input(this._lines[t][e],o=>this.setLine(t,{[e]:o}),s,r,n)}render(){let t=this._order;if(!this.index.data.humidors.filter(h=>!h.archived).length)return l`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>f(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let s=this._lines.map(h=>Ze(h.product_url)).find(Boolean),r=s?this.index.data.stores.find(h=>(h.website??"").replace(/^www\./,"")===s):void 0,n=this._lines.length>1,o=this._lines.reduce((h,m)=>h+(m.packaging==="gift"?0:parseFloat(m.price_total)||0),0),d=this._lines.reduce((h,m)=>h+H(m.quantity),0);return l`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${h=>this.setOrder("store",h.target.value)}>
              <option value=${Y} ?selected=${t.store===Y}>
                ${s?r?`${r.name} (from link)`:`New: ${s} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(h=>l`<option value=${h.id} ?selected=${t.store===h.id}>${h.name}</option>`)}
              <option value=${C} ?selected=${t.store===C}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===C?l`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${h=>this.setOrder("new_store_kind",h.target.value)}>
                    ${fs.map(h=>l`<option value=${h} ?selected=${t.new_store_kind===h}>${b(h)}</option>`)}
                  </select>
                </label>`:c}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((h,m)=>this.renderLine(h,m,n))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${n?l`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${d} sticks</span>
            ${o?l`<strong>${A(this.hass,o,t.currency)}</strong>`:c}
          </div>`:c}
      ${this._error?l`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${n?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let s=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((r,n)=>n===t?{...r,link:{...s,...e}}:r)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let s=await v.readLink(this.hass,e),r=this._lines[t],n={store:this._order.store===Y&&!!(s.store_id||s.store_name),cigar:!!(s.cigar_id||s.cigar.brand)&&(r.cigar===""||r.cigar===C),pack:!!s.packaging&&!r.quantityTyped,price:s.price!=null&&!r.price_total,image:!1};this.setLink(t,{busy:!1,found:s,ticks:n})}catch(s){this.setLink(t,{busy:!1,error:x(s)})}}async applyLink(t){let e=this._lines[t].link,s=e?.found;if(!e||!s)return;let r=e.ticks,n=this._lines[t],o={};if(r.cigar)if(s.cigar_id)o.cigar=s.cigar_id;else{let d={...n.newCigar};for(let[h,m]of Object.entries(s.cigar)){let p=h;m!=null&&m!==""&&(d[p]==null||d[p]==="")&&(d[p]=m)}o.cigar=C,o.newCigar=d}if(r.pack&&s.packaging&&(o.packaging=s.packaging,s.packaging==="single"?o.quantity="1":s.pack_size&&(o.pack_size=String(s.pack_size),o.packs=n.packs||"1")),r.price&&s.price!=null&&(o.price_total=String(s.price)),this.setLine(t,o),r.price&&s.currency&&s.currency!==this._order.currency&&(this._lines.some((h,m)=>m!==t&&h.price_total)||this.setOrder("currency",s.currency)),r.store&&this._order.store===Y&&(s.store_id?this.setOrder("store",s.store_id):s.store_name&&(this._order={...this._order,store:C,new_store_name:s.store_name,new_store_kind:"online",new_store_website:s.facts.domain??""})),r.image&&s.image_url&&(o.cigar??n.cigar)===C){this.setLink(t,{busy:!0});try{let d=await v.linkImage(this.hass,s.image_url),h=this._lines[t];this.setLine(t,{newCigar:{...h.newCigar,photo_ids:[...h.newCigar.photo_ids??[],d.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(d){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${x(d)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let s=t.link,r=s?.found,n=l`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||s?.busy} @click=${()=>this.readLink(e)}>
        ${s?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!r)return l`${n}${s?.error?l`<div class="wide error-box">${s.error}</div>`:c}`;let o=(u,y,S=!1)=>l`<label class="tick">
      <input
        type="checkbox"
        .checked=${s.ticks[u]&&!S}
        ?disabled=${S}
        @change=${w=>this.setLink(e,{ticks:{...s.ticks,[u]:w.target.checked}})}
      />
      <span>${y}</span>
    </label>`,d=r.cigar_id?this.index.cigars.get(r.cigar_id):void 0,h=r.store_id?this.index.stores.get(r.store_id)?.name:r.store_name,m=r.cigar,p=d?l`Cigar: <strong>${_(d)}</strong> (already in Vitola)`:l`New cigar: <strong>${[m.brand,m.line].filter(Boolean).join(" ")}</strong>${m.shape?`, ${b(m.shape)}`:""}${m.length_mm&&m.ring_gauge?`, ${m.length_mm} mm \xD7 ${m.ring_gauge}`:""}`,g=!r.cigar_id&&(s.ticks.cigar||t.cigar===C);return l`<div class="wide found">
      <div class="muted small">Found on ${r.facts.domain}: “${r.name||r.facts.product_name}”. Tick what to use:</div>
      ${h?o("store",l`Store: <strong>${h}</strong>${r.store_id?"":" (new)"}`,this._order.store!==Y):c}
      ${m.brand||d?o("cigar",p):c}
      ${r.packaging?o("pack",l`${b(r.packaging)}${r.pack_size&&r.packaging!=="single"?` of ${r.pack_size}`:""}`):c}
      ${r.price!=null?o("price",l`Price: <strong>${A(this.hass,r.price,r.currency??this._order.currency)}</strong>`):c}
      ${r.image_url?o("image",l`Use the store's picture as a cigar photo${g?"":" (only for a new cigar)"}`,!g):c}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${s.busy} @click=${()=>this.applyLink(e)}>${s.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,s){let r=[...this.index.data.cigars].sort((p,g)=>_(p).localeCompare(_(g))),n=H(t.quantity),o=t.places.reduce((p,g)=>p+H(g.quantity),0),d=parseFloat(t.price_total),h=Nt.includes(t.packaging),m=t.places.some(p=>p.humidor_id===q);return l`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${s?`Cigar ${e+1}`:"Cigar"}</h3>
          ${s?l`<button class="link danger" @click=${()=>this.removeLine(e)}>Remove</button>`:c}
        </div>
        <div class="fields">
          ${this.lineInput(e,"product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(t,e)}
          <label class="field wide">
            Cigar *
            <select @change=${p=>this.setLine(e,{cigar:p.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${r.map(p=>l`<option value=${p.id} ?selected=${t.cigar===p.id}>${_(p)}</option>`)}
              <option value=${C} ?selected=${t.cigar===C}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===C?l`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${p=>this.setLine(e,{newCigar:p.target.values})}
            ></vitola-cigar-fields>`:c}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${p=>this.setLine(e,{packaging:p.target.value})}>
              ${gs.map(p=>l`<option value=${p} ?selected=${t.packaging===p}>${b(p)}</option>`)}
            </select>
          </label>
          ${h?l`${this.lineInput(e,"packs",vs[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:c}
          ${this.input(t.quantity,p=>this.setLine(e,{quantity:p,quantityTyped:p!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?l`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:c}
        </div>
        ${!isNaN(d)&&n?l`<div class="muted">${A(this.hass,d/n,this._order.currency)} per stick</div>`:c}

        <h4>Put them in</h4>
        ${t.places.map((p,g)=>this.renderPlace(e,g,p,t.places.length))}
        <div class="row">
          <span class="grow muted ${n&&o!==n?"bad":""}">
            ${n?`${o} of ${n} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${m?c:l`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}renderPlace(t,e,s,r){let n=this.index.data.humidors.filter(m=>!m.archived),o=this.index.humidors.get(s.humidor_id),d=s.humidor_id===q,h=this._lines[t].places.some((m,p)=>p!==e&&m.humidor_id===q);return l`<div class="placement">
      <label class="field">
        ${d?"Where":"Humidor"}
        <select @change=${m=>this.setPlace(t,e,{humidor_id:m.target.value,shelf:"",compartment:""})}>
          ${n.map(m=>l`<option value=${m.id} ?selected=${m.id===s.humidor_id}>${m.name}</option>`)}
          ${h?c:l`<option value=${q} ?selected=${d}>Given away</option>`}
        </select>
      </label>
      ${d?l`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${s.to}
              @input=${m=>this.setPlace(t,e,{to:m.target.value})}
            />
          </label>`:o?.shelves.length?Mt(o,s,m=>this.setPlace(t,e,m)):l`<span></span>`}
      <label class="field qty">
        Sticks
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${s.quantity}
          @input=${m=>this.setPlace(t,e,{quantity:m.target.value})}
        />
      </label>
      ${r>1?l`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:c}
    </div>`}toLine(t,e,s){let r=this._order,n=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${n}Pick a cigar or add a new one.`;if(t.cigar===C&&!t.newCigar.brand?.trim())return`${n}The new cigar needs a brand.`;let o=H(t.quantity);if(o<1)return`${n}How many sticks?`;let d=p=>p.trim()===""?null:Number(p),h=t.places.filter(p=>p.humidor_id!==q).map(p=>({humidor_id:p.humidor_id,shelf:p.shelf||null,compartment:p.shelf&&p.compartment||null,quantity:H(p.quantity)})),m=t.places.find(p=>p.humidor_id===q);return{purchase:{cigar_id:t.cigar===C?"new":t.cigar,store_id:s,product_url:t.product_url.trim()||null,order_number:r.order_number,packaging:t.packaging,pack_size:Nt.includes(t.packaging)?d(t.pack_size):null,quantity:o,price_total:t.packaging==="gift"?null:d(t.price_total),currency:r.currency.trim()||null,ordered_on:r.ordered_on||null,received_on:r.received_on||null,into_humidor_on:r.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes},placements:h,...t.cigar===C?{new_cigar:t.newCigar}:{},...m?{given_away:{quantity:H(m.quantity),to:m.to.trim()}}:{}}}static{this.styles=[T,k`
      .link-row {
        margin: -6px 0 10px;
        gap: 4px;
        flex-wrap: wrap;
      }
      .link-row .link {
        padding-left: 0;
      }
      .small {
        font-size: 13px;
      }
      .found {
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 10px 12px;
        margin-bottom: 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .found .tick {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        cursor: pointer;
      }
      .found .tick input {
        width: 18px;
        height: 18px;
        margin: 1px 0 0;
        flex: none;
      }
      h3 {
        margin: 0 0 8px;
      }
      .head h3 {
        margin: 0;
      }
      .head {
        margin-bottom: 8px;
      }
      h4 {
        margin: 16px 0 4px;
      }
      .placement {
        display: grid;
        grid-template-columns: 1fr 1fr 80px auto;
        gap: 8px;
        align-items: end;
      }
      .remove {
        margin-bottom: 14px;
      }
      .add-line {
        width: 100%;
        margin-bottom: 16px;
      }
      .summary {
        align-items: center;
      }
      @media (max-width: 450px) {
        .placement {
          grid-template-columns: 1fr 1fr;
        }
      }
    `]}};I("vitola-purchase-form",$e);var bs=["single","pack","box","sampler","gift"],yi=["pack","box","sampler"],$s=["online","brick_and_mortar","duty_free","private"],xi="",Ot="__new__",D=a=>a==null?"":String(a),ye=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===Ot&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=r=>r.trim()===""?null:Number(r),s={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:yi.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes};this._busy=!0;try{let r=t.store||null;if(t.store===Ot){let n=await v.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});r=n.id,this._f={...t,store:n.id}}await v.update(this.hass,"purchase",this.purchaseId,{...s,store_id:r}),E(this)}catch(r){this._error=x(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??xi,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:D(t.product_url),packaging:t.packaging,pack_size:D(t.pack_size),price_total:D(t.price_total),currency:D(t.currency),ordered_on:D(t.ordered_on),received_on:D(t.received_on),into_humidor_on:D(t.into_humidor_on),box_code:t.box_code,box_date:D(t.box_date),gifted_by:t.gifted_by,notes:t.notes})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,s="text",r={}){return l`<label class="field ${r.class??""}">
      ${e}
      <input
        type=${s}
        inputmode=${r.inputmode??(s==="number"?"decimal":"text")}
        placeholder=${r.placeholder??""}
        min=${r.min??""}
        step=${r.step??"any"}
        .value=${this._f[t]}
        @input=${n=>this.set(t,n.target.value)}
      />
    </label>`}select(t,e,s){return l`<label class="field">
      ${e}
      <select @change=${r=>this.set(t,r.target.value)}>
        ${s.map(([r,n])=>l`<option value=${r} ?selected=${this._f[t]===r}>${n}</option>`)}
      </select>
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return l`<div class="card">This purchase was deleted.</div>`;let s=this.index.cigars.get(t.cigar_id),r=yi.includes(e.packaging),n=parseFloat(e.price_total),o=[[xi,"None"],...this.index.data.stores.map(d=>[d.id,d.name]),[Ot,"New store\u2026"]];return l`
      <div class="card">
        <h3>${_(s)}</h3>
        <p class="muted">
          ${t.quantity} sticks. To correct the count, fix it on the stick in its humidor.
          ${t.order_id?"Changes here apply to this cigar only, not the rest of its order.":c}
        </p>
      </div>

      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          ${this.select("store","Store",o)} ${this.input("order_number","Order number")}
          ${e.store===Ot?l`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",$s.map(d=>[d,b(d)]))}`:c}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
        </div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",bs.map(d=>[d,b(d)]))}
          ${r?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):c}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):l`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?l`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:c}
        </div>
        ${e.packaging!=="gift"&&!isNaN(n)?l`<div class="muted">${A(this.hass,n/t.quantity,e.currency||null)} per stick</div>`:c}
        <label class="field">
          Notes
          <textarea .value=${e.notes} @input=${d=>this.set("notes",d.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}static{this.styles=[T,k`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};I("vitola-purchase-edit-form",ye);var ys=["indoor","outdoor","covered_outdoor"],xs=["straight","v_cut","punch","none"],ws=["torch","soft_flame","cedar","matches"],ks=["even","some_correction","canoe","tunnel"],Is=["flaky","medium","firm"],Ts=["yes","maybe","no"],xe=[1,2,3,4,5],Es=["Tight","Firm","Right","Easy","Loose"],Ss=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],Cs=["Light","Light\u2013med","Medium","Med\u2013full","Full"],Ls=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],j="new",we=()=>({flavors:[],strength:null,body:null,notes:""}),wi=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:we(),second:we(),final:we()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),ke=class extends ${constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==j)return void(this._error="Pick what you're smoking.");if(this._source===j&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:s,humidor_id:r,...n}=this._v,o={...n,started_at:Jt(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:Je(this.index.settings,this._score)};this._busy=!0;try{let d;if(this.editing)d=await v.update(this.hass,"review",this.route.id,o);else{let h=this.holdingId;!h&&this._source!==j&&Object.assign(o,{cigar_id:this.cigarId,purchase_id:s,humidor_id:r}),d=await v.logReview(this.hass,o,{holding_id:h,new_cigar:this._source===j?this._newCigar:void 0,fill_conditions:!this._fetched})}f(this,{view:"review",id:d.id},!0)}catch(d){this._error=x(d)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await v.remove(this.hass,"review",this.route.id),f(this,{view:"journal"},!0)}catch(t){this._error=x(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:n,updated_at:o,created_by:d,smoked_by:h,started_at:m,...p}=t;this._v=structuredClone({...wi(),...p}),this._started=Zt(m),this._score=Ht(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.keys(t.conditions)),this._fetched=!0;return}this._v=wi(),this._started=Zt(null);let e=this.index.reviewsOf()[0],s=e?.place_id&&this.index.places.get(e.place_id)||this.index.data.places[0];if(s&&(this._v={...this._v,place_id:s.id,setting:s.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":j);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await v.conditions(this.hass,{place_id:this._v.place_id,started_at:Jt(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting}),e={};for(let[s,r]of Object.entries(this._v.conditions))this._edited.has(s)&&(e[s]=r);for(let[s,r]of Object.entries(t))this._edited.has(s)||(e[s]=r);this.set("conditions",e),this._fetched=!0}catch(t){this._error=x(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let s of Object.keys(J))this._v.conditions[s]&&!e.includes(s)&&e.push(s);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let s={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete s[t];else{let r=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(r))return;s[t]={value:r,unit:s[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",s)}render(){if(this.route.holdingId&&!this._busy&&!this.index.holdings.has(this.route.holdingId))return B(this,"Those sticks are gone","They were smoked, given away or moved since this link was made. Pick a cigar from your humidors.");let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,s=this.index.settings,r=Number(s.score_scale);return l`
      ${this.renderStick()}

      <div class="card">
        <h3>When and where</h3>
        <div class="fields">
          <label class="field started">
            Started
            <input
              type="datetime-local"
              .value=${this._started}
              @change=${n=>{this._started=n.target.value,this.fetchConditions()}}
            />
          </label>
          <label class="field">
            Minutes
            <input
              type="number"
              inputmode="numeric"
              min="0"
              placeholder="75"
              .value=${t.duration_min==null?"":String(t.duration_min)}
              @input=${n=>{let o=n.target.value;this.set("duration_min",o===""?null:parseInt(o,10))}}
            />
          </label>
          <label class="field wide">
            Place
            <select
              @change=${n=>{let o=n.target.value||null;if(o==="__new__")return f(this,{view:"place-form"});this._v={...this._v,place_id:o,setting:o?this.index.places.get(o).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(n=>l`<option value=${n.id} ?selected=${n.id===t.place_id}>${n.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${L(ys,t.setting,n=>{this.set("setting",n),this.fetchConditions()})}
        <div class="fields spaced">
          <label class="field wide">
            Occasion
            <input .value=${t.occasion} placeholder="After dinner" @input=${n=>this.set("occasion",n.target.value)} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Conditions</h3>
          ${this._fetching?l`<span class="muted">Reading…</span>`:l`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>Fill from Home Assistant</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(n=>{let o=t.conditions[n];return l`<label class="field">
              ${J[n]}${o?.unit&&n!=="condition"?l` (${o.unit})`:c}
              <input
                type=${n==="condition"?"text":"number"}
                inputmode=${n==="condition"?"text":"decimal"}
                step="any"
                .value=${o?.value==null?"":String(o.value)}
                @change=${d=>this.editCondition(n,d.target.value)}
              />
              ${o?.source&&o.source!=="manual"?l`<span class="source">${n==="humidor_humidity_7d"?ut(n,o)+" \xB7 ":""}${o.source==="open-meteo"?"Open-Meteo":this.hass.states[o.source]?.attributes.friendly_name??o.source}</span>`:c}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${ct.map(n=>l`<button role="tab" aria-selected=${this._third===n?"true":"false"} @click=${()=>this._third=n}>
              ${b(n)}${t.thirds[n].flavors.length?l` <span class="chip">${t.thirds[n].flavors.length}</span>`:c}
            </button>`)}
        </div>
        ${this.renderThird(this._third)}
      </div>

      <div class="card">
        <h3>Overall</h3>
        <div class="score-row">
          <input
            type="range"
            min="0"
            max=${r}
            step=${r===100?1:.5}
            .value=${String(this._score??r*.8)}
            class=${this._score==null?"unset":""}
            @input=${n=>this._score=Number(n.target.value)}
          />
          <input
            class="score-box"
            type="number"
            inputmode="decimal"
            min="0"
            max=${r}
            step=${r===100?1:.5}
            placeholder="–"
            .value=${this._score==null?"":String(this._score)}
            @input=${n=>{let o=n.target.value;this._score=o===""?null:Number(o)}}
          />
          <span class="muted">/ ${r}</span>
        </div>
        <div class="field-label">Would buy again</div>
        ${L(Ts,t.would_buy_again,n=>this.set("would_buy_again",n))}
        <label class="check">
          <input type="checkbox" .checked=${t.favorite} @change=${n=>this.set("favorite",n.target.checked)} />
          Favorite
        </label>
        <div class="fields">
          ${this.text("aroma","Aroma")} ${this.text("retrohale","Retrohale")} ${this.text("finish","Finish")}
          <label class="field wide">
            Summary
            <textarea .value=${t.summary} @input=${n=>this.set("summary",n.target.value)}></textarea>
          </label>
        </div>
      </div>

      <div class="card">
        <h3>Photos</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${t.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${n=>this.set("photo_ids",n.detail)}
        ></vitola-photos>
      </div>

      <details class="card">
        <summary><h3>Pairing and prep</h3></summary>
        <div class="fields">
          <label class="field">
            Drink
            <input list="drinks" .value=${t.pairing_drink} @input=${n=>this.set("pairing_drink",n.target.value)} />
            <datalist id="drinks">${Ls.map(n=>l`<option value=${n}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${L(xs,t.cut,n=>this.set("cut",n),{label:n=>n==="v_cut"?"V-cut":b(n)})}
        <div class="field-label">Light</div>
        ${L(ws,t.light,n=>this.set("light",n))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${L(xe,t.draw,n=>this.set("draw",n),{label:n=>Es[n-1]})}
        <div class="field-label">Burn</div>
        ${L(ks,t.burn,n=>this.set("burn",n))}
        <div class="field-label">Ash</div>
        ${L(Is,t.ash_firmness,n=>this.set("ash_firmness",n))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?l`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        ${this.editing?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:c}
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this.holdingId?"Save and take from stock":"Save review"}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let s=this.index.cigars.get(this._v.cigar_id);return l`<div class="card">
        <h2>${_(s)}</h2>
        ${this.route.purchaseId?l`<span class="muted">Already taken out of stock.</span>`:c}
        ${this.route.cigarId?l`<span class="muted">Not from your humidors; stock is not changed.</span>`:c}
      </div>`}if(this.route.holdingId){let s=this.index.holdings.get(this.route.holdingId);return s?l`<div class="card">
        <h2>${_(this.index.cigarOf(s))}</h2>
        <span class="muted">${this.holdingText(s.id,!1)} · one stick comes out of stock when you save.</span>
      </div>`:l`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((s,r)=>_(this.index.cigarOf(s)).localeCompare(_(this.index.cigarOf(r)))),e=[...this.index.data.cigars].sort((s,r)=>_(s).localeCompare(_(r)));return l`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${s=>{this._source=s.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${t.length?l`<optgroup label="From my humidors">
                ${t.map(s=>l`<option value=${"h:"+s.id} ?selected=${this._source==="h:"+s.id}>${this.holdingText(s.id,!0)}</option>`)}
              </optgroup>`:c}
          <optgroup label="Not from my humidors">
            ${e.map(s=>l`<option value=${"c:"+s.id} ?selected=${this._source==="c:"+s.id}>${_(s)}</option>`)}
            <option value=${j} ?selected=${this._source===j}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?l`<span class="muted">One stick comes out of stock when you save.</span>`:c}
      ${this._source.startsWith("c:")?l`<span class="muted">Stock is not changed.</span>`:c}
      ${this._source===j?l`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${s=>this._newCigar=s.target.values}
          ></vitola-cigar-fields>`:c}
    </div>`}holdingText(t,e){let s=this.index.holdings.get(t),n=[this.index.humidors.get(s.humidor_id)?.name,tt(s.shelf,s.compartment)].filter(Boolean).join(" \xB7 ");return e?`${_(this.index.cigarOf(s))} \u2014 ${n} (${s.quantity})`:n}conditionsNote(t){if(!t)return l`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let r=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(o=>o.source==="open-meteo")?l`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:r?this.index.settings.online_weather?t.latitude==null||t.longitude==null?l`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?l`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:c:l`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:l`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",s=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&s.push(l`Link sensors to ${t.name}${e?l`, or pick a weather entity in settings,`:c} to fill these in.`),this.index.data.recorder||s.push(l` The recorder is off, so only a smoke happening now can be filled.`),s.length?l`<p class="muted">${s}</p>`:c}renderThird(t){let e=this._v.thirds[t],s=new Map(e.flavors.map(n=>[n.tag,n.intensity])),r=n=>{let o=((s.get(n)??0)+1)%4,d=e.flavors.filter(h=>h.tag!==n);o&&d.push({tag:n,intensity:o}),this.setThird(t,{flavors:d})};return l`
      <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
      ${this.index.flavorGroups.map(([n,o])=>l`<div class="group">
          <span class="group-name">${n==="mine"?"Yours":b(n.split("_").join(" / "))}</span>
          <div class="flavors">
            ${o.map(d=>{let h=s.get(d)??0;return l`<button class="flavor level-${h}" aria-pressed=${h?"true":"false"} @click=${()=>r(d)}>
                ${d}${h?l`<span class="dots">${"\u2022".repeat(h)}</span>`:c}
              </button>`})}
          </div>
        </div>`)}
      <div class="field-label">Strength</div>
      ${L(xe,e.strength,n=>this.setThird(t,{strength:n}),{label:n=>Ss[n-1]})}
      <div class="field-label">Body</div>
      ${L(xe,e.body,n=>this.setThird(t,{body:n}),{label:n=>Cs[n-1]})}
      <label class="field spaced">
        Notes
        <textarea .value=${e.notes} @input=${n=>this.setThird(t,{notes:n.target.value})}></textarea>
      </label>
    `}text(t,e,s=""){return l`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${s} @input=${r=>this.set(t,r.target.value)} />
    </label>`}static{this.styles=[T,k`
      h3 {
        margin-top: 0;
      }
      .spaced {
        margin-top: 12px;
      }
      .started {
        grid-column: span 2;
      }
      @media (max-width: 450px) {
        .started {
          grid-column: 1 / -1;
        }
      }
      .field-label {
        font-size: 13px;
        color: var(--secondary-text-color);
        margin: 14px 0 6px;
      }
      .source {
        font-size: 12px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hint {
        margin-top: 0;
      }
      .group {
        margin-bottom: 10px;
      }
      .group-name {
        display: block;
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
      }
      .flavors {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .flavor {
        color: var(--primary-text-color);
        padding: 4px 12px;
        min-height: 32px;
        font-weight: 400;
      }
      .flavor.level-1 {
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.2);
        border-color: var(--primary-color);
      }
      .flavor.level-2 {
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.45);
        border-color: var(--primary-color);
      }
      .flavor.level-3 {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .dots {
        margin-left: 4px;
        letter-spacing: -1px;
      }
      .score-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .score-row input[type="range"] {
        flex: 1;
        padding: 0;
        border: none;
        background: none;
        accent-color: var(--primary-color);
      }
      .score-row input.unset {
        opacity: 0.4;
      }
      .score-box {
        width: 80px;
        font-size: 22px;
        text-align: center;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 14px 0 12px;
      }
      .check input {
        width: 20px;
        height: 20px;
      }
      details summary {
        list-style: none;
        cursor: pointer;
      }
      details summary::-webkit-details-marker {
        display: none;
      }
      details summary h3::after {
        content: " ▸";
      }
      details[open] summary h3::after {
        content: " ▾";
      }
      details:not([open]) summary h3 {
        margin-bottom: 0;
      }
      .actions .grow {
        flex: 1;
      }
    `]}};I("vitola-review-form",ke);var Hs=["Tight","Firm","Just right","Easy","Loose"],As=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],Ms=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],Ie=class extends ${constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return l`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,r=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,n=this.index.settings,o=[At(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],d=[s?.name,t.setting&&s?.setting!==t.setting?b(t.setting).toLowerCase():""],h=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":b(t.cut)],["Light",b(t.light)],["From",r?r.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,g])=>g),m=[["Draw",t.draw?Hs[t.draw-1]:""],["Burn",b(t.burn)],["Ash",[b(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,g])=>g),p=Object.entries(t.conditions).filter(([g,u])=>J[g]&&ut(g,u));return l`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${g=>this.go(g,t.cigar_id)}>${_(e)}</a></h2>
            <div class="muted">${o.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${d.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?l`<span class="score big">${G(n,t.score)}</span>`:c}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?l`<span class="chip">Buy again: ${t.would_buy_again}</span>`:c}
          ${t.tags.map(g=>l`<span class="chip">${g}</span>`)}
        </div>
        ${t.summary?l`<p class="summary">${t.summary}</p>`:c}
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:c}

      ${t.photo_ids.length?l`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:c}

      ${ct.some(g=>this.hasThird(t,g))?l`<div class="card">
            ${ct.filter(g=>this.hasThird(t,g)).map(g=>{let u=t.thirds[g],y=[u.strength?`strength ${As[u.strength-1].toLowerCase()}`:"",u.body?`body ${Ms[u.body-1].toLowerCase()}`:""];return l`<div class="third">
                <h3>${b(g)} third</h3>
                <div class="flavors">
                  ${[...u.flavors].sort((S,w)=>w.intensity-S.intensity).map(S=>l`<span class="flavor level-${S.intensity}">${S.tag}</span>`)}
                </div>
                ${y.some(Boolean)?l`<div class="muted">${y.filter(Boolean).join(" \xB7 ")}</div>`:c}
                ${u.notes?l`<p class="notes">${u.notes}</p>`:c}
              </div>`})}
          </div>`:c}

      ${h.length||m.length?l`<div class="card">
            ${h.length?l`<dl>${h.map(([g,u])=>l`<dt>${g}</dt><dd>${u}</dd>`)}</dl>`:c}
            ${m.length?l`<h3>Construction</h3>
                  <dl>${m.map(([g,u])=>l`<dt>${g}</dt><dd>${u}</dd>`)}</dl>`:c}
          </div>`:c}

      ${p.length?l`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${p.map(([g,u])=>l`<dt>${J[g]}</dt>
                  <dd>${ut(g,u)}${u.source==="manual"?l` <span class="muted">(typed)</span>`:c}</dd>`)}
            </dl>
          </div>`:c}

      <div class="actions">
        <button class="primary" @click=${()=>f(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,e){let s=t.thirds[e];return!!(s.flavors.length||s.strength||s.body||s.notes)}go(t,e){t.preventDefault(),f(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await v.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=x(e)}}static{this.styles=[T,k`
      .top {
        align-items: flex-start;
      }
      .card > h3:first-child {
        margin-top: 0;
      }
      .score.big {
        font-size: 24px;
        padding: 6px 12px;
        border-radius: 14px;
      }
      a.plain {
        color: inherit;
        text-decoration: none;
      }
      .tags {
        margin-top: 8px;
      }
      .fav {
        color: var(--primary-text-color);
        padding-left: 0;
      }
      .summary,
      .notes {
        white-space: pre-wrap;
      }
      .third + .third {
        border-top: 1px solid var(--divider-color);
        margin-top: 12px;
      }
      .third h3 {
        margin-top: 12px;
      }
      .third:first-child h3 {
        margin-top: 0;
      }
      .flavors {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 6px;
      }
      .flavor {
        font-size: 13px;
        padding: 2px 10px;
        border-radius: 12px;
        border: 1px solid var(--primary-color);
      }
      .flavor.level-2 {
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.35);
      }
      .flavor.level-3 {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      dl {
        display: grid;
        grid-template-columns: max-content 1fr;
        gap: 4px 16px;
        margin: 0;
      }
      dt {
        color: var(--secondary-text-color);
      }
      dd {
        margin: 0;
      }
    `]}};I("vitola-review-view",Ie);var Ps=["100","10","5"],Rs={100:"100 points",10:"10 points",5:"5 stars"},Te=class extends ${constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),s=this.index.settings.custom_flavors,r=Object.values(this.index.data.flavor_wheel).flat();if(!e||s.includes(e)||r.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...s,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await v.settings(this.hass,t)}catch(e){this._error=x(e)}}async download(t){this._error="";try{await v.download(this.hass,t)}catch(e){this._error=x(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await v.importUndo(this.hass,t)}catch(e){this._error=x(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,s)=>s.created_at.localeCompare(e.created_at));return l`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>f(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let s=e.counts;return l`<div class="line static">
          <span class="grow">
            ${At(this.hass,e.created_at)}
            <span class="muted">· ${s.cigars} cigars, ${s.sticks} sticks, ${s.reviews} reviews</span>
          </span>
          ${e.undone_at?l`<span class="muted">Undone</span>`:l`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:c}

      <div class="card">
        <h3>Score</h3>
        ${L(Ps,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>Rs[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${it(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
        </div>
        <p class="muted">Used for outdoor smokes at home: temperature, humidity, wind, gusts and the weather at the time.</p>
      </div>

      <div class="card">
        <h3>Weather away from home</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!t.online_weather}
            @change=${e=>this.save({online_weather:e.target.checked})}
          />
          Look up the weather for outdoor smokes away from home
        </label>
        <p class="muted">
          Sends the place's coordinates (rounded to about 1 km) and the time of the smoke to Open-Meteo
          (open-meteo.com), a free weather service, which returns the temperature, humidity, wind and weather for that
          hour. Only for away places with coordinates; nothing is sent while this is off. Weather data by
          Open-Meteo.com, CC BY 4.0.
        </p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Labels and tags</h3>
          <button class="link" @click=${()=>f(this,{view:"labels"})}>Open</button>
        </div>
        <p class="muted">Print QR labels for humidors, shelves and boxes, and link Home Assistant's NFC tags to them.</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Places</h3>
          <button class="link" @click=${()=>f(this,{view:"place-form"})}>Add place</button>
        </div>
        ${this.index.data.places.map(e=>{let s=[e.temperature_entity,e.humidity_entity,e.pm25_entity].filter(Boolean).length;return l`<div class="line" @click=${()=>f(this,{view:"place-form",id:e.id})}>
            <span class="grow">${e.name}</span>
            <span class="muted">${b(e.setting)}${e.is_home?s?` \xB7 ${s} sensor${s>1?"s":""}`:" \xB7 home":" \xB7 away"}</span>
          </div>`})}
      </div>

      <div class="card">
        <h3>Export</h3>
        <p class="muted">Everything as one zip (to keep or move to another Home Assistant), or as spreadsheets.</p>
        <div class="row wrap">
          <button @click=${()=>this.download("zip")}>Everything with photos</button>
          <button @click=${()=>this.download("zip-no-photos")}>Without photos</button>
          <button @click=${()=>this.download("stock.csv")}>Stock (CSV)</button>
          <button @click=${()=>this.download("journal.csv")}>Journal (CSV)</button>
        </div>
      </div>

      ${this.renderImports()}

      <div class="card">
        <h3>Your flavors</h3>
        <p class="muted">Added to the flavor wheel under "Yours".</p>
        <div class="row wrap chips">
          ${t.custom_flavors.map(e=>l`<span class="chip">${e}
              <button class="link x" aria-label=${`Remove ${e}`} @click=${()=>this.save({custom_flavors:t.custom_flavors.filter(s=>s!==e)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder="e.g. barnyard" @input=${e=>this._flavor=e.target.value} />
          <button type="submit">Add</button>
        </form>
      </div>
    `}static{this.styles=[T,k`
      h3 {
        margin-top: 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .line.static {
        cursor: default;
      }
      .line:last-child {
        border-bottom: none;
      }
      .chips {
        margin-bottom: 10px;
      }
      .chip {
        font-size: 14px;
        padding: 2px 4px 2px 10px;
      }
      .x {
        padding: 0 4px;
        color: var(--secondary-text-color);
      }
    `]}};I("vitola-settings-view",Te);var Ee=class extends ${constructor(){super(...arguments);this.narrow=!1;this._error=""}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=v.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=x(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new Et(await v.data(this.hass)),this._error=""}catch(t){this._error=x(t)}}get current(){return Xe(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return _(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"journal":return"Vitola";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?_(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke";case"humidor":return this._index?.humidors.get(t.id)?.name??"Humidor";case"box":return t.smoke&&this._index&&Pt(this._index,t.id)?"Log a smoke":"Box";case"labels":return"Labels and tags"}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal";return l`
      <header>
        ${e?l`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:l`<button class="icon" aria-label="Back" @click=${()=>E(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?l`<button class="icon" aria-label="Settings" @click=${()=>f(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:c}
      </header>
      ${e?l`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>f(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>f(this,{view:"journal"},!0)}>Journal</button>
          </nav>`:c}
      <main>
        ${this._error?l`<div class="error-box">${this._error}</div>`:c}
        ${this._index?this.renderView(t,this._index):this._error?c:l`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderFab(t){let e=this._index;if(!e)return c;let s=l`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?l`<button class="fab primary" @click=${()=>f(this,{view:"purchase"})}>${s} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?l`<button class="fab primary" @click=${()=>f(this,{view:"review-form"})}>${s} Log a smoke</button>`:c}renderView(t,e){switch(t.view==="box"&&t.smoke||(this._boxSmoke=void 0),t.view){case"humidors":return l`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return l`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return l`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
        ></vitola-purchase-form>`;case"purchase-edit":return l`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return l`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return l`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"journal":return l`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"import":return l`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return l`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return l`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"review":return l`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"humidor":return l`<vitola-humidors-view .hass=${this.hass} .index=${e} .humidorId=${t.id} .shelf=${t.shelf}></vitola-humidors-view>`;case"box":{let s=this.route?.path??"";t.smoke&&this._boxSmoke?.path!==s&&(this._boxSmoke={path:s,holdingId:Pt(e,t.id)?.id});let r=t.smoke?this._boxSmoke?.holdingId:void 0;return r?Gt(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${e} .route=${{view:"review-form",holdingId:r}}></vitola-review-form>`):l`<vitola-box-view .hass=${this.hass} .index=${e} .purchaseId=${t.id} ?smoke=${!!t.smoke}></vitola-box-view>`}case"labels":return l`<vitola-labels-view .hass=${this.hass} .index=${e} .humidorId=${t.humidorId}></vitola-labels-view>`;case"review-form":return Gt(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[T,k`
      :host {
        min-height: 100vh;
        background: var(--primary-background-color);
      }
      header {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 4px;
        height: var(--header-height, 56px);
        padding: 0 4px;
        padding-top: env(safe-area-inset-top);
        background: var(--app-header-background-color, var(--primary-color));
        color: var(--app-header-text-color, var(--text-primary-color));
        border-bottom: var(--app-header-border-bottom, none);
      }
      header h1 {
        flex: 1;
        font-size: 20px;
        font-weight: 400;
        margin: 0 0 0 8px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      button.icon {
        border: none;
        background: none;
        color: inherit;
        width: 48px;
        height: 48px;
        padding: 12px;
        border-radius: 50%;
      }
      svg {
        width: 24px;
        height: 24px;
        fill: currentColor;
        display: block;
      }
      nav.tabs {
        position: sticky;
        top: calc(var(--header-height, 56px) + env(safe-area-inset-top));
        z-index: 1;
        margin: 0;
        background: var(--primary-background-color);
      }
      nav.tabs button {
        height: 44px;
        font-size: 15px;
      }
      main {
        padding: 12px 12px 96px;
        max-width: 720px;
        margin: 0 auto;
      }
      .fab {
        position: fixed;
        right: 16px;
        bottom: calc(16px + env(safe-area-inset-bottom));
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 20px 0 14px;
        height: 56px;
        border-radius: 16px;
        font-size: 15px;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      }
    `]}};I("vitola-panel",Ee);
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
lit-html/directives/unsafe-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
