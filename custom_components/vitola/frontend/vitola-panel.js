function $(a,e){customElements.get(a)||customElements.define(a,e)}var at=globalThis,ot=at.ShadowRoot&&(at.ShadyCSS===void 0||at.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Tt=Symbol(),se=new WeakMap,K=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Tt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ot&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=se.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&se.set(t,e))}return e}toString(){return this.cssText}},re=a=>new K(typeof a=="string"?a:a+"",void 0,Tt),b=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((i,s,n)=>i+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+a[n+1],a[0]);return new K(t,a,Tt)},ne=(a,e)=>{if(ot)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),s=at.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=t.cssText,a.appendChild(i)}},St=ot?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return re(t)})(a):a;var{is:qe,defineProperty:De,getOwnPropertyDescriptor:Ue,getOwnPropertyNames:ze,getOwnPropertySymbols:je,getPrototypeOf:Fe}=Object,lt=globalThis,ae=lt.trustedTypes,We=ae?ae.emptyScript:"",Ve=lt.reactiveElementPolyfillSupport,Y=(a,e)=>a,Et={toAttribute(a,e){switch(e){case Boolean:a=a?We:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},le=(a,e)=>!qe(a,e),oe={attribute:!0,type:String,converter:Et,reflect:!1,useDefault:!1,hasChanged:le};Symbol.metadata??=Symbol("metadata"),lt.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=oe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&De(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:n}=Ue(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:s,set(r){let l=s?.call(this);n?.call(this,r),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??oe}static _$Ei(){if(this.hasOwnProperty(Y("elementProperties")))return;let e=Fe(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Y("properties"))){let t=this.properties,i=[...ze(t),...je(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(St(s))}else e!==void 0&&t.push(St(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ne(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let n=(i.converter?.toAttribute!==void 0?i.converter:Et).toAttribute(t,i.type);this._$Em=e,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let n=i.getPropertyOptions(s),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Et;this._$Em=s;let l=r.fromAttribute(t,n.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(e,t,i,s=!1,n){if(e!==void 0){let r=this.constructor;if(s===!1&&(n=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??le)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:n},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),n!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,n]of i){let{wrapped:r}=n,l=this[s];r!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,n,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};C.elementStyles=[],C.shadowRootOptions={mode:"open"},C[Y("elementProperties")]=new Map,C[Y("finalized")]=new Map,Ve?.({ReactiveElement:C}),(lt.reactiveElementVersions??=[]).push("2.1.2");var Ct=globalThis,de=a=>a,dt=Ct.trustedTypes,ce=dt?dt.createPolicy("lit-html",{createHTML:a=>a}):void 0,Ht="$lit$",H=`lit$${Math.random().toFixed(9).slice(2)}$`,Lt="?"+H,Ge=`<${Lt}>`,q=document,J=()=>q.createComment(""),X=a=>a===null||typeof a!="object"&&typeof a!="function",Mt=Array.isArray,ve=a=>Mt(a)||typeof a?.[Symbol.iterator]=="function",At=`[ 	
\f\r]`,Z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,he=/-->/g,ue=/>/g,O=RegExp(`>|${At}(?:([^\\s"'>=/]+)(${At}*=${At}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),pe=/'/g,me=/"/g,fe=/^(?:script|style|textarea|title)$/i,Rt=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),o=Rt(1),Ui=Rt(2),zi=Rt(3),D=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),ge=new WeakMap,B=q.createTreeWalker(q,129);function _e(a,e){if(!Mt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return ce!==void 0?ce.createHTML(e):e}var be=(a,e)=>{let t=a.length-1,i=[],s,n=e===2?"<svg>":e===3?"<math>":"",r=Z;for(let l=0;l<t;l++){let c=a[l],h,p,u=-1,m=0;for(;m<c.length&&(r.lastIndex=m,p=r.exec(c),p!==null);)m=r.lastIndex,r===Z?p[1]==="!--"?r=he:p[1]!==void 0?r=ue:p[2]!==void 0?(fe.test(p[2])&&(s=RegExp("</"+p[2],"g")),r=O):p[3]!==void 0&&(r=O):r===O?p[0]===">"?(r=s??Z,u=-1):p[1]===void 0?u=-2:(u=r.lastIndex-p[2].length,h=p[1],r=p[3]===void 0?O:p[3]==='"'?me:pe):r===me||r===pe?r=O:r===he||r===ue?r=Z:(r=O,s=void 0);let k=r===O&&a[l+1].startsWith("/>")?" ":"";n+=r===Z?c+Ge:u>=0?(i.push(h),c.slice(0,u)+Ht+c.slice(u)+H+k):c+H+(u===-2?l:k)}return[_e(a,n+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},Q=class a{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let n=0,r=0,l=e.length-1,c=this.parts,[h,p]=be(e,t);if(this.el=a.createElement(h,i),B.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(s=B.nextNode())!==null&&c.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let u of s.getAttributeNames())if(u.endsWith(Ht)){let m=p[r++],k=s.getAttribute(u).split(H),N=/([.?@])?(.*)/.exec(m);c.push({type:1,index:n,name:N[2],strings:k,ctor:N[1]==="."?ht:N[1]==="?"?ut:N[1]==="@"?pt:z}),s.removeAttribute(u)}else u.startsWith(H)&&(c.push({type:6,index:n}),s.removeAttribute(u));if(fe.test(s.tagName)){let u=s.textContent.split(H),m=u.length-1;if(m>0){s.textContent=dt?dt.emptyScript:"";for(let k=0;k<m;k++)s.append(u[k],J()),B.nextNode(),c.push({type:2,index:++n});s.append(u[m],J())}}}else if(s.nodeType===8)if(s.data===Lt)c.push({type:2,index:n});else{let u=-1;for(;(u=s.data.indexOf(H,u+1))!==-1;)c.push({type:7,index:n}),u+=H.length-1}n++}}static createElement(e,t){let i=q.createElement("template");return i.innerHTML=e,i}};function U(a,e,t=a,i){if(e===D)return e;let s=i!==void 0?t._$Co?.[i]:t._$Cl,n=X(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(a),s._$AT(a,t,i)),i!==void 0?(t._$Co??=[])[i]=s:t._$Cl=s),s!==void 0&&(e=U(a,s._$AS(a,e.values),s,i)),e}var ct=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??q).importNode(t,!0);B.currentNode=s;let n=B.nextNode(),r=0,l=0,c=i[0];for(;c!==void 0;){if(r===c.index){let h;c.type===2?h=new F(n,n.nextSibling,this,e):c.type===1?h=new c.ctor(n,c.name,c.strings,this,e):c.type===6&&(h=new mt(n,this,e)),this._$AV.push(h),c=i[++l]}r!==c?.index&&(n=B.nextNode(),r++)}return B.currentNode=q,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},F=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=U(this,e,t),X(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==D&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):ve(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&X(this._$AH)?this._$AA.nextSibling.data=e:this.T(q.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Q.createElement(_e(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let n=new ct(s,this),r=n.u(this.options);n.p(t),this.T(r),this._$AH=n}}_$AC(e){let t=ge.get(e.strings);return t===void 0&&ge.set(e.strings,t=new Q(e)),t}k(e){Mt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let n of e)s===t.length?t.push(i=new a(this.O(J()),this.O(J()),this,this.options)):i=t[s],i._$AI(n),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=de(e).nextSibling;de(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},z=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=d}_$AI(e,t=this,i,s){let n=this.strings,r=!1;if(n===void 0)e=U(this,e,t,0),r=!X(e)||e!==this._$AH&&e!==D,r&&(this._$AH=e);else{let l=e,c,h;for(e=n[0],c=0;c<n.length-1;c++)h=U(this,l[i+c],t,c),h===D&&(h=this._$AH[c]),r||=!X(h)||h!==this._$AH[c],h===d?e=d:e!==d&&(e+=(h??"")+n[c+1]),this._$AH[c]=h}r&&!s&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ht=class extends z{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},ut=class extends z{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}},pt=class extends z{constructor(e,t,i,s,n){super(e,t,i,s,n),this.type=5}_$AI(e,t=this){if((e=U(this,e,t,0)??d)===D)return;let i=this._$AH,s=e===d&&i!==d||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==d&&(i===d||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},mt=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){U(this,e)}},$e={M:Ht,P:H,A:Lt,C:1,L:be,R:ct,D:ve,V:U,I:F,H:z,N:ut,U:pt,B:ht,F:mt},Ke=Ct.litHtmlPolyfillSupport;Ke?.(Q,F),(Ct.litHtmlVersions??=[]).push("3.3.3");var ye=(a,e,t)=>{let i=t?.renderBefore??e,s=i._$litPart$;if(s===void 0){let n=t?.renderBefore??null;i._$litPart$=s=new F(e.insertBefore(J(),n),n,void 0,t??{})}return s._$AI(a),s};var Pt=globalThis,f=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ye(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};f._$litElement$=!0,f.finalized=!0,Pt.litElementHydrateSupport?.({LitElement:f});var Ye=Pt.litElementPolyfillSupport;Ye?.({LitElement:f});(Pt.litElementVersions??=[]).push("4.2.2");var xe=a=>(...e)=>({_$litDirective$:a,values:e}),gt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:ss}=$e;var Ze={},we=(a,e=Ze)=>a._$AH=e;var ke=xe(class extends gt{constructor(){super(...arguments),this.key=d}render(a,e){return this.key=a,e}update(a,[e,t]){return e!==this.key&&(we(a),this.key=e),t}});function ft(a){return a?.band_photo_id??a?.photo_ids?.[0]}var tt=["first","second","final"],v={data:a=>a.callWS({type:"vitola/data"}),subscribe:(a,e)=>a.connection.subscribeMessage(e,{type:"vitola/subscribe"}),create:(a,e,t)=>a.callWS({type:"vitola/create",record_type:e,values:t}),update:(a,e,t,i)=>a.callWS({type:"vitola/update",record_type:e,record_id:t,values:i}),remove:(a,e,t)=>a.callWS({type:"vitola/delete",record_type:e,record_id:t}),addPurchase:(a,e,t,i)=>a.callWS({type:"vitola/add_purchase",purchase:e,placements:t,...i?{new_cigar:i}:{}}),addOrder:(a,e)=>a.callWS({type:"vitola/add_order",lines:e}),move:(a,e,t,i,s,n)=>a.callWS({type:"vitola/move",holding_id:e,humidor_id:t,shelf:i,compartment:s,quantity:n}),takeOut:(a,e,t,i,s)=>a.callWS({type:"vitola/remove",holding_id:e,quantity:t,reason:i,...s?{to:s}:{}}),adjust:(a,e,t)=>a.callWS({type:"vitola/adjust",holding_id:e,quantity:t}),logReview:(a,e,t={})=>a.callWS({type:"vitola/log_review",review:e,...t}),conditions:(a,e)=>a.callWS({type:"vitola/conditions",...e}),settings:(a,e)=>a.callWS({type:"vitola/settings",values:e}),async upload(a,e,t,i="photo.jpg"){let s=new FormData;s.append("file",e,i),s.append("kind",t);let n=await a.fetchWithAuth("/api/vitola/photos",{method:"POST",body:s});if(!n.ok){let r=await n.json().catch(()=>({}));throw new Error(r.message||(n.status===413?"The photo is too large":n.statusText))}return n.json()}},vt=class{constructor(e){this.data=e;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;e.humidors.forEach(t=>this.humidors.set(t.id,t)),e.stores.forEach(t=>this.stores.set(t.id,t)),e.cigars.forEach(t=>this.cigars.set(t.id,t)),e.purchases.forEach(t=>this.purchases.set(t.id,t)),e.places.forEach(t=>this.places.set(t.id,t)),e.reviews.forEach(t=>this.reviews.set(t.id,t)),e.photos.forEach(t=>this.photos.set(t.id,t)),e.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(e){return this.data.reviews.filter(t=>!e||t.cigar_id===e).sort((t,i)=>i.started_at.localeCompare(t.started_at))}averageScore(e){let t=e.filter(i=>i.score!=null);return t.length?t.reduce((i,s)=>i+(s.score??0),0)/t.length:null}get flavorGroups(){let e=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...e,["mine",t]]:e}cigarOf(e){let t=this.purchases.get(e.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(e){return this.data.holdings.filter(t=>t.humidor_id===e)}holdingsOf(e){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===e)}stock(e){return this.holdingsOf(e).reduce((t,i)=>t+i.quantity,0)}};var x=a=>a?[a.brand,a.line,a.vitola_name].filter(Boolean).join(" "):"Unknown cigar",Nt=a=>a.config.unit_system.length==="mi";function Je(a,e){return e==null?"":Nt(a)?`${A(e/25.4,2)}\u2033`:`${A(e,0)} mm`}function Ie(a,e){return[Je(a,e.length_mm),e.ring_gauge?`${e.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var A=(a,e)=>{let t=10**e;return Math.round(a*t)/t},_=a=>a?a.replace(/_/g," ").replace(/^\w/,e=>e.toUpperCase()):"";function Xe(a){return a.into_humidor_on||a.received_on||a.created_at.slice(0,10)}function Te(a){let e=new Date(Xe(a)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-e.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function L(a,e,t){if(e==null)return"";try{return new Intl.NumberFormat(a.locale?.language||a.language,{style:"currency",currency:t||a.config.currency||"USD"}).format(e)}catch{return`${e} ${t??""}`.trim()}}function et(a,e){return e?new Date(e+"T00:00:00").toLocaleDateString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric"}):""}var it=()=>{let a=new Date,e=t=>String(t).padStart(2,"0");return`${a.getFullYear()}-${e(a.getMonth()+1)}-${e(a.getDate())}`},Se=a=>{try{return new URL(a).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function w(a){return a&&typeof a=="object"&&"message"in a?String(a.message):String(a)}function j(a,e){if(e==null)return"";let t=Number(a.score_scale),i=A(e*t/100,t===100?0:1);return t===5?`${i} \u2605`:String(i)}var bt=(a,e)=>e==null?null:A(e*Number(a.score_scale)/100,1),Ee=(a,e)=>e==null?null:e*100/Number(a.score_scale),_t=a=>String(a).padStart(2,"0");function Ot(a){let e=a?new Date(a):new Date;return`${e.getFullYear()}-${_t(e.getMonth()+1)}-${_t(e.getDate())}T${_t(e.getHours())}:${_t(e.getMinutes())}`}var Bt=a=>new Date(a).toISOString();function Ae(a,e){return e?new Date(e).toLocaleString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var W={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function st(a,e){if(e.value==null||e.value==="")return"";if(a==="condition")return _(String(e.value).replace(/-/g,"_"));let t=e.unit?e.unit==="%"||e.unit.startsWith("\xB0")?e.unit:` ${e.unit}`:"",i=`${e.value}${t}`;return e.min!=null&&e.max!=null&&e.min!==e.max&&(i+=` (${e.min}\u2013${e.max})`),i}var y=b`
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
`;var Qe=24*3600,ti=12*3600*1e3,qt=new Map;function Ce(a,e,t){let i=`/api/vitola/photos/${e}${t==="thumb"?"/thumb":""}`,s=qt.get(i);if(s&&Date.now()-s.at<ti)return s.url;let n=a.callWS({type:"auth/sign_path",path:i,expires:Qe}).then(r=>r.path);return n.catch(()=>qt.delete(i)),qt.set(i,{at:Date.now(),url:n}),n}var ei=/image\/avif/i,ii=15*1024*1024;async function si(a){if(!ei.test(a.type)&&a.size<=ii)return a;try{return await ri(a)}catch{return a}}async function ri(a){let e=await createImageBitmap(a),t=Math.min(1,3e3/Math.max(e.width,e.height)),i=document.createElement("canvas");return i.width=Math.round(e.width*t),i.height=Math.round(e.height*t),i.getContext("2d").drawImage(e,0,0,i.width,i.height),new Promise((s,n)=>i.toBlob(r=>r?s(r):n(new Error("Could not read the photo")),"image/jpeg",.9))}var Dt=class extends f{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Ce(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await Ce(this.hass,this.photoId,"full")}render(){return o`
      ${this._src?o`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:o`<div class="blank"></div>`}
      ${this._full?o`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:d}
    `}static{this.styles=b`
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
  `}};$("vitola-photo",Dt);var Ut=class extends f{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let i=t.target,s=[...i.files??[]];this.max&&(s=s.slice(0,Math.max(0,this.max-this.photoIds.length))),i.value="",this._error="";for(let n of s){this._busy++;try{let r=await v.upload(this.hass,await si(n),this.kind,n.name);this.emit([...this.photoIds,r.id])}catch(r){this._error=w(r)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?d:o`
      <div class="grid">
        ${this.photoIds.map(t=>o`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?o`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(i=>i!==t))}>✕</button>`:d}
          </div>`)}
        ${this._busy?o`<div class="cell busy muted">Uploading…</div>`:d}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?o`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:d}
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
    `}static{this.styles=[y,b`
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
    `]}};$("vitola-photos",Ut);var ni=["robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","perfecto","figurado","culebra","other"],ai=["mild","mild_medium","medium","medium_full","full"],zt=class extends f{constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,i){this.values={...this.values,[t]:i},this.dispatchEvent(new Event("change"))}text(t,i,s="",n=!1){return o`<label class="field ${n?"wide":""}">
      ${i}
      <input
        .value=${this.values[t]??""}
        placeholder=${s}
        @input=${r=>this.set(t,r.target.value)}
      />
    </label>`}select(t,i,s){let n=this.values[t]??"";return o`<label class="field">
      ${i}
      <select @change=${r=>this.set(t,r.target.value||null)}>
        <option value="" ?selected=${!n}>—</option>
        ${s.map(r=>o`<option value=${r} ?selected=${r===n}>${_(r)}</option>`)}
      </select>
    </label>`}render(){let t=Nt(this.hass),i=this.values.length_mm,s=i==null?"":String(t?A(i/25.4,3):A(i,1));return o`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",ni)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${s}
          @input=${n=>{let r=n.target.value,l=parseFloat(r);this.set("length_mm",r===""||isNaN(l)?null:A(t?l*25.4:l,1))}}
        />
      </label>
      <label class="field">
        Ring gauge
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${this.values.ring_gauge==null?"":String(this.values.ring_gauge)}
          @input=${n=>{let r=parseInt(n.target.value,10);this.set("ring_gauge",isNaN(r)?null:r)}}
        />
      </label>
      ${this.text("wrapper","Wrapper","Habano, Ecuador")} ${this.text("binder","Binder")}
      <label class="field">
        Filler
        <input
          .value=${(this.values.filler??[]).join(", ")}
          placeholder="Nicaragua, Dominican Republic"
          @change=${n=>this.set("filler",n.target.value.split(",").map(r=>r.trim()).filter(Boolean))}
        />
      </label>
      ${this.text("country_of_origin","Country of origin","Nicaragua")}
      ${this.select("strength","Strength",ai)}
      <label class="field">
        Low-stock warning at
        <input
          type="number"
          inputmode="numeric"
          min="0"
          placeholder="Off"
          .value=${this.values.low_stock_threshold==null?"":String(this.values.low_stock_threshold)}
          @input=${n=>{let r=parseInt(n.target.value,10);this.set("low_stock_threshold",isNaN(r)?null:r)}}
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
          @photos-changed=${n=>this.set("band_photo_id",n.detail[0]??null)}
        ></vitola-photos>
      </div>
      <div class="field wide">
        Photos
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${this.values.photo_ids??[]}
          kind="cigar"
          editable
          @photos-changed=${n=>this.set("photo_ids",n.detail)}
        ></vitola-photos>
      </div>
      <label class="field wide">
        Notes
        <textarea
          .value=${this.values.notes??""}
          @input=${n=>this.set("notes",n.target.value)}
        ></textarea>
      </label>
    </div>`}static{this.styles=[y,b`
      vitola-photos.band {
        max-width: 120px;
      }
    `]}};$("vitola-cigar-fields",zt);var oi="/vitola";function li(a){switch(a.view){case"humidors":return"";case"cigar":return`/cigar/${a.id}`;case"purchase":return a.cigarId?`/purchase/cigar/${a.cigarId}`:a.humidorId?`/purchase/humidor/${a.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${a.id}/edit`;case"humidor-form":return a.id?`/humidor/${a.id}`:"/humidor/new";case"cigar-form":return`/cigar/${a.id}/edit`;case"journal":return"/journal";case"settings":return"/settings";case"place-form":return a.id?`/place/${a.id}`:"/place/new";case"review":return`/review/${a.id}`;case"review-form":return a.id?`/review/${a.id}/edit`:a.holdingId?`/review/new/holding/${a.holdingId}`:a.purchaseId?`/review/new/purchase/${a.purchaseId}${a.humidorId?`/${a.humidorId}`:""}`:a.cigarId?`/review/new/cigar/${a.cigarId}`:"/review/new"}}function He(a){let e=a.split("/").filter(Boolean);return e[0]==="cigar"&&e[1]?e[2]==="edit"?{view:"cigar-form",id:e[1]}:{view:"cigar",id:e[1]}:e[0]==="purchase"?e[1]==="cigar"&&e[2]?{view:"purchase",cigarId:e[2]}:e[1]==="humidor"&&e[2]?{view:"purchase",humidorId:e[2]}:e[1]&&e[2]==="edit"?{view:"purchase-edit",id:e[1]}:{view:"purchase"}:e[0]==="journal"?{view:"journal"}:e[0]==="settings"?{view:"settings"}:e[0]==="place"&&e[1]?e[1]==="new"?{view:"place-form"}:{view:"place-form",id:e[1]}:e[0]==="review"&&e[1]==="new"?e[2]==="holding"&&e[3]?{view:"review-form",holdingId:e[3]}:e[2]==="purchase"&&e[3]?{view:"review-form",purchaseId:e[3],humidorId:e[4]}:e[2]==="cigar"&&e[3]?{view:"review-form",cigarId:e[3]}:{view:"review-form"}:e[0]==="review"&&e[1]?e[2]==="edit"?{view:"review-form",id:e[1]}:{view:"review",id:e[1]}:e[0]==="humidor"&&e[1]?e[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:e[1]}:{view:"humidors"}}function g(a,e,t=!1){let i=oi+li(e);t?history.replaceState(history.state,"",i):history.pushState({vitola:!0},"",i),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function I(a){history.state?.vitola?history.back():g(a,{view:"humidors"},!0)}var jt=class extends f{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...i}=this._values;await v.update(this.hass,"cigar",this.cigarId,i),I(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:i,created_at:s,updated_at:n,...r}=t;this._values={...r}}}render(){return this._values?o`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>I(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:o`<div class="card">This cigar was deleted.</div>`}static{this.styles=[y]}};$("vitola-cigar-form",jt);var Le="",V=(a,e)=>`${a}${Le}${e}`;function di(a){let[e="",t=""]=a.split(Le);return{shelf:e,compartment:t}}var rt=(a,e)=>e&&a?.compartments?.[e]||[],$t=(a,e)=>[a,a?e:null].filter(Boolean).join(" \xB7 ");function yt(a,e,t){if(!a?.shelves.length)return d;let i=V(e.shelf,e.shelf?e.compartment:"");return o`<label class="field">
    Shelf
    <select @change=${s=>t(di(s.target.value))}>
      <option value=${V("","")} ?selected=${!e.shelf}>No shelf</option>
      ${a.shelves.map(s=>o`<option value=${V(s,"")} ?selected=${i===V(s,"")}>${s}</option>
          ${rt(a,s).map(n=>o`<option value=${V(s,n)} ?selected=${i===V(s,n)}>${s} › ${n}</option>`)}`)}
    </select>
  </label>`}var Ft=class extends f{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await v.remove(this.hass,"cigar",this.cigarId),I(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(i){this._error=w(i)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return o`<div class="card">This cigar was deleted.</div>`;let i=this.index.holdingsOf(t.id),s=i.reduce((l,c)=>l+c.quantity,0),n=this.index.data.purchases.filter(l=>l.cigar_id===t.id).sort((l,c)=>(c.received_on??c.created_at).localeCompare(l.received_on??l.created_at)),r=[["Shape",_(t.shape)],["Size",Ie(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",_(t.strength)]].filter(([,l])=>l);return o`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?o`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:d}
          <div class="grow">
            <h2>${x(t)}</h2>
            <span class="muted">${s} in stock${t.low_stock_threshold!=null&&s<=t.low_stock_threshold?o` · <span class="bad">low</span>`:d}</span>
          </div>
          <button class="link" @click=${()=>g(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${r.length?o`<dl>${r.map(([l,c])=>o`<dt>${l}</dt><dd>${c}</dd>`)}</dl>`:d}
        ${t.notes?o`<p class="notes">${t.notes}</p>`:d}
        ${t.photo_ids.length?o`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:d}
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      ${this._smoked?o`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${()=>g(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              Review it
            </button>
          </div>`:d}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${()=>g(this,{view:"purchase",cigarId:t.id})}>Add more</button>
        </div>
        ${i.length?i.map(l=>this.renderHolding(l)):o`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${n.map(l=>{let c=l.store_id?this.index.stores.get(l.store_id):void 0,h=l.price_total!=null?l.price_total/l.quantity:null;return o`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${l.quantity} × ${_(l.packaging)}${c?o` · ${c.name}`:d}
              </span>
              <span>${L(this.hass,l.price_total,l.currency)}</span>
            </div>
            <div class="muted">
              ${et(this.hass,l.received_on??l.ordered_on??l.created_at.slice(0,10))}
              ${h!=null?o` · ${L(this.hass,h,l.currency)} each`:d}
              ${l.smoked_count?o` · ${l.smoked_count} smoked`:d}
              ${l.given_away_count?o` · ${ci(l)}`:d}
              ${l.order_id?o` · ${hi(this.index,l)}`:d}
              ${l.box_code?o` · box ${l.box_code}`:d}
              ${l.product_url?o` · <a href=${l.product_url} target="_blank" rel="noreferrer">link</a>`:d}
            </div>
            <div class="actions small">
              <button class="link" @click=${()=>g(this,{view:"purchase-edit",id:l.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(l.id,l.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!n.length&&!this.index.reviewsOf(t.id).length?o`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:d}
    `}renderHolding(t){let i=this.index.humidors.get(t.humidor_id),s=this.index.purchases.get(t.purchase_id),n=this._open?.holdingId===t.id?this._open.action:null;return o`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${i?.name??"?"}${t.shelf?o` · ${$t(t.shelf,t.compartment)}`:d}</div>
          <div class="muted">${Te(s)}</div>
        </div>
        <span class="count">${t.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>g(this,{view:"review-form",holdingId:t.id})}>
          Smoke and review
        </button>
        <button ?disabled=${this._busy} @click=${()=>this.smoke(t)}>
          ${this._confirmSmoke===t.id?"Confirm":"Smoke one"}
        </button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"move")}>Move</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"give")}>Give away</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"count")}>Fix count</button>
      </div>
      ${n==="move"?this.renderMove(t):d}
      ${n==="give"?this.renderGive(t):d}
      ${n==="count"?this.renderCount(t):d}
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await v.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let i=this.index.reviewsOf(t),s=this.index.averageScore(i),n=this.index.settings;return o`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${s!=null?o` <span class="muted normal">· average ${j(n,s)}</span>`:d}
        </h3>
        <button class="link" @click=${()=>g(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${i.length?i.map(r=>o`<div class="review" @click=${()=>g(this,{view:"review",id:r.id})}>
              <div class="grow">
                <div>${r.favorite?o`<span class="star">★</span> `:d}${et(this.hass,r.started_at.slice(0,10))}${r.place_id?o` · ${this.index.places.get(r.place_id)?.name??""}`:d}</div>
                ${r.summary?o`<div class="muted clip">${r.summary}</div>`:d}
              </div>
              ${r.score!=null?o`<span class="score">${j(n,r.score)}</span>`:d}
            </div>`):o`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let i=this.index.humidors.get(t.humidor_id),s=(i?.shelves??[]).flatMap(c=>[{shelf:c,compartment:""},...rt(i,c).map(h=>({shelf:c,compartment:h}))]),n=c=>c.shelf===(t.shelf??"")&&c.compartment===(t.compartment??""),r=s.find(c=>c.shelf===t.shelf&&!n(c))??s.find(c=>!n(c));if(r)return{humidorId:t.humidor_id,...r};let l=this.index.data.humidors.find(c=>!c.archived&&c.id!==t.humidor_id);return l?{humidorId:l.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,i){if(this._open?.holdingId===t.id&&this._open.action===i){this._open=null;return}this._open={holdingId:t.id,action:i};let s=i==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...s,quantity:i==="give"?1:t.quantity},this._giveTo=""}renderMove(t){let i=this.index.humidors.get(this._moveTo.humidorId);return o`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${s=>this._moveTo={...this._moveTo,humidorId:s.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(s=>!s.archived).map(s=>o`<option value=${s.id} ?selected=${s.id===this._moveTo.humidorId}>${s.name}</option>`)}
        </select>
      </label>
      ${yt(i,this._moveTo,s=>this._moveTo={...this._moveTo,...s})}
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
    </div>`}renderGive(t){return o`<div class="drawer fields">
      ${this.quantityField(t.quantity)}
      <label class="field">
        To
        <input
          placeholder="Who got them (optional)"
          .value=${this._giveTo}
          @input=${i=>this._giveTo=i.target.value}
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
    </div>`}renderCount(t){return o`<div class="drawer fields">
      <label class="field">
        Actual count here
        <input
          type="number"
          inputmode="numeric"
          min="0"
          .value=${String(this._moveTo.quantity)}
          @input=${i=>this._moveTo={...this._moveTo,quantity:parseInt(i.target.value,10)||0}}
        />
      </label>
      <p class="muted wide">For a hand count. The purchase's total changes to match; nothing is marked smoked.</p>
      <div class="actions wide">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>v.adjust(this.hass,t.id,this._moveTo.quantity))}>
          Set to ${this._moveTo.quantity}
        </button>
      </div>
    </div>`}quantityField(t){return o`<label class="field">
      How many (of ${t})
      <input
        type="number"
        inputmode="numeric"
        min="1"
        max=${t}
        .value=${String(this._moveTo.quantity)}
        @input=${i=>this._moveTo={...this._moveTo,quantity:parseInt(i.target.value,10)||1}}
      />
    </label>`}deletePurchase(t,i){confirm(`Delete this purchase? Its ${i} sticks and their counts are removed too.`)&&this.run(()=>v.remove(this.hass,"purchase",t))}static{this.styles=[y,b`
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
    `]}};function ci(a){let e=[...new Set((a.given_away??[]).map(t=>t.to).filter(Boolean))];return`${a.given_away_count} given away${e.length?` (to ${e.join(", ")})`:""}`}function hi(a,e){let t=a.data.purchases.filter(s=>s.order_id===e.order_id&&s.id!==e.id).length,i=e.order_number?`order ${e.order_number}`:"one order";return t?`${i}, with ${t} other cigar${t===1?"":"s"}`:i}$("vitola-cigar-view",Ft);var ui=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],pi=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],Me=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,notes:"",archived:!1}),Wt=class extends f{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],i={};this._v.shelves.forEach((n,r)=>{let l=n.trim();if(!l)return;t.push(l);let c=(this._comps[r]??[]).map(h=>h.trim()).filter(Boolean);c.length&&(i[l]=c)});let s={...this._v,shelves:t,compartments:i};if(!s.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await v.update(this.hass,"humidor",this.humidorId,s):await v.create(this.hass,"humidor",s),I(this)}catch(n){this._error=w(n)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await v.remove(this.hass,"humidor",this.humidorId),I(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:i,created_at:s,updated_at:n,...r}=t;this._v={...Me(),...r,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(l=>[...t.compartments?.[l]??[]])}else this._v=Me()}set(t,i){this._v={...this._v,[t]:i}}sensors(t){return Object.values(this.hass.states).filter(i=>i.entity_id.startsWith("sensor.")&&i.attributes.device_class===t).map(i=>({id:i.entity_id,name:i.attributes.friendly_name||i.entity_id})).sort((i,s)=>i.name.localeCompare(s.name))}entitySelect(t,i,s){let n=this._v[t],r=this.sensors(s);return n&&!r.some(l=>l.id===n)&&r.unshift({id:n,name:n}),o`<label class="field wide">
      ${i}
      <select @change=${l=>this.set(t,l.target.value||null)}>
        <option value="" ?selected=${!n}>None</option>
        ${r.map(l=>o`<option value=${l.id} ?selected=${l.id===n}>${l.name}</option>`)}
      </select>
    </label>`}number(t,i,s=""){let n=this._v[t];return o`<label class="field">
      ${i}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${s}
        .value=${n==null?"":String(n)}
        @input=${r=>{let l=r.target.value;this.set(t,l===""?t==="capacity"?null:0:Number(l))}}
      />
    </label>`}render(){let t=this._v,i=!!this.humidorId;return o`
      <div class="card">
        <div class="fields">
          <label class="field">
            Name *
            <input .value=${t.name} placeholder="Cabinet" @input=${s=>this.set("name",s.target.value)} />
          </label>
          <label class="field">
            Type
            <select @change=${s=>this.set("type",s.target.value)}>
              ${ui.map(s=>o`<option value=${s} ?selected=${s===t.type}>${_(s)}</option>`)}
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
        ${t.shelves.map((s,n)=>o`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${s}
                placeholder="Shelf name"
                @input=${r=>{let l=[...t.shelves];l[n]=r.target.value,this.set("shelves",l)}}
              />
              <button class="link" ?disabled=${n===0} aria-label="Move up" @click=${()=>this.moveShelf(n,-1)}>↑</button>
              <button class="link danger" aria-label="Remove shelf" @click=${()=>this.removeShelf(n)}>✕</button>
            </div>
            ${(this._comps[n]??[]).map((r,l)=>o`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${r}
                  placeholder="Compartment name"
                  @input=${c=>this.setComp(n,l,c.target.value)}
                />
                <button class="link" ?disabled=${l===0} aria-label="Move up" @click=${()=>this.moveComp(n,l)}>↑</button>
                <button class="link danger" aria-label="Remove compartment" @click=${()=>this.removeComp(n,l)}>✕</button>
              </div>`)}
            <button class="link compartment-add" @click=${()=>this.addComp(n)}>Add compartment</button>
          </div>`)}
        <button class="link" @click=${this.addShelf}>Add shelf</button>
      </div>

      <div class="card">
        <h3>Humidification</h3>
        <div class="fields">
          <label class="field">
            Kind
            <select @change=${s=>this.set("humidification",s.target.value)}>
              ${pi.map(s=>o`<option value=${s} ?selected=${s===t.humidification}>${_(s).replace("Boveda ","Boveda ")}</option>`)}
            </select>
          </label>
          ${t.humidification!=="none"&&t.humidification!=="active"?o`<label class="field">
                Last changed
                <input
                  type="date"
                  .value=${t.humidification_changed_on??""}
                  @input=${s=>this.set("humidification_changed_on",s.target.value||null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${()=>this.set("humidification_changed_on",it())}>Changed today</button>
              </div>`:d}
        </div>
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${s=>this.set("notes",s.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${i?o`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>Delete</button>`:d}
        <span class="grow"></span>
        <button @click=${()=>I(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${i?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,i){let s=[...this._v.shelves];[s[t+i],s[t]]=[s[t],s[t+i]];let n=[...this._comps];[n[t+i],n[t]]=[n[t]??[],n[t+i]??[]],this._comps=n,this.set("shelves",s)}removeShelf(t){this._comps=this._comps.filter((i,s)=>s!==t),this.set("shelves",this._v.shelves.filter((i,s)=>s!==t))}setComps(t,i){let s=[...this._comps];for(;s.length<=t;)s.push([]);s[t]=i,this._comps=s}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,i,s){this.setComps(t,(this._comps[t]??[]).map((n,r)=>r===i?s:n))}moveComp(t,i){let s=[...this._comps[t]??[]];[s[i-1],s[i]]=[s[i],s[i-1]],this.setComps(t,s)}removeComp(t,i){this.setComps(t,(this._comps[t]??[]).filter((s,n)=>n!==i))}static{this.styles=[y,b`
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
    `]}};$("vitola-humidor-form",Wt);var Vt=class extends f{static{this.properties={hass:{attribute:!1},index:{attribute:!1}}}render(){let e=this.index.data.humidors.filter(i=>!i.archived);if(!e.length)return o`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>g(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let t=this.index.data.holdings.reduce((i,s)=>i+s.quantity,0);return o`
      <div class="row summary">
        <span class="muted grow">${t} sticks in ${e.length} ${e.length===1?"humidor":"humidors"}</span>
        <button class="link" @click=${()=>g(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${e.map(i=>this.renderHumidor(i))}
    `}renderHumidor(e){let t=this.index.holdingsIn(e.id),i=t.reduce((r,l)=>r+l.quantity,0),s=new Map;for(let r of[...e.shelves,""]){let l=new Map([["",new Map]]);for(let c of rt(e,r))l.set(c,new Map);s.set(r,l)}for(let r of t){let l=this.index.cigarOf(r);if(!l)continue;let c=s.get(r.shelf??"")??s.get(""),h=c.get(r.compartment??"")??c.get(""),p=h.get(l.id)??{cigarId:l.id,name:x(l),count:0};p.count+=r.quantity,h.set(l.id,p)}let n=[...s.entries()].filter(([r,l])=>r!==""||l.get("").size);return o`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${e.name}</h2>
          ${_(e.type).toLowerCase()!==e.name.toLowerCase()?o`<span class="muted">${_(e.type)}</span>`:d}
        </div>
        <button class="link" @click=${()=>g(this,{view:"humidor-form",id:e.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(e)} ${this.renderTemperature(e)}
        <div class="stat">
          <span class="value">${i}${e.capacity?o`<small> / ${e.capacity}</small>`:d}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${n.map(([r,l])=>{let c=l.get(""),h=[...l.entries()].filter(([p])=>p!=="");return o`
          ${e.shelves.length?o`<h3>${r||"No shelf"}</h3>`:d}
          ${c.size||!h.length?this.renderLines(c):d}
          ${h.map(([p,u])=>o`<div class="compartment">
              <h4>${p}</h4>
              ${this.renderLines(u)}
            </div>`)}
        `})}
      <div class="actions">
        <button @click=${()=>g(this,{view:"purchase",humidorId:e.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(e){if(!e.size)return o`<div class="muted empty-shelf">Empty</div>`;let t=s=>ft(this.index.cigars.get(s.cigarId)),i=[...e.values()].some(t);return[...e.values()].sort((s,n)=>s.name.localeCompare(n.name)).map(s=>o`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>g(this,{view:"cigar",id:s.cigarId})}
          @keydown=${n=>n.key==="Enter"&&g(this,{view:"cigar",id:s.cigarId})}
        >
          ${i?t(s)?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(s)}></vitola-photo>`:o`<span class="thumb"></span>`:d}
          <span class="grow">${s.name}</span><span class="count">${s.count}</span>
        </div>`)}renderHumidity(e){if(!e.humidity_entity)return d;let t=this.hass.states[e.humidity_entity],i=t?parseFloat(t.state):NaN,s=!isNaN(i)&&(i<e.target_humidity_min||i>e.target_humidity_max);return o`<div class="stat">
      <span class="value ${s?"bad":""}">${isNaN(i)?"\u2014":`${Math.round(i)}%`}</span>
      <span class="muted">humidity · ${e.target_humidity_min}–${e.target_humidity_max}%</span>
    </div>`}renderTemperature(e){if(!e.temperature_entity)return d;let t=this.hass.states[e.temperature_entity],i=t?parseFloat(t.state):NaN,s=t?.attributes.unit_of_measurement??"";return o`<div class="stat">
      <span class="value">${isNaN(i)?"\u2014":`${Math.round(i*10)/10}${s}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[y,b`
      .summary {
        margin: 0 4px 8px;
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
    `]}};$("vitola-humidors-view",Vt);var Gt=class extends f{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),i=this._min===""?null:Number(this._min),s=this.index.reviewsOf().filter(n=>{if(this._favorites&&!n.favorite||this._place&&n.place_id!==this._place||i!=null&&(bt(this.index.settings,n.score)??-1)<i)return!1;if(t){let r=this.index.cigars.get(n.cigar_id);if(![x(r),r?.wrapper,n.summary,n.pairing_drink,...n.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&s.sort((n,r)=>(r.score??-1)-(n.score??-1)),s}render(){if(!this.index.data.reviews.length)return o`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>g(this,{view:"review-form"})}>Log a smoke</button>
      </div>`;let i=this.filtered(),s=this.index.averageScore(i),n=Number(this.index.settings.score_scale),r=n===100?[95,90,85,80]:n===10?[9,8,7]:[4.5,4,3];return o`
      <div class="filters">
        <input type="search" placeholder="Search cigars, notes, drinks" .value=${this._q} @input=${l=>this._q=l.target.value} />
        <div class="filter-grid">
          <select @change=${l=>this._place=l.target.value}>
            <option value="">All places</option>
            ${this.index.data.places.map(l=>o`<option value=${l.id} ?selected=${l.id===this._place}>${l.name}</option>`)}
          </select>
          <select @change=${l=>this._min=l.target.value}>
            <option value="">Any score</option>
            ${r.map(l=>o`<option value=${l} ?selected=${String(l)===this._min}>${l}+</option>`)}
          </select>
          <select @change=${l=>this._sort=l.target.value}>
            <option value="newest" ?selected=${this._sort==="newest"}>Newest</option>
            <option value="score" ?selected=${this._sort==="score"}>Best</option>
          </select>
          <button class="fav" aria-pressed=${this._favorites?"true":"false"} @click=${()=>this._favorites=!this._favorites}>
            ${this._favorites?"\u2605":"\u2606"} Favorites
          </button>
        </div>
      </div>
      <div class="muted summary">
        ${i.length} ${i.length===1?"smoke":"smokes"}${s!=null?o` · average ${n===100?Math.round(s*n/100):A(s*n/100,1)}`:d}
      </div>
      ${i.map(l=>this.renderRow(l))}
    `}renderRow(t){let i=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,n=t.photo_ids[0]??ft(i);return o`<div class="card review" @click=${()=>g(this,{view:"review",id:t.id})}>
      ${n?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${n} @click=${r=>r.stopPropagation()}></vitola-photo>`:d}
      <div class="grow">
        <div class="name">${t.favorite?o`<span class="star">★</span> `:d}${x(i)}</div>
        <div class="muted">${[et(this.hass,t.started_at.slice(0,10)),s?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?o`<div class="muted clip">${t.summary}</div>`:d}
      </div>
      ${t.score!=null?o`<span class="score">${j(this.index.settings,t.score)}</span>`:d}
    </div>`}static{this.styles=[y,b`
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
    `]}};$("vitola-journal-view",Gt);function G(a,e,t,i,s){let n=Object.values(a.states).filter(r=>i(r.entity_id,r.attributes)).map(r=>({id:r.entity_id,name:r.attributes.friendly_name||r.entity_id})).sort((r,l)=>r.name.localeCompare(l.name));return t&&!n.some(r=>r.id===t)&&n.unshift({id:t,name:t}),o`<label class="field wide">
    ${e}
    <select @change=${r=>s(r.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${n.map(r=>o`<option value=${r.id} ?selected=${r.id===t}>${r.name}</option>`)}
    </select>
  </label>`}var xt=(...a)=>(e,t)=>e.startsWith("sensor.")&&a.includes(t.device_class);function T(a,e,t,i={}){let s=i.label??(r=>_(String(r))),n=i.clearable??!0;return o`<div class="segmented" role="group">
    ${a.map(r=>o`<button
        type="button"
        aria-pressed=${r===e?"true":"false"}
        @click=${()=>t(r===e&&n?null:r)}
      >
        ${s(r)}
      </button>`)}
  </div>`}var mi=["indoor","outdoor","covered_outdoor"],Re=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),Kt=class extends f{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await v.update(this.hass,"place",this.placeId,this._v):await v.create(this.hass,"place",this._v),I(this)}catch(t){this._error=w(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await v.remove(this.hass,"place",this.placeId),I(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:i,created_at:s,updated_at:n,...r}=t;this._v={...Re(),...r}}else this._v=Re()}set(t,i){this._v={...this._v,[t]:i}}coordinate(t,i){return o`<label class="field">
      ${i}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[t]==null?"":String(this._v[t])}
        @input=${s=>{let n=s.target.value;this.set(t,n===""?null:Number(n))}}
      />
    </label>`}render(){let t=this._v,i=this.placeId?this.index.data.reviews.filter(s=>s.place_id===this.placeId).length:0;return o`
      <div class="card">
        <label class="field">
          Name *
          <input .value=${t.name} placeholder="Veranda" @input=${s=>this.set("name",s.target.value)} />
        </label>
        ${T(mi,t.setting,s=>s&&this.set("setting",s),{clearable:!1})}
        <label class="check">
          <input type="checkbox" .checked=${t.is_home} @change=${s=>this.set("is_home",s.target.checked)} />
          At home
        </label>
      </div>

      ${t.is_home?o`<div class="card">
            <h3>Sensors</h3>
            <p class="muted">
              Read for the time of each smoke here. ${t.setting==="indoor"?"Indoors only these are used.":"Outdoors these take precedence over the weather entity set in Vitola's settings."}
            </p>
            <div class="fields">
              ${G(this.hass,"Temperature",t.temperature_entity,xt("temperature"),s=>this.set("temperature_entity",s))}
              ${G(this.hass,"Humidity",t.humidity_entity,xt("humidity"),s=>this.set("humidity_entity",s))}
              ${G(this.hass,"PM2.5",t.pm25_entity,xt("pm25"),s=>this.set("pm25_entity",s))}
            </div>
          </div>`:o`<div class="card">
            <h3>Location</h3>
            <p class="muted">Optional. Used later to look up the weather for smokes away from home, only if you turn that on.</p>
            <div class="fields">${this.coordinate("latitude","Latitude")} ${this.coordinate("longitude","Longitude")}</div>
          </div>`}

      <div class="card">
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${s=>this.set("notes",s.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${this.placeId?o`<button class="danger" ?disabled=${this._busy||i>0} title=${i?`${i} reviews were smoked here`:""} @click=${this.deletePlace}>Delete</button>`:d}
        <span class="grow"></span>
        <button @click=${()=>I(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?"Save":"Add place"}</button>
      </div>
    `}static{this.styles=[y,b`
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
    `]}};$("vitola-place-form",Kt);var gi=["single","pack","box","sampler","gift"],wt=["pack","box","sampler"],vi={pack:"Packs",box:"Boxes",sampler:"Samplers"},fi=["online","brick_and_mortar","duty_free","private"],E="__new__",kt="__auto__",M="__given__",_i=1,S=a=>parseInt(a,10)||0,Yt=class extends f{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===E&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let i=t.store===E||t.store===kt?null:t.store,s=[];for(let[n,r]of this._lines.entries()){let l=this.toLine(r,n,i);if(typeof l=="string")return void(this._error=l);s.push(l)}this._busy=!0;try{if(t.store===E){let l=await v.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});s.forEach(c=>c.purchase.store_id=l.id),this._order={...t,store:l.id}}let{purchases:n}=await v.addOrder(this.hass,s),r=new Set(n.map(l=>l.cigar_id));g(this,r.size===1?{view:"cigar",id:n[0].cigar_id}:{view:"humidors"},!0)}catch(n){this._error=w(n)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._order&&(this._order={store:kt,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:it(),into_humidor_on:it()},this._lines=[this.newLine(this.cigarId??"")])}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}newLine(t=""){return{key:_i++,product_url:"",cigar:t||(this.index.data.cigars.length?"":E),newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,i){this._order={...this._order,[t]:i}}setLine(t,i){this._lines=this._lines.map((s,n)=>{if(n!==t)return s;let r={...s,...i};if(("packs"in i||"pack_size"in i||"packaging"in i)&&!r.quantityTyped){let l=S(r.pack_size);wt.includes(r.packaging)&&l&&(r.quantity=String((S(r.packs)||1)*l))}return r.quantity!==s.quantity&&r.places.length===1&&(r={...r,places:[{...r.places[0],quantity:r.quantity}]}),r})}setPlace(t,i,s){let n=this._lines[t];this.setLine(t,{places:n.places.map((r,l)=>l===i?{...r,...s}:r)})}addPlace(t,i){let s=this._lines[t],n=s.places.reduce((h,p)=>h+S(p.quantity),0),r=Math.max(0,S(s.quantity)-n),l=s.places;if(i&&!r&&l.length===1){let h=wt.includes(s.packaging)?S(s.pack_size):0,p=h&&h<S(l[0].quantity)?h:1;S(l[0].quantity)>p&&(l=[{...l[0],quantity:String(S(l[0].quantity)-p)}],r=p)}let c=i?M:s.places.find(h=>h.humidor_id!==M)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...l,{humidor_id:c,shelf:"",compartment:"",quantity:r?String(r):"",to:""}]})}removePlace(t,i){this.setLine(t,{places:this._lines[t].places.filter((s,n)=>n!==i)})}removeLine(t){this._lines=this._lines.filter((i,s)=>s!==t)}input(t,i,s,n="text",r={}){return o`<label class="field ${r.class??""}">
      ${s}
      <input
        type=${n}
        inputmode=${r.inputmode??(n==="number"?"decimal":"text")}
        placeholder=${r.placeholder??""}
        min=${r.min??""}
        step=${r.step??"any"}
        .value=${t}
        @input=${l=>i(l.target.value)}
      />
    </label>`}orderInput(t,i,s="text",n={}){return this.input(this._order[t],r=>this.setOrder(t,r),i,s,n)}lineInput(t,i,s,n="text",r={}){return this.input(this._lines[t][i],l=>this.setLine(t,{[i]:l}),s,n,r)}render(){let t=this._order;if(!this.index.data.humidors.filter(h=>!h.archived).length)return o`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>g(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let s=this._lines.map(h=>Se(h.product_url)).find(Boolean),n=s?this.index.data.stores.find(h=>(h.website??"").replace(/^www\./,"")===s):void 0,r=this._lines.length>1,l=this._lines.reduce((h,p)=>h+(p.packaging==="gift"?0:parseFloat(p.price_total)||0),0),c=this._lines.reduce((h,p)=>h+S(p.quantity),0);return o`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${h=>this.setOrder("store",h.target.value)}>
              <option value=${kt} ?selected=${t.store===kt}>
                ${s?n?`${n.name} (from link)`:`New: ${s} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(h=>o`<option value=${h.id} ?selected=${t.store===h.id}>${h.name}</option>`)}
              <option value=${E} ?selected=${t.store===E}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===E?o`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${h=>this.setOrder("new_store_kind",h.target.value)}>
                    ${fi.map(h=>o`<option value=${h} ?selected=${t.new_store_kind===h}>${_(h)}</option>`)}
                  </select>
                </label>`:d}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((h,p)=>this.renderLine(h,p,r))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${r?o`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${c} sticks</span>
            ${l?o`<strong>${L(this.hass,l,t.currency)}</strong>`:d}
          </div>`:d}
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>I(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${r?"Save order":"Save purchase"}
        </button>
      </div>
    `}renderLine(t,i,s){let n=[...this.index.data.cigars].sort((u,m)=>x(u).localeCompare(x(m))),r=S(t.quantity),l=t.places.reduce((u,m)=>u+S(m.quantity),0),c=parseFloat(t.price_total),h=wt.includes(t.packaging),p=t.places.some(u=>u.humidor_id===M);return o`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${s?`Cigar ${i+1}`:"Cigar"}</h3>
          ${s?o`<button class="link danger" @click=${()=>this.removeLine(i)}>Remove</button>`:d}
        </div>
        <div class="fields">
          ${this.lineInput(i,"product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          <label class="field wide">
            Cigar *
            <select @change=${u=>this.setLine(i,{cigar:u.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${n.map(u=>o`<option value=${u.id} ?selected=${t.cigar===u.id}>${x(u)}</option>`)}
              <option value=${E} ?selected=${t.cigar===E}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===E?o`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${u=>this.setLine(i,{newCigar:u.target.values})}
            ></vitola-cigar-fields>`:d}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${u=>this.setLine(i,{packaging:u.target.value})}>
              ${gi.map(u=>o`<option value=${u} ?selected=${t.packaging===u}>${_(u)}</option>`)}
            </select>
          </label>
          ${h?o`${this.lineInput(i,"packs",vi[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(i,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:d}
          ${this.input(t.quantity,u=>this.setLine(i,{quantity:u,quantityTyped:u!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(i,"gifted_by","Gift from"):this.lineInput(i,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?o`${this.lineInput(i,"box_code","Box code")} ${this.lineInput(i,"box_date","Box date","date")}`:d}
        </div>
        ${!isNaN(c)&&r?o`<div class="muted">${L(this.hass,c/r,this._order.currency)} per stick</div>`:d}

        <h4>Put them in</h4>
        ${t.places.map((u,m)=>this.renderPlace(i,m,u,t.places.length))}
        <div class="row">
          <span class="grow muted ${r&&l!==r?"bad":""}">
            ${r?`${l} of ${r} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(i,!1)}>Split</button>
          ${p?d:o`<button class="link" @click=${()=>this.addPlace(i,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(i,"notes","Notes","text",{class:"wide"})}
      </div>
    `}renderPlace(t,i,s,n){let r=this.index.data.humidors.filter(p=>!p.archived),l=this.index.humidors.get(s.humidor_id),c=s.humidor_id===M,h=this._lines[t].places.some((p,u)=>u!==i&&p.humidor_id===M);return o`<div class="placement">
      <label class="field">
        ${c?"Where":"Humidor"}
        <select @change=${p=>this.setPlace(t,i,{humidor_id:p.target.value,shelf:"",compartment:""})}>
          ${r.map(p=>o`<option value=${p.id} ?selected=${p.id===s.humidor_id}>${p.name}</option>`)}
          ${h?d:o`<option value=${M} ?selected=${c}>Given away</option>`}
        </select>
      </label>
      ${c?o`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${s.to}
              @input=${p=>this.setPlace(t,i,{to:p.target.value})}
            />
          </label>`:l?.shelves.length?yt(l,s,p=>this.setPlace(t,i,p)):o`<span></span>`}
      <label class="field qty">
        Sticks
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${s.quantity}
          @input=${p=>this.setPlace(t,i,{quantity:p.target.value})}
        />
      </label>
      ${n>1?o`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,i)}>✕</button>`:d}
    </div>`}toLine(t,i,s){let n=this._order,r=this._lines.length>1?`Cigar ${i+1}: `:"";if(!t.cigar)return`${r}Pick a cigar or add a new one.`;if(t.cigar===E&&!t.newCigar.brand?.trim())return`${r}The new cigar needs a brand.`;let l=S(t.quantity);if(l<1)return`${r}How many sticks?`;let c=u=>u.trim()===""?null:Number(u),h=t.places.filter(u=>u.humidor_id!==M).map(u=>({humidor_id:u.humidor_id,shelf:u.shelf||null,compartment:u.shelf&&u.compartment||null,quantity:S(u.quantity)})),p=t.places.find(u=>u.humidor_id===M);return{purchase:{cigar_id:t.cigar===E?"new":t.cigar,store_id:s,product_url:t.product_url.trim()||null,order_number:n.order_number,packaging:t.packaging,pack_size:wt.includes(t.packaging)?c(t.pack_size):null,quantity:l,price_total:t.packaging==="gift"?null:c(t.price_total),currency:n.currency.trim()||null,ordered_on:n.ordered_on||null,received_on:n.received_on||null,into_humidor_on:n.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes},placements:h,...t.cigar===E?{new_cigar:t.newCigar}:{},...p?{given_away:{quantity:S(p.quantity),to:p.to.trim()}}:{}}}static{this.styles=[y,b`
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
    `]}};$("vitola-purchase-form",Yt);var bi=["single","pack","box","sampler","gift"],Pe=["pack","box","sampler"],$i=["online","brick_and_mortar","duty_free","private"],Ne="",It="__new__",R=a=>a==null?"":String(a),Zt=class extends f{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===It&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let i=n=>n.trim()===""?null:Number(n),s={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:Pe.includes(t.packaging)?i(t.pack_size):null,price_total:t.packaging==="gift"?null:i(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes};this._busy=!0;try{let n=t.store||null;if(t.store===It){let r=await v.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});n=r.id,this._f={...t,store:r.id}}await v.update(this.hass,"purchase",this.purchaseId,{...s,store_id:n}),I(this)}catch(n){this._error=w(n)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??Ne,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:R(t.product_url),packaging:t.packaging,pack_size:R(t.pack_size),price_total:R(t.price_total),currency:R(t.currency),ordered_on:R(t.ordered_on),received_on:R(t.received_on),into_humidor_on:R(t.into_humidor_on),box_code:t.box_code,box_date:R(t.box_date),gifted_by:t.gifted_by,notes:t.notes})}set(t,i){this._f={...this._f,[t]:i}}input(t,i,s="text",n={}){return o`<label class="field ${n.class??""}">
      ${i}
      <input
        type=${s}
        inputmode=${n.inputmode??(s==="number"?"decimal":"text")}
        placeholder=${n.placeholder??""}
        min=${n.min??""}
        step=${n.step??"any"}
        .value=${this._f[t]}
        @input=${r=>this.set(t,r.target.value)}
      />
    </label>`}select(t,i,s){return o`<label class="field">
      ${i}
      <select @change=${n=>this.set(t,n.target.value)}>
        ${s.map(([n,r])=>o`<option value=${n} ?selected=${this._f[t]===n}>${r}</option>`)}
      </select>
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),i=this._f;if(!t||!i)return o`<div class="card">This purchase was deleted.</div>`;let s=this.index.cigars.get(t.cigar_id),n=Pe.includes(i.packaging),r=parseFloat(i.price_total),l=[[Ne,"None"],...this.index.data.stores.map(c=>[c.id,c.name]),[It,"New store\u2026"]];return o`
      <div class="card">
        <h3>${x(s)}</h3>
        <p class="muted">
          ${t.quantity} sticks. To correct the count, fix it on the stick in its humidor.
          ${t.order_id?"Changes here apply to this cigar only, not the rest of its order.":d}
        </p>
      </div>

      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          ${this.select("store","Store",l)} ${this.input("order_number","Order number")}
          ${i.store===It?o`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",$i.map(c=>[c,_(c)]))}`:d}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
        </div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",bi.map(c=>[c,_(c)]))}
          ${n?this.input("pack_size",`Sticks per ${i.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):d}
          ${i.packaging==="gift"?this.input("gifted_by","Gift from"):o`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${i.packaging==="box"?o`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:d}
        </div>
        ${i.packaging!=="gift"&&!isNaN(r)?o`<div class="muted">${L(this.hass,r/t.quantity,i.currency||null)} per stick</div>`:d}
        <label class="field">
          Notes
          <textarea .value=${i.notes} @input=${c=>this.set("notes",c.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>I(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}static{this.styles=[y,b`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};$("vitola-purchase-edit-form",Zt);var yi=["indoor","outdoor","covered_outdoor"],xi=["straight","v_cut","punch","none"],wi=["torch","soft_flame","cedar","matches"],ki=["even","some_correction","canoe","tunnel"],Ii=["flaky","medium","firm"],Ti=["yes","maybe","no"],Jt=[1,2,3,4,5],Si=["Tight","Firm","Right","Easy","Loose"],Ei=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],Ai=["Light","Light\u2013med","Medium","Med\u2013full","Full"],Ci=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],P="new",Xt=()=>({flavors:[],strength:null,body:null,notes:""}),Oe=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:Xt(),second:Xt(),final:Xt()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),Qt=class extends f{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==P)return void(this._error="Pick what you're smoking.");if(this._source===P&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:i,purchase_id:s,humidor_id:n,...r}=this._v,l={...r,started_at:Bt(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:Ee(this.index.settings,this._score)};this._busy=!0;try{let c;if(this.editing)c=await v.update(this.hass,"review",this.route.id,l);else{let h=this.holdingId;!h&&this._source!==P&&Object.assign(l,{cigar_id:this.cigarId,purchase_id:s,humidor_id:n}),c=await v.logReview(this.hass,l,{holding_id:h,new_cigar:this._source===P?this._newCigar:void 0,fill_conditions:!this._fetched})}g(this,{view:"review",id:c.id},!0)}catch(c){this._error=w(c)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await v.remove(this.hass,"review",this.route.id),g(this,{view:"journal"},!0)}catch(t){this._error=w(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:n,created_at:r,updated_at:l,created_by:c,smoked_by:h,started_at:p,...u}=t;this._v=structuredClone({...Oe(),...u}),this._started=Ot(p),this._score=bt(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.keys(t.conditions)),this._fetched=!0;return}this._v=Oe(),this._started=Ot(null);let i=this.index.reviewsOf()[0],s=i?.place_id&&this.index.places.get(i.place_id)||this.index.data.places[0];if(s&&(this._v={...this._v,place_id:s.id,setting:s.setting}),this.route.purchaseId){let n=this.index.purchases.get(this.route.purchaseId);n&&(this._v={...this._v,cigar_id:n.cigar_id,purchase_id:n.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":P);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,i){this._v={...this._v,[t]:i}}setThird(t,i){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...i}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await v.conditions(this.hass,{place_id:this._v.place_id,started_at:Bt(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting}),i={};for(let[s,n]of Object.entries(this._v.conditions))this._edited.has(s)&&(i[s]=n);for(let[s,n]of Object.entries(t))this._edited.has(s)||(i[s]=n);this.set("conditions",i),this._fetched=!0}catch(t){this._error=w(t)}finally{this._fetching=!1}}}conditionKeys(){let i=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let s of Object.keys(W))this._v.conditions[s]&&!i.includes(s)&&i.push(s);return i}defaultUnit(t){let i=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?i.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?i.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,i){let s={...this._v.conditions};if(this._edited.add(t),i.trim()==="")delete s[t];else{let n=t==="condition"?i:Number(i);if(t!=="condition"&&Number.isNaN(n))return;s[t]={value:n,unit:s[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",s)}render(){let t=this._v,i=t.place_id?this.index.places.get(t.place_id):void 0,s=this.index.settings,n=Number(s.score_scale);return o`
      ${this.renderStick()}

      <div class="card">
        <h3>When and where</h3>
        <div class="fields">
          <label class="field started">
            Started
            <input
              type="datetime-local"
              .value=${this._started}
              @change=${r=>{this._started=r.target.value,this.fetchConditions()}}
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
              @input=${r=>{let l=r.target.value;this.set("duration_min",l===""?null:parseInt(l,10))}}
            />
          </label>
          <label class="field wide">
            Place
            <select
              @change=${r=>{let l=r.target.value||null;if(l==="__new__")return g(this,{view:"place-form"});this._v={...this._v,place_id:l,setting:l?this.index.places.get(l).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(r=>o`<option value=${r.id} ?selected=${r.id===t.place_id}>${r.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${T(yi,t.setting,r=>{this.set("setting",r),this.fetchConditions()})}
        <div class="fields spaced">
          <label class="field wide">
            Occasion
            <input .value=${t.occasion} placeholder="After dinner" @input=${r=>this.set("occasion",r.target.value)} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Conditions</h3>
          ${this._fetching?o`<span class="muted">Reading…</span>`:o`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>Fill from Home Assistant</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(r=>{let l=t.conditions[r];return o`<label class="field">
              ${W[r]}${l?.unit&&r!=="condition"?o` (${l.unit})`:d}
              <input
                type=${r==="condition"?"text":"number"}
                inputmode=${r==="condition"?"text":"decimal"}
                step="any"
                .value=${l?.value==null?"":String(l.value)}
                @change=${c=>this.editCondition(r,c.target.value)}
              />
              ${l?.source&&l.source!=="manual"?o`<span class="source">${r==="humidor_humidity_7d"?st(r,l)+" \xB7 ":""}${this.hass.states[l.source]?.attributes.friendly_name??l.source}</span>`:d}
            </label>`})}
        </div>
        ${this.conditionsNote(i)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${tt.map(r=>o`<button role="tab" aria-selected=${this._third===r?"true":"false"} @click=${()=>this._third=r}>
              ${_(r)}${t.thirds[r].flavors.length?o` <span class="chip">${t.thirds[r].flavors.length}</span>`:d}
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
            max=${n}
            step=${n===100?1:.5}
            .value=${String(this._score??n*.8)}
            class=${this._score==null?"unset":""}
            @input=${r=>this._score=Number(r.target.value)}
          />
          <input
            class="score-box"
            type="number"
            inputmode="decimal"
            min="0"
            max=${n}
            step=${n===100?1:.5}
            placeholder="–"
            .value=${this._score==null?"":String(this._score)}
            @input=${r=>{let l=r.target.value;this._score=l===""?null:Number(l)}}
          />
          <span class="muted">/ ${n}</span>
        </div>
        <div class="field-label">Would buy again</div>
        ${T(Ti,t.would_buy_again,r=>this.set("would_buy_again",r))}
        <label class="check">
          <input type="checkbox" .checked=${t.favorite} @change=${r=>this.set("favorite",r.target.checked)} />
          Favorite
        </label>
        <div class="fields">
          ${this.text("aroma","Aroma")} ${this.text("retrohale","Retrohale")} ${this.text("finish","Finish")}
          <label class="field wide">
            Summary
            <textarea .value=${t.summary} @input=${r=>this.set("summary",r.target.value)}></textarea>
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
          @photos-changed=${r=>this.set("photo_ids",r.detail)}
        ></vitola-photos>
      </div>

      <details class="card">
        <summary><h3>Pairing and prep</h3></summary>
        <div class="fields">
          <label class="field">
            Drink
            <input list="drinks" .value=${t.pairing_drink} @input=${r=>this.set("pairing_drink",r.target.value)} />
            <datalist id="drinks">${Ci.map(r=>o`<option value=${r}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${T(xi,t.cut,r=>this.set("cut",r),{label:r=>r==="v_cut"?"V-cut":_(r)})}
        <div class="field-label">Light</div>
        ${T(wi,t.light,r=>this.set("light",r))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${T(Jt,t.draw,r=>this.set("draw",r),{label:r=>Si[r-1]})}
        <div class="field-label">Burn</div>
        ${T(ki,t.burn,r=>this.set("burn",r))}
        <div class="field-label">Ash</div>
        ${T(Ii,t.ash_firmness,r=>this.set("ash_firmness",r))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${this.editing?o`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:d}
        <button @click=${()=>I(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this.holdingId?"Save and take from stock":"Save review"}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let s=this.index.cigars.get(this._v.cigar_id);return o`<div class="card">
        <h2>${x(s)}</h2>
        ${this.route.purchaseId?o`<span class="muted">Already taken out of stock.</span>`:d}
        ${this.route.cigarId?o`<span class="muted">Not from your humidors; stock is not changed.</span>`:d}
      </div>`}if(this.route.holdingId){let s=this.index.holdings.get(this.route.holdingId);return s?o`<div class="card">
        <h2>${x(this.index.cigarOf(s))}</h2>
        <span class="muted">${this.holdingText(s.id,!1)} · one stick comes out of stock when you save.</span>
      </div>`:o`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((s,n)=>x(this.index.cigarOf(s)).localeCompare(x(this.index.cigarOf(n)))),i=[...this.index.data.cigars].sort((s,n)=>x(s).localeCompare(x(n)));return o`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${s=>{this._source=s.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${t.length?o`<optgroup label="From my humidors">
                ${t.map(s=>o`<option value=${"h:"+s.id} ?selected=${this._source==="h:"+s.id}>${this.holdingText(s.id,!0)}</option>`)}
              </optgroup>`:d}
          <optgroup label="Not from my humidors">
            ${i.map(s=>o`<option value=${"c:"+s.id} ?selected=${this._source==="c:"+s.id}>${x(s)}</option>`)}
            <option value=${P} ?selected=${this._source===P}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?o`<span class="muted">One stick comes out of stock when you save.</span>`:d}
      ${this._source.startsWith("c:")?o`<span class="muted">Stock is not changed.</span>`:d}
      ${this._source===P?o`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${s=>this._newCigar=s.target.values}
          ></vitola-cigar-fields>`:d}
    </div>`}holdingText(t,i){let s=this.index.holdings.get(t),r=[this.index.humidors.get(s.humidor_id)?.name,$t(s.shelf,s.compartment)].filter(Boolean).join(" \xB7 ");return i?`${x(this.index.cigarOf(s))} \u2014 ${r} (${s.quantity})`:r}conditionsNote(t){if(!t)return o`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home)return o`<p class="muted">Away from home nothing is filled in yet; type what you know.</p>`;let i=this._v.setting&&this._v.setting!=="indoor",s=[];return!t.temperature_entity&&!t.humidity_entity&&!(i&&this.index.settings.weather_entity)&&s.push(o`Link sensors to ${t.name}${i?o`, or pick a weather entity in settings,`:d} to fill these in.`),this.index.data.recorder||s.push(o` The recorder is off, so only a smoke happening now can be filled.`),s.length?o`<p class="muted">${s}</p>`:d}renderThird(t){let i=this._v.thirds[t],s=new Map(i.flavors.map(r=>[r.tag,r.intensity])),n=r=>{let l=((s.get(r)??0)+1)%4,c=i.flavors.filter(h=>h.tag!==r);l&&c.push({tag:r,intensity:l}),this.setThird(t,{flavors:c})};return o`
      <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
      ${this.index.flavorGroups.map(([r,l])=>o`<div class="group">
          <span class="group-name">${r==="mine"?"Yours":_(r.split("_").join(" / "))}</span>
          <div class="flavors">
            ${l.map(c=>{let h=s.get(c)??0;return o`<button class="flavor level-${h}" aria-pressed=${h?"true":"false"} @click=${()=>n(c)}>
                ${c}${h?o`<span class="dots">${"\u2022".repeat(h)}</span>`:d}
              </button>`})}
          </div>
        </div>`)}
      <div class="field-label">Strength</div>
      ${T(Jt,i.strength,r=>this.setThird(t,{strength:r}),{label:r=>Ei[r-1]})}
      <div class="field-label">Body</div>
      ${T(Jt,i.body,r=>this.setThird(t,{body:r}),{label:r=>Ai[r-1]})}
      <label class="field spaced">
        Notes
        <textarea .value=${i.notes} @input=${r=>this.setThird(t,{notes:r.target.value})}></textarea>
      </label>
    `}text(t,i,s=""){return o`<label class="field">
      ${i}
      <input .value=${this._v[t]} placeholder=${s} @input=${n=>this.set(t,n.target.value)} />
    </label>`}static{this.styles=[y,b`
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
    `]}};$("vitola-review-form",Qt);var Hi=["Tight","Firm","Just right","Easy","Loose"],Li=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],Mi=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],te=class extends f{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return o`<div class="card">This review was deleted.</div>`;let i=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,n=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,r=this.index.settings,l=[Ae(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],c=[s?.name,t.setting&&s?.setting!==t.setting?_(t.setting).toLowerCase():""],h=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":_(t.cut)],["Light",_(t.light)],["From",n?n.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,m])=>m),p=[["Draw",t.draw?Hi[t.draw-1]:""],["Burn",_(t.burn)],["Ash",[_(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,m])=>m),u=Object.entries(t.conditions).filter(([m,k])=>W[m]&&st(m,k));return o`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${m=>this.go(m,t.cigar_id)}>${x(i)}</a></h2>
            <div class="muted">${l.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${c.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?o`<span class="score big">${j(r,t.score)}</span>`:d}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?o`<span class="chip">Buy again: ${t.would_buy_again}</span>`:d}
          ${t.tags.map(m=>o`<span class="chip">${m}</span>`)}
        </div>
        ${t.summary?o`<p class="summary">${t.summary}</p>`:d}
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}

      ${t.photo_ids.length?o`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:d}

      ${tt.some(m=>this.hasThird(t,m))?o`<div class="card">
            ${tt.filter(m=>this.hasThird(t,m)).map(m=>{let k=t.thirds[m],N=[k.strength?`strength ${Li[k.strength-1].toLowerCase()}`:"",k.body?`body ${Mi[k.body-1].toLowerCase()}`:""];return o`<div class="third">
                <h3>${_(m)} third</h3>
                <div class="flavors">
                  ${[...k.flavors].sort((nt,Be)=>Be.intensity-nt.intensity).map(nt=>o`<span class="flavor level-${nt.intensity}">${nt.tag}</span>`)}
                </div>
                ${N.some(Boolean)?o`<div class="muted">${N.filter(Boolean).join(" \xB7 ")}</div>`:d}
                ${k.notes?o`<p class="notes">${k.notes}</p>`:d}
              </div>`})}
          </div>`:d}

      ${h.length||p.length?o`<div class="card">
            ${h.length?o`<dl>${h.map(([m,k])=>o`<dt>${m}</dt><dd>${k}</dd>`)}</dl>`:d}
            ${p.length?o`<h3>Construction</h3>
                  <dl>${p.map(([m,k])=>o`<dt>${m}</dt><dd>${k}</dd>`)}</dl>`:d}
          </div>`:d}

      ${u.length?o`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${u.map(([m,k])=>o`<dt>${W[m]}</dt>
                  <dd>${st(m,k)}${k.source==="manual"?o` <span class="muted">(typed)</span>`:d}</dd>`)}
            </dl>
          </div>`:d}

      <div class="actions">
        <button class="primary" @click=${()=>g(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,i){let s=t.thirds[i];return!!(s.flavors.length||s.strength||s.body||s.notes)}go(t,i){t.preventDefault(),g(this,{view:"cigar",id:i})}async toggleFavorite(t){try{await v.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(i){this._error=w(i)}}static{this.styles=[y,b`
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
    `]}};$("vitola-review-view",te);var Ri=["100","10","5"],Pi={100:"100 points",10:"10 points",5:"5 stars"},ee=class extends f{constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let i=this._flavor.trim().toLowerCase(),s=this.index.settings.custom_flavors,n=Object.values(this.index.data.flavor_wheel).flat();if(!i||s.includes(i)||n.includes(i)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...s,i]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await v.settings(this.hass,t)}catch(i){this._error=w(i)}}render(){let t=this.index.settings;return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}

      <div class="card">
        <h3>Score</h3>
        ${T(Ri,t.score_scale,i=>i&&this.save({score_scale:i}),{clearable:!1,label:i=>Pi[i]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${G(this.hass,"Weather entity",t.weather_entity,i=>i.startsWith("weather."),i=>this.save({weather_entity:i}))}
        </div>
        <p class="muted">Used for outdoor smokes at home: temperature, humidity, wind, gusts and the weather at the time.</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Places</h3>
          <button class="link" @click=${()=>g(this,{view:"place-form"})}>Add place</button>
        </div>
        ${this.index.data.places.map(i=>{let s=[i.temperature_entity,i.humidity_entity,i.pm25_entity].filter(Boolean).length;return o`<div class="line" @click=${()=>g(this,{view:"place-form",id:i.id})}>
            <span class="grow">${i.name}</span>
            <span class="muted">${_(i.setting)}${i.is_home?s?` \xB7 ${s} sensor${s>1?"s":""}`:" \xB7 home":" \xB7 away"}</span>
          </div>`})}
      </div>

      <div class="card">
        <h3>Your flavors</h3>
        <p class="muted">Added to the flavor wheel under "Yours".</p>
        <div class="row wrap chips">
          ${t.custom_flavors.map(i=>o`<span class="chip">${i}
              <button class="link x" aria-label=${`Remove ${i}`} @click=${()=>this.save({custom_flavors:t.custom_flavors.filter(s=>s!==i)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder="e.g. barnyard" @input=${i=>this._flavor=i.target.value} />
          <button type="submit">Add</button>
        </form>
      </div>
    `}static{this.styles=[y,b`
      h3 {
        margin-top: 0;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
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
    `]}};$("vitola-settings-view",ee);var ie=class extends f{constructor(){super(...arguments);this.narrow=!1;this._error=""}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=v.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=w(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new vt(await v.data(this.hass)),this._error=""}catch(t){this._error=w(t)}}get current(){return He(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return x(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"journal":return"Vitola";case"settings":return"Settings";case"place-form":return t.id?"Edit place":"Add place";case"review":{let i=this._index?.reviews.get(t.id);return i?x(this._index?.cigars.get(i.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke"}}render(){let t=this.current,i=t.view==="humidors"||t.view==="journal";return o`
      <header>
        ${i?o`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:o`<button class="icon" aria-label="Back" @click=${()=>I(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${i?o`<button class="icon" aria-label="Settings" @click=${()=>g(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:d}
      </header>
      ${i?o`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>g(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>g(this,{view:"journal"},!0)}>Journal</button>
          </nav>`:d}
      <main>
        ${this._error?o`<div class="error-box">${this._error}</div>`:d}
        ${this._index?this.renderView(t,this._index):this._error?d:o`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderFab(t){let i=this._index;if(!i)return d;let s=o`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&i.data.humidors.length?o`<button class="fab primary" @click=${()=>g(this,{view:"purchase"})}>${s} Add purchase</button>`:t.view==="journal"&&i.data.reviews.length?o`<button class="fab primary" @click=${()=>g(this,{view:"review-form"})}>${s} Log a smoke</button>`:d}renderView(t,i){switch(t.view){case"humidors":return o`<vitola-humidors-view .hass=${this.hass} .index=${i}></vitola-humidors-view>`;case"cigar":return o`<vitola-cigar-view .hass=${this.hass} .index=${i} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return o`<vitola-purchase-form
          .hass=${this.hass}
          .index=${i}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
        ></vitola-purchase-form>`;case"purchase-edit":return o`<vitola-purchase-edit-form .hass=${this.hass} .index=${i} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return o`<vitola-humidor-form .hass=${this.hass} .index=${i} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return o`<vitola-cigar-form .hass=${this.hass} .index=${i} .cigarId=${t.id}></vitola-cigar-form>`;case"journal":return o`<vitola-journal-view .hass=${this.hass} .index=${i}></vitola-journal-view>`;case"settings":return o`<vitola-settings-view .hass=${this.hass} .index=${i}></vitola-settings-view>`;case"place-form":return o`<vitola-place-form .hass=${this.hass} .index=${i} .placeId=${t.id}></vitola-place-form>`;case"review":return o`<vitola-review-view .hass=${this.hass} .index=${i} .reviewId=${t.id}></vitola-review-view>`;case"review-form":return ke(this.route?.path??"",o`<vitola-review-form .hass=${this.hass} .index=${i} .route=${t}></vitola-review-form>`)}}static{this.styles=[y,b`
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
    `]}};$("vitola-panel",ie);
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
