function p(i,t){customElements.get(i)||customElements.define(i,t)}var G=globalThis,V=G.ShadowRoot&&(G.ShadyCSS===void 0||G.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,it=Symbol(),Et=new WeakMap,O=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==it)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(V&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=Et.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&Et.set(e,t))}return t}toString(){return this.cssText}},It=i=>new O(typeof i=="string"?i:i+"",void 0,it),m=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((r,n,s)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[s+1],i[0]);return new O(e,i,it)},Ht=(i,t)=>{if(V)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),n=G.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=e.cssText,i.appendChild(r)}},rt=V?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return It(e)})(i):i;var{is:ue,defineProperty:he,getOwnPropertyDescriptor:ge,getOwnPropertyNames:pe,getOwnPropertySymbols:me,getPrototypeOf:fe}=Object,q=globalThis,Tt=q.trustedTypes,_e=Tt?Tt.emptyScript:"",ve=q.reactiveElementPolyfillSupport,L=(i,t)=>i,nt={toAttribute(i,t){switch(t){case Boolean:i=i?_e:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Pt=(i,t)=>!ue(i,t),Rt={attribute:!0,type:String,converter:nt,reflect:!1,useDefault:!1,hasChanged:Pt};Symbol.metadata??=Symbol("metadata"),q.litPropertyMetadata??=new WeakMap;var x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Rt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),n=this.getPropertyDescriptor(t,r,e);n!==void 0&&he(this.prototype,t,n)}}static getPropertyDescriptor(t,e,r){let{get:n,set:s}=ge(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:n,set(o){let l=n?.call(this);s?.call(this,o),this.requestUpdate(t,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Rt}static _$Ei(){if(this.hasOwnProperty(L("elementProperties")))return;let t=fe(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(L("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(L("properties"))){let e=this.properties,r=[...pe(e),...me(e)];for(let n of r)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,n]of e)this.elementProperties.set(r,n)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let n=this._$Eu(e,r);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let n of r)e.unshift(rt(n))}else t!==void 0&&e.push(rt(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ht(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,r);if(n!==void 0&&r.reflect===!0){let s=(r.converter?.toAttribute!==void 0?r.converter:nt).toAttribute(e,r.type);this._$Em=t,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(t,e){let r=this.constructor,n=r._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let s=r.getPropertyOptions(n),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:nt;this._$Em=n;let l=o.fromAttribute(e,s.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(t,e,r,n=!1,s){if(t!==void 0){let o=this.constructor;if(n===!1&&(s=this[t]),r??=o.getPropertyOptions(t),!((r.hasChanged??Pt)(s,e)||r.useDefault&&r.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:n,wrapped:s},o){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),s!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[n,s]of r){let{wrapped:o}=s,l=this[n];o!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,s,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[L("elementProperties")]=new Map,x[L("finalized")]=new Map,ve?.({ReactiveElement:x}),(q.reactiveElementVersions??=[]).push("2.1.2");var ut=globalThis,Mt=i=>i,K=ut.trustedTypes,Ot=K?K.createPolicy("lit-html",{createHTML:i=>i}):void 0,Bt="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,Wt="?"+$,be=`<${Wt}>`,A=document,z=()=>A.createComment(""),D=i=>i===null||typeof i!="object"&&typeof i!="function",ht=Array.isArray,ye=i=>ht(i)||typeof i?.[Symbol.iterator]=="function",st=`[ 	
\f\r]`,N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Lt=/-->/g,Nt=/>/g,S=RegExp(`>|${st}(?:([^\\s"'>=/]+)(${st}*=${st}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),zt=/'/g,Dt=/"/g,jt=/^(?:script|style|textarea|title)$/i,gt=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),a=gt(1),Xe=gt(2),Ze=gt(3),E=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Ut=new WeakMap,C=A.createTreeWalker(A,129);function Ft(i,t){if(!ht(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ot!==void 0?Ot.createHTML(t):t}var xe=(i,t)=>{let e=i.length-1,r=[],n,s=t===2?"<svg>":t===3?"<math>":"",o=N;for(let l=0;l<e;l++){let d=i[l],c,h,g=-1,_=0;for(;_<d.length&&(o.lastIndex=_,h=o.exec(d),h!==null);)_=o.lastIndex,o===N?h[1]==="!--"?o=Lt:h[1]!==void 0?o=Nt:h[2]!==void 0?(jt.test(h[2])&&(n=RegExp("</"+h[2],"g")),o=S):h[3]!==void 0&&(o=S):o===S?h[0]===">"?(o=n??N,g=-1):h[1]===void 0?g=-2:(g=o.lastIndex-h[2].length,c=h[1],o=h[3]===void 0?S:h[3]==='"'?Dt:zt):o===Dt||o===zt?o=S:o===Lt||o===Nt?o=N:(o=S,n=void 0);let w=o===S&&i[l+1].startsWith("/>")?" ":"";s+=o===N?d+be:g>=0?(r.push(c),d.slice(0,g)+Bt+d.slice(g)+$+w):d+$+(g===-2?l:w)}return[Ft(i,s+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},U=class i{constructor({strings:t,_$litType$:e},r){let n;this.parts=[];let s=0,o=0,l=t.length-1,d=this.parts,[c,h]=xe(t,e);if(this.el=i.createElement(c,r),C.currentNode=this.el.content,e===2||e===3){let g=this.el.content.firstChild;g.replaceWith(...g.childNodes)}for(;(n=C.nextNode())!==null&&d.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let g of n.getAttributeNames())if(g.endsWith(Bt)){let _=h[o++],w=n.getAttribute(g).split($),F=/([.?@])?(.*)/.exec(_);d.push({type:1,index:s,name:F[2],strings:w,ctor:F[1]==="."?at:F[1]==="?"?lt:F[1]==="@"?dt:R}),n.removeAttribute(g)}else g.startsWith($)&&(d.push({type:6,index:s}),n.removeAttribute(g));if(jt.test(n.tagName)){let g=n.textContent.split($),_=g.length-1;if(_>0){n.textContent=K?K.emptyScript:"";for(let w=0;w<_;w++)n.append(g[w],z()),C.nextNode(),d.push({type:2,index:++s});n.append(g[_],z())}}}else if(n.nodeType===8)if(n.data===Wt)d.push({type:2,index:s});else{let g=-1;for(;(g=n.data.indexOf($,g+1))!==-1;)d.push({type:7,index:s}),g+=$.length-1}s++}}static createElement(t,e){let r=A.createElement("template");return r.innerHTML=t,r}};function T(i,t,e=i,r){if(t===E)return t;let n=r!==void 0?e._$Co?.[r]:e._$Cl,s=D(t)?void 0:t._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(i),n._$AT(i,e,r)),r!==void 0?(e._$Co??=[])[r]=n:e._$Cl=n),n!==void 0&&(t=T(i,n._$AS(i,t.values),n,r)),t}var ot=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,n=(t?.creationScope??A).importNode(e,!0);C.currentNode=n;let s=C.nextNode(),o=0,l=0,d=r[0];for(;d!==void 0;){if(o===d.index){let c;d.type===2?c=new B(s,s.nextSibling,this,t):d.type===1?c=new d.ctor(s,d.name,d.strings,this,t):d.type===6&&(c=new ct(s,this,t)),this._$AV.push(c),d=r[++l]}o!==d?.index&&(s=C.nextNode(),o++)}return C.currentNode=A,n}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},B=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,n){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=T(this,t,e),D(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==E&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ye(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==u&&D(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,n=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=U.createElement(Ft(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===n)this._$AH.p(e);else{let s=new ot(n,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(t){let e=Ut.get(t.strings);return e===void 0&&Ut.set(t.strings,e=new U(t)),e}k(t){ht(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,n=0;for(let s of t)n===e.length?e.push(r=new i(this.O(z()),this.O(z()),this,this.options)):r=e[n],r._$AI(s),n++;n<e.length&&(this._$AR(r&&r._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=Mt(t).nextSibling;Mt(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,n,s){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=u}_$AI(t,e=this,r,n){let s=this.strings,o=!1;if(s===void 0)t=T(this,t,e,0),o=!D(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else{let l=t,d,c;for(t=s[0],d=0;d<s.length-1;d++)c=T(this,l[r+d],e,d),c===E&&(c=this._$AH[d]),o||=!D(c)||c!==this._$AH[d],c===u?t=u:t!==u&&(t+=(c??"")+s[d+1]),this._$AH[d]=c}o&&!n&&this.j(t)}j(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},at=class extends R{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===u?void 0:t}},lt=class extends R{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}},dt=class extends R{constructor(t,e,r,n,s){super(t,e,r,n,s),this.type=5}_$AI(t,e=this){if((t=T(this,t,e,0)??u)===E)return;let r=this._$AH,n=t===u&&r!==u||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,s=t!==u&&(r===u||n);n&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ct=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){T(this,t)}};var we=ut.litHtmlPolyfillSupport;we?.(U,B),(ut.litHtmlVersions??=[]).push("3.3.3");var Gt=(i,t,e)=>{let r=e?.renderBefore??t,n=r._$litPart$;if(n===void 0){let s=e?.renderBefore??null;r._$litPart$=n=new B(t.insertBefore(z(),s),s,void 0,e??{})}return n._$AI(i),n};var pt=globalThis,f=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Gt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};f._$litElement$=!0,f.finalized=!0,pt.litElementHydrateSupport?.({LitElement:f});var $e=pt.litElementPolyfillSupport;$e?.({LitElement:f});(pt.litElementVersions??=[]).push("4.2.2");var Vt=(i,t)=>i.name.localeCompare(t.name,void 0,{sensitivity:"base",numeric:!0});function qt(i,t){let e=t.humidor_sort??"custom";return e==="name"?[...i].sort(Vt):e==="size"?[...i].sort((r,n)=>{let s=r.capacity??null,o=n.capacity??null;return s!==o?s==null?1:o==null?-1:o-s:Vt(r,n)}):ke(i,t.humidor_order??[])}function ke(i,t){let e=new Map(t.map((n,s)=>[n,s])),r=(n,s)=>e.get(n.id)??t.length+s;return i.map((n,s)=>({h:n,key:r(n,s)})).sort((n,s)=>n.key-s.key).map(({h:n})=>n)}function P(i){return i?.band_photo_id??i?.photo_ids?.[0]}var mt=8*1024*1024,I={data:i=>i.callWS({type:"vitola/data"}),subscribe:(i,t)=>i.connection.subscribeMessage(t,{type:"vitola/subscribe"}),create:(i,t,e)=>i.callWS({type:"vitola/create",record_type:t,values:e}),update:(i,t,e,r)=>i.callWS({type:"vitola/update",record_type:t,record_id:e,values:r}),remove:(i,t,e)=>i.callWS({type:"vitola/delete",record_type:t,record_id:e}),addPurchase:(i,t,e,r)=>i.callWS({type:"vitola/add_purchase",purchase:t,placements:e,...r?{new_cigar:r}:{}}),addOrder:(i,t)=>i.callWS({type:"vitola/add_order",lines:t}),move:(i,t,e,r,n,s)=>i.callWS({type:"vitola/move",holding_id:t,humidor_id:e,shelf:r,compartment:n,quantity:s}),takeOut:(i,t,e,r,n)=>i.callWS({type:"vitola/remove",holding_id:t,quantity:e,reason:r,...n?{to:n}:{}}),adjust:(i,t,e)=>i.callWS({type:"vitola/adjust",holding_id:t,quantity:e}),logReview:(i,t,e={})=>i.callWS({type:"vitola/log_review",review:t,...e}),conditions:(i,t)=>i.callWS({type:"vitola/conditions",...t}),smokeStart:(i,t)=>i.callWS({type:"vitola/smoke/start",...t}),smokeUpdate:(i,t,e)=>i.callWS({type:"vitola/smoke/update",session_id:t,values:e}),smokeMark:(i,t,e)=>i.callWS({type:"vitola/smoke/mark",session_id:t,third:e}),smokeFinish:(i,t,e)=>i.callWS({type:"vitola/smoke/finish",session_id:t,...e!=null?{duration_min:e}:{}}),smokeCancel:(i,t)=>i.callWS({type:"vitola/smoke/cancel",session_id:t}),settings:(i,t)=>i.callWS({type:"vitola/settings",values:t}),stats:(i,t)=>i.callWS({type:"vitola/stats",period:t}),tagLink:(i,t,e,r=!0)=>i.callWS({type:"vitola/tag_link",tag_id:t,target:e,open_on_phone:r}),readLink:(i,t)=>i.callWS({type:"vitola/read_link",url:t}),linkImage:(i,t)=>i.callWS({type:"vitola/link_image",url:t}),bandScanStatus:i=>i.callWS({type:"vitola/band_scan_status"}),scanBand:(i,t)=>i.callWS({type:"vitola/scan_band",photo_id:t}),importStart:i=>i.callWS({type:"vitola/import/start"}),importPreview:(i,t)=>i.callWS({type:"vitola/import/preview",session:t}),importCommit:(i,t,e)=>i.callWS({type:"vitola/import/commit",session:t,...e}),importCancel:(i,t)=>i.callWS({type:"vitola/import/cancel",session:t}),importUndo:(i,t)=>i.callWS({type:"vitola/import/undo",import_id:t}),async importFile(i,t,e,r){for(let n=0;n<e.size||n===0;n+=mt){let s=e.slice(n,n+mt),o=`/api/vitola/import/${t}?name=${encodeURIComponent(e.name)}&offset=${n}`,l=await i.fetchWithAuth(o,{method:"POST",body:s});if(!l.ok){let d=await l.json().catch(()=>({}));throw new Error(d.message||l.statusText)}if(r(Math.min(n+mt,e.size)),e.size===0)break}},async download(i,t){let{path:e}=await i.callWS({type:"auth/sign_path",path:`/api/vitola/export/${t}`,expires:60}),r=document.createElement("a");r.href=e,r.download="",document.body.appendChild(r),r.click(),r.remove()},async upload(i,t,e,r="photo.jpg"){let n=new FormData;n.append("file",t,r),n.append("kind",e);let s=await i.fetchWithAuth("/api/vitola/photos",{method:"POST",body:n});if(!s.ok){let o=await s.json().catch(()=>({}));throw new Error(o.message||(s.status===413?"The photo is too large":s.statusText))}return s.json()}},Y=class{constructor(t){this.data=t;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;t.humidors.forEach(e=>this.humidors.set(e.id,e)),t.stores.forEach(e=>this.stores.set(e.id,e)),t.cigars.forEach(e=>this.cigars.set(e.id,e)),t.purchases.forEach(e=>this.purchases.set(e.id,e)),t.places.forEach(e=>this.places.set(e.id,e)),t.reviews.forEach(e=>this.reviews.set(e.id,e)),t.photos.forEach(e=>this.photos.set(e.id,e)),t.holdings.forEach(e=>this.holdings.set(e.id,e))}get settings(){return this.data.settings}shownHumidors(){return qt(this.data.humidors.filter(t=>!t.archived),this.settings)}reviewsOf(t){return this.data.reviews.filter(e=>!t||e.cigar_id===t).sort((e,r)=>r.started_at.localeCompare(e.started_at))}averageScore(t){let e=t.filter(r=>r.score!=null);return e.length?e.reduce((r,n)=>r+(n.score??0),0)/e.length:null}get flavorGroups(){let t=Object.entries(this.data.flavor_wheel),e=this.settings.custom_flavors;return e.length?[...t,["mine",e]]:t}cigarOf(t){let e=this.purchases.get(t.purchase_id);return e?this.cigars.get(e.cigar_id):void 0}holdingsIn(t){return this.data.holdings.filter(e=>e.humidor_id===t)}holdingsOf(t){return this.data.holdings.filter(e=>this.cigarOf(e)?.id===t)}stock(t){return this.holdingsOf(t).reduce((e,r)=>e+r.quantity,0)}sessionsFor(t){return(this.data.sessions??[]).filter(e=>e.smoked_by==null||e.smoked_by===t)}defaultPlace(t){let e=this.data.places.filter(l=>l.is_home),r=l=>e.find(d=>d.id===l.place_id),n=this.reviewsOf(),s=n.find(l=>l.smoked_by===t&&r(l)),o=n.find(l=>r(l));return s&&r(s)||o&&r(o)||e.find(l=>l.setting==="indoor")||e[0]}};var k=i=>i?[i.brand,i.line,i.vitola_name].filter(Boolean).join(" "):"Unknown cigar";var Se=(i,t)=>{let e=10**t;return Math.round(i*e)/e};var J=()=>{let i=new Date,t=e=>String(e).padStart(2,"0");return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}`};function Kt(i){return i&&typeof i=="object"&&"message"in i?String(i.message):String(i)}function Yt(i,t){if(t==null)return"";let e=Number(i.score_scale),r=Se(t*e/100,e===100?0:1);return e===5?`${r} \u2605`:String(r)}var Jt=m`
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
  /* Aging goals (SPEC §4a): a number and a unit in one field, and the state badge. */
  .fields .goal {
    grid-column: span 2; /* room for "months" next to the number at phone width */
  }
  .goal-row {
    display: flex;
    gap: 6px;
  }
  .goal-row input {
    flex: 1 1 0;
    min-width: 0;
  }
  .goal-row select {
    flex: 1.4 1 0;
    min-width: 0;
  }
  .aging {
    display: inline-block;
    font-size: 11px;
    font-weight: 500;
    line-height: 16px;
    padding: 1px 7px;
    border-radius: 9px;
    white-space: nowrap;
    vertical-align: middle;
    border: 1px solid currentColor;
  }
  .aging.fresh {
    color: var(--info-color, #039be5);
  }
  .aging.resting {
    color: var(--warning-color, #ffa600);
  }
  .aging.ready {
    color: var(--text-primary-color, #fff);
    background: var(--success-color, #43a047);
    border-color: var(--success-color, #43a047);
  }
`;var Ce=24*3600,Ae=12*3600*1e3,ft=new Map;function Xt(i,t,e){let r=`/api/vitola/photos/${t}${e==="thumb"?"/thumb":""}`,n=ft.get(r);if(n&&Date.now()-n.at<Ae)return n.url;let s=i.callWS({type:"auth/sign_path",path:r,expires:Ce}).then(o=>o.path);return s.catch(()=>ft.delete(r)),ft.set(r,{at:Date.now(),url:s}),s}var Ee=/image\/avif/i,Ie=15*1024*1024;async function He(i){if(!Ee.test(i.type)&&i.size<=Ie)return i;try{return await Te(i)}catch{return i}}async function Te(i){let t=await createImageBitmap(i),e=Math.min(1,3e3/Math.max(t.width,t.height)),r=document.createElement("canvas");return r.width=Math.round(t.width*e),r.height=Math.round(t.height*e),r.getContext("2d").drawImage(t,0,0,r.width,r.height),new Promise((n,s)=>r.toBlob(o=>o?n(o):s(new Error("Could not read the photo")),"image/jpeg",.9))}var _t=class extends f{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Xt(this.hass,this.photoId,"thumb").then(e=>this._src=e).catch(()=>{}))}async open(){this._full=await Xt(this.hass,this.photoId,"full")}render(){return a`
      ${this._src?a`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:a`<div class="blank"></div>`}
      ${this._full?a`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:u}
    `}static{this.styles=m`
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
  `}};p("vitola-photo",_t);var vt=class extends f{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(e){this.photoIds=e,this.dispatchEvent(new CustomEvent("photos-changed",{detail:e}))}async picked(e){let r=e.target,n=[...r.files??[]];this.max&&(n=n.slice(0,Math.max(0,this.max-this.photoIds.length))),r.value="",this._error="";for(let s of n){this._busy++;try{let o=await I.upload(this.hass,await He(s),this.kind,s.name);this.emit([...this.photoIds,o.id])}catch(o){this._error=Kt(o)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?u:a`
      <div class="grid">
        ${this.photoIds.map(e=>a`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${e}></vitola-photo>
            ${this.editable?a`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(r=>r!==e))}>✕</button>`:u}
          </div>`)}
        ${this._busy?a`<div class="cell busy muted">Uploading…</div>`:u}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?a`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:u}
      </div>
      ${this._error?a`<div class="error-box">${this._error}</div>`:u}
    `}static{this.styles=[Jt,m`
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
    `]}};p("vitola-photos",vt);var X=new Set,W,M="",H,Zt,bt=i=>i?.code==="not_loaded"||i?.code==="unknown_command"?"Vitola is not set up. Add it under Settings \u2192 Devices & services.":i?.message??String(i);async function Qt(i){try{W=new Y(await I.data(i)),M=""}catch(t){M=bt(t)}X.forEach(t=>t(W,M))}function Z(i,t){return X.add(t),(W||M)&&t(W,M),H||(H=I.subscribe(i,()=>{window.clearTimeout(Zt),Zt=window.setTimeout(()=>Qt(i),200)}),H.catch(()=>H=void 0),Qt(i)),()=>{X.delete(t),!X.size&&H&&(H.then(e=>e()).catch(()=>{}),H=void 0,W=void 0,M="")}}var b=class extends f{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={show_photos:!0,...this.defaults(),...e}}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}updated(e){e.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=Z(this.hass,(e,r)=>{this._index=e,this._error=r,e&&this.indexChanged()}))}indexChanged(){}thumb(e){return this._config.show_photos===!1?u:e?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e}></vitola-photo>`:a`<span class="thumb blank"></span>`}render(){if(!this._config)return u;let e=this._error?a`<div class="muted">${this._error}</div>`:this._index?this.body(this._index):a`<div class="muted">Loading…</div>`;return a`<ha-card>
      <div class="title">${this._config.title||this.defaultTitle()}</div>
      ${e}
    </ha-card>`}static{this.styles=m`
    :host {
      display: block;
    }
    ha-card {
      padding: 12px 16px;
      height: 100%;
      box-sizing: border-box;
    }
    .title {
      font-size: 20px;
      line-height: 28px;
      margin-bottom: 4px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .line {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 2px;
      border-bottom: 1px solid var(--divider-color);
    }
    .line:last-child {
      border-bottom: none;
    }
    .tap {
      cursor: pointer;
    }
    .tap:hover {
      background: var(--secondary-background-color);
    }
    .grow {
      flex: 1;
      min-width: 0;
    }
    .name,
    .one {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .name {
      font-weight: 500;
    }
    .thumb {
      width: 40px;
      height: 40px;
      flex: none;
      pointer-events: none;
      border-radius: 6px;
      overflow: hidden;
    }
    .thumb.blank {
      background: var(--secondary-background-color);
    }
    .score {
      font-size: 18px;
      font-weight: 500;
      flex: none;
    }
    button {
      font: inherit;
      font-size: 14px;
      font-weight: 500;
      border-radius: 18px;
      padding: 6px 14px;
      min-height: 36px;
      cursor: pointer;
      border: 1px solid var(--divider-color);
      background: transparent;
      color: var(--primary-color);
      flex: none;
    }
    button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border-color: var(--primary-color);
    }
    .aging {
      display: inline-block;
      font-size: 11px;
      font-weight: 500;
      line-height: 16px;
      padding: 1px 7px;
      border-radius: 9px;
      white-space: nowrap;
      border: 1px solid currentColor;
    }
    .aging.fresh {
      color: var(--info-color, #039be5);
    }
    .aging.resting {
      color: var(--warning-color, #ffa600);
    }
    .aging.ready {
      color: var(--text-primary-color, #fff);
      background: var(--success-color, #43a047);
      border-color: var(--success-color, #43a047);
    }
  `}},y=class extends f{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}setConfig(e){this._config=e}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}updated(){this.hass&&!this._detach&&(this._detach=Z(this.hass,(e,r)=>{this._index=e,this._error=r}))}change(e){let r={...this._config,...e};for(let[n,s]of Object.entries(e))(s===void 0||s===""||Array.isArray(s)&&!s.length)&&delete r[n];this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))}humidors(){return this._index?.shownHumidors()??[]}text(e,r,n){return a`<label class="field">
      ${r}
      <input
        .value=${this._config[e]??""}
        placeholder=${n}
        @input=${s=>this.change({[e]:s.target.value||void 0})}
      />
    </label>`}check(e,r,n=!0){let s=this._config[e];return a`<label class="check">
      <input
        type="checkbox"
        .checked=${s??n}
        @change=${o=>this.change({[e]:o.target.checked})}
      />
      ${r}
    </label>`}select(e,r,n,s){let o=this._config[e]??s,l=o==null||n.some(([d])=>d===o)?n:[...n,[o,String(o)]];return a`<label class="field">
      ${r}
      <select @change=${d=>this.change({[e]:l[d.target.selectedIndex][0]})}>
        ${l.map(([d,c])=>a`<option ?selected=${d===o}>${c}</option>`)}
      </select>
    </label>`}ticks(e,r,n){let s=this._config[e]??[];return a`<div class="field">
      ${r}
      <div class="ticks">
        ${n.map(([o,l])=>a`<label class="check">
            <input
              type="checkbox"
              .checked=${s.includes(o)}
              @change=${d=>this.change({[e]:d.target.checked?[...s,o]:s.filter(c=>c!==o)})}
            />
            ${l}
          </label>`)}
      </div>
    </div>`}render(){return this._config?this._error?a`<p>${this._error}</p>`:this.fields(this._index):u}static{this.styles=m`
    :host {
      display: block;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 12px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    select,
    input:not([type]) {
      font: inherit;
      font-size: 16px;
      color: var(--primary-text-color);
      background: var(--input-fill-color, var(--secondary-background-color));
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 9px 10px;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    .check input {
      width: 18px;
      height: 18px;
      margin: 0;
    }
    .ticks {
      display: flex;
      flex-wrap: wrap;
      gap: 0 16px;
      padding-top: 4px;
    }
  `}};function j(i,t,e,r=!0){let n=window;n.customCards=n.customCards||[],n.customCards.some(s=>s.type===i)||n.customCards.push({type:i,name:t,description:e,preview:r,documentationURL:"https://github.com/viktr68/ha-vitola"})}var Re="/vitola";function Pe(i){switch(i.view){case"humidors":return"";case"cigar":return`/cigar/${i.id}`;case"purchase":return i.wishlistId?`/purchase/wishlist/${i.wishlistId}`:i.cigarId?`/purchase/cigar/${i.cigarId}`:i.humidorId?`/purchase/humidor/${i.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${i.id}/edit`;case"humidor-form":return i.id?`/humidor/${i.id}`:"/humidor/new";case"climate":return`/humidor/${i.id}/climate`;case"cigar-form":return`/cigar/${i.id}/edit`;case"journal":return"/journal";case"stats":return"/stats";case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return i.id?`/place/${i.id}`:"/place/new";case"review":return`/review/${i.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${i.id}`;case"print":return"/print";case"share":return i.reviewId?`/review/${i.reviewId}/share`:`/cigar/${i.cigarId}/share`;case"count":return`/count/${i.id}`;case"count-history":return`/counts/${i.humidorId}`;case"gathering":return`/gathering/${i.id}`;case"gathering-form":return`/gathering/${i.id}/edit`;case"review-form":return i.id?`/review/${i.id}/edit`:i.gatheringId?`/review/new/gathering/${i.gatheringId}`:i.holdingId?`/review/new/holding/${i.holdingId}`:i.purchaseId?`/review/new/purchase/${i.purchaseId}${i.humidorId?`/${i.humidorId}`:""}`:i.cigarId?`/review/new/cigar/${i.cigarId}`:"/review/new";case"humidor":return`/humidors/${i.id}${i.shelf!=null?`/shelf/${encodeURIComponent(i.shelf)}`:""}`;case"box":return`/box/${i.id}${i.smoke?"/smoke":""}`;case"labels":return i.humidorId?`/labels/humidor/${i.humidorId}`:"/labels"}}function v(i,t,e=!1){let r=Re+Pe(t);e?history.replaceState(history.state,"",r):history.pushState({vitola:!0},"",r),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:e}}))}var te=10,yt=class extends b{static getConfigElement(){return document.createElement("vitola-last-review-card-editor")}static getStubConfig(){return{}}defaults(){return{count:1}}defaultTitle(){return this.count>1?"Last reviews":"Last review"}get count(){return Math.max(1,Math.min(te,Math.round(Number(this._config.count))||1))}getCardSize(){return 1+this.count}reviews(t){let e=this.hass.user?.id;return t.reviewsOf().filter(r=>!this._config.only_mine||(r.smoked_by??r.created_by)===e).slice(0,this.count)}body(t){let e=this.reviews(t);return e.length?e.map(r=>this.row(t,r)):a`<div class="muted">${this._config.only_mine?"You have no reviews yet.":"No reviews yet."}</div>`}row(t,e){let r=t.cigars.get(e.cigar_id),n=()=>v(this,{view:"review",id:e.id}),s=this.hass.locale?.language||this.hass.language,o=new Date(e.started_at).toLocaleDateString(s,{year:"numeric",month:"short",day:"numeric"}),l=e.place_id?t.places.get(e.place_id)?.name:void 0,d=e.summary.trim().split(`
`)[0];return a`<div
      class="line tap"
      role="button"
      tabindex="0"
      @click=${n}
      @keydown=${c=>c.key==="Enter"&&n()}
    >
      ${this.thumb(e.photo_ids[0]??P(r))}
      <div class="grow">
        <div class="name">${k(r)}</div>
        <div class="muted one">${[o,l].filter(Boolean).join(" \xB7 ")}</div>
        ${d?a`<div class="one">${d}</div>`:u}
      </div>
      ${e.score!=null?a`<span class="score">${Yt(t.settings,e.score)}</span>`:u}
    </div>`}};p("vitola-last-review-card",yt);var xt=class extends y{fields(){return a`
      ${this.text("title","Title (optional)","Last review")}
      ${this.select("count","How many",[1,2,3,5,te].map(t=>[t,t===1?"The last one":`The last ${t}`]),1)}
      ${this.check("only_mine","Only my reviews (the signed-in user's)",!1)}
      ${this.check("show_photos","Show cigar pictures")}
    `}};p("vitola-last-review-card-editor",xt);var Me=14,Oe=864e5,Q=i=>new Date(i+"T00:00:00"),ee=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,Le=(i,t)=>Math.round((t.getTime()-i.getTime())/Oe),Ne=()=>Q(ee(new Date));function ze(i,t,e){if(e==="days"||e==="weeks"){let l=new Date(i);return l.setDate(l.getDate()+t*(e==="weeks"?7:1)),l}let r=i.getMonth()+t,n=i.getFullYear()+Math.floor(r/12),s=r%12,o=new Date(n,s+1,0).getDate();return new Date(n,s,Math.min(i.getDate(),o))}var tt=i=>i.into_humidor_on||i.received_on||i.ordered_on||i.created_at.slice(0,10);function De(i){return i.aging_goal?ee(ze(Q(tt(i)),i.aging_goal,i.aging_goal_unit||"months")):null}function et(i){let t=De(i);if(!t)return null;let e=Ne();return e>=Q(t)?"ready":Le(Q(tt(i)),e)<Me?"fresh":"resting"}var Ue={fresh:"Fresh",resting:"Resting",ready:"Ready"};function ie(i){return i?a`<span class="aging ${i}">${Ue[i]}</span>`:u}function re(i){for(let t of["ready","resting","fresh"])if(i.includes(t))return t;return null}var Be=5,We=[["mild","Mild"],["mild_medium","Mild\u2013medium"],["medium","Medium"],["medium_full","Medium\u2013full"],["full","Full"]];function je(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0}var wt=class extends b{constructor(){super(...arguments);this._askError="";this._step=0;this._ask=0}static{this.properties={_result:{state:!0},_askError:{state:!0},_step:{state:!0}}}static getConfigElement(){return document.createElement("vitola-pick-card-editor")}static getStubConfig(){return{}}defaults(){return{}}defaultTitle(){return"Tonight's pick"}getCardSize(){return 4}setConfig(e){super.setConfig(e),this._step=this.savedStep(),this._index&&this.ask()}indexChanged(){this.ask()}filters(){let e=this._config;return{minutes:e.minutes??null,strength:e.strength??[],humidors:(e.humidors??[]).filter(r=>this._index?.humidors.has(r)),ready_only:!!e.ready_only,preference:e.preference??null,include_last:!!e.include_last}}async ask(){let e=++this._ask;try{let r=await this.hass.callWS({type:"vitola/suggest",...this.filters(),limit:50});if(e!==this._ask)return;this._result=r,this._askError=""}catch(r){e===this._ask&&(this._askError=bt(r))}}get key(){let{type:e,title:r,show_photos:n,...s}=this._config;return`vitola-pick-card:${JSON.stringify(s)}`}savedStep(){try{let e=JSON.parse(localStorage.getItem(this.key)||"null");return e?.day===J()&&Number(e.step)||0}catch{return 0}}another(){this._step+=1;try{localStorage.setItem(this.key,JSON.stringify({day:J(),step:this._step}))}catch{}}body(e){if(this._askError)return a`<div class="muted">${this._askError}</div>`;let r=this._result;if(!r)return a`<div class="muted">Looking…</div>`;let n=r.suggestions;if(!n.length)return a`<div class="muted">${r.in_stock?r.message||"Nothing fits these filters.":"Nothing in stock to pick from."}</div>`;let s=je(`${J()}|${this.key}`)%Math.min(Be,n.length),o=n[(s+this._step)%n.length],l=e.cigars.get(o.cigar_id),d=[o.humidor,o.shelf,o.compartment].filter(Boolean).join(" \xB7 "),c=()=>v(this,{view:"cigar",id:o.cigar_id});return a`<div
        class="line tap pick"
        role="button"
        tabindex="0"
        @click=${c}
        @keydown=${h=>h.key==="Enter"&&c()}
      >
        ${this.thumb(o.photo_id)}
        <div class="grow">
          <div class="name">${l?k(l):o.cigar}</div>
          <div class="muted one">${d}</div>
          ${o.aging_state?a`<div>${ie(o.aging_state)}</div>`:u}
        </div>
      </div>
      <div class="why">${o.reason}</div>
      <div class="buttons">
        ${n.length>1?a`<button @click=${()=>this.another()}>Another</button>`:u}
        <button class="primary" @click=${()=>v(this,{view:"review-form",holdingId:o.holding_id})}>
          Smoke this
        </button>
      </div>`}static{this.styles=[b.styles,m`
      .pick {
        border-bottom: none;
        align-items: flex-start;
      }
      .pick .thumb {
        width: 56px;
        height: 56px;
      }
      .pick .name {
        font-size: 16px;
        white-space: normal;
      }
      .aging {
        margin-top: 4px;
      }
      .why {
        margin: 2px 2px 10px;
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
    `]}};p("vitola-pick-card",wt);var $t=class extends y{fields(){let t=this.humidors();return a`
      ${this.text("title","Title (optional)","Tonight's pick")}
      ${t.length>1?this.ticks("humidors","Humidors (none ticked: all)",t.map(e=>[e.id,e.name])):u}
      ${this.select("minutes","Time you have",[[void 0,"Any length"],[45,"Under 45 min"],[75,"About an hour"]])}
      ${this.ticks("strength","Strength (none ticked: any)",We)}
      ${this.select("preference","In the mood for",[[void 0,"Anything"],["liked","Something I like"],["new","Something new"]])}
      ${this.check("ready_only","Only ready to smoke (sticks without a rest goal count as ready)",!1)}
      ${this.check("include_last","Include last sticks (a cigar you have only one of)",!1)}
      ${this.check("show_photos","Show cigar picture")}
    `}};p("vitola-pick-card-editor",$t);var Fe=["ready",null,"resting","fresh"],Ge=864e5,kt=class extends b{static getConfigElement(){return document.createElement("vitola-smoke-card-editor")}static getStubConfig(){return{}}defaults(){return{rows:5,sort:"recent"}}defaultTitle(){return"Smoke one"}get rowCount(){return Math.max(1,Math.min(20,Math.round(Number(this._config.rows))||5))}getCardSize(){return 1+this.rowCount}rows(t){let e=this._config.humidor,r=new Date(Date.now()-90*Ge).toISOString(),n=c=>{let h=t.purchases.get(c.purchase_id),g=[t.humidors.get(c.humidor_id)?.name,c.shelf,c.compartment,c.id].join("\0");return[Fe.indexOf(h?et(h):null),h?tt(h):"",g]},s=(c,h)=>{let[g,_]=[n(c),n(h)];return g[0]-_[0]||g[1].localeCompare(_[1])||g[2].localeCompare(_[2])},o=new Map;for(let c of t.data.holdings){if(c.quantity<=0||(e?c.humidor_id!==e:t.humidors.get(c.humidor_id)?.archived))continue;let h=t.cigarOf(c);if(!h)continue;let g=o.get(h.id);g?(g.count+=c.quantity,s(c,g.holding)<0&&(g.holding=c)):o.set(h.id,{cigarId:h.id,name:k(h),count:c.quantity,holding:c,recent:0,last:""})}for(let c of t.data.reviews){let h=o.get(c.cigar_id);h&&(c.started_at>=r&&(h.recent+=1),c.started_at>h.last&&(h.last=c.started_at))}let l=(c,h)=>c.name.localeCompare(h.name)||c.cigarId.localeCompare(h.cigarId),d=this._config.sort==="name"?l:(c,h)=>h.recent-c.recent||h.last.localeCompare(c.last)||l(c,h);return[...o.values()].sort(d).slice(0,this.rowCount)}body(t){if(this._config.humidor&&!t.humidors.has(this._config.humidor))return a`<div class="muted">That humidor is no longer in Vitola.</div>`;let e=this.rows(t);if(!e.length)return a`<div class="muted">Nothing in stock.</div>`;let r=!this._config.humidor&&t.data.humidors.filter(n=>!n.archived).length>1;return e.map(n=>{let s=()=>v(this,{view:"cigar",id:n.cigarId}),o=n.holding,l=[r?t.humidors.get(o.humidor_id)?.name:"",o.shelf,o.compartment].filter(Boolean).join(" \xB7 ");return a`<div class="line">
        ${this.thumb(P(t.cigars.get(n.cigarId)))}
        <div
          class="grow tap"
          role="button"
          tabindex="0"
          @click=${s}
          @keydown=${d=>d.key==="Enter"&&s()}
        >
          <div class="name">${n.name}</div>
          <div class="muted one">${n.count} ${n.count===1?"stick":"sticks"}${l?` \xB7 ${l}`:""}</div>
        </div>
        <button @click=${()=>v(this,{view:"review-form",holdingId:o.id})}>Smoke</button>
      </div>`})}static{this.styles=[b.styles,m`
      .tap {
        border-radius: 6px;
        padding: 2px;
      }
    `]}};p("vitola-smoke-card",kt);var St=class extends y{fields(){let t=this.humidors();return a`
      ${this.text("title","Title (optional)","Smoke one")}
      ${this.select("humidor","Humidor",[[void 0,"All humidors"],...t.map(e=>[e.id,e.name])])}
      ${this.select("rows","Rows",[3,5,8,10].map(e=>[e,String(e)]),5)}
      ${this.select("sort","Order",[["recent","Smoked most lately first"],["name","By name"]],"recent")}
      ${this.check("show_photos","Show cigar pictures")}
    `}};p("vitola-smoke-card-editor",St);var ne=(i,t)=>t&&i?.compartments?.[t]||[];var se=i=>[...i.values()].sort((t,e)=>t.name.localeCompare(e.name));function oe(i,t){let e=new Map;for(let r of[...t.shelves,""]){let n=new Map([["",new Map]]);for(let s of ne(t,r))n.set(s,new Map);e.set(r,n)}for(let r of i.holdingsIn(t.id)){let n=i.cigarOf(r);if(!n)continue;let s=e.get(r.shelf??"")??e.get(""),o=s.get(r.compartment??"")??s.get(""),l=o.get(n.id)??{cigarId:n.id,name:k(n),count:0,aging:null};l.count+=r.quantity;let d=i.purchases.get(r.purchase_id);l.aging=re([l.aging,d?et(d):null]),o.set(n.id,l)}return[...e.entries()].filter(([r,n])=>r!==""||n.get("").size).map(([r,n])=>({name:r,loose:se(n.get("")),compartments:[...n.entries()].filter(([s])=>s!=="").map(([s,o])=>({name:s,lines:se(o)}))}))}var ae=(i,t)=>i.holdingsIn(t.id).reduce((e,r)=>e+r.quantity,0);function le(i,t){if(!t.humidity_entity)return null;let e=parseFloat(i[t.humidity_entity]?.state??"");return{value:e,out:!isNaN(e)&&(e<t.target_humidity_min||e>t.target_humidity_max)}}function de(i,t){if(!t.temperature_entity)return null;let e=i[t.temperature_entity];return{value:parseFloat(e?.state??""),unit:e?.attributes.unit_of_measurement??""}}function ce(i,t){let e=i.data.humidors.filter(r=>!r.archived);return t.humidor?i.humidors.get(t.humidor):e.length===1?e[0]:void 0}var Ct=class extends f{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}static getConfigElement(){return document.createElement("vitola-humidor-card-editor")}static async getStubConfig(e){try{let n=(await I.data(e)).humidors.find(s=>!s.archived);return n?{humidor:n.id}:{}}catch{return{}}}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={show_shelves:!0,show_climate:!0,show_photos:!0,...e}}getCardSize(){let e=this._index&&ce(this._index,this._config);return!e||this._config.show_shelves===!1?2:2+Math.ceil(new Set(this._index.holdingsIn(e.id).map(r=>r.purchase_id)).size/2)+e.shelves.length}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}updated(e){e.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=Z(this.hass,(e,r)=>{this._index=e,this._error=r}))}open(e){v(this,{view:"cigar",id:e})}render(){if(!this._config)return u;if(this._error)return a`<ha-card><div class="pad muted">${this._error}</div></ha-card>`;if(!this._index)return a`<ha-card><div class="pad muted">Loading…</div></ha-card>`;let e=ce(this._index,this._config);if(!e)return a`<ha-card><div class="pad muted">
        ${this._config.humidor?"That humidor is no longer in Vitola.":"Pick a humidor in the card's settings."}
      </div></ha-card>`;let r=ae(this._index,e),n=this._config.show_climate!==!1?le(this.hass.states,e):null,s=this._config.show_climate!==!1?de(this.hass.states,e):null;return a`<ha-card>
      <div class="head">
        <div class="title">${this._config.title||e.name}</div>
        <button class="open" @click=${()=>v(this,{view:"humidors"})} title="Open Vitola">Vitola</button>
      </div>
      <div class="stats">
        ${n?a`<div class="stat">
              <span class="value ${n.out?"bad":""}">${isNaN(n.value)?"\u2014":`${Math.round(n.value)}%`}</span>
              <span class="muted">humidity</span>
            </div>`:u}
        ${s?a`<div class="stat">
              <span class="value">${isNaN(s.value)?"\u2014":`${Math.round(s.value*10)/10}${s.unit}`}</span>
              <span class="muted">temperature</span>
            </div>`:u}
        <div class="stat">
          <span class="value">${r}${e.capacity?a`<small> / ${e.capacity}</small>`:u}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${this._config.show_shelves===!1?u:this.renderShelves(e)}
    </ha-card>`}renderShelves(e){let r=oe(this._index,e);return r.some(n=>n.loose.length||n.compartments.some(s=>s.lines.length))?a`<div class="shelves">
      ${r.map(n=>a`
          ${e.shelves.length?a`<div class="shelf">${n.name||"No shelf"}</div>`:u}
          ${n.loose.length||!n.compartments.length?this.renderLines(n.loose):u}
          ${n.compartments.map(s=>a`<div class="compartment">
              <div class="sub">${s.name}</div>
              ${this.renderLines(s.lines)}
            </div>`)}
        `)}
    </div>`:a`<div class="pad muted">Empty</div>`}renderLines(e){if(!e.length)return a`<div class="muted empty">Empty</div>`;let r=this._config.show_photos!==!1,n=o=>r?P(this._index.cigars.get(o.cigarId)):void 0,s=e.some(n);return e.map(o=>a`<div
        class="line"
        role="button"
        tabindex="0"
        @click=${()=>this.open(o.cigarId)}
        @keydown=${l=>l.key==="Enter"&&this.open(o.cigarId)}
      >
        ${s?n(o)?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${n(o)}></vitola-photo>`:a`<span class="thumb"></span>`:u}
        <span class="name">${o.name}</span><span class="count">${o.count}</span>
      </div>`)}static{this.styles=m`
    :host {
      display: block;
    }
    ha-card {
      padding: 12px 16px 8px;
      height: 100%;
      box-sizing: border-box;
    }
    .pad {
      padding: 4px 0 8px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .title {
      flex: 1;
      font-size: 20px;
      line-height: 28px;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .open {
      font: inherit;
      font-size: 13px;
      border: none;
      background: none;
      color: var(--primary-color);
      cursor: pointer;
      padding: 4px;
    }
    .stats {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      margin: 6px 0 4px;
    }
    .stat {
      display: flex;
      flex-direction: column;
    }
    .value {
      font-size: 24px;
    }
    .value small {
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .bad {
      color: var(--error-color, #db4437);
      font-weight: 500;
    }
    .shelf {
      margin: 10px 0 2px;
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--secondary-text-color);
    }
    .compartment {
      margin-left: 10px;
      padding-left: 8px;
      border-left: 2px solid var(--divider-color);
    }
    .sub {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    .line {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 2px;
      border-bottom: 1px solid var(--divider-color);
      cursor: pointer;
    }
    .line:last-child {
      border-bottom: none;
    }
    .line:hover {
      background: var(--secondary-background-color);
    }
    .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .count {
      font-weight: 500;
    }
    .thumb {
      width: 28px;
      height: 28px;
      flex: none;
      pointer-events: none;
    }
    .empty {
      padding: 2px;
      font-size: 13px;
    }
  `}};p("vitola-humidor-card",Ct);var At=class extends y{fields(){let t=this.humidors();return a`
      ${this.select("humidor","Humidor",[[void 0,t.length===1?"The only humidor":"Pick a humidor"],...t.map(e=>[e.id,e.name])])}
      ${this.text("title","Title (optional)","The humidor's name")}
      ${this.check("show_climate","Show humidity and temperature")}
      ${this.check("show_shelves","Show shelves and cigars")}
      ${this.check("show_photos","Show cigar pictures")}
    `}};p("vitola-humidor-card-editor",At);j("vitola-humidor-card","Vitola humidor","What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",!1);j("vitola-last-review-card","Vitola last review","The newest review (or the last few): cigar, score, date, place and the first line of the summary.");j("vitola-pick-card","Vitola tonight's pick","One cigar from your stock for tonight, with where it is and why; the same all day, with Another and Smoke this.");j("vitola-smoke-card","Vitola smoke one","A short list of what's in stock, each with a Smoke button that opens Log a smoke for that stick.");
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
*/
