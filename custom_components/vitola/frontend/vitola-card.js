function k(r,t){customElements.get(r)||customElements.define(r,t)}var N=globalThis,z=N.ShadowRoot&&(N.ShadyCSS===void 0||N.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,V=Symbol(),gt=new WeakMap,P=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==V)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(z&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=gt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&gt.set(e,t))}return t}toString(){return this.cssText}},pt=r=>new P(typeof r=="string"?r:r+"",void 0,V),f=(r,...t)=>{let e=r.length===1?r[0]:t.reduce((i,n,s)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+r[s+1],r[0]);return new P(e,r,V)},mt=(r,t)=>{if(z)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),n=N.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=e.cssText,r.appendChild(i)}},K=z?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return pt(e)})(r):r;var{is:Jt,defineProperty:Xt,getOwnPropertyDescriptor:Zt,getOwnPropertyNames:Qt,getOwnPropertySymbols:te,getPrototypeOf:ee}=Object,j=globalThis,ft=j.trustedTypes,re=ft?ft.emptyScript:"",ie=j.reactiveElementPolyfillSupport,T=(r,t)=>r,Y={toAttribute(r,t){switch(t){case Boolean:r=r?re:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},vt=(r,t)=>!Jt(r,t),_t={attribute:!0,type:String,converter:Y,reflect:!1,useDefault:!1,hasChanged:vt};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=_t){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Xt(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){let{get:n,set:s}=Zt(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:n,set(o){let c=n?.call(this);s?.call(this,o),this.requestUpdate(t,c,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??_t}static _$Ei(){if(this.hasOwnProperty(T("elementProperties")))return;let t=ee(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(T("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(T("properties"))){let e=this.properties,i=[...Qt(e),...te(e)];for(let n of i)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let n of i)e.unshift(K(n))}else t!==void 0&&e.push(K(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return mt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(n!==void 0&&i.reflect===!0){let s=(i.converter?.toAttribute!==void 0?i.converter:Y).toAttribute(e,i.type);this._$Em=t,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(t,e){let i=this.constructor,n=i._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let s=i.getPropertyOptions(n),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Y;this._$Em=n;let c=o.fromAttribute(e,s.type);this[n]=c??this._$Ej?.get(n)??c,this._$Em=null}}requestUpdate(t,e,i,n=!1,s){if(t!==void 0){let o=this.constructor;if(n===!1&&(s=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??vt)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:s},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),s!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,s]of i){let{wrapped:o}=s,c=this[n];o!==!0||this._$AL.has(n)||c===void 0||this.C(n,void 0,s,c)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[T("elementProperties")]=new Map,_[T("finalized")]=new Map,ie?.({ReactiveElement:_}),(j.reactiveElementVersions??=[]).push("2.1.2");var rt=globalThis,bt=r=>r,B=rt.trustedTypes,yt=B?B.createPolicy("lit-html",{createHTML:r=>r}):void 0,At="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,Et="?"+b,ne=`<${Et}>`,w=document,R=()=>w.createComment(""),M=r=>r===null||typeof r!="object"&&typeof r!="function",it=Array.isArray,se=r=>it(r)||typeof r?.[Symbol.iterator]=="function",J=`[ 	
\f\r]`,I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xt=/-->/g,wt=/>/g,y=RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$t=/'/g,St=/"/g,Ct=/^(?:script|style|textarea|title)$/i,nt=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),d=nt(1),Ce=nt(2),He=nt(3),$=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),kt=new WeakMap,x=w.createTreeWalker(w,129);function Ht(r,t){if(!it(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return yt!==void 0?yt.createHTML(t):t}var oe=(r,t)=>{let e=r.length-1,i=[],n,s=t===2?"<svg>":t===3?"<math>":"",o=I;for(let c=0;c<e;c++){let a=r[c],h,g,u=-1,m=0;for(;m<a.length&&(o.lastIndex=m,g=o.exec(a),g!==null);)m=o.lastIndex,o===I?g[1]==="!--"?o=xt:g[1]!==void 0?o=wt:g[2]!==void 0?(Ct.test(g[2])&&(n=RegExp("</"+g[2],"g")),o=y):g[3]!==void 0&&(o=y):o===y?g[0]===">"?(o=n??I,u=-1):g[1]===void 0?u=-2:(u=o.lastIndex-g[2].length,h=g[1],o=g[3]===void 0?y:g[3]==='"'?St:$t):o===St||o===$t?o=y:o===xt||o===wt?o=I:(o=y,n=void 0);let v=o===y&&r[c+1].startsWith("/>")?" ":"";s+=o===I?a+ne:u>=0?(i.push(h),a.slice(0,u)+At+a.slice(u)+b+v):a+b+(u===-2?c:v)}return[Ht(r,s+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},L=class r{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let s=0,o=0,c=t.length-1,a=this.parts,[h,g]=oe(t,e);if(this.el=r.createElement(h,i),x.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=x.nextNode())!==null&&a.length<c;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(At)){let m=g[o++],v=n.getAttribute(u).split(b),U=/([.?@])?(.*)/.exec(m);a.push({type:1,index:s,name:U[2],strings:v,ctor:U[1]==="."?Z:U[1]==="?"?Q:U[1]==="@"?tt:E}),n.removeAttribute(u)}else u.startsWith(b)&&(a.push({type:6,index:s}),n.removeAttribute(u));if(Ct.test(n.tagName)){let u=n.textContent.split(b),m=u.length-1;if(m>0){n.textContent=B?B.emptyScript:"";for(let v=0;v<m;v++)n.append(u[v],R()),x.nextNode(),a.push({type:2,index:++s});n.append(u[m],R())}}}else if(n.nodeType===8)if(n.data===Et)a.push({type:2,index:s});else{let u=-1;for(;(u=n.data.indexOf(b,u+1))!==-1;)a.push({type:7,index:s}),u+=b.length-1}s++}}static createElement(t,e){let i=w.createElement("template");return i.innerHTML=t,i}};function A(r,t,e=r,i){if(t===$)return t;let n=i!==void 0?e._$Co?.[i]:e._$Cl,s=M(t)?void 0:t._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(r),n._$AT(r,e,i)),i!==void 0?(e._$Co??=[])[i]=n:e._$Cl=n),n!==void 0&&(t=A(r,n._$AS(r,t.values),n,i)),t}var X=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??w).importNode(e,!0);x.currentNode=n;let s=x.nextNode(),o=0,c=0,a=i[0];for(;a!==void 0;){if(o===a.index){let h;a.type===2?h=new O(s,s.nextSibling,this,t):a.type===1?h=new a.ctor(s,a.name,a.strings,this,t):a.type===6&&(h=new et(s,this,t)),this._$AV.push(h),a=i[++c]}o!==a?.index&&(s=x.nextNode(),o++)}return x.currentNode=w,n}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},O=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=A(this,t,e),M(t)?t===l||t==null||t===""?(this._$AH!==l&&this._$AR(),this._$AH=l):t!==this._$AH&&t!==$&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):se(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==l&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(w.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,n=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=L.createElement(Ht(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{let s=new X(n,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(t){let e=kt.get(t.strings);return e===void 0&&kt.set(t.strings,e=new L(t)),e}k(t){it(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let s of t)n===e.length?e.push(i=new r(this.O(R()),this.O(R()),this,this.options)):i=e[n],i._$AI(s),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=bt(t).nextSibling;bt(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},E=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,s){this.type=1,this._$AH=l,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=l}_$AI(t,e=this,i,n){let s=this.strings,o=!1;if(s===void 0)t=A(this,t,e,0),o=!M(t)||t!==this._$AH&&t!==$,o&&(this._$AH=t);else{let c=t,a,h;for(t=s[0],a=0;a<s.length-1;a++)h=A(this,c[i+a],e,a),h===$&&(h=this._$AH[a]),o||=!M(h)||h!==this._$AH[a],h===l?t=l:t!==l&&(t+=(h??"")+s[a+1]),this._$AH[a]=h}o&&!n&&this.j(t)}j(t){t===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Z=class extends E{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===l?void 0:t}},Q=class extends E{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==l)}},tt=class extends E{constructor(t,e,i,n,s){super(t,e,i,n,s),this.type=5}_$AI(t,e=this){if((t=A(this,t,e,0)??l)===$)return;let i=this._$AH,n=t===l&&i!==l||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==l&&(i===l||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},et=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){A(this,t)}};var ae=rt.litHtmlPolyfillSupport;ae?.(L,O),(rt.litHtmlVersions??=[]).push("3.3.3");var Pt=(r,t,e)=>{let i=e?.renderBefore??t,n=i._$litPart$;if(n===void 0){let s=e?.renderBefore??null;i._$litPart$=n=new O(t.insertBefore(R(),s),s,void 0,e??{})}return n._$AI(r),n};var st=globalThis,p=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Pt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return $}};p._$litElement$=!0,p.finalized=!0,st.litElementHydrateSupport?.({LitElement:p});var le=st.litElementPolyfillSupport;le?.({LitElement:p});(st.litElementVersions??=[]).push("4.2.2");function Tt(r){return r?.band_photo_id??r?.photo_ids?.[0]}var ot=8*1024*1024,C={data:r=>r.callWS({type:"vitola/data"}),subscribe:(r,t)=>r.connection.subscribeMessage(t,{type:"vitola/subscribe"}),create:(r,t,e)=>r.callWS({type:"vitola/create",record_type:t,values:e}),update:(r,t,e,i)=>r.callWS({type:"vitola/update",record_type:t,record_id:e,values:i}),remove:(r,t,e)=>r.callWS({type:"vitola/delete",record_type:t,record_id:e}),addPurchase:(r,t,e,i)=>r.callWS({type:"vitola/add_purchase",purchase:t,placements:e,...i?{new_cigar:i}:{}}),addOrder:(r,t)=>r.callWS({type:"vitola/add_order",lines:t}),move:(r,t,e,i,n,s)=>r.callWS({type:"vitola/move",holding_id:t,humidor_id:e,shelf:i,compartment:n,quantity:s}),takeOut:(r,t,e,i,n)=>r.callWS({type:"vitola/remove",holding_id:t,quantity:e,reason:i,...n?{to:n}:{}}),adjust:(r,t,e)=>r.callWS({type:"vitola/adjust",holding_id:t,quantity:e}),logReview:(r,t,e={})=>r.callWS({type:"vitola/log_review",review:t,...e}),conditions:(r,t)=>r.callWS({type:"vitola/conditions",...t}),settings:(r,t)=>r.callWS({type:"vitola/settings",values:t}),stats:(r,t)=>r.callWS({type:"vitola/stats",period:t}),readLink:(r,t)=>r.callWS({type:"vitola/read_link",url:t}),linkImage:(r,t)=>r.callWS({type:"vitola/link_image",url:t}),importStart:r=>r.callWS({type:"vitola/import/start"}),importPreview:(r,t)=>r.callWS({type:"vitola/import/preview",session:t}),importCommit:(r,t,e)=>r.callWS({type:"vitola/import/commit",session:t,...e}),importCancel:(r,t)=>r.callWS({type:"vitola/import/cancel",session:t}),importUndo:(r,t)=>r.callWS({type:"vitola/import/undo",import_id:t}),async importFile(r,t,e,i){for(let n=0;n<e.size||n===0;n+=ot){let s=e.slice(n,n+ot),o=`/api/vitola/import/${t}?name=${encodeURIComponent(e.name)}&offset=${n}`,c=await r.fetchWithAuth(o,{method:"POST",body:s});if(!c.ok){let a=await c.json().catch(()=>({}));throw new Error(a.message||c.statusText)}if(i(Math.min(n+ot,e.size)),e.size===0)break}},async download(r,t){let{path:e}=await r.callWS({type:"auth/sign_path",path:`/api/vitola/export/${t}`,expires:60}),i=document.createElement("a");i.href=e,i.download="",document.body.appendChild(i),i.click(),i.remove()},async upload(r,t,e,i="photo.jpg"){let n=new FormData;n.append("file",t,i),n.append("kind",e);let s=await r.fetchWithAuth("/api/vitola/photos",{method:"POST",body:n});if(!s.ok){let o=await s.json().catch(()=>({}));throw new Error(o.message||(s.status===413?"The photo is too large":s.statusText))}return s.json()}},W=class{constructor(t){this.data=t;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;t.humidors.forEach(e=>this.humidors.set(e.id,e)),t.stores.forEach(e=>this.stores.set(e.id,e)),t.cigars.forEach(e=>this.cigars.set(e.id,e)),t.purchases.forEach(e=>this.purchases.set(e.id,e)),t.places.forEach(e=>this.places.set(e.id,e)),t.reviews.forEach(e=>this.reviews.set(e.id,e)),t.photos.forEach(e=>this.photos.set(e.id,e)),t.holdings.forEach(e=>this.holdings.set(e.id,e))}get settings(){return this.data.settings}reviewsOf(t){return this.data.reviews.filter(e=>!t||e.cigar_id===t).sort((e,i)=>i.started_at.localeCompare(e.started_at))}averageScore(t){let e=t.filter(i=>i.score!=null);return e.length?e.reduce((i,n)=>i+(n.score??0),0)/e.length:null}get flavorGroups(){let t=Object.entries(this.data.flavor_wheel),e=this.settings.custom_flavors;return e.length?[...t,["mine",e]]:t}cigarOf(t){let e=this.purchases.get(t.purchase_id);return e?this.cigars.get(e.cigar_id):void 0}holdingsIn(t){return this.data.holdings.filter(e=>e.humidor_id===t)}holdingsOf(t){return this.data.holdings.filter(e=>this.cigarOf(e)?.id===t)}stock(t){return this.holdingsOf(t).reduce((e,i)=>e+i.quantity,0)}};var It=r=>r?[r.brand,r.line,r.vitola_name].filter(Boolean).join(" "):"Unknown cigar";function Rt(r){return r&&typeof r=="object"&&"message"in r?String(r.message):String(r)}var ce=14,de=864e5,F=r=>new Date(r+"T00:00:00"),Mt=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,ue=(r,t)=>Math.round((t.getTime()-r.getTime())/de),he=()=>F(Mt(new Date));function ge(r,t,e){if(e==="days"||e==="weeks"){let c=new Date(r);return c.setDate(c.getDate()+t*(e==="weeks"?7:1)),c}let i=r.getMonth()+t,n=r.getFullYear()+Math.floor(i/12),s=i%12,o=new Date(n,s+1,0).getDate();return new Date(n,s,Math.min(r.getDate(),o))}var Lt=r=>r.into_humidor_on||r.received_on||r.ordered_on||r.created_at.slice(0,10);function pe(r){return r.aging_goal?Mt(ge(F(Lt(r)),r.aging_goal,r.aging_goal_unit||"months")):null}function Ot(r){let t=pe(r);if(!t)return null;let e=he();return e>=F(t)?"ready":ue(F(Lt(r)),e)<ce?"fresh":"resting"}function Dt(r){for(let t of["ready","resting","fresh"])if(r.includes(t))return t;return null}var Ut=(r,t)=>t&&r?.compartments?.[t]||[];var Nt=r=>[...r.values()].sort((t,e)=>t.name.localeCompare(e.name));function zt(r,t){let e=new Map;for(let i of[...t.shelves,""]){let n=new Map([["",new Map]]);for(let s of Ut(t,i))n.set(s,new Map);e.set(i,n)}for(let i of r.holdingsIn(t.id)){let n=r.cigarOf(i);if(!n)continue;let s=e.get(i.shelf??"")??e.get(""),o=s.get(i.compartment??"")??s.get(""),c=o.get(n.id)??{cigarId:n.id,name:It(n),count:0,aging:null};c.count+=i.quantity;let a=r.purchases.get(i.purchase_id);c.aging=Dt([c.aging,a?Ot(a):null]),o.set(n.id,c)}return[...e.entries()].filter(([i,n])=>i!==""||n.get("").size).map(([i,n])=>({name:i,loose:Nt(n.get("")),compartments:[...n.entries()].filter(([s])=>s!=="").map(([s,o])=>({name:s,lines:Nt(o)}))}))}var jt=(r,t)=>r.holdingsIn(t.id).reduce((e,i)=>e+i.quantity,0);function Bt(r,t){if(!t.humidity_entity)return null;let e=parseFloat(r[t.humidity_entity]?.state??"");return{value:e,out:!isNaN(e)&&(e<t.target_humidity_min||e>t.target_humidity_max)}}function Wt(r,t){if(!t.temperature_entity)return null;let e=r[t.temperature_entity];return{value:parseFloat(e?.state??""),unit:e?.attributes.unit_of_measurement??""}}var me="/vitola";function fe(r){switch(r.view){case"humidors":return"";case"cigar":return`/cigar/${r.id}`;case"purchase":return r.cigarId?`/purchase/cigar/${r.cigarId}`:r.humidorId?`/purchase/humidor/${r.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${r.id}/edit`;case"humidor-form":return r.id?`/humidor/${r.id}`:"/humidor/new";case"climate":return`/humidor/${r.id}/climate`;case"cigar-form":return`/cigar/${r.id}/edit`;case"journal":return"/journal";case"stats":return"/stats";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return r.id?`/place/${r.id}`:"/place/new";case"review":return`/review/${r.id}`;case"pick":return"/pick";case"review-form":return r.id?`/review/${r.id}/edit`:r.holdingId?`/review/new/holding/${r.holdingId}`:r.purchaseId?`/review/new/purchase/${r.purchaseId}${r.humidorId?`/${r.humidorId}`:""}`:r.cigarId?`/review/new/cigar/${r.cigarId}`:"/review/new"}}function at(r,t,e=!1){let i=me+fe(t);e?history.replaceState(history.state,"",i):history.pushState({vitola:!0},"",i),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:e}}))}var Ft=f`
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
`;var _e=24*3600,ve=12*3600*1e3,lt=new Map;function qt(r,t,e){let i=`/api/vitola/photos/${t}${e==="thumb"?"/thumb":""}`,n=lt.get(i);if(n&&Date.now()-n.at<ve)return n.url;let s=r.callWS({type:"auth/sign_path",path:i,expires:_e}).then(o=>o.path);return s.catch(()=>lt.delete(i)),lt.set(i,{at:Date.now(),url:s}),s}var be=/image\/avif/i,ye=15*1024*1024;async function xe(r){if(!be.test(r.type)&&r.size<=ye)return r;try{return await we(r)}catch{return r}}async function we(r){let t=await createImageBitmap(r),e=Math.min(1,3e3/Math.max(t.width,t.height)),i=document.createElement("canvas");return i.width=Math.round(t.width*e),i.height=Math.round(t.height*e),i.getContext("2d").drawImage(t,0,0,i.width,i.height),new Promise((n,s)=>i.toBlob(o=>o?n(o):s(new Error("Could not read the photo")),"image/jpeg",.9))}var ct=class extends p{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",qt(this.hass,this.photoId,"thumb").then(e=>this._src=e).catch(()=>{}))}async open(){this._full=await qt(this.hass,this.photoId,"full")}render(){return d`
      ${this._src?d`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:d`<div class="blank"></div>`}
      ${this._full?d`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:l}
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
  `}};k("vitola-photo",ct);var dt=class extends p{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(e){this.photoIds=e,this.dispatchEvent(new CustomEvent("photos-changed",{detail:e}))}async picked(e){let i=e.target,n=[...i.files??[]];this.max&&(n=n.slice(0,Math.max(0,this.max-this.photoIds.length))),i.value="",this._error="";for(let s of n){this._busy++;try{let o=await C.upload(this.hass,await xe(s),this.kind,s.name);this.emit([...this.photoIds,o.id])}catch(o){this._error=Rt(o)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?l:d`
      <div class="grid">
        ${this.photoIds.map(e=>d`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${e}></vitola-photo>
            ${this.editable?d`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(i=>i!==e))}>✕</button>`:l}
          </div>`)}
        ${this._busy?d`<div class="cell busy muted">Uploading…</div>`:l}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?d`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:l}
      </div>
      ${this._error?d`<div class="error-box">${this._error}</div>`:l}
    `}static{this.styles=[Ft,f`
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
    `]}};k("vitola-photos",dt);var q=new Set,D,H="",S,Gt;async function Vt(r){try{D=new W(await C.data(r)),H=""}catch(t){H=t?.code==="not_loaded"||t?.code==="unknown_command"?"Vitola is not set up. Add it under Settings \u2192 Devices & services.":t?.message??String(t)}q.forEach(t=>t(D,H))}function Yt(r,t){return q.add(t),(D||H)&&t(D,H),S||(S=C.subscribe(r,()=>{window.clearTimeout(Gt),Gt=window.setTimeout(()=>Vt(r),200)}),S.catch(()=>S=void 0),Vt(r)),()=>{q.delete(t),!q.size&&S&&(S.then(e=>e()).catch(()=>{}),S=void 0,D=void 0,H="")}}function Kt(r,t){let e=r.data.humidors.filter(i=>!i.archived);return t.humidor?r.humidors.get(t.humidor):e.length===1?e[0]:void 0}var ut=class extends p{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}static getConfigElement(){return document.createElement("vitola-humidor-card-editor")}static async getStubConfig(e){try{let n=(await C.data(e)).humidors.find(s=>!s.archived);return n?{humidor:n.id}:{}}catch{return{}}}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={show_shelves:!0,show_climate:!0,show_photos:!0,...e}}getCardSize(){let e=this._index&&Kt(this._index,this._config);return!e||this._config.show_shelves===!1?2:2+Math.ceil(new Set(this._index.holdingsIn(e.id).map(i=>i.purchase_id)).size/2)+e.shelves.length}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}updated(e){e.has("hass")&&this.hass&&!this._detach&&this.start()}start(){this._detach||(this._detach=Yt(this.hass,(e,i)=>{this._index=e,this._error=i}))}open(e){at(this,{view:"cigar",id:e})}render(){if(!this._config)return l;if(this._error)return d`<ha-card><div class="pad muted">${this._error}</div></ha-card>`;if(!this._index)return d`<ha-card><div class="pad muted">Loading…</div></ha-card>`;let e=Kt(this._index,this._config);if(!e)return d`<ha-card><div class="pad muted">
        ${this._config.humidor?"That humidor is no longer in Vitola.":"Pick a humidor in the card's settings."}
      </div></ha-card>`;let i=jt(this._index,e),n=this._config.show_climate!==!1?Bt(this.hass.states,e):null,s=this._config.show_climate!==!1?Wt(this.hass.states,e):null;return d`<ha-card>
      <div class="head">
        <div class="title">${this._config.title||e.name}</div>
        <button class="open" @click=${()=>at(this,{view:"humidors"})} title="Open Vitola">Vitola</button>
      </div>
      <div class="stats">
        ${n?d`<div class="stat">
              <span class="value ${n.out?"bad":""}">${isNaN(n.value)?"\u2014":`${Math.round(n.value)}%`}</span>
              <span class="muted">humidity</span>
            </div>`:l}
        ${s?d`<div class="stat">
              <span class="value">${isNaN(s.value)?"\u2014":`${Math.round(s.value*10)/10}${s.unit}`}</span>
              <span class="muted">temperature</span>
            </div>`:l}
        <div class="stat">
          <span class="value">${i}${e.capacity?d`<small> / ${e.capacity}</small>`:l}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${this._config.show_shelves===!1?l:this.renderShelves(e)}
    </ha-card>`}renderShelves(e){let i=zt(this._index,e);return i.some(n=>n.loose.length||n.compartments.some(s=>s.lines.length))?d`<div class="shelves">
      ${i.map(n=>d`
          ${e.shelves.length?d`<div class="shelf">${n.name||"No shelf"}</div>`:l}
          ${n.loose.length||!n.compartments.length?this.renderLines(n.loose):l}
          ${n.compartments.map(s=>d`<div class="compartment">
              <div class="sub">${s.name}</div>
              ${this.renderLines(s.lines)}
            </div>`)}
        `)}
    </div>`:d`<div class="pad muted">Empty</div>`}renderLines(e){if(!e.length)return d`<div class="muted empty">Empty</div>`;let i=this._config.show_photos!==!1,n=o=>i?Tt(this._index.cigars.get(o.cigarId)):void 0,s=e.some(n);return e.map(o=>d`<div
        class="line"
        role="button"
        tabindex="0"
        @click=${()=>this.open(o.cigarId)}
        @keydown=${c=>c.key==="Enter"&&this.open(o.cigarId)}
      >
        ${s?n(o)?d`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${n(o)}></vitola-photo>`:d`<span class="thumb"></span>`:l}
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
  `}};k("vitola-humidor-card",ut);var ht=class extends p{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},_config:{state:!0},_index:{state:!0},_error:{state:!0}}}setConfig(e){this._config=e}disconnectedCallback(){super.disconnectedCallback(),this._detach?.(),this._detach=void 0}updated(){this.hass&&!this._detach&&(this._detach=Yt(this.hass,(e,i)=>{this._index=e,this._error=i}))}change(e){this._config={...this._config,...e};for(let[i,n]of Object.entries(e))(n===void 0||n==="")&&delete this._config[i];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}render(){if(!this._config)return l;if(this._error)return d`<p>${this._error}</p>`;let e=this._index?.data.humidors.filter(n=>!n.archived)??[],i=(n,s)=>d`<label class="check">
      <input
        type="checkbox"
        .checked=${this._config[n]!==!1}
        @change=${o=>this.change({[n]:o.target.checked})}
      />
      ${s}
    </label>`;return d`
      <label class="field">
        Humidor
        <select @change=${n=>this.change({humidor:n.target.value||void 0})}>
          <option value="" ?selected=${!this._config.humidor}>${e.length===1?"The only humidor":"Pick a humidor"}</option>
          ${e.map(n=>d`<option value=${n.id} ?selected=${n.id===this._config.humidor}>${n.name}</option>`)}
        </select>
      </label>
      <label class="field">
        Title (optional)
        <input .value=${this._config.title??""} placeholder="The humidor's name" @input=${n=>this.change({title:n.target.value||void 0})} />
      </label>
      ${i("show_climate","Show humidity and temperature")}
      ${i("show_shelves","Show shelves and cigars")}
      ${i("show_photos","Show cigar pictures")}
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
  `}};k("vitola-humidor-card-editor",ht);var G=window;G.customCards=G.customCards||[];G.customCards.some(r=>r.type==="vitola-humidor-card")||G.customCards.push({type:"vitola-humidor-card",name:"Vitola humidor",description:"What's in a humidor: humidity, temperature, sticks and the cigars on each shelf.",preview:!1,documentationURL:"https://github.com/viktr68/ha-vitola"});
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
