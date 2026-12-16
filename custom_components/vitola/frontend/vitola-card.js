function k(i,t){customElements.get(i)||customElements.define(i,t)}var z=globalThis,W=z.ShadowRoot&&(z.ShadyCSS===void 0||z.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,V=Symbol(),ut=new WeakMap,P=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==V)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(W&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=ut.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&ut.set(e,t))}return t}toString(){return this.cssText}},pt=i=>new P(typeof i=="string"?i:i+"",void 0,V),f=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((r,n,s)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[s+1],i[0]);return new P(e,i,V)},gt=(i,t)=>{if(W)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),n=z.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=e.cssText,i.appendChild(r)}},K=W?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return pt(e)})(i):i;var{is:qt,defineProperty:Vt,getOwnPropertyDescriptor:Kt,getOwnPropertyNames:Gt,getOwnPropertySymbols:Jt,getPrototypeOf:Yt}=Object,D=globalThis,mt=D.trustedTypes,Xt=mt?mt.emptyScript:"",Zt=D.reactiveElementPolyfillSupport,I=(i,t)=>i,G={toAttribute(i,t){switch(t){case Boolean:i=i?Xt:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},vt=(i,t)=>!qt(i,t),ft={attribute:!0,type:String,converter:G,reflect:!1,useDefault:!1,hasChanged:vt};Symbol.metadata??=Symbol("metadata"),D.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ft){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),n=this.getPropertyDescriptor(t,r,e);n!==void 0&&Vt(this.prototype,t,n)}}static getPropertyDescriptor(t,e,r){let{get:n,set:s}=Kt(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:n,set(o){let a=n?.call(this);s?.call(this,o),this.requestUpdate(t,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ft}static _$Ei(){if(this.hasOwnProperty(I("elementProperties")))return;let t=Yt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(I("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(I("properties"))){let e=this.properties,r=[...Gt(e),...Jt(e)];for(let n of r)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,n]of e)this.elementProperties.set(r,n)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let n=this._$Eu(e,r);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let n of r)e.unshift(K(n))}else t!==void 0&&e.push(K(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return gt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,r);if(n!==void 0&&r.reflect===!0){let s=(r.converter?.toAttribute!==void 0?r.converter:G).toAttribute(e,r.type);this._$Em=t,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(t,e){let r=this.constructor,n=r._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let s=r.getPropertyOptions(n),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:G;this._$Em=n;let a=o.fromAttribute(e,s.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(t,e,r,n=!1,s){if(t!==void 0){let o=this.constructor;if(n===!1&&(s=this[t]),r??=o.getPropertyOptions(t),!((r.hasChanged??vt)(s,e)||r.useDefault&&r.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:n,wrapped:s},o){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),s!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[n,s]of r){let{wrapped:o}=s,a=this[n];o!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,s,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[I("elementProperties")]=new Map,v[I("finalized")]=new Map,Zt?.({ReactiveElement:v}),(D.reactiveElementVersions??=[]).push("2.1.2");var et=globalThis,_t=i=>i,j=et.trustedTypes,bt=j?j.createPolicy("lit-html",{createHTML:i=>i}):void 0,kt="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,At="?"+b,Qt=`<${At}>`,w=document,T=()=>w.createComment(""),M=i=>i===null||typeof i!="object"&&typeof i!="function",it=Array.isArray,te=i=>it(i)||typeof i?.[Symbol.iterator]=="function",J=`[ 	
\f\r]`,R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,yt=/-->/g,xt=/>/g,y=RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),wt=/'/g,$t=/"/g,Et=/^(?:script|style|textarea|title)$/i,rt=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),c=rt(1),ve=rt(2),_e=rt(3),$=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),St=new WeakMap,x=w.createTreeWalker(w,129);function Ct(i,t){if(!it(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return bt!==void 0?bt.createHTML(t):t}var ee=(i,t)=>{let e=i.length-1,r=[],n,s=t===2?"<svg>":t===3?"<math>":"",o=R;for(let a=0;a<e;a++){let l=i[a],u,p,h=-1,m=0;for(;m<l.length&&(o.lastIndex=m,p=o.exec(l),p!==null);)m=o.lastIndex,o===R?p[1]==="!--"?o=yt:p[1]!==void 0?o=xt:p[2]!==void 0?(Et.test(p[2])&&(n=RegExp("</"+p[2],"g")),o=y):p[3]!==void 0&&(o=y):o===y?p[0]===">"?(o=n??R,h=-1):p[1]===void 0?h=-2:(h=o.lastIndex-p[2].length,u=p[1],o=p[3]===void 0?y:p[3]==='"'?$t:wt):o===$t||o===wt?o=y:o===yt||o===xt?o=R:(o=y,n=void 0);let _=o===y&&i[a+1].startsWith("/>")?" ":"";s+=o===R?l+Qt:h>=0?(r.push(u),l.slice(0,h)+kt+l.slice(h)+b+_):l+b+(h===-2?a:_)}return[Ct(i,s+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},L=class i{constructor({strings:t,_$litType$:e},r){let n;this.parts=[];let s=0,o=0,a=t.length-1,l=this.parts,[u,p]=ee(t,e);if(this.el=i.createElement(u,r),x.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(n=x.nextNode())!==null&&l.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(let h of n.getAttributeNames())if(h.endsWith(kt)){let m=p[o++],_=n.getAttribute(h).split(b),U=/([.?@])?(.*)/.exec(m);l.push({type:1,index:s,name:U[2],strings:_,ctor:U[1]==="."?X:U[1]==="?"?Z:U[1]==="@"?Q:E}),n.removeAttribute(h)}else h.startsWith(b)&&(l.push({type:6,index:s}),n.removeAttribute(h));if(Et.test(n.tagName)){let h=n.textContent.split(b),m=h.length-1;if(m>0){n.textContent=j?j.emptyScript:"";for(let _=0;_<m;_++)n.append(h[_],T()),x.nextNode(),l.push({type:2,index:++s});n.append(h[m],T())}}}else if(n.nodeType===8)if(n.data===At)l.push({type:2,index:s});else{let h=-1;for(;(h=n.data.indexOf(b,h+1))!==-1;)l.push({type:7,index:s}),h+=b.length-1}s++}}static createElement(t,e){let r=w.createElement("template");return r.innerHTML=t,r}};function A(i,t,e=i,r){if(t===$)return t;let n=r!==void 0?e._$Co?.[r]:e._$Cl,s=M(t)?void 0:t._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(i),n._$AT(i,e,r)),r!==void 0?(e._$Co??=[])[r]=n:e._$Cl=n),n!==void 0&&(t=A(i,n._$AS(i,t.values),n,r)),t}var Y=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,n=(t?.creationScope??w).importNode(e,!0);x.currentNode=n;let s=x.nextNode(),o=0,a=0,l=r[0];for(;l!==void 0;){if(o===l.index){let u;l.type===2?u=new O(s,s.nextSibling,this,t):l.type===1?u=new l.ctor(s,l.name,l.strings,this,t):l.type===6&&(u=new tt(s,this,t)),this._$AV.push(u),l=r[++a]}o!==l?.index&&(s=x.nextNode(),o++)}return x.currentNode=w,n}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},O=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,n){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=A(this,t,e),M(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==$&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):te(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(w.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,n=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=L.createElement(Ct(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===n)this._$AH.p(e);else{let s=new Y(n,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(t){let e=St.get(t.strings);return e===void 0&&St.set(t.strings,e=new L(t)),e}k(t){it(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,n=0;for(let s of t)n===e.length?e.push(r=new i(this.O(T()),this.O(T()),this,this.options)):r=e[n],r._$AI(s),n++;n<e.length&&(this._$AR(r&&r._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=_t(t).nextSibling;_t(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},E=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,n,s){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=d}_$AI(t,e=this,r,n){let s=this.strings,o=!1;if(s===void 0)t=A(this,t,e,0),o=!M(t)||t!==this._$AH&&t!==$,o&&(this._$AH=t);else{let a=t,l,u;for(t=s[0],l=0;l<s.length-1;l++)u=A(this,a[r+l],e,l),u===$&&(u=this._$AH[l]),o||=!M(u)||u!==this._$AH[l],u===d?t=d:t!==d&&(t+=(u??"")+s[l+1]),this._$AH[l]=u}o&&!n&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},X=class extends E{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},Z=class extends E{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},Q=class extends E{constructor(t,e,r,n,s){super(t,e,r,n,s),this.type=5}_$AI(t,e=this){if((t=A(this,t,e,0)??d)===$)return;let r=this._$AH,n=t===d&&r!==d||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,s=t!==d&&(r===d||n);n&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},tt=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){A(this,t)}};var ie=et.litHtmlPolyfillSupport;ie?.(L,O),(et.litHtmlVersions??=[]).push("3.3.3");var Ht=(i,t,e)=>{let r=e?.renderBefore??t,n=r._$litPart$;if(n===void 0){let s=e?.renderBefore??null;r._$litPart$=n=new O(t.insertBefore(T(),s),s,void 0,e??{})}return n._$AI(i),n};var nt=globalThis,g=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ht(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return $}};g._$litElement$=!0,g.finalized=!0,nt.litElementHydrateSupport?.({LitElement:g});var re=nt.litElementPolyfillSupport;re?.({LitElement:g});(nt.litElementVersions??=[]).push("4.2.2");function Pt(i){return i?.band_photo_id??i?.photo_ids?.[0]}var st=8*1024*1024,C={data:i=>i.callWS({type:"vitola/data"}),subscribe:(i,t)=>i.connection.subscribeMessage(t,{type:"vitola/subscribe"}),create:(i,t,e)=>i.callWS({type:"vitola/create",record_type:t,values:e}),update:(i,t,e,r)=>i.callWS({type:"vitola/update",record_type:t,record_id:e,values:r}),remove:(i,t,e)=>i.callWS({type:"vitola/delete",record_type:t,record_id:e}),addPurchase:(i,t,e,r)=>i.callWS({type:"vitola/add_purchase",purchase:t,placements:e,...r?{new_cigar:r}:{}}),addOrder:(i,t)=>i.callWS({type:"vitola/add_order",lines:t}),move:(i,t,e,r,n,s)=>i.callWS({type:"vitola/move",holding_id:t,humidor_id:e,shelf:r,compartment:n,quantity:s}),takeOut:(i,t,e,r,n)=>i.callWS({type:"vitola/remove",holding_id:t,quantity:e,reason:r,...n?{to:n}:{}}),adjust:(i,t,e)=>i.callWS({type:"vitola/adjust",holding_id:t,quantity:e}),logReview:(i,t,e={})=>i.callWS({type:"vitola/log_review",review:t,...e}),conditions:(i,t)=>i.callWS({type:"vitola/conditions",...t}),smokeStart:(i,t)=>i.callWS({type:"vitola/smoke/start",...t}),smokeUpdate:(i,t,e)=>i.callWS({type:"vitola/smoke/update",session_id:t,values:e}),smokeMark:(i,t,e)=>i.callWS({type:"vitola/smoke/mark",session_id:t,third:e}),smokeFinish:(i,t,e)=>i.callWS({type:"vitola/smoke/finish",session_id:t,...e!=null?{duration_min:e}:{}}),smokeCancel:(i,t)=>i.callWS({type:"vitola/smoke/cancel",session_id:t}),settings:(i,t)=>i.callWS({type:"vitola/settings",values:t}),readLink:(i,t)=>i.callWS({type:"vitola/read_link",url:t}),linkImage:(i,t)=>i.callWS({type:"vitola/link_image",url:t}),importStart:i=>i.callWS({type:"vitola/import/start"}),importPreview:(i,t)=>i.callWS({type:"vitola/import/preview",session:t}),importCommit:(i,t,e)=>i.callWS({type:"vitola/import/commit",session:t,...e}),importCancel:(i,t)=>i.callWS({type:"vitola/import/cancel",session:t}),importUndo:(i,t)=>i.callWS({type:"vitola/import/undo",import_id:t}),async importFile(i,t,e,r){for(let n=0;n<e.size||n===0;n+=st){let s=e.slice(n,n+st),o=`/api/vitola/import/${t}?name=${encodeURIComponent(e.name)}&offset=${n}`,a=await i.fetchWithAuth(o,{method:"POST",body:s});if(!a.ok){let l=await a.json().catch(()=>({}));throw new Error(l.message||a.statusText)}if(r(Math.min(n+st,e.size)),e.size===0)break}},async download(i,t){let{path:e}=await i.callWS({type:"auth/sign_path",path:`/api/vitola/export/${t}`,expires:60}),r=document.createElement("a");r.href=e,r.download="",document.body.appendChild(r),r.click(),r.remove()},async upload(i,t,e,r="photo.jpg"){let n=new FormData;n.append("file",t,r),n.append("kind",e);let s=await i.fetchWithAuth("/api/vitola/photos",{method:"POST",body:n});if(!s.ok){let o=await s.json().catch(()=>({}));throw new Error(o.message||(s.status===413?"The photo is too large":s.statusText))}return s.json()}},B=class{constructor(t){this.data=t;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;t.humidors.forEach(e=>this.humidors.set(e.id,e)),t.stores.forEach(e=>this.stores.set(e.id,e)),t.cigars.forEach(e=>this.cigars.set(e.id,e)),t.purchases.forEach(e=>this.purchases.set(e.id,e)),t.places.forEach(e=>this.places.set(e.id,e)),t.reviews.forEach(e=>this.reviews.set(e.id,e)),t.photos.forEach(e=>this.photos.set(e.id,e)),t.holdings.forEach(e=>this.holdings.set(e.id,e))}get settings(){return this.data.settings}reviewsOf(t){return this.data.reviews.filter(e=>!t||e.cigar_id===t).sort((e,r)=>r.started_at.localeCompare(e.started_at))}averageScore(t){let e=t.filter(r=>r.score!=null);return e.length?e.reduce((r,n)=>r+(n.score??0),0)/e.length:null}get flavorGroups(){let t=Object.entries(this.data.flavor_wheel),e=this.settings.custom_flavors;return e.length?[...t,["mine",e]]:t}cigarOf(t){let e=this.purchases.get(t.purchase_id);return e?this.cigars.get(e.cigar_id):void 0}holdingsIn(t){return this.data.holdings.filter(e=>e.humidor_id===t)}holdingsOf(t){return this.data.holdings.filter(e=>this.cigarOf(e)?.id===t)}stock(t){return this.holdingsOf(t).reduce((e,r)=>e+r.quantity,0)}sessionsFor(t){return(this.data.sessions??[]).filter(e=>e.smoked_by==null||e.smoked_by===t)}defaultPlace(t){let e=this.data.places.filter(a=>a.is_home),r=a=>e.find(l=>l.id===a.place_id),n=this.reviewsOf(),s=n.find(a=>a.smoked_by===t&&r(a)),o=n.find(a=>r(a));return s&&r(s)||o&&r(o)||e.find(a=>a.setting==="indoor")||e[0]}};var It=i=>i?[i.brand,i.line,i.vitola_name].filter(Boolean).join(" "):"Unknown cigar";function Rt(i){return i&&typeof i=="object"&&"message"in i?String(i.message):String(i)}var Tt=(i,t)=>t&&i?.compartments?.[t]||[];var Mt=i=>[...i.values()].sort((t,e)=>t.name.localeCompare(e.name));function Lt(i,t){let e=new Map;for(let r of[...t.shelves,""]){let n=new Map([["",new Map]]);for(let s of Tt(t,r))n.set(s,new Map);e.set(r,n)}for(let r of i.holdingsIn(t.id)){let n=i.cigarOf(r);if(!n)continue;let s=e.get(r.shelf??"")??e.get(""),o=s.get(r.compartment??"")??s.get(""),a=o.get(n.id)??{cigarId:n.id,name:It(n),count:0};a.count+=r.quantity,o.set(n.id,a)}return[...e.entries()].filter(([r,n])=>r!==""||n.get("").size).map(([r,n])=>({name:r,loose:Mt(n.get("")),compartments:[...n.entries()].filter(([s])=>s!=="").map(([s,o])=>({name:s,lines:Mt(o)}))}))}var Ot=(i,t)=>i.holdingsIn(t.id).reduce((e,r)=>e+r.quantity,0);function Nt(i,t){if(!t.humidity_entity)return null;let e=parseFloat(i[t.humidity_entity]?.state??"");return{value:e,out:!isNaN(e)&&(e<t.target_humidity_min||e>t.target_humidity_max)}}function Ut(i,t){if(!t.temperature_entity)return null;let e=i[t.temperature_entity];return{value:parseFloat(e?.state??""),unit:e?.attributes.unit_of_measurement??""}}var ne="/vitola";function se(i){switch(i.view){case"humidors":return"";case"cigar":return`/cigar/${i.id}`;case"purchase":return i.cigarId?`/purchase/cigar/${i.cigarId}`:i.humidorId?`/purchase/humidor/${i.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${i.id}/edit`;case"humidor-form":return i.id?`/humidor/${i.id}`:"/humidor/new";case"cigar-form":return`/cigar/${i.id}/edit`;case"journal":return"/journal";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return i.id?`/place/${i.id}`:"/place/new";case"review":return`/review/${i.id}`;case"smoke":return`/smoke/${i.id}`;case"review-form":return i.id?`/review/${i.id}/edit`:i.holdingId?`/review/new/holding/${i.holdingId}`:i.purchaseId?`/review/new/purchase/${i.purchaseId}${i.humidorId?`/${i.humidorId}`:""}`:i.cigarId?`/review/new/cigar/${i.cigarId}`:"/review/new"}}function ot(i,t,e=!1){let r=ne+se(t);e?history.replaceState(history.state,"",r):history.pushState({vitola:!0},"",r),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:e}}))}var zt=f`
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
`;var oe=24*3600,ae=12*3600*1e3,at=new Map;function Wt(i,t,e){let r=`/api/vitola/photos/${t}${e==="thumb"?"/thumb":""}`,n=at.get(r);if(n&&Date.now()-n.at<ae)return n.url;let s=i.callWS({type:"auth/sign_path",path:r,expires:oe}).then(o=>o.path);return s.catch(()=>at.delete(r)),at.set(r,{at:Date.now(),url:s}),s}var le=/image\/avif/i,de=15*1024*1024;async function ce(i){if(!le.test(i.type)&&i.size<=de)return i;try{return await he(i)}catch{return i}}async function he(i){let t=await createImageBitmap(i),e=Math.min(1,3e3/Math.max(t.width,t.height)),r=document.createElement("canvas");return r.width=Math.round(t.width*e),r.height=Math.round(t.height*e),r.getContext("2d").drawImage(t,0,0,r.width,r.height),new Promise((n,s)=>r.toBlob(o=>o?n(o):s(new Error("Could not read the photo")),"image/jpeg",.9))}var lt=class extends g{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Wt(this.hass,this.photoId,"thumb").then(e=>this._src=e).catch(()=>{}))}async open(){this._full=await Wt(this.hass,this.photoId,"full")}render(){return c`
      ${this._src?c`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:c`<div class="blank"></div>`}
      ${this._full?c`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:d}
    `}static{this.styles=f`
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
  `}};k("vitola-photo",lt);var dt=class extends g{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(e){this.photoIds=e,this.dispatchEvent(new CustomEvent("photos-changed",{detail:e}))}async picked(e){let r=e.target,n=[...r.files??[]];this.max&&(n=n.slice(0,Math.max(0,this.max-this.photoIds.length))),r.value="",this._error="";for(let s of n){this._busy++;try{let o=await C.upload(this.hass,await ce(s),this.kind,s.name);this.emit([...this.photoIds,o.id])}catch(o){this._error=Rt(o)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?d:c`
      <div class="grid">
        ${this.photoIds.map(e=>c`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${e}></vitola-photo>
            ${this.editable?c`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(r=>r!==e))}>✕</button>`:d}
          </div>`)}
        ${this._busy?c`<div class="cell busy muted">Uploading…</div>`:d}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?c`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:d}
      </div>
      ${this._error?c`<div class="error-box">${this._error}</div>`:d}
    `}static{this.styles=[zt,f`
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
    `]}};k("vitola-photos",dt);var F=new Set,N,H="",S,Dt;async function jt(i){try{N=new B(await C.data(i)),H=""}catch(t){H=t?.code==="not_loaded"||t?.code==="unknown_command"?"Vitola is not set up. Add it under Settings \u2192 Devices & services.":t?.message??String(t)}F.forEach(t=>t(N,H))}function Ft(i,t){return F.add(t),(N||H)&&t(N,H),S||(S=C.subscribe(i,()=>{window.clearTimeout(Dt),Dt=window.setTimeout(()=>jt(i),200)}),S.catch(()=>S=void 0),jt(i)),()=>{F.delete(t),!F.size&&S&&(S.then(e=>e()).catch(()=>{}),S=void 0,N=void 0,H="")}}function Bt(i,t){let e=i.data.humidors.filter(r=>!r.archived);return t.humidor?i.humidors.get(t.humidor):e.length===1?e[0]:void 0}var ct=class extends g{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}static getConfigElement(){return document.createElement("vitola-humidor-card-editor")}static async getStubConfig(e){try{let n=(await C.data(e)).humidors.find(s=>!s.archived);return n?{humidor:n.id}:{}}catch{return{}}}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={show_shelves:!0,show_climate:!0,show_photos:!0,...e}}getCardSize(){let e=this._index&&Bt(this._index,this._config);return!e||this._config.show_shelves===!1?2:2+Math.ceil(new Set(this._index.holdingsIn(e.id).map(r=>r.purchase_id)).size/2)+e.shelves.length}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}updated(e){e.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=Ft(this.hass,(e,r)=>{this._index=e,this._error=r}))}open(e){ot(this,{view:"cigar",id:e})}render(){if(!this._config)return d;if(this._error)return c`<ha-card><div class="pad muted">${this._error}</div></ha-card>`;if(!this._index)return c`<ha-card><div class="pad muted">Loading…</div></ha-card>`;let e=Bt(this._index,this._config);if(!e)return c`<ha-card><div class="pad muted">
        ${this._config.humidor?"That humidor is no longer in Vitola.":"Pick a humidor in the card's settings."}
      </div></ha-card>`;let r=Ot(this._index,e),n=this._config.show_climate!==!1?Nt(this.hass.states,e):null,s=this._config.show_climate!==!1?Ut(this.hass.states,e):null;return c`<ha-card>
      <div class="head">
        <div class="title">${this._config.title||e.name}</div>
        <button class="open" @click=${()=>ot(this,{view:"humidors"})} title="Open Vitola">Vitola</button>
      </div>
      <div class="stats">
        ${n?c`<div class="stat">
              <span class="value ${n.out?"bad":""}">${isNaN(n.value)?"\u2014":`${Math.round(n.value)}%`}</span>
              <span class="muted">humidity</span>
            </div>`:d}
        ${s?c`<div class="stat">
              <span class="value">${isNaN(s.value)?"\u2014":`${Math.round(s.value*10)/10}${s.unit}`}</span>
              <span class="muted">temperature</span>
            </div>`:d}
        <div class="stat">
          <span class="value">${r}${e.capacity?c`<small> / ${e.capacity}</small>`:d}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${this._config.show_shelves===!1?d:this.renderShelves(e)}
    </ha-card>`}renderShelves(e){let r=Lt(this._index,e);return r.some(n=>n.loose.length||n.compartments.some(s=>s.lines.length))?c`<div class="shelves">
      ${r.map(n=>c`
          ${e.shelves.length?c`<div class="shelf">${n.name||"No shelf"}</div>`:d}
          ${n.loose.length||!n.compartments.length?this.renderLines(n.loose):d}
          ${n.compartments.map(s=>c`<div class="compartment">
              <div class="sub">${s.name}</div>
              ${this.renderLines(s.lines)}
            </div>`)}
        `)}
    </div>`:c`<div class="pad muted">Empty</div>`}renderLines(e){if(!e.length)return c`<div class="muted empty">Empty</div>`;let r=this._config.show_photos!==!1,n=o=>r?Pt(this._index.cigars.get(o.cigarId)):void 0,s=e.some(n);return e.map(o=>c`<div
        class="line"
        role="button"
        tabindex="0"
        @click=${()=>this.open(o.cigarId)}
        @keydown=${a=>a.key==="Enter"&&this.open(o.cigarId)}
      >
        ${s?n(o)?c`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${n(o)}></vitola-photo>`:c`<span class="thumb"></span>`:d}
        <span class="name">${o.name}</span><span class="count">${o.count}</span>
      </div>`)}static{this.styles=f`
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
  `}};k("vitola-humidor-card",ct);var ht=class extends g{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}setConfig(e){this._config=e}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}updated(){this.hass&&!this._detach&&(this._detach=Ft(this.hass,(e,r)=>{this._index=e,this._error=r}))}change(e){this._config={...this._config,...e};for(let[r,n]of Object.entries(e))(n===void 0||n==="")&&delete this._config[r];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}render(){if(!this._config)return d;if(this._error)return c`<p>${this._error}</p>`;let e=this._index?.data.humidors.filter(n=>!n.archived)??[],r=(n,s)=>c`<label class="check">
      <input
        type="checkbox"
        .checked=${this._config[n]!==!1}
        @change=${o=>this.change({[n]:o.target.checked})}
      />
      ${s}
    </label>`;return c`
      <label class="field">
        Humidor
        <select @change=${n=>this.change({humidor:n.target.value||void 0})}>
          <option value="" ?selected=${!this._config.humidor}>${e.length===1?"The only humidor":"Pick a humidor"}</option>
          ${e.map(n=>c`<option value=${n.id} ?selected=${n.id===this._config.humidor}>${n.name}</option>`)}
        </select>
      </label>
      <label class="field">
        Title (optional)
        <input .value=${this._config.title??""} placeholder="The humidor's name" @input=${n=>this.change({title:n.target.value||void 0})} />
      </label>
      ${r("show_climate","Show humidity and temperature")}
      ${r("show_shelves","Show shelves and cigars")}
      ${r("show_photos","Show cigar pictures")}
    `}static{this.styles=f`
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
    }
    .check input {
      width: 18px;
      height: 18px;
    }
  `}};k("vitola-humidor-card-editor",ht);var q=window;q.customCards=q.customCards||[];q.customCards.some(i=>i.type==="vitola-humidor-card")||q.customCards.push({type:"vitola-humidor-card",name:"Vitola humidor",description:"What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",preview:!1,documentationURL:"https://github.com/viktr68/ha-vitola"});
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
