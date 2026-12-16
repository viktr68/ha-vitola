function I(n,s){customElements.get(n)||customElements.define(n,s)}var ee=globalThis,ie=ee.ShadowRoot&&(ee.ShadyCSS===void 0||ee.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Te=Symbol(),Pi=new WeakMap,Ft=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==Te)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(ie&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Pi.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Pi.set(t,s))}return s}toString(){return this.cssText}},Hi=n=>new Ft(typeof n=="string"?n:n+"",void 0,Te),k=(n,...s)=>{let t=n.length===1?n[0]:s.reduce((e,i,r)=>e+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new Ft(t,n,Te)},Mi=(n,s)=>{if(ie)n.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=ee.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,n.appendChild(e)}},Ee=ie?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return Hi(t)})(n):n;var{is:Js,defineProperty:Zs,getOwnPropertyDescriptor:Qs,getOwnPropertyNames:Xs,getOwnPropertySymbols:tr,getPrototypeOf:er}=Object,se=globalThis,Ai=se.trustedTypes,ir=Ai?Ai.emptyScript:"",sr=se.reactiveElementPolyfillSupport,jt=(n,s)=>n,Ce={toAttribute(n,s){switch(s){case Boolean:n=n?ir:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let t=n;switch(s){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},Ni=(n,s)=>!Js(n,s),Ri={attribute:!0,type:String,converter:Ce,reflect:!1,useDefault:!1,hasChanged:Ni};Symbol.metadata??=Symbol("metadata"),se.litPropertyMetadata??=new WeakMap;var ht=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=Ri){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&Zs(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:r}=Qs(this.prototype,s)??{get(){return this[t]},set(a){this[t]=a}};return{get:i,set(a){let l=i?.call(this);r?.call(this,a),this.requestUpdate(s,l,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Ri}static _$Ei(){if(this.hasOwnProperty(jt("elementProperties")))return;let s=er(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(jt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(jt("properties"))){let t=this.properties,e=[...Xs(t),...tr(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(Ee(i))}else s!==void 0&&t.push(Ee(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Mi(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:Ce).toAttribute(t,e.type);this._$Em=s,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let r=e.getPropertyOptions(i),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Ce;this._$Em=i;let l=a.fromAttribute(t,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(s,t,e,i=!1,r){if(s!==void 0){let a=this.constructor;if(i===!1&&(r=this[s]),e??=a.getPropertyOptions(s),!((e.hasChanged??Ni)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(a._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:r},a){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,a??t??this[s]),r!==!0||a!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,r]of e){let{wrapped:a}=r,l=this[i];a!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};ht.elementStyles=[],ht.shadowRootOptions={mode:"open"},ht[jt("elementProperties")]=new Map,ht[jt("finalized")]=new Map,sr?.({ReactiveElement:ht}),(se.reactiveElementVersions??=[]).push("2.1.2");var Pe=globalThis,Oi=n=>n,re=Pe.trustedTypes,Di=re?re.createPolicy("lit-html",{createHTML:n=>n}):void 0,He="$lit$",ut=`lit$${Math.random().toFixed(9).slice(2)}$`,Me="?"+ut,rr=`<${Me}>`,kt=document,Ut=()=>kt.createComment(""),Wt=n=>n===null||typeof n!="object"&&typeof n!="function",Ae=Array.isArray,Ui=n=>Ae(n)||typeof n?.[Symbol.iterator]=="function",Le=`[ 	
\f\r]`,qt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Bi=/-->/g,zi=/>/g,wt=RegExp(`>|${Le}(?:([^\\s"'>=/]+)(${Le}*=${Le}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Fi=/'/g,ji=/"/g,Wi=/^(?:script|style|textarea|title)$/i,Re=n=>(s,...t)=>({_$litType$:n,strings:s,values:t}),o=Re(1),q=Re(2),Dn=Re(3),St=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),qi=new WeakMap,xt=kt.createTreeWalker(kt,129);function Gi(n,s){if(!Ae(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Di!==void 0?Di.createHTML(s):s}var Vi=(n,s)=>{let t=n.length-1,e=[],i,r=s===2?"<svg>":s===3?"<math>":"",a=qt;for(let l=0;l<t;l++){let c=n[l],d,u,p=-1,g=0;for(;g<c.length&&(a.lastIndex=g,u=a.exec(c),u!==null);)g=a.lastIndex,a===qt?u[1]==="!--"?a=Bi:u[1]!==void 0?a=zi:u[2]!==void 0?(Wi.test(u[2])&&(i=RegExp("</"+u[2],"g")),a=wt):u[3]!==void 0&&(a=wt):a===wt?u[0]===">"?(a=i??qt,p=-1):u[1]===void 0?p=-2:(p=a.lastIndex-u[2].length,d=u[1],a=u[3]===void 0?wt:u[3]==='"'?ji:Fi):a===ji||a===Fi?a=wt:a===Bi||a===zi?a=qt:(a=wt,i=void 0);let m=a===wt&&n[l+1].startsWith("/>")?" ":"";r+=a===qt?c+rr:p>=0?(e.push(d),c.slice(0,p)+He+c.slice(p)+ut+m):c+ut+(p===-2?l:m)}return[Gi(n,r+(n[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},Gt=class n{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let r=0,a=0,l=s.length-1,c=this.parts,[d,u]=Vi(s,t);if(this.el=n.createElement(d,e),xt.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=xt.nextNode())!==null&&c.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(He)){let g=u[a++],m=i.getAttribute(p).split(ut),_=/([.?@])?(.*)/.exec(g);c.push({type:1,index:r,name:_[2],strings:m,ctor:_[1]==="."?ae:_[1]==="?"?oe:_[1]==="@"?le:Tt}),i.removeAttribute(p)}else p.startsWith(ut)&&(c.push({type:6,index:r}),i.removeAttribute(p));if(Wi.test(i.tagName)){let p=i.textContent.split(ut),g=p.length-1;if(g>0){i.textContent=re?re.emptyScript:"";for(let m=0;m<g;m++)i.append(p[m],Ut()),xt.nextNode(),c.push({type:2,index:++r});i.append(p[g],Ut())}}}else if(i.nodeType===8)if(i.data===Me)c.push({type:2,index:r});else{let p=-1;for(;(p=i.data.indexOf(ut,p+1))!==-1;)c.push({type:7,index:r}),p+=ut.length-1}r++}}static createElement(s,t){let e=kt.createElement("template");return e.innerHTML=s,e}};function It(n,s,t=n,e){if(s===St)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,r=Wt(s)?void 0:s._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=It(n,i._$AS(n,s.values),i,e)),s}var ne=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??kt).importNode(t,!0);xt.currentNode=i;let r=xt.nextNode(),a=0,l=0,c=e[0];for(;c!==void 0;){if(a===c.index){let d;c.type===2?d=new Pt(r,r.nextSibling,this,s):c.type===1?d=new c.ctor(r,c.name,c.strings,this,s):c.type===6&&(d=new ce(r,this,s)),this._$AV.push(d),c=e[++l]}a!==c?.index&&(r=xt.nextNode(),a++)}return xt.currentNode=kt,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},Pt=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=It(this,s,t),Wt(s)?s===h||s==null||s===""?(this._$AH!==h&&this._$AR(),this._$AH=h):s!==this._$AH&&s!==St&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):Ui(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==h&&Wt(this._$AH)?this._$AA.nextSibling.data=s:this.T(kt.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=Gt.createElement(Gi(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new ne(i,this),a=r.u(this.options);r.p(t),this.T(a),this._$AH=r}}_$AC(s){let t=qi.get(s.strings);return t===void 0&&qi.set(s.strings,t=new Gt(s)),t}k(s){Ae(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let r of s)i===t.length?t.push(e=new n(this.O(Ut()),this.O(Ut()),this,this.options)):e=t[i],e._$AI(r),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=Oi(s).nextSibling;Oi(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},Tt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=h}_$AI(s,t=this,e,i){let r=this.strings,a=!1;if(r===void 0)s=It(this,s,t,0),a=!Wt(s)||s!==this._$AH&&s!==St,a&&(this._$AH=s);else{let l=s,c,d;for(s=r[0],c=0;c<r.length-1;c++)d=It(this,l[e+c],t,c),d===St&&(d=this._$AH[c]),a||=!Wt(d)||d!==this._$AH[c],d===h?s=h:s!==h&&(s+=(d??"")+r[c+1]),this._$AH[c]=d}a&&!i&&this.j(s)}j(s){s===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},ae=class extends Tt{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===h?void 0:s}},oe=class extends Tt{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==h)}},le=class extends Tt{constructor(s,t,e,i,r){super(s,t,e,i,r),this.type=5}_$AI(s,t=this){if((s=It(this,s,t,0)??h)===St)return;let e=this._$AH,i=s===h&&e!==h||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,r=s!==h&&(e===h||i);i&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},ce=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){It(this,s)}},Ki={M:He,P:ut,A:Me,C:1,L:Vi,R:ne,D:Ui,V:It,I:Pt,H:Tt,N:oe,U:le,B:ae,F:ce},nr=Pe.litHtmlPolyfillSupport;nr?.(Gt,Pt),(Pe.litHtmlVersions??=[]).push("3.3.3");var Yi=(n,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let r=t?.renderBefore??null;e._$litPart$=i=new Pt(s.insertBefore(Ut(),r),r,void 0,t??{})}return i._$AI(n),i};var Ne=globalThis,w=class extends ht{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Yi(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return St}};w._$litElement$=!0,w.finalized=!0,Ne.litElementHydrateSupport?.({LitElement:w});var ar=Ne.litElementPolyfillSupport;ar?.({LitElement:w});(Ne.litElementVersions??=[]).push("4.2.2");var Ji=n=>(...s)=>({_$litDirective$:n,values:s}),de=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var{I:Xn}=Ki;var or={},Zi=(n,s=or)=>n._$AH=s;var Oe=Ji(class extends de{constructor(){super(...arguments),this.key=h}render(n,s){return this.key=n,s}update(n,[s,t]){return s!==this.key&&(Zi(n),this.key=s),t}});function ft(n){return n?.band_photo_id??n?.photo_ids?.[0]}var pt=["first","second","final"],De=8*1024*1024,y={data:n=>n.callWS({type:"vitola/data"}),subscribe:(n,s)=>n.connection.subscribeMessage(s,{type:"vitola/subscribe"}),create:(n,s,t)=>n.callWS({type:"vitola/create",record_type:s,values:t}),update:(n,s,t,e)=>n.callWS({type:"vitola/update",record_type:s,record_id:t,values:e}),remove:(n,s,t)=>n.callWS({type:"vitola/delete",record_type:s,record_id:t}),addPurchase:(n,s,t,e)=>n.callWS({type:"vitola/add_purchase",purchase:s,placements:t,...e?{new_cigar:e}:{}}),addOrder:(n,s)=>n.callWS({type:"vitola/add_order",lines:s}),move:(n,s,t,e,i,r)=>n.callWS({type:"vitola/move",holding_id:s,humidor_id:t,shelf:e,compartment:i,quantity:r}),takeOut:(n,s,t,e,i)=>n.callWS({type:"vitola/remove",holding_id:s,quantity:t,reason:e,...i?{to:i}:{}}),adjust:(n,s,t)=>n.callWS({type:"vitola/adjust",holding_id:s,quantity:t}),logReview:(n,s,t={})=>n.callWS({type:"vitola/log_review",review:s,...t}),conditions:(n,s)=>n.callWS({type:"vitola/conditions",...s}),smokeStart:(n,s)=>n.callWS({type:"vitola/smoke/start",...s}),smokeUpdate:(n,s,t)=>n.callWS({type:"vitola/smoke/update",session_id:s,values:t}),smokeMark:(n,s,t)=>n.callWS({type:"vitola/smoke/mark",session_id:s,third:t}),smokeFinish:(n,s,t)=>n.callWS({type:"vitola/smoke/finish",session_id:s,...t!=null?{duration_min:t}:{}}),smokeCancel:(n,s)=>n.callWS({type:"vitola/smoke/cancel",session_id:s}),settings:(n,s)=>n.callWS({type:"vitola/settings",values:s}),stats:(n,s)=>n.callWS({type:"vitola/stats",period:s}),readLink:(n,s)=>n.callWS({type:"vitola/read_link",url:s}),linkImage:(n,s)=>n.callWS({type:"vitola/link_image",url:s}),importStart:n=>n.callWS({type:"vitola/import/start"}),importPreview:(n,s)=>n.callWS({type:"vitola/import/preview",session:s}),importCommit:(n,s,t)=>n.callWS({type:"vitola/import/commit",session:s,...t}),importCancel:(n,s)=>n.callWS({type:"vitola/import/cancel",session:s}),importUndo:(n,s)=>n.callWS({type:"vitola/import/undo",import_id:s}),async importFile(n,s,t,e){for(let i=0;i<t.size||i===0;i+=De){let r=t.slice(i,i+De),a=`/api/vitola/import/${s}?name=${encodeURIComponent(t.name)}&offset=${i}`,l=await n.fetchWithAuth(a,{method:"POST",body:r});if(!l.ok){let c=await l.json().catch(()=>({}));throw new Error(c.message||l.statusText)}if(e(Math.min(i+De,t.size)),t.size===0)break}},async download(n,s){let{path:t}=await n.callWS({type:"auth/sign_path",path:`/api/vitola/export/${s}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(n,s,t,e="photo.jpg"){let i=new FormData;i.append("file",s,e),i.append("kind",t);let r=await n.fetchWithAuth("/api/vitola/photos",{method:"POST",body:i});if(!r.ok){let a=await r.json().catch(()=>({}));throw new Error(a.message||(r.status===413?"The photo is too large":r.statusText))}return r.json()}},he=class{constructor(s){this.data=s;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;s.humidors.forEach(t=>this.humidors.set(t.id,t)),s.stores.forEach(t=>this.stores.set(t.id,t)),s.cigars.forEach(t=>this.cigars.set(t.id,t)),s.purchases.forEach(t=>this.purchases.set(t.id,t)),s.places.forEach(t=>this.places.set(t.id,t)),s.reviews.forEach(t=>this.reviews.set(t.id,t)),s.photos.forEach(t=>this.photos.set(t.id,t)),s.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(s){return this.data.reviews.filter(t=>!s||t.cigar_id===s).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(s){let t=s.filter(e=>e.score!=null);return t.length?t.reduce((e,i)=>e+(i.score??0),0)/t.length:null}get flavorGroups(){let s=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...s,["mine",t]]:s}cigarOf(s){let t=this.purchases.get(s.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(s){return this.data.holdings.filter(t=>t.humidor_id===s)}holdingsOf(s){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===s)}stock(s){return this.holdingsOf(s).reduce((t,e)=>t+e.quantity,0)}sessionsFor(s){return(this.data.sessions??[]).filter(t=>t.smoked_by==null||t.smoked_by===s)}defaultPlace(s){let t=this.data.places.filter(l=>l.is_home),e=l=>t.find(c=>c.id===l.place_id),i=this.reviewsOf(),r=i.find(l=>l.smoked_by===s&&e(l)),a=i.find(l=>e(l));return r&&e(r)||a&&e(a)||t.find(l=>l.setting==="indoor")||t[0]}};var $=n=>n?[n.brand,n.line,n.vitola_name].filter(Boolean).join(" "):"Unknown cigar",Be=n=>n.config.unit_system.length==="mi";function Ht(n,s){return s==null?"":Be(n)?`${V(s/25.4,2)}\u2033`:`${V(s,0)} mm`}function vt(n,s){return[Ht(n,s.length_mm),s.ring_gauge?`${s.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var V=(n,s)=>{let t=10**s;return Math.round(n*t)/t},b=n=>n?n.replace(/_/g," ").replace(/^\w/,s=>s.toUpperCase()):"";function ze(n){return n.into_humidor_on||n.received_on||n.ordered_on||n.created_at.slice(0,10)}function Qi(n){let s=new Date(ze(n)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-s.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function Y(n,s,t){if(s==null)return"";try{return new Intl.NumberFormat(n.locale?.language||n.language,{style:"currency",currency:t||n.config.currency||"USD"}).format(s)}catch{return`${s} ${t??""}`.trim()}}function z(n,s){return s?new Date(s+"T00:00:00").toLocaleDateString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric"}):""}var Mt=()=>{let n=new Date,s=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${s(n.getMonth()+1)}-${s(n.getDate())}`},Xi=n=>{try{return new URL(n).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function x(n){return n&&typeof n=="object"&&"message"in n?String(n.message):String(n)}function tt(n,s){if(s==null)return"";let t=Number(n.score_scale),e=V(s*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var pe=(n,s)=>s==null?null:V(s*Number(n.score_scale)/100,1),ts=(n,s)=>s==null?null:s*100/Number(n.score_scale),ue=n=>String(n).padStart(2,"0");function Vt(n){let s=n?new Date(n):new Date;return`${s.getFullYear()}-${ue(s.getMonth()+1)}-${ue(s.getDate())}T${ue(s.getHours())}:${ue(s.getMinutes())}`}var Kt=n=>new Date(n).toISOString();function me(n,s){return s?new Date(s).toLocaleString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var At={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function _t(n,s){if(s.value==null||s.value==="")return"";if(n==="condition")return b(String(s.value).replace(/-/g,"_"));let t=s.unit?s.unit==="%"||s.unit.startsWith("\xB0")?s.unit:` ${s.unit}`:"",e=`${s.value}${t}`;return s.min!=null&&s.max!=null&&s.min!==s.max&&(e+=` (${s.min}\u2013${s.max})`),e}var es=["days","weeks","months"],lr=14,cr=864e5,Et=n=>new Date(n+"T00:00:00"),is=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ge=(n,s)=>Math.round((s.getTime()-n.getTime())/cr),ss=()=>Et(is(new Date));function je(n,s,t){if(t==="days"||t==="weeks"){let l=new Date(n);return l.setDate(l.getDate()+s*(t==="weeks"?7:1)),l}let e=n.getMonth()+s,i=n.getFullYear()+Math.floor(e/12),r=e%12,a=new Date(i,r+1,0).getDate();return new Date(i,r,Math.min(n.getDate(),a))}var qe=n=>n.into_humidor_on||n.received_on||n.ordered_on||n.created_at.slice(0,10);function Rt(n){return n.aging_goal?is(je(Et(qe(n)),n.aging_goal,n.aging_goal_unit||"months")):null}function ot(n){let s=Rt(n);if(!s)return null;let t=ss();return t>=Et(s)?"ready":ge(Et(qe(n)),t)<lr?"fresh":"resting"}function et(n,s){let t=s.replace(/s$/,"");return`${n} ${n===1?t:s}`}function Fe(n){if(n>=365){let s=Math.floor(n/365),t=Math.floor((n-s*365)/30.44);return[et(s,"years"),t?et(t,"months"):""].filter(Boolean).join(" ")}return n>=60?et(Math.floor(n/30.44),"months"):n>=14?et(Math.floor(n/7),"weeks"):et(n,"days")}function rs(n,s){return n?.aging_goal?{aging_goal:n.aging_goal,aging_goal_unit:n.aging_goal_unit??"months"}:s.default_aging_goal?{aging_goal:s.default_aging_goal,aging_goal_unit:s.default_aging_goal_unit??"weeks"}:{aging_goal:null,aging_goal_unit:"months"}}function fe(n,s){let t=ss(),e=Math.max(0,ge(Et(qe(s)),t)),i=e===0?"into the humidor today":`rested ${Fe(e)}`,r=s.box_date?` \xB7 box ${Fe(Math.max(0,ge(Et(s.box_date),t)))} old`:"",a=Rt(s);if(!a)return`${Qi(s)}${r}`;let l=et(s.aging_goal,s.aging_goal_unit),c=ge(t,Et(a));return c<=0?`since ${z(n,a)} \xB7 ${i} (goal ${l})${r}`:`ready on ${z(n,a)}, ${Fe(c)} left \xB7 ${i} of ${l}${r}`}var dr={fresh:"Fresh",resting:"Resting",ready:"Ready"};function lt(n){return n?o`<span class="aging ${n}">${dr[n]}</span>`:h}function ve(n){for(let s of["ready","resting","fresh"])if(n.includes(s))return s;return null}function bt(n,s,t,e="None"){return o`<label class="field goal">
    ${n}
    <span class="goal-row">
      <input
        type="number"
        inputmode="numeric"
        min="1"
        step="1"
        placeholder=${e}
        .value=${s.amount}
        @input=${i=>t(i.target.value,s.unit)}
      />
      <select
        aria-label="Unit"
        @change=${i=>t(s.amount,i.target.value)}
      >
        ${es.map(i=>o`<option value=${i} ?selected=${s.unit===i}>${i}</option>`)}
      </select>
    </span>
  </label>`}function ct(n,s){let t=parseInt(n,10);return{aging_goal:t>0?t:null,aging_goal_unit:es.includes(s)?s:"months"}}var E=k`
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
`;var hr=24*3600,ur=12*3600*1e3,Ue=new Map;function Nt(n,s,t){let e=`/api/vitola/photos/${s}${t==="thumb"?"/thumb":""}`,i=Ue.get(e);if(i&&Date.now()-i.at<ur)return i.url;let r=n.callWS({type:"auth/sign_path",path:e,expires:hr}).then(a=>a.path);return r.catch(()=>Ue.delete(e)),Ue.set(e,{at:Date.now(),url:r}),r}var pr=/image\/avif/i,mr=15*1024*1024;async function gr(n){if(!pr.test(n.type)&&n.size<=mr)return n;try{return await fr(n)}catch{return n}}async function fr(n){let s=await createImageBitmap(n),t=Math.min(1,3e3/Math.max(s.width,s.height)),e=document.createElement("canvas");return e.width=Math.round(s.width*t),e.height=Math.round(s.height*t),e.getContext("2d").drawImage(s,0,0,e.width,e.height),new Promise((i,r)=>e.toBlob(a=>a?i(a):r(new Error("Could not read the photo")),"image/jpeg",.9))}var We=class extends w{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Nt(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await Nt(this.hass,this.photoId,"full")}render(){return o`
      ${this._src?o`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:o`<div class="blank"></div>`}
      ${this._full?o`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:h}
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
  `}};I("vitola-photo",We);var Ge=class extends w{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,i=[...e.files??[]];this.max&&(i=i.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let r of i){this._busy++;try{let a=await y.upload(this.hass,await gr(r),this.kind,r.name);this.emit([...this.photoIds,a.id])}catch(a){this._error=x(a)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?h:o`
      <div class="grid">
        ${this.photoIds.map(t=>o`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?o`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(e=>e!==t))}>✕</button>`:h}
          </div>`)}
        ${this._busy?o`<div class="cell busy muted">Uploading…</div>`:h}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?o`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:h}
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
    `}static{this.styles=[E,k`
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
    `]}};I("vitola-photos",Ge);var Ke=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],vr=["triple_cap","pigtail","flag","sweet_tip"],_r=["mild","mild_medium","medium","medium_full","full"],Ve=class extends w{constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,e){this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}text(t,e,i="",r=!1){return o`<label class="field ${r?"wide":""}">
      ${e}
      <input
        .value=${this.values[t]??""}
        placeholder=${i}
        @input=${a=>this.set(t,a.target.value)}
      />
    </label>`}select(t,e,i,r="\u2014"){let a=this.values[t]??"";return o`<label class="field">
      ${e}
      <select @change=${l=>this.set(t,l.target.value||null)}>
        <option value="" ?selected=${!a}>${r}</option>
        ${i.map(l=>o`<option value=${l} ?selected=${l===a}>${b(l)}</option>`)}
      </select>
    </label>`}render(){let t=Be(this.hass),e=this.values.length_mm,i=e==null?"":String(t?V(e/25.4,3):V(e,1));return o`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",Ke)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${i}
          @input=${r=>{let a=r.target.value,l=parseFloat(a);this.set("length_mm",a===""||isNaN(l)?null:V(t?l*25.4:l,1))}}
        />
      </label>
      <label class="field">
        Ring gauge
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${this.values.ring_gauge==null?"":String(this.values.ring_gauge)}
          @input=${r=>{let a=parseInt(r.target.value,10);this.set("ring_gauge",isNaN(a)?null:a)}}
        />
      </label>
      ${this.select("cap","Cap",vr,"Plain")}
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
          @change=${r=>this.set("filler",r.target.value.split(",").map(a=>a.trim()).filter(Boolean))}
        />
      </label>
      ${this.text("country_of_origin","Country of origin","Nicaragua")}
      ${this.select("strength","Strength",_r)}
      <label class="field">
        Low-stock warning at
        <input
          type="number"
          inputmode="numeric"
          min="0"
          placeholder="Off"
          .value=${this.values.low_stock_threshold==null?"":String(this.values.low_stock_threshold)}
          @input=${r=>{let a=parseInt(r.target.value,10);this.set("low_stock_threshold",isNaN(a)?null:a)}}
        />
      </label>
      ${bt("Rest goal for new purchases",{amount:this.values.aging_goal==null?"":String(this.values.aging_goal),unit:this.values.aging_goal_unit??"months"},(r,a)=>{let l=ct(r,a);this.values={...this.values,...l},this.dispatchEvent(new Event("change"))},"Settings' default")}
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
    </div>`}static{this.styles=[E,k`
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
    `]}};I("vitola-cigar-fields",Ve);var br="/vitola";function yr(n){switch(n.view){case"humidors":return"";case"cigar":return`/cigar/${n.id}`;case"purchase":return n.wishlistId?`/purchase/wishlist/${n.wishlistId}`:n.cigarId?`/purchase/cigar/${n.cigarId}`:n.humidorId?`/purchase/humidor/${n.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${n.id}/edit`;case"humidor-form":return n.id?`/humidor/${n.id}`:"/humidor/new";case"climate":return`/humidor/${n.id}/climate`;case"cigar-form":return`/cigar/${n.id}/edit`;case"journal":return"/journal";case"stats":return"/stats";case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return n.id?`/place/${n.id}`:"/place/new";case"review":return`/review/${n.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${n.id}`;case"print":return"/print";case"share":return n.reviewId?`/review/${n.reviewId}/share`:`/cigar/${n.cigarId}/share`;case"review-form":return n.id?`/review/${n.id}/edit`:n.holdingId?`/review/new/holding/${n.holdingId}`:n.purchaseId?`/review/new/purchase/${n.purchaseId}${n.humidorId?`/${n.humidorId}`:""}`:n.cigarId?`/review/new/cigar/${n.cigarId}`:"/review/new"}}function ns(n){let s=n.split("/").filter(Boolean);return s[0]==="cigar"&&s[1]?s[2]==="share"?{view:"share",cigarId:s[1]}:s[2]==="edit"?{view:"cigar-form",id:s[1]}:{view:"cigar",id:s[1]}:s[0]==="purchase"?s[1]==="cigar"&&s[2]?{view:"purchase",cigarId:s[2]}:s[1]==="wishlist"&&s[2]?{view:"purchase",wishlistId:s[2]}:s[1]==="humidor"&&s[2]?{view:"purchase",humidorId:s[2]}:s[1]&&s[2]==="edit"?{view:"purchase-edit",id:s[1]}:{view:"purchase"}:s[0]==="journal"?{view:"journal"}:s[0]==="stats"?{view:"stats"}:s[0]==="pick"?{view:"pick"}:s[0]==="smoke"&&s[1]?{view:"smoke",id:s[1]}:s[0]==="wishlist"?s[1]==="add"?{view:"wishlist-add"}:{view:"wishlist"}:s[0]==="print"?{view:"print"}:s[0]==="settings"?s[1]==="import"?{view:"import"}:{view:"settings"}:s[0]==="place"&&s[1]?s[1]==="new"?{view:"place-form"}:{view:"place-form",id:s[1]}:s[0]==="review"&&s[1]==="new"?s[2]==="holding"&&s[3]?{view:"review-form",holdingId:s[3]}:s[2]==="purchase"&&s[3]?{view:"review-form",purchaseId:s[3],humidorId:s[4]}:s[2]==="cigar"&&s[3]?{view:"review-form",cigarId:s[3]}:{view:"review-form"}:s[0]==="review"&&s[1]?s[2]==="share"?{view:"share",reviewId:s[1]}:s[2]==="edit"?{view:"review-form",id:s[1]}:{view:"review",id:s[1]}:s[0]==="humidor"&&s[1]&&s[2]==="climate"?{view:"climate",id:s[1]}:s[0]==="humidor"&&s[1]?s[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:s[1]}:{view:"humidors"}}function v(n,s,t=!1){let e=br+yr(s);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function j(n){history.state?.vitola?history.back():v(n,{view:"humidors"},!0)}var Ye=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await y.update(this.hass,"cigar",this.cigarId,e),j(this)}catch(t){this._error=x(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:i,updated_at:r,...a}=t;this._values={...a}}}render(){return this._values?o`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>j(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:o`<div class="card">This cigar was deleted.</div>`}static{this.styles=[E]}};I("vitola-cigar-form",Ye);var as=["24h","7d","30d","1y"],Ot={history:(n,s,t,e=!0)=>n.callWS({type:"vitola/climate/history",humidor_id:s,period:t,series:e}),purchases:(n,s)=>n.callWS({type:"vitola/climate/purchases",cigar_id:s})},os={"24h":"24 h","7d":"7 days","30d":"30 days","1y":"1 year"},$r={"24h":"the last 24 hours","7d":"the last 7 days","30d":"the last 30 days","1y":"the last year"};function J(n,s,t=1){if(n==null||isNaN(n))return"\u2014";let e=10**t,i=Math.round(n*e)/e;return s?s==="%"||s.startsWith("\xB0")?`${i}${s}`:`${i} ${s}`:String(i)}var ls=n=>n.locale?.language||n.language;function Yt(n,s){return new Date(s).toLocaleDateString(ls(n),{month:"short",day:"numeric"})}function wr(n,s){return new Date(s).toLocaleTimeString(ls(n),{hour:"numeric",minute:"2-digit"})}function Je(n,s,t=2){return n?new Date(n).getTime()-new Date(s).getTime()>t*36e5:!1}function cs(n,s,t,e){let i=t.figures;if(!i)return"";let r=t.unit,a=Je(i.data_from,s.start),l=a?`the time since ${Yt(n,i.data_from)}, when its history starts`:$r[s.period],c=[];if(e==="humidity"&&i.in_range!=null){let{min:d,max:u}=s.target;c.push(`In range ${Math.round(i.in_range)}% of ${l} (target ${d}\u2013${u}%).`),c.push(`Average ${J(i.average,r)}, lowest ${J(i.min,r)}, highest ${J(i.max,r)}.`)}else c.push(`${a?`Since ${Yt(n,i.data_from)}, when its history starts`:`Over ${l}`}: average ${J(i.average,r)}, lowest ${J(i.min,r)}, highest ${J(i.max,r)}.`);if(i.swing&&i.swing.value>0){let d=s.period==="24h"?`at ${wr(n,i.swing.at)}`:`on ${Yt(n,i.swing.at)}`;c.push(`Largest swing within a day: ${J(i.swing.value,r)}, ${d}.`)}return c.join(" ")}function ds(n){let s=n.humidity?.figures;if(!s)return"";let t=n.humidity.unit,e=`${J(s.min,t,0)}\u2013${J(s.max,t,0)}`;return s.in_range!=null?`7 days: ${Math.round(s.in_range)}% in range \xB7 ${e}`:`7 days: ${e}`}function hs(n,s){switch(n.status){case"no_statistics":return s==="24h"||s==="7d"?`No history for ${n.entity_id} in this period.`:`${n.entity_id} keeps no long-term statistics (it has no state class), so only recent history can be shown: pick 24 hours or 7 days.`;case"no_data":return`No history for ${n.entity_id} in this period yet.`;default:return""}}var us="",Dt=(n,s)=>`${n}${us}${s}`;function xr(n){let[s="",t=""]=n.split(us);return{shelf:s,compartment:t}}var Jt=(n,s)=>s&&n?.compartments?.[s]||[],Ct=(n,s)=>[n,n?s:null].filter(Boolean).join(" \xB7 ");function _e(n,s,t){if(!n?.shelves.length)return h;let e=Dt(s.shelf,s.shelf?s.compartment:"");return o`<label class="field">
    Shelf
    <select @change=${i=>t(xr(i.target.value))}>
      <option value=${Dt("","")} ?selected=${!s.shelf}>No shelf</option>
      ${n.shelves.map(i=>o`<option value=${Dt(i,"")} ?selected=${e===Dt(i,"")}>${i}</option>
          ${Jt(n,i).map(r=>o`<option value=${Dt(i,r)} ?selected=${e===Dt(i,r)}>${i} › ${r}</option>`)}`)}
    </select>
  </label>`}var be=["high","normal","low"],dt={add:(n,s,t={})=>n.callWS({type:"vitola/wishlist/add",...s,values:t}),update:(n,s,t)=>n.callWS({type:"vitola/wishlist/update",entry_id:s,values:t}),remove:(n,s)=>n.callWS({type:"vitola/wishlist/remove",entry_id:s}),restore:(n,s)=>n.callWS({type:"vitola/wishlist/restore",entry_id:s})},Ze=n=>n.data.wishlist??[],Zt=(n,s)=>Ze(n).find(t=>t.cigar_id===s&&!t.bought_on);var Qe=class extends w{constructor(){super(...arguments);this.offer=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},offer:{type:Boolean},_busy:{state:!0},_error:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t()}catch(e){this._error=x(e)}finally{this._busy=!1}}render(){let t=Zt(this.index,this.cigarId),e=()=>v(this,{view:"wishlist"}),i=t?o`<span class="grow">
            <span class="heart on" aria-hidden="true">♥</span>
            <a href="#" class="plain" @click=${r=>(r.preventDefault(),e())}>On the wishlist</a>
          </span>
          ${this.offer?h:o`<button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>dt.remove(this.hass,t.id))}>
                Remove
              </button>`}`:o`<span class="grow muted">${this.offer?"You'd buy it again.":"Want more of these?"}</span>
          <button ?disabled=${this._busy} @click=${()=>this.run(()=>dt.add(this.hass,{cigar_id:this.cigarId}))}>
            <span class="heart" aria-hidden="true">♡</span> Add to wishlist
          </button>`;return o`<div class="row">${i}</div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:h}`}static{this.styles=[E,k`
      .heart {
        color: var(--error-color, #db4437);
      }
      .heart.on {
        margin-right: 4px;
      }
      a.plain {
        text-decoration: none;
      }
    `]}};I("vitola-wishlist-toggle",Qe);var Xe=class extends w{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this._startPlace="";this._rested=[];this._restedKey="";this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await y.remove(this.hass,"cigar",this.cigarId),j(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0},_rested:{state:!0},_startPlace:{state:!0}}}willUpdate(t){if(!t.has("index")&&!t.has("cigarId"))return;let e=this.index.data.purchases.filter(l=>l.cigar_id===this.cigarId),i=new Set(e.map(l=>l.id)),r=JSON.stringify([this.cigarId,e.map(l=>[l.id,l.into_humidor_on,l.received_on]),this.index.data.holdings.filter(l=>i.has(l.purchase_id)).map(l=>l.humidor_id),this.index.data.humidors.map(l=>[l.id,l.humidity_entity,l.temperature_entity])]);if(r===this._restedKey)return;this._restedKey=r;let a=this.cigarId;Ot.purchases(this.hass,a).then(l=>{a===this.cigarId&&(this._rested=l.purchases)}).catch(()=>this._rested=[])}renderRested(t){return this._rested.filter(e=>e.purchase_id===t).map(e=>{let i=[e.humidity,e.temperature].filter(l=>l&&l.status==="ok"&&l.average!=null);if(!i.length)return h;let r=this.index.humidors.get(e.humidor_id),a=i.map(l=>l.data_from).sort().pop();return o`<div class="muted rested">
          Rested in ${r?.name??"a humidor"} at ${i.map(l=>J(l.average,l.unit)).join(" and ")} on
          average${Je(a,e.since,24)?` since ${Yt(this.hass,a)}, when its history starts`:""}
        </div>`})}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=x(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return o`<div class="card">This cigar was deleted.</div>`;let e=this.index.holdingsOf(t.id),i=e.reduce((d,u)=>d+u.quantity,0),r=new Set(e.map(d=>d.purchase_id)),a=ve([...r].map(d=>ot(this.index.purchases.get(d)))),l=this.index.data.purchases.filter(d=>d.cigar_id===t.id).sort((d,u)=>(u.received_on??u.created_at).localeCompare(d.received_on??d.created_at)),c=[["Shape",[b(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",b(t.cap)],["Size",vt(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",b(t.strength)]].filter(([,d])=>d);return o`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?o`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:h}
          <div class="grow">
            <h2>${$(t)}</h2>
            <span class="muted">${i} in stock${t.low_stock_threshold!=null&&i<=t.low_stock_threshold?o` · <span class="bad">low</span>`:h}</span>
            ${lt(a)}
          </div>
          <button class="link" @click=${()=>v(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${c.length?o`<dl>${c.map(([d,u])=>o`<dt>${d}</dt><dd>${u}</dd>`)}</dl>`:h}
        ${t.notes?o`<p class="notes">${t.notes}</p>`:h}
        ${t.photo_ids.length?o`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:h}
        <vitola-wishlist-toggle class="wish" .hass=${this.hass} .index=${this.index} .cigarId=${t.id}></vitola-wishlist-toggle>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      ${this._smoked?o`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${()=>v(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              Review it
            </button>
          </div>`:h}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${()=>v(this,{view:"purchase",cigarId:t.id})}>Add more</button>
        </div>
        ${e.length?e.map(d=>this.renderHolding(d)):o`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${l.map(d=>{let u=d.store_id?this.index.stores.get(d.store_id):void 0,p=d.price_total!=null?d.price_total/d.quantity:null;return o`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${d.quantity} × ${b(d.packaging)}${u?o` · ${u.name}`:h}
                ${r.has(d.id)?lt(ot(d)):h}
              </span>
              <span>${Y(this.hass,d.price_total,d.currency)}</span>
            </div>
            <div class="muted">
              ${z(this.hass,d.received_on??d.ordered_on??d.created_at.slice(0,10))}
              ${p!=null?o` · ${Y(this.hass,p,d.currency)} each`:h}
              ${d.smoked_count?o` · ${d.smoked_count} smoked`:h}
              ${d.given_away_count?o` · ${kr(d)}`:h}
              ${d.order_id?o` · ${Sr(this.index,d)}`:h}
              ${d.box_code?o` · box ${d.box_code}`:h}
              ${d.aging_goal?o` · rest goal ${et(d.aging_goal,d.aging_goal_unit)}`:h}
              ${d.product_url?o` · <a href=${d.product_url} target="_blank" rel="noreferrer">link</a>`:h}
            </div>
            ${this.renderRested(d.id)}
            <div class="actions small">
              <button class="link" @click=${()=>v(this,{view:"purchase-edit",id:d.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(d.id,d.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!l.length&&!this.index.reviewsOf(t.id).length?o`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:h}
    `}renderHolding(t){let e=this.index.humidors.get(t.humidor_id),i=this.index.purchases.get(t.purchase_id),r=this._open?.holdingId===t.id?this._open.action:null;return o`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${e?.name??"?"}${t.shelf?o` · ${Ct(t.shelf,t.compartment)}`:h}</div>
          <div class="muted">${lt(ot(i))} ${fe(this.hass,i)}</div>
        </div>
        <span class="count">${t.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.toggle(t,"start")}>Start smoke</button>
        <button ?disabled=${this._busy} @click=${()=>v(this,{view:"review-form",holdingId:t.id})}>
          Smoke and review
        </button>
        <button class="smoke-one" ?disabled=${this._busy} @click=${()=>this.smoke(t)}>
          ${this._confirmSmoke===t.id?"Confirm":"Smoke one"}
        </button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"move")}>Move</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"give")}>Give away</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"count")}>Fix count</button>
      </div>
      ${r==="start"?this.renderStart(t):h}
      ${r==="move"?this.renderMove(t):h}
      ${r==="give"?this.renderGive(t):h}
      ${r==="count"?this.renderCount(t):h}
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await y.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),i=this.index.averageScore(e),r=this.index.settings;return o`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${i!=null?o` <span class="muted normal">· average ${tt(r,i)}</span>`:h}
        </h3>
        ${e.length?o`<button class="link" @click=${()=>v(this,{view:"share",cigarId:t})}>Share</button>`:h}
        <button class="link" @click=${()=>v(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(a=>o`<div class="review" @click=${()=>v(this,{view:"review",id:a.id})}>
              <div class="grow">
                <div>${a.favorite?o`<span class="star">★</span> `:h}${z(this.hass,a.started_at.slice(0,10))}${a.place_id?o` · ${this.index.places.get(a.place_id)?.name??""}`:h}</div>
                ${a.summary?o`<div class="muted clip">${a.summary}</div>`:h}
              </div>
              ${a.score!=null?o`<span class="score">${tt(r,a.score)}</span>`:h}
            </div>`):o`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),i=(e?.shelves??[]).flatMap(c=>[{shelf:c,compartment:""},...Jt(e,c).map(d=>({shelf:c,compartment:d}))]),r=c=>c.shelf===(t.shelf??"")&&c.compartment===(t.compartment??""),a=i.find(c=>c.shelf===t.shelf&&!r(c))??i.find(c=>!r(c));if(a)return{humidorId:t.humidor_id,...a};let l=this.index.data.humidors.find(c=>!c.archived&&c.id!==t.humidor_id);return l?{humidorId:l.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let i=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...i,quantity:e==="give"?1:t.quantity},this._giveTo="",this._startPlace=this.index.defaultPlace(this.hass.user?.id)?.id??""}renderStart(t){let e=this.index.sessionsFor(this.hass.user?.id).find(i=>i.smoked_by===this.hass.user?.id);return e?o`<div class="drawer row">
        <span class="grow">You have a smoke going: ${$(this.index.cigars.get(e.cigar_id))}.</span>
        <button class="primary" @click=${()=>v(this,{view:"smoke",id:e.id})}>Open it</button>
      </div>`:o`<div class="drawer fields">
      <label class="field">
        Where
        <select @change=${i=>this._startPlace=i.target.value}>
          <option value="" ?selected=${!this._startPlace}>Not set</option>
          ${this.index.data.places.map(i=>o`<option value=${i.id} ?selected=${i.id===this._startPlace}>${i.name}</option>`)}
        </select>
      </label>
      <p class="muted wide">The timer starts now and one stick comes out of stock. Cancel puts it back.</p>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(async()=>{let i=await y.smokeStart(this.hass,{holding_id:t.id,place_id:this._startPlace||null});v(this,{view:"smoke",id:i.id})})}
        >
          Start
        </button>
      </div>
    </div>`}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return o`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${i=>this._moveTo={...this._moveTo,humidorId:i.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(i=>!i.archived).map(i=>o`<option value=${i.id} ?selected=${i.id===this._moveTo.humidorId}>${i.name}</option>`)}
        </select>
      </label>
      ${_e(e,this._moveTo,i=>this._moveTo={...this._moveTo,...i})}
      ${this.quantityField(t.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>y.move(this.hass,t.id,this._moveTo.humidorId,this._moveTo.shelf||null,this._moveTo.shelf&&this._moveTo.compartment||null,this._moveTo.quantity))}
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
          @input=${e=>this._giveTo=e.target.value}
        />
      </label>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>y.takeOut(this.hass,t.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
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
          @input=${e=>this._moveTo={...this._moveTo,quantity:parseInt(e.target.value,10)||0}}
        />
      </label>
      <p class="muted wide">For a hand count. The purchase's total changes to match; nothing is marked smoked.</p>
      <div class="actions wide">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>y.adjust(this.hass,t.id,this._moveTo.quantity))}>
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
        @input=${e=>this._moveTo={...this._moveTo,quantity:parseInt(e.target.value,10)||1}}
      />
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>y.remove(this.hass,"purchase",t))}static{this.styles=[E,k`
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
      .gallery,
      .wish {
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
      .buttons .smoke-one {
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
    `]}};function kr(n){let s=[...new Set((n.given_away??[]).map(t=>t.to).filter(Boolean))];return`${n.given_away_count} given away${s.length?` (to ${s.join(", ")})`:""}`}function Sr(n,s){let t=n.data.purchases.filter(i=>i.order_id===s.order_id&&i.id!==s.id).length,e=s.order_number?`order ${s.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}I("vitola-cigar-view",Xe);var yt=180,W={left:40,right:10,top:10,bottom:24},ps={"24h":5*6e4,"7d":30*6e4,"30d":36e5,"1y":864e5};function Ir(n){let s=n/4;for(let t of[.2,.5,1,2,5,10,20,50])if(t>=s)return t;return 100}var ti=class extends w{constructor(){super(...arguments);this.points=[];this.period="7d";this.start="";this.end="";this.unit=null;this.band=null;this.marker=null;this.locale="en";this.color="var(--primary-color)";this.label="";this._width=0;this._picked=null}static{this.properties={points:{attribute:!1},period:{attribute:!1},start:{attribute:!1},end:{attribute:!1},unit:{attribute:!1},band:{attribute:!1},marker:{attribute:!1},locale:{attribute:!1},color:{attribute:!1},label:{attribute:!1},_width:{state:!0},_picked:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{let e=Math.floor(t[0].contentRect.width);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(t){(t.has("points")||t.has("period"))&&(this._picked=null)}render(){let t=this._width,e=new Date(this.start).getTime(),i=new Date(this.end).getTime();if(!t||!(i>e))return o`<div style="height:${yt}px"></div>`;let r=this.points,a=t-W.left-W.right,l=yt-W.top-W.bottom,c=1/0,d=-1/0;for(let[,,S,B]of r)c=Math.min(c,S),d=Math.max(d,B);if(this.band&&(c=Math.min(c,this.band.min),d=Math.max(d,this.band.max)),!isFinite(c))return h;d-c<1&&(c-=.5,d+=.5);let u=Ir(d-c);c=Math.floor(c/u)*u,d=Math.ceil(d/u)*u;let p=S=>W.left+(S-e)/(i-e)*a,g=S=>W.top+(1-(S-c)/(d-c))*l,m=ps[this.period]/2,_=[],C=[];for(let S of r)C.length&&S[0]-C[C.length-1][0]>ps[this.period]*2.5&&(_.push(C),C=[]),C.push(S);C.length&&_.push(C);let T=S=>S.map((B,A)=>`${A?"L":"M"}${p(B[0]+m).toFixed(1)},${g(B[1]).toFixed(1)}`).join("")+(S.length===1?"h2":""),P=S=>S.map((B,A)=>`${A?"L":"M"}${p(B[0]+m).toFixed(1)},${g(B[3]).toFixed(1)}`).join("")+[...S].reverse().map(B=>`L${p(B[0]+m).toFixed(1)},${g(B[2]).toFixed(1)}`).join("")+"Z",L=[];for(let S=c;S<=d+1e-9;S+=u)L.push(Math.round(S*100)/100);let f=this.xTicks(e,i),H=this.marker?new Date(this.marker+"T00:00:00").getTime():NaN,N=this._picked!=null?r[this._picked]:null;return o`
      <div class="readout" aria-live="polite">
        ${N?o`<span>${this.when(N[0]+m)}</span>
              <b>${J(N[1],this.unit)}</b>
              ${N[2]!==N[3]?o`<span class="muted">${J(N[2],this.unit)}–${J(N[3],this.unit)}</span>`:h}`:o`<span class="muted">${this.label}</span>`}
      </div>
      <svg
        width=${t}
        height=${yt}
        viewBox="0 0 ${t} ${yt}"
        role="img"
        aria-label=${this.label}
        @pointerdown=${this.pick}
        @pointermove=${this.pick}
      >
        ${this.band?q`<rect class="band" x=${W.left} width=${a}
              y=${g(this.band.max)} height=${Math.max(g(this.band.min)-g(this.band.max),0)}></rect>`:h}
        ${L.map(S=>q`<line class="grid" x1=${W.left} x2=${t-W.right} y1=${g(S)} y2=${g(S)}></line>
            <text class="axis" x=${W.left-6} y=${g(S)+4} text-anchor="end">${J(S,this.unit,1)}</text>`)}
        ${f.map(([S,B])=>q`<line class="grid" x1=${p(S)} x2=${p(S)} y1=${W.top} y2=${yt-W.bottom}></line>
            <text class="axis" x=${p(S)} y=${yt-6} text-anchor="middle">${B}</text>`)}
        ${_.map(S=>q`<path class="envelope" style="fill:${this.color}" d=${P(S)}></path>
            <path class="line" style="stroke:${this.color}" d=${T(S)}></path>`)}
        ${H>=e&&H<=i?q`<line class="marker" x1=${p(H)} x2=${p(H)} y1=${W.top} y2=${yt-W.bottom}></line>
              <text class="marker-text" x=${Math.min(p(H)+4,t-W.right-4)} y=${W.top+10}
                text-anchor=${p(H)>t-90?"end":"start"}>Humidification</text>`:h}
        ${N?q`<line class="pick" x1=${p(N[0]+m)} x2=${p(N[0]+m)} y1=${W.top} y2=${yt-W.bottom}></line>
              <circle class="dot" style="fill:${this.color}" cx=${p(N[0]+m)} cy=${g(N[1])} r="4"></circle>`:h}
      </svg>
    `}pick(t){if(t.type==="pointermove"&&t.pointerType!=="mouse")return;let e=this.points;if(!e.length)return;let i=t.currentTarget.getBoundingClientRect(),r=new Date(this.start).getTime(),a=new Date(this.end).getTime(),l=r+(t.clientX-i.left-W.left)/(i.width-W.left-W.right)*(a-r),c=0;for(let d=1;d<e.length;d++)Math.abs(e[d][0]-l)<Math.abs(e[c][0]-l)&&(c=d);this._picked=c}when(t){let e=new Date(t);return this.period==="1y"?e.toLocaleDateString(this.locale,{month:"short",day:"numeric"}):e.toLocaleString(this.locale,{weekday:this.period==="30d"?void 0:"short",month:this.period==="30d"?"short":void 0,day:this.period==="30d"?"numeric":void 0,hour:"numeric",minute:"2-digit"})}xTicks(t,e){let i=[],r=new Date(t),a=d=>u=>new Date(u).toLocaleString(this.locale,d),l,c;for(this.period==="24h"?(r.setMinutes(0,0,0),r.setHours(Math.ceil(r.getHours()/6)*6),l=a({hour:"numeric"}),c=d=>d.setHours(d.getHours()+6)):this.period==="7d"?(r.setHours(24,0,0,0),l=a({weekday:"short"}),c=d=>d.setDate(d.getDate()+1)):this.period==="30d"?(r.setHours(24,0,0,0),l=a({month:"short",day:"numeric"}),c=d=>d.setDate(d.getDate()+7)):(r.setHours(0,0,0,0),r.setDate(1),r.setMonth(r.getMonth()+1),l=a({month:"short"}),c=d=>d.setMonth(d.getMonth()+(this._width<500?2:1)));r.getTime()<e;c(r))r.getTime()>t&&i.push([r.getTime(),l(r.getTime())]);return i}static{this.styles=k`
    :host {
      display: block;
      touch-action: pan-y;
      user-select: none;
    }
    svg {
      display: block;
      overflow: visible;
    }
    .readout {
      display: flex;
      gap: 8px;
      align-items: baseline;
      min-height: 22px;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    .muted {
      color: var(--secondary-text-color);
    }
    .band {
      fill: var(--success-color, #43a047);
      opacity: 0.14;
    }
    .grid {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .axis {
      fill: var(--secondary-text-color);
      font-size: 11px;
    }
    .envelope {
      opacity: 0.16;
    }
    .line {
      fill: none;
      stroke-width: 2;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .marker {
      stroke: var(--secondary-text-color);
      stroke-dasharray: 4 3;
    }
    .marker-text {
      fill: var(--secondary-text-color);
      font-size: 11px;
    }
    .pick {
      stroke: var(--secondary-text-color);
      opacity: 0.6;
    }
    .dot {
      stroke: var(--card-background-color, #fff);
      stroke-width: 2;
    }
  `}};I("vitola-climate-graph",ti);function D(n,s,t,e={}){let i=e.label??(a=>b(String(a))),r=e.clearable??!0;return o`<div class="segmented" role="group">
    ${n.map(a=>o`<button
        type="button"
        aria-pressed=${a===s?"true":"false"}
        @click=${()=>t(a===s&&r?null:a)}
      >
        ${i(a)}
      </button>`)}
  </div>`}var ei=class extends w{constructor(){super(...arguments);this._period="7d";this._climate=null;this._error="";this._loading=!1;this._loadedKey="";this._request=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_period:{state:!0},_climate:{state:!0},_error:{state:!0},_loading:{state:!0}}}willUpdate(t){let e=this.index?.humidors.get(this.humidorId),i=e?[e.id,this._period,e.humidity_entity,e.temperature_entity,e.target_humidity_min,e.target_humidity_max,e.humidification_changed_on].join("|"):"";i&&i!==this._loadedKey&&(t.has("index")||t.has("_period")||t.has("humidorId"))&&(this._loadedKey=i,this.load())}async load(){let t=++this._request;this._loading=!0,this._error="";try{let e=await Ot.history(this.hass,this.humidorId,this._period);t===this._request&&(this._climate=e)}catch(e){t===this._request&&(this._error=x(e))}finally{t===this._request&&(this._loading=!1)}}render(){let t=this.index.humidors.get(this.humidorId);if(!t)return o`<div class="card">This humidor was deleted.</div>`;let e=this._climate?.period===this._period&&this._climate.humidor_id===t.id?this._climate:null;return o`
      <div class="card">
        <div class="row">
          <h2 class="grow">${t.name}</h2>
          <button class="link" @click=${()=>v(this,{view:"humidor-form",id:t.id})}>Edit</button>
        </div>
        ${D(as,this._period,i=>i&&(this._period=i),{clearable:!1,label:i=>os[i]})}
        ${this._error?o`<div class="error-box">${this._error}</div>`:h}
        ${e?this.renderClimate(e):o`<p class="muted">${this._loading?"Loading\u2026":""}</p>`}
      </div>
    `}renderClimate(t){if(t.status==="no_sensor")return o`<p class="muted">
        Link a humidity or temperature sensor to this humidor to see its history.
      </p>`;if(t.status==="no_recorder")return o`<p class="muted">
        Home Assistant's recorder is not running, so there is no history to show. The live readings on the
        humidor's card still work.
      </p>`;let e=t.humidification_changed_on;return o`
      ${t.humidity?this.renderSensor(t,t.humidity,"humidity"):h}
      ${t.temperature?this.renderSensor(t,t.temperature,"temperature"):h}
      ${e?o`<p class="muted small">
            Humidification last changed ${z(this.hass,e)}${new Date(e+"T00:00:00").getTime()>=new Date(t.start).getTime()?" (the dashed line)":""}.
          </p>`:h}
      ${[t.humidity,t.temperature].some(i=>i?.source==="statistics"&&i.figures)?o`<p class="muted small">
            ${t.period==="1y"?"Daily":"Hourly"} averages from Home Assistant's long-term statistics; the
            shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.
          </p>`:h}
    `}renderSensor(t,e,i){let r=i==="humidity"?"Humidity":"Temperature";return!e.figures||!e.points?.length?o`<h3>${r}</h3>
        <p class="muted">${hs(e,t.period)||`No history for ${e.entity_id} in this period yet.`}</p>`:o`
      <h3>${r}</h3>
      <vitola-climate-graph
        .points=${e.points}
        .period=${t.period}
        .start=${t.start}
        .end=${t.end}
        .unit=${e.unit}
        .band=${i==="humidity"?t.target:null}
        .marker=${i==="humidity"?t.humidification_changed_on:null}
        .locale=${this.hass.locale?.language||this.hass.language}
        .color=${i==="humidity"?"var(--primary-color)":"var(--warning-color, #ff9800)"}
        .label=${i==="humidity"?`Target ${t.target.min}\u2013${t.target.max}% shaded. Tap for a reading.`:"Tap for a reading."}
      ></vitola-climate-graph>
      <p class="figure">${cs(this.hass,t,e,i)}</p>
    `}static{this.styles=[E,k`
      .segmented {
        margin: 12px 0 4px;
      }
      .segmented {
        flex-wrap: nowrap;
      }
      .segmented button {
        flex: 1;
        min-height: 40px;
        padding: 6px 4px;
        white-space: nowrap;
      }
      .figure {
        margin: 8px 0 4px;
        line-height: 1.45;
      }
      .small {
        font-size: 13px;
      }
    `]}};I("vitola-climate-view",ei);var Tr=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],Er=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],ms=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,humidification_interval_days:60,notes:"",archived:!1}),ii=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((r,a)=>{let l=r.trim();if(!l)return;t.push(l);let c=(this._comps[a]??[]).map(d=>d.trim()).filter(Boolean);c.length&&(e[l]=c)});let i={...this._v,shelves:t,compartments:e};if(!i.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await y.update(this.hass,"humidor",this.humidorId,i):await y.create(this.hass,"humidor",i),j(this)}catch(r){this._error=x(r)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await y.remove(this.hass,"humidor",this.humidorId),j(this)}catch(t){this._error=x(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...a}=t;this._v={...ms(),...a,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(l=>[...t.compartments?.[l]??[]])}else this._v=ms()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,i)=>e.name.localeCompare(i.name))}entitySelect(t,e,i){let r=this._v[t],a=this.sensors(i);return r&&!a.some(l=>l.id===r)&&a.unshift({id:r,name:r}),o`<label class="field wide">
      ${e}
      <select @change=${l=>this.set(t,l.target.value||null)}>
        <option value="" ?selected=${!r}>None</option>
        ${a.map(l=>o`<option value=${l.id} ?selected=${l.id===r}>${l.name}</option>`)}
      </select>
    </label>`}number(t,e,i=""){let r=this._v[t];return o`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${i}
        .value=${r==null?"":String(r)}
        @input=${a=>{let l=a.target.value;this.set(t,l===""?t==="capacity"?null:0:Number(l))}}
      />
    </label>`}render(){let t=this._v,e=!!this.humidorId;return o`
      <div class="card">
        <div class="fields">
          <label class="field">
            Name *
            <input .value=${t.name} placeholder="Cabinet" @input=${i=>this.set("name",i.target.value)} />
          </label>
          <label class="field">
            Type
            <select @change=${i=>this.set("type",i.target.value)}>
              ${Tr.map(i=>o`<option value=${i} ?selected=${i===t.type}>${b(i)}</option>`)}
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
        ${t.shelves.map((i,r)=>o`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${i}
                placeholder="Shelf name"
                @input=${a=>{let l=[...t.shelves];l[r]=a.target.value,this.set("shelves",l)}}
              />
              <button class="link" ?disabled=${r===0} aria-label="Move up" @click=${()=>this.moveShelf(r,-1)}>↑</button>
              <button class="link danger" aria-label="Remove shelf" @click=${()=>this.removeShelf(r)}>✕</button>
            </div>
            ${(this._comps[r]??[]).map((a,l)=>o`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${a}
                  placeholder="Compartment name"
                  @input=${c=>this.setComp(r,l,c.target.value)}
                />
                <button class="link" ?disabled=${l===0} aria-label="Move up" @click=${()=>this.moveComp(r,l)}>↑</button>
                <button class="link danger" aria-label="Remove compartment" @click=${()=>this.removeComp(r,l)}>✕</button>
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
            <select @change=${i=>this.set("humidification",i.target.value)}>
              ${Er.map(i=>o`<option value=${i} ?selected=${i===t.humidification}>${b(i).replace("Boveda ","Boveda ")}</option>`)}
            </select>
          </label>
          ${t.humidification!=="none"&&t.humidification!=="active"?o`<label class="field">
                Last changed
                <input
                  type="date"
                  .value=${t.humidification_changed_on??""}
                  @input=${i=>this.set("humidification_changed_on",i.target.value||null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${()=>this.set("humidification_changed_on",Mt())}>Changed today</button>
              </div>
              <label class="field">
                Change every (days)
                <input
                  type="number"
                  min="1"
                  max="3650"
                  .value=${String(t.humidification_interval_days??60)}
                  @input=${i=>{let r=parseInt(i.target.value,10);r>=1&&this.set("humidification_interval_days",r)}}
                />
              </label>`:h}
        </div>
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${i=>this.set("notes",i.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${e?o`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>Delete</button>`:h}
        <span class="grow"></span>
        <button @click=${()=>j(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${e?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,e){let i=[...this._v.shelves];[i[t+e],i[t]]=[i[t],i[t+e]];let r=[...this._comps];[r[t+e],r[t]]=[r[t]??[],r[t+e]??[]],this._comps=r,this.set("shelves",i)}removeShelf(t){this._comps=this._comps.filter((e,i)=>i!==t),this.set("shelves",this._v.shelves.filter((e,i)=>i!==t))}setComps(t,e){let i=[...this._comps];for(;i.length<=t;)i.push([]);i[t]=e,this._comps=i}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,i){this.setComps(t,(this._comps[t]??[]).map((r,a)=>a===e?i:r))}moveComp(t,e){let i=[...this._comps[t]??[]];[i[e-1],i[e]]=[i[e],i[e-1]],this.setComps(t,i)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((i,r)=>r!==e))}static{this.styles=[E,k`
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
    `]}};I("vitola-humidor-form",ii);var gs=n=>[...n.values()].sort((s,t)=>s.name.localeCompare(t.name));function fs(n,s){let t=new Map;for(let e of[...s.shelves,""]){let i=new Map([["",new Map]]);for(let r of Jt(s,e))i.set(r,new Map);t.set(e,i)}for(let e of n.holdingsIn(s.id)){let i=n.cigarOf(e);if(!i)continue;let r=t.get(e.shelf??"")??t.get(""),a=r.get(e.compartment??"")??r.get(""),l=a.get(i.id)??{cigarId:i.id,name:$(i),count:0,aging:null};l.count+=e.quantity;let c=n.purchases.get(e.purchase_id);l.aging=ve([l.aging,c?ot(c):null]),a.set(i.id,l)}return[...t.entries()].filter(([e,i])=>e!==""||i.get("").size).map(([e,i])=>({name:e,loose:gs(i.get("")),compartments:[...i.entries()].filter(([r])=>r!=="").map(([r,a])=>({name:r,lines:gs(a)}))}))}var vs=(n,s)=>n.holdingsIn(s.id).reduce((t,e)=>t+e.quantity,0);function _s(n,s){if(!s.humidity_entity)return null;let t=parseFloat(n[s.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<s.target_humidity_min||t>s.target_humidity_max)}}function bs(n,s){if(!s.temperature_entity)return null;let t=n[s.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var si=class extends w{constructor(){super(...arguments);this._climate=new Map;this._ready=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_climate:{state:!0},_ready:{state:!0}}}willUpdate(t){if(t.has("index"))for(let e of this.index.data.humidors){if(e.archived||!e.humidity_entity)continue;let i=[e.humidity_entity,e.target_humidity_min,e.target_humidity_max].join("|");this._climate.get(e.id)?.key!==i&&(this._climate.set(e.id,{key:i,line:""}),Ot.history(this.hass,e.id,"7d",!1).then(r=>{this._climate=new Map(this._climate).set(e.id,{key:i,line:ds(r)})}).catch(()=>{}))}}render(){let t=this.index.data.humidors.filter(l=>!l.archived);if(!t.length)return o`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let e=this.index.data.holdings.reduce((l,c)=>l+c.quantity,0),i=this.index.data.holdings.filter(l=>{let c=this.index.purchases.get(l.purchase_id);return c&&ot(c)==="ready"}),r=this.index.data.holdings.some(l=>this.index.purchases.get(l.purchase_id)?.aging_goal),a=i.reduce((l,c)=>l+c.quantity,0);return o`
      <div class="row summary">
        <span class="muted grow">${e} sticks in ${t.length} ${t.length===1?"humidor":"humidors"}</span>
        ${e?o`<button class="link" @click=${()=>v(this,{view:"print"})}>Print list</button>`:h}
        <button class="link" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${e?o`<button class="pick" @click=${()=>v(this,{view:"pick"})}>What should I smoke?</button>`:h}
      ${r||this._ready?o`<div class="segmented filter" role="group" aria-label="Show">
            <button aria-pressed=${String(!this._ready)} @click=${()=>this._ready=!1}>All</button>
            <button aria-pressed=${String(this._ready)} @click=${()=>this._ready=!0}>
              Ready to smoke${a?` (${a})`:""}
            </button>
          </div>`:h}
      ${this._ready?this.renderReady(i):t.map(l=>this.renderHumidor(l))}
    `}renderReady(t){if(!t.length)return o`<div class="card"><p class="muted">
        Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings)
        to see it here once it is ready.
      </p></div>`;let e=t.map(r=>({h:r,p:this.index.purchases.get(r.purchase_id),cigar:this.index.cigarOf(r)})).sort((r,a)=>(Rt(r.p)??"").localeCompare(Rt(a.p)??"")||$(r.cigar).localeCompare($(a.cigar))),i=e.some(({cigar:r})=>ft(r));return o`<div class="card">
      ${e.map(({h:r,p:a,cigar:l})=>{let d=[this.index.humidors.get(r.humidor_id)?.name,r.shelf,r.compartment].filter(Boolean).join(" \xB7 "),u=ft(l);return o`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>v(this,{view:"cigar",id:a.cigar_id})}
          @keydown=${p=>p.key==="Enter"&&v(this,{view:"cigar",id:a.cigar_id})}
        >
          ${i?u?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${u}></vitola-photo>`:o`<span class="thumb"></span>`:h}
          <span class="grow">
            ${$(l)}
            <span class="muted sub">${d} · ready since ${z(this.hass,Rt(a))}</span>
          </span>
          <span class="count">${r.quantity}</span>
        </div>`})}
    </div>`}renderHumidor(t){let e=vs(this.index,t);return o`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${t.name}</h2>
          ${b(t.type).toLowerCase()!==t.name.toLowerCase()?o`<span class="muted">${b(t.type)}</span>`:h}
        </div>
        <button class="link" @click=${()=>v(this,{view:"humidor-form",id:t.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(t)} ${this.renderTemperature(t)}
        <div class="stat">
          <span class="value">${e}${t.capacity?o`<small> / ${t.capacity}</small>`:h}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${t.humidity_entity||t.temperature_entity?o`<div class="row climate">
            <span class="muted grow">${this._climate.get(t.id)?.line??""}</span>
            <button class="link" @click=${()=>v(this,{view:"climate",id:t.id})}>Climate</button>
          </div>`:h}
      ${fs(this.index,t).map(i=>o`
          ${t.shelves.length?o`<h3>${i.name||"No shelf"}</h3>`:h}
          ${i.loose.length||!i.compartments.length?this.renderLines(i.loose):h}
          ${i.compartments.map(r=>o`<div class="compartment">
              <h4>${r.name}</h4>
              ${this.renderLines(r.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>v(this,{view:"purchase",humidorId:t.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(t){if(!t.length)return o`<div class="muted empty-shelf">Empty</div>`;let e=r=>ft(this.index.cigars.get(r.cigarId)),i=t.some(e);return t.map(r=>o`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>v(this,{view:"cigar",id:r.cigarId})}
          @keydown=${a=>a.key==="Enter"&&v(this,{view:"cigar",id:r.cigarId})}
        >
          ${i?e(r)?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e(r)}></vitola-photo>`:o`<span class="thumb"></span>`:h}
          <span class="grow">${r.name} ${lt(r.aging)}</span><span class="count">${r.count}</span>
        </div>`)}renderHumidity(t){let e=_s(this.hass.states,t);if(!e)return h;let{value:i,out:r}=e;return o`<div class="stat">
      <span class="value ${r?"bad":""}">${isNaN(i)?"\u2014":`${Math.round(i)}%`}</span>
      <span class="muted">humidity · ${t.target_humidity_min}–${t.target_humidity_max}%</span>
    </div>`}renderTemperature(t){let e=bs(this.hass.states,t);if(!e)return h;let{value:i,unit:r}=e;return o`<div class="stat">
      <span class="value">${isNaN(i)?"\u2014":`${Math.round(i*10)/10}${r}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[E,k`
      .summary {
        margin: 0 4px 8px;
      }
      .climate {
        margin: 0 0 4px;
        min-height: 32px;
      }
      .filter {
        margin: 0 4px 12px;
      }
      .pick {
        display: block;
        width: calc(100% - 8px);
        margin: 0 4px 12px;
        min-height: 44px;
      }
      .sub {
        display: block;
        font-size: 13px;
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
    `]}};I("vitola-humidors-view",si);function ys(n,s){return new Intl.DateTimeFormat("en-CA",{timeZone:n.config.time_zone}).format(new Date(s))}var ri=class extends w{constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&y.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,i=[...e.files??[]];if(e.value="",!!i.length){this._error="",this._step="upload",this._total=i.reduce((r,a)=>r+a.size,0),this._sent=0;try{this._session&&await y.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await y.importStart(this.hass)).session;let r=0;for(let a of i)await y.importFile(this.hass,this._session,a,l=>this._sent=r+l),r+=a.size;this.start(await y.importPreview(this.hass,this._session))}catch(r){this._error=x(r),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${$(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let i=ys(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(a=>a.started_at&&ys(this.hass,a.started_at)===i)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,i=!1){return i?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(l=>this.ticked(l.key,this.stockReason(l),l.quantity<1)),i=t.smokes.filter(l=>this.ticked(l.key,this.smokeReason(l))),r=new Set([...e.map(l=>l.cigar),...i.map(l=>l.cigar)]),a=new Set(e.map(l=>l.box??""));return{stock:e,smokes:i,cigarKeys:r,boxKeys:a}}cigarFills(t,e){let i=this.index.cigars.get(e);if(!i)return[];let r=[];return!i.shape&&t.shape&&t.shape!=="other"&&r.push(`shape ${b(t.shape)}`),!i.vitola_name&&t.vitola_name&&r.push(`vitola name ${t.vitola_name}`),i.length_mm==null&&t.length_mm&&r.push(`length ${Ht(this.hass,t.length_mm)}`),i.ring_gauge==null&&t.ring_gauge&&r.push(`ring ${t.ring_gauge}`),!i.strength&&t.strength&&r.push(`strength ${b(t.strength)}`),!i.photo_ids.length&&!i.band_photo_id&&t.has_photo&&r.push("a photo"),r}async commit(){let{stock:t,smokes:e,cigarKeys:i,boxKeys:r}=this.chosen,a={currency:this._currency||null,boxes:Object.fromEntries([...r].map(l=>[l,{humidor_id:this._boxes[l]?.humidorId??null,shelf:this._boxes[l]?.shelf??null}])),cigars:Object.fromEntries([...i].map(l=>{let c=this._cigars[l];return[l,c.cigarId?{cigar_id:c.cigarId}:{brand:c.brand.trim(),line:c.line.trim(),vitola_name:c.vitolaName.trim(),shape:c.shape}]})),stock:t.map(l=>l.key),smokes:e.map(l=>l.key)};this._error="",this._step="saving";try{this._result=await y.importCommit(this.hass,this._session,a),this._step="done"}catch(l){this._error=x(l),this._step="preview"}}async undo(){if(this._result){this._error="";try{await y.importUndo(this.hass,this._result.id),v(this,{view:"settings"},!0)}catch(t){this._error=x(t)}}}render(){let t=this._error?o`<div class="error-box">${this._error}</div>`:h;switch(this._step){case"pick":return o`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return o`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return o`${t}${this.renderPreview()}`;case"done":return o`${t}${this.renderDone()}`}}renderPick(){return o`<div class="card">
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
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:i,cigarKeys:r,boxKeys:a}=this.chosen,l=[...r].filter(m=>!this._cigars[m].cigarId).length,c=e.reduce((m,_)=>m+_.quantity,0),d=[...r].some(m=>!this._cigars[m].cigarId&&!this._cigars[m].brand.trim()),u=this._step==="saving",p=this.index.data.humidors.filter(m=>!m.archived),g=[...this.index.cigars.values()].sort((m,_)=>$(m).localeCompare($(_)));return o`
      ${a.size?o`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(m=>a.has(m.key)).map(m=>{let _=this._boxes[m.key],C=_.humidorId?this.index.humidors.get(_.humidorId):void 0;return o`<div class="item">
                  <div class="row"><strong class="grow">${m.name}</strong><span class="muted">${m.size?`${m.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${T=>this.setBox(m.key,{humidorId:T.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!_.humidorId}>New humidor “${m.name}”</option>
                        ${p.map(T=>o`<option value=${T.id} ?selected=${T.id===_.humidorId}>${T.name}</option>`)}
                      </select>
                    </label>
                    ${C?.shelves.length?o`<label class="field">
                          Shelf
                          <select @change=${T=>this.setBox(m.key,{..._,shelf:T.target.value||null})}>
                            <option value="" ?selected=${!_.shelf}>No shelf</option>
                            ${C.shelves.map(T=>o`<option value=${T} ?selected=${T===_.shelf}>${T}</option>`)}
                          </select>
                        </label>`:h}
                  </div>
                  ${C&&C.capacity==null&&m.size?o`<p class="muted fill">Fills in: capacity ${m.size}</p>`:h}
                </div>`})}
          </div>`:h}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(m=>r.has(m.key)).map(m=>{let _=this._cigars[m.key],C=_.cigarId?this.cigarFills(m,_.cigarId):[];return o`<div class="item">
              <div class="row"><strong class="grow">${m.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${T=>this.setCigar(m.key,{cigarId:T.target.value||null})}>
                    <option value="" ?selected=${!_.cigarId}>New cigar</option>
                    ${g.map(T=>o`<option value=${T.id} ?selected=${T.id===_.cigarId}>${$(T)}</option>`)}
                  </select>
                </label>
                ${_.cigarId?h:o`
                      ${this.text(m.key,"brand","Brand")} ${this.text(m.key,"line","Line")}
                      ${this.text(m.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${T=>this.setCigar(m.key,{shape:T.target.value||null})}>
                          <option value="" ?selected=${!_.shape}>—</option>
                          ${Ke.map(T=>o`<option value=${T} ?selected=${T===_.shape}>${b(T)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${_.cigarId?o`<p class="muted fill">${C.length?`Fills in: ${C.join(", ")}`:"Nothing on it changes."}</p>`:m.length_mm||m.ring_gauge?o`<p class="muted fill">${[m.length_mm?Ht(this.hass,m.length_mm):"",m.ring_gauge?`ring ${m.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:h}
            </div>`})}
        ${r.size?h:o`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${m=>this._currency=m.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(m=>{let _=this.stockReason(m),C=t.boxes.find(T=>T.key===m.box);return this.tickRow(m.key,_,m.quantity<1,o`
            <span class="grow">${m.name}</span>
            <span class="muted">${m.quantity} · ${C?.name??"\u2014"}${m.added_on?` \xB7 ${z(this.hass,m.added_on)}`:""}${m.price?` \xB7 ${Y(this.hass,m.price,this._currency||null)}`:""}${m.aging_goal_months?` \xB7 rest goal ${et(m.aging_goal_months,"months")}`:""}${m.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(m=>this.tickRow(m.key,this.smokeReason(m),!1,o`
            <span class="grow">${m.name}</span>
            <span class="muted">${m.smoked_on?z(this.hass,m.smoked_on):""}${m.score!=null?` \xB7 ${m.score}`:""}${m.photos?" \xB7 photo":""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          Adds ${l} new cigar${l===1?"":"s"}, ${e.length} purchase${e.length===1?"":"s"}
          (${c} stick${c===1?"":"s"}) and ${i.length} review${i.length===1?"":"s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${()=>v(this,{view:"settings"},!0)}>Cancel</button>
          <button class="primary" ?disabled=${u||d||!(e.length+i.length)} @click=${this.commit}>
            ${u?"Importing\u2026":"Import"}
          </button>
        </div>
        ${d?o`<p class="bad">Every new cigar needs a brand.</p>`:h}
      </div>
    `}renderDone(){let t=this._result.counts;return o`<div class="card">
      <h3>Imported</h3>
      <p>
        ${t.humidors?`${t.humidors} humidor${t.humidors===1?"":"s"}, `:""}${t.cigars} cigar${t.cigars===1?"":"s"},
        ${t.purchases} purchase${t.purchases===1?"":"s"} (${t.sticks} sticks), ${t.reviews} review${t.reviews===1?"":"s"}
        and ${t.photos} photo${t.photos===1?"":"s"}${t.fields_filled?`; ${t.fields_filled} empty field${t.fields_filled===1?"":"s"} filled`:""}.
      </p>
      ${t.photos_skipped?o`<p class="muted">${t.photos_skipped} photo${t.photos_skipped===1?"":"s"} could not be read and ${t.photos_skipped===1?"was":"were"} left out.</p>`:h}
      <div class="actions">
        <button class="danger" @click=${this.undo}>Undo import</button>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,i,r){let a=this.ticked(t,e,i);return o`<label class="tick ${i?"off":""}">
      <input type="checkbox" .checked=${a} ?disabled=${i} @change=${l=>this._ticks={...this._ticks,[t]:l.target.checked}} />
      <span class="grow">
        <span class="row wrap">${r}</span>
        ${e?o`<span class="reason">${e}</span>`:h}
      </span>
    </label>`}text(t,e,i){return o`<label class="field">
      ${i}
      <input .value=${this._cigars[t][e]} @input=${r=>this.setCigar(t,{[e]:r.target.value})} />
    </label>`}setCigar(t,e){this._cigars={...this._cigars,[t]:{...this._cigars[t],...e}}}setBox(t,e){this._boxes={...this._boxes,[t]:e}}static{this.styles=[E,k`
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
    `]}};I("vitola-import-view",ri);var ni=class extends w{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),i=this.index.reviewsOf().filter(r=>{if(this._favorites&&!r.favorite||this._place&&r.place_id!==this._place||e!=null&&(pe(this.index.settings,r.score)??-1)<e)return!1;if(t){let a=this.index.cigars.get(r.cigar_id);if(![$(a),a?.wrapper,r.summary,r.pairing_drink,...r.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&i.sort((r,a)=>(a.score??-1)-(r.score??-1)),i}render(){if(!this.index.data.reviews.length)return o`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>v(this,{view:"review-form"})}>Log a smoke</button>
      </div>`;let e=this.filtered(),i=this.index.averageScore(e),r=Number(this.index.settings.score_scale),a=r===100?[95,90,85,80]:r===10?[9,8,7]:[4.5,4,3];return o`
      <div class="filters">
        <input type="search" placeholder="Search cigars, notes, drinks" .value=${this._q} @input=${l=>this._q=l.target.value} />
        <div class="filter-grid">
          <select @change=${l=>this._place=l.target.value}>
            <option value="">All places</option>
            ${this.index.data.places.map(l=>o`<option value=${l.id} ?selected=${l.id===this._place}>${l.name}</option>`)}
          </select>
          <select @change=${l=>this._min=l.target.value}>
            <option value="">Any score</option>
            ${a.map(l=>o`<option value=${l} ?selected=${String(l)===this._min}>${l}+</option>`)}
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
        ${e.length} ${e.length===1?"smoke":"smokes"}${i!=null?o` · average ${r===100?Math.round(i*r/100):V(i*r/100,1)}`:h}
      </div>
      ${e.map(l=>this.renderRow(l))}
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.photo_ids[0]??ft(e);return o`<div class="card review" @click=${()=>v(this,{view:"review",id:t.id})}>
      ${r?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${a=>a.stopPropagation()}></vitola-photo>`:h}
      <div class="grow">
        <div class="name">${t.favorite?o`<span class="star">★</span> `:h}${$(e)}</div>
        <div class="muted">${[z(this.hass,t.started_at.slice(0,10)),i?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?o`<div class="muted clip">${t.summary}</div>`:h}
      </div>
      ${t.score!=null?o`<span class="score">${tt(this.index.settings,t.score)}</span>`:h}
    </div>`}static{this.styles=[E,k`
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
    `]}};I("vitola-journal-view",ni);var Cr={short:45,hour:75,long:null},Lr={short:"Under 45 min",hour:"About an hour",long:"90 min or more"},Pr=["mild","mild_medium","medium","medium_full","full"],Hr={mild:"Mild",mild_medium:"Mild\u2013med",medium:"Medium",medium_full:"Med\u2013full",full:"Full"},Mr={liked:"Something I like",new:"Something new"},Ar=3,Rr=50,$s="vitola-pick",Qt=()=>({time:null,strength:[],humidors:[],ready_only:!1,preference:null,include_last:!1}),ai=class extends w{constructor(){super(...arguments);this._answers=Qt();this._surprise=!1;this._page=0;this._busy=!1;this._error="";this._ask=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_answers:{state:!0},_result:{state:!0},_surprise:{state:!0},_page:{state:!0},_busy:{state:!0},_error:{state:!0}}}updated(t){t.has("index")&&t.get("index")&&this.fetch(!1)}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(sessionStorage.getItem($s)||"null");t&&(this._answers={...Qt(),...t.answers},this._surprise=t.surprise,this._page=t.page)}catch{}this.fetch(!1)}save(){let t={answers:this._answers,surprise:this._surprise,page:this._page};sessionStorage.setItem($s,JSON.stringify(t))}async fetch(t=!0){let e=++this._ask,i=this._answers;this._busy=!0;try{let r=await this.hass.callWS({type:"vitola/suggest",minutes:i.time?Cr[i.time]:null,strength:i.strength,humidors:i.humidors.filter(a=>this.index.humidors.has(a)),ready_only:i.ready_only,preference:i.preference,include_last:i.include_last,surprise:this._surprise,limit:Rr});if(e!==this._ask)return;this._result=r,this._error="",(t||this._page*this.pageSize>=r.suggestions.length)&&(this._page=0)}catch(r){e===this._ask&&(this._error=x(r))}finally{e===this._ask&&(this._busy=!1),this.save()}}set(t){this._answers={...this._answers,...t},this._surprise=!1,this.fetch()}get pageSize(){return this._surprise?1:Ar}surprise(){this._surprise=!0,this.fetch()}another(){let t=this._result?.suggestions.length??0;this._page=(this._page+1)*this.pageSize>=t?0:this._page+1,this.save(),this.renderRoot.querySelector(".results")?.scrollIntoView({behavior:"smooth",block:"start"})}clear(t){let e=Qt();t==="include_last"?this.set({include_last:!0}):t==="minutes"?this.set({time:null}):this.set({[t]:e[t]})}render(){return o`${this.renderQuestions()} ${this.renderResults()}`}renderQuestions(){let t=this._answers,e=this.index.data.humidors.filter(r=>!r.archived),i=(r,a)=>r.includes(a)?r.filter(l=>l!==a):[...r,a];return o`<div class="card questions">
      <h3>How long do you have?</h3>
      ${D(["short","hour","long"],t.time,r=>this.set({time:r}),{label:r=>Lr[r]})}

      <h3>Strength</h3>
      <div class="segmented" role="group" aria-label="Strength">
        ${Pr.map(r=>o`<button
            type="button"
            aria-pressed=${String(t.strength.includes(r))}
            @click=${()=>this.set({strength:i(t.strength,r)})}
          >
            ${Hr[r]}
          </button>`)}
      </div>

      ${e.length>1?o`<h3>Humidors</h3>
            <div class="segmented" role="group" aria-label="Humidors">
              ${e.map(r=>o`<button
                  type="button"
                  aria-pressed=${String(t.humidors.includes(r.id))}
                  @click=${()=>this.set({humidors:i(t.humidors,r.id)})}
                >
                  ${r.name}
                </button>`)}
            </div>`:h}

      <h3>In the mood for</h3>
      ${D(["liked","new"],t.preference,r=>this.set({preference:r}),{label:r=>Mr[r]})}

      <label class="check">
        <input type="checkbox" .checked=${t.ready_only} @change=${r=>this.set({ready_only:r.target.checked})} />
        <span>Only ready to smoke <span class="muted hint">Sticks without a rest goal count as ready.</span></span>
      </label>
      <label class="check">
        <input type="checkbox" .checked=${t.include_last} @change=${r=>this.set({include_last:r.target.checked})} />
        <span>Include last sticks <span class="muted hint">A cigar you have only one of.</span></span>
      </label>

      <div class="actions">
        <button class="link" ?disabled=${!this.answered} @click=${()=>{this._answers=Qt(),this._surprise=!1,this.fetch()}}>
          Clear answers
        </button>
        <button class="primary" ?disabled=${!this._result?.total} @click=${()=>this.surprise()}>Surprise me</button>
      </div>
    </div>`}get answered(){let t=this._answers;return!!(t.time||t.strength.length||t.humidors.length||t.ready_only||t.preference||t.include_last)}renderResults(){if(this._error)return o`<div class="error-box">${this._error}</div>`;let t=this._result;if(!t)return o`<p class="muted results">Looking…</p>`;if(!t.suggestions.length)return this.renderNothing(t);let e=this._page*this.pageSize,i=t.suggestions.slice(e,e+this.pageSize),r=t.suggestions.length>this.pageSize,a=e+this.pageSize>=t.suggestions.length;return o`<div class="results ${this._busy?"busy":""}">
      <div class="row heading">
        <h3 class="grow">
          ${this._surprise?"Surprise pick":t.total===1?"1 cigar fits":`${t.total} cigars fit`}
        </h3>
        ${this._surprise?o`<span class="muted">of ${t.total}</span>`:h}
      </div>
      ${i.map(l=>this.renderSuggestion(l))}
      ${r?o`<div class="actions another">
            <button @click=${()=>this.another()}>
              ${this._surprise?"Another surprise":a?"Start over":"Another"}
            </button>
          </div>`:h}
    </div>`}renderNothing(t){return t.in_stock?o`<div class="card results">
      <p>${t.message}</p>
      ${t.blocked_by.length?o`<div class="actions">
            ${t.blocked_by.map(e=>o`<button @click=${()=>this.clear(e.answer)}>
                ${e.answer==="include_last"?"Include last sticks":`Drop \u201C${e.text}\u201D`}
              </button>`)}
          </div>`:o`<div class="actions">
            <button @click=${()=>{this._answers=Qt(),this.fetch()}}>Clear answers</button>
          </div>`}
    </div>`:o`<div class="card results">
        <p>Nothing in stock to pick from.</p>
        <div class="actions">
          <button class="primary" @click=${()=>v(this,{view:"purchase"})}>Add purchase</button>
        </div>
      </div>`}renderSuggestion(t){let e=[t.humidor,t.shelf,t.compartment].filter(Boolean).join(" \xB7 "),r=[[Ht(this.hass,t.length_mm),t.ring_gauge?`${t.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 "),b(t.strength)].filter(Boolean).join(" \xB7 "),a=()=>v(this,{view:"cigar",id:t.cigar_id}),l=this.index.cigars.get(t.cigar_id);return o`<div class="card suggestion">
      <div class="top" role="button" tabindex="0" @click=${a} @keydown=${c=>c.key==="Enter"&&a()}>
        ${t.photo_id?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t.photo_id}></vitola-photo>`:o`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${l?$(l):t.cigar}</div>
          ${r?o`<div class="muted">${r}</div>`:h}
          <div class="muted where">${e}</div>
        </div>
        ${t.average_score!=null?o`<span class="score">${tt(this.index.settings,t.average_score)}</span>`:h}
      </div>
      <p class="why">${t.reason}</p>
      <div class="facts muted">
        ${t.aging_state?o`<span>${lt(t.aging_state)}</span>`:h}
        <span>${t.sticks_left} ${t.sticks_left===1?"stick":"sticks"} left${t.sticks_here!==t.sticks_left?` (${t.sticks_here} here)`:""}</span>
        ${t.last_smoked?o`<span>last smoked ${z(this.hass,t.last_smoked.slice(0,10))}</span>`:h}
      </div>
      <div class="actions">
        <button class="link" @click=${a}>Cigar page</button>
        <button class="primary" @click=${()=>v(this,{view:"review-form",holdingId:t.holding_id})}>Smoke this</button>
      </div>
    </div>`}static{this.styles=[E,k`
      .questions h3:first-child {
        margin-top: 0;
      }
      .questions .segmented button {
        min-height: 40px;
      }
      .check {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        margin-top: 14px;
        cursor: pointer;
      }
      .check input {
        width: 20px;
        height: 20px;
        margin: 1px 0 0;
        flex: none;
      }
      .hint {
        display: block;
        font-size: 13px;
      }
      .results {
        scroll-margin-top: calc(var(--header-height, 56px) + 8px);
      }
      .results.busy {
        opacity: 0.6;
      }
      .heading {
        margin: 0 4px;
      }
      .heading h3 {
        margin-top: 4px;
      }
      .suggestion .top {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        cursor: pointer;
      }
      .thumb {
        width: 56px;
        height: 56px;
        flex: none;
        pointer-events: none;
        border-radius: 8px;
        overflow: hidden;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .name {
        font-size: 17px;
        font-weight: 500;
      }
      .where {
        margin-top: 2px;
      }
      .why {
        margin: 12px 0 8px;
      }
      .facts {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px 14px;
      }
      .suggestion .actions {
        margin-top: 12px;
      }
      .suggestion .actions button {
        min-height: 44px;
      }
      .another {
        justify-content: center;
        margin-top: 0;
      }
      .another button {
        min-width: 50%;
        min-height: 44px;
      }
    `]}};I("vitola-pick-view",ai);function Bt(n,s,t,e,i){let r=Object.values(n.states).filter(a=>e(a.entity_id,a.attributes)).map(a=>({id:a.entity_id,name:a.attributes.friendly_name||a.entity_id})).sort((a,l)=>a.name.localeCompare(l.name));return t&&!r.some(a=>a.id===t)&&r.unshift({id:t,name:t}),o`<label class="field wide">
    ${s}
    <select @change=${a=>i(a.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${r.map(a=>o`<option value=${a.id} ?selected=${a.id===t}>${a.name}</option>`)}
    </select>
  </label>`}var ye=(...n)=>(s,t)=>s.startsWith("sensor.")&&n.includes(t.device_class);var Nr=["indoor","outdoor","covered_outdoor"],ws=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),oi=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await y.update(this.hass,"place",this.placeId,this._v):await y.create(this.hass,"place",this._v),j(this)}catch(t){this._error=x(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await y.remove(this.hass,"place",this.placeId),j(this)}catch(t){this._error=x(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...a}=t;this._v={...ws(),...a}}else this._v=ws()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return o`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[t]==null?"":String(this._v[t])}
        @input=${i=>{let r=i.target.value;this.set(t,r===""?null:Number(r))}}
      />
    </label>`}render(){let t=this._v,e=this.placeId?this.index.data.reviews.filter(i=>i.place_id===this.placeId).length:0;return o`
      <div class="card">
        <label class="field">
          Name *
          <input .value=${t.name} placeholder="Veranda" @input=${i=>this.set("name",i.target.value)} />
        </label>
        ${D(Nr,t.setting,i=>i&&this.set("setting",i),{clearable:!1})}
        <label class="check">
          <input type="checkbox" .checked=${t.is_home} @change=${i=>this.set("is_home",i.target.checked)} />
          At home
        </label>
      </div>

      ${t.is_home?o`<div class="card">
            <h3>Sensors</h3>
            <p class="muted">
              Read for the time of each smoke here. ${t.setting==="indoor"?"Indoors only these are used.":"Outdoors these take precedence over the weather entity set in Vitola's settings."}
            </p>
            <div class="fields">
              ${Bt(this.hass,"Temperature",t.temperature_entity,ye("temperature"),i=>this.set("temperature_entity",i))}
              ${Bt(this.hass,"Humidity",t.humidity_entity,ye("humidity"),i=>this.set("humidity_entity",i))}
              ${Bt(this.hass,"PM2.5",t.pm25_entity,ye("pm25"),i=>this.set("pm25_entity",i))}
            </div>
          </div>`:o`<div class="card">
            <h3>Location</h3>
            <p class="muted">Optional. With "Weather away from home" turned on in Vitola's settings, outdoor smokes here get the weather from Open-Meteo for these coordinates. In a map app, press and hold the spot to copy them.</p>
            <div class="fields">${this.coordinate("latitude","Latitude")} ${this.coordinate("longitude","Longitude")}</div>
          </div>`}

      <div class="card">
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${i=>this.set("notes",i.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${this.placeId?o`<button class="danger" ?disabled=${this._busy||e>0} title=${e?`${e} reviews were smoked here`:""} @click=${this.deletePlace}>Delete</button>`:h}
        <span class="grow"></span>
        <button @click=${()=>j(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?"Save":"Add place"}</button>
      </div>
    `}static{this.styles=[E,k`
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
    `]}};I("vitola-place-form",oi);var $e=["size","wrapper","strength","count","location","date_in","rested","price","score"],ci=["size","wrapper","strength","score"],di={size:"Size",wrapper:"Wrapper",strength:"Strength",count:"Count",location:"Location",date_in:"In since",rested:"Rested",price:"Per stick",score:"My score"},Xt={humidors:null,grouping:"location",columns:["size","strength","count","rested"],prices:!1,photos:!1,title:"",dateLine:!0},hi={location:"What's in the humidor",brand:"Collection",menu:"Cigar menu"};function Or(n){return(n.grouping==="menu"?ci:$e).filter(t=>!n.columns.includes(t)&&t!=="price"?!1:t==="price"?n.prices&&n.grouping!=="menu":t==="location"?n.grouping==="brand":!0)}var li=new Intl.Collator(void 0,{sensitivity:"base",numeric:!0}),xs=(n,s)=>li.compare(n.name,s.name),rt=(n,s,t=`${s}s`)=>`${n} ${n===1?s:t}`;function Dr(n,s=Date.now()){let t=Math.max(0,Math.floor((s-new Date(n+"T00:00:00").getTime())/864e5));return t>=365*2?rt(Math.floor(t/365),"year"):t>=60?rt(Math.floor(t/30.44),"month"):t>=14?rt(Math.floor(t/7),"week"):rt(t,"day")}function ks(n,s){return!n||n.price_total==null||!n.quantity?null:{currency:n.currency||s,amount:n.price_total/n.quantity}}function Ss(n,s,t,e=Date.now()){let i=Or(t),r=s.data.currency||n.config.currency||"USD",a=s.data.humidors.filter(f=>!f.archived&&(t.humidors==null||t.humidors.includes(f.id))).sort(xs),l=new Set(a.map(f=>f.id)),c=s.data.holdings.filter(f=>l.has(f.humidor_id)&&f.quantity>0),d=a.length>1,u=new Map,p=f=>(u.has(f)||u.set(f,tt(s.settings,s.averageScore(s.reviewsOf(f)))),u.get(f)),g=f=>{let H=s.humidors.get(f.humidor_id);return[d?H?.name:"",Ct(f.shelf,f.compartment)].filter(Boolean).join(" \xB7 ")||H?.name||""},m=(f,H,N)=>{let S=H.reduce((O,F)=>O+F.quantity,0),A=H.map(O=>s.purchases.get(O.purchase_id)).filter(O=>!!O).map(ze).sort()[0]??"",M=new Map;for(let O of H){let F=ks(s.purchases.get(O.purchase_id),r);if(!F)continue;let at=M.get(F.currency)??{amount:0,sticks:0};at.amount+=F.amount*O.quantity,at.sticks+=O.quantity,M.set(F.currency,at)}let R=new Map;for(let O of H)R.set(g(O),(R.get(g(O))??0)+O.quantity);let U=[f.line,f.vitola_name].filter(Boolean).join(" ");return{cigarId:f.id,name:N?$(f):U||f.brand,size:[vt(n,f),b(f.shape),f.box_pressed?"box-pressed":""].filter(Boolean).join(", "),wrapper:f.wrapper,strength:b(f.strength),count:S,location:[...R.entries()].map(([O,F])=>R.size>1?`${O} (${F})`:O).join("; "),dateIn:A?z(n,A):"",rested:A?Dr(A,e):"",price:[...M.entries()].sort(([O],[F])=>O.localeCompare(F)).map(([O,F])=>Y(n,F.amount/F.sticks,O)).join(" / "),score:p(f.id),photoId:f.band_photo_id??f.photo_ids?.[0]??null}},_=(f,H)=>{let N=new Map;for(let S of f){let B=s.cigarOf(S);B&&N.set(B.id,[...N.get(B.id)??[],S])}return[...N.entries()].map(([S,B])=>m(s.cigars.get(S),B,H)).sort(xs)},C=[],T=f=>f.reduce((H,N)=>H+N.quantity,0);if(t.grouping==="location")for(let f of a){let H=c.filter(A=>A.humidor_id===f.id);if(!H.length)continue;C.push({level:1,title:f.name,note:rt(T(H),"stick"),rows:[]});let N=[];for(let A of f.shelves){N.push({shelf:A,compartment:""});for(let M of f.compartments?.[A]??[])N.push({shelf:A,compartment:M})}let S=new Set(N.map(A=>`${A.shelf}${A.compartment}`)),B=A=>{let M=`${A.shelf??""}${A.shelf?A.compartment??"":""}`;return S.has(M)?M:`${A.shelf&&S.has(`${A.shelf}`)?A.shelf:""}`};for(let A of[...N,{shelf:"",compartment:""}]){let M=`${A.shelf}${A.compartment}`,R=H.filter(O=>B(O)===M);if(!R.length)continue;let U=A.shelf?Ct(A.shelf,A.compartment):f.shelves.length?"No shelf":"";U?C.push({level:2,title:U,note:rt(T(R),"stick"),rows:_(R,!0)}):C[C.length-1].rows.push(..._(R,!0))}}else{let f=new Map;for(let H of c){let N=s.cigarOf(H)?.brand.trim()||"Other",S=[...f.keys()].find(B=>li.compare(B,N)===0)??N;f.set(S,[...f.get(S)??[],H])}for(let[H,N]of[...f.entries()].sort(([S],[B])=>li.compare(S,B))){let S=_(N,!1);C.push({level:1,title:H,note:t.grouping==="menu"?"":`${rt(S.length,"cigar")}, ${rt(T(N),"stick")}`,rows:S})}}let P=new Map,L=0;for(let f of c){let H=ks(s.purchases.get(f.purchase_id),r);H?P.set(H.currency,(P.get(H.currency)??0)+H.amount*f.quantity):L+=f.quantity}return{title:t.title.trim()||hi[t.grouping],dateLine:t.dateLine?z(n,Br(e)):"",grouping:t.grouping,columns:i,groups:C,totals:{sticks:T(c),cigars:new Set(c.map(f=>s.cigarOf(f)?.id).filter(Boolean)).size,value:[...P.entries()].sort(([f],[H])=>f.localeCompare(H)).map(([f,H])=>({currency:f,amount:H})),unpriced:L}}}function Br(n){let s=new Date(n),t=e=>String(e).padStart(2,"0");return`${s.getFullYear()}-${t(s.getMonth()+1)}-${t(s.getDate())}`}var zr={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},K=n=>n.replace(/[&<>"']/g,s=>zr[s]);function ui(n,s,t,e="en"){let i=s.grouping==="menu",r=s.columns,a=!!t,l=1+(a?1:0)+(i?1:r.length),c=P=>{let L=P.photoId?t?.get(P.photoId):void 0;return`<td class="pic">${L?`<img src="${K(L)}" alt="">`:""}</td>`},d=(P,L)=>{let f=L==="count"?String(P.count):P[{date_in:"dateIn"}[L]??L];return`<td class="c-${L}">${K(String(f??""))}</td>`},u=P=>{if(i){let L=r.filter(H=>H!=="score").map(H=>P[H]).filter(Boolean),f=r.includes("score")&&P.score?P.score:"";return`<tr class="row">${a?c(P):""}<td class="name"><span class="item">${K(P.name)}</span>${L.length?`<span class="sub">${K(L.join(" \xB7 "))}</span>`:""}</td><td class="c-score">${K(f)}</td></tr>`}return`<tr class="row">${a?c(P):""}<td class="name">${K(P.name)}</td>${r.map(L=>d(P,L)).join("")}</tr>`},p=P=>`<tr class="h${P.level}"><td colspan="${l}"><span>${K(P.title)}</span>${P.note?`<span class="note">${K(P.note)}</span>`:""}</td></tr>`,g=[],m=[];for(let P of s.groups)m.push(p(P)),P.rows.length&&(g.push(`<tbody class="keep">${m.join("")}${u(P.rows[0])}</tbody>`),m=[],P.rows.length>1&&g.push(`<tbody>${P.rows.slice(1).map(u).join("")}</tbody>`));let _=s.totals,C=i?"":`<section class="totals"><span>${K(rt(_.sticks,"stick"))}</span><span>${K(rt(_.cigars,"cigar"))}</span>${r.includes("price")?_.value.map(P=>`<span>${K(Y(n,P.amount,P.currency))}</span>`).join("")+(_.value.length?"":"<span>No prices</span>")+(_.unpriced&&_.value.length?`<span class="note">${K(rt(_.unpriced,"stick"))} without a price</span>`:""):""}</section>`,T=i?"":`<tr class="cols">${a?"<th></th>":""}<th>Cigar</th>${r.map(P=>`<th class="c-${P}">${K(di[P])}</th>`).join("")}</tr>`;return`<!DOCTYPE html>
<html lang="${K(e)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${K(s.title)}</title>
<style>${Fr}</style></head>
<body class="${i?"menu":"list"}${a?" photos":""}">
<table>
<thead><tr class="title"><th colspan="${l}"><span class="t">${K(s.title)}</span>${s.dateLine?`<span class="d">${K(s.dateLine)}</span>`:""}</th></tr>${T}</thead>
${g.join(`
`)||`<tbody><tr><td class="empty" colspan="${l}">Nothing in stock.</td></tr></tbody>`}
</table>
${C}
</body></html>`}var Fr=`
@page { margin: 14mm 12mm 16mm; @bottom-right { content: counter(page) " / " counter(pages); font: 8pt system-ui, sans-serif; color: #444; } }
* { box-sizing: border-box; }
html { background: #fff; color: #000; -webkit-text-size-adjust: 100%; }
body { margin: 0; font: 10pt/1.3 system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
table { width: 100%; border-collapse: collapse; }
thead { display: table-header-group; }
tbody.keep, tr { break-inside: avoid; page-break-inside: avoid; }
th, td { text-align: left; vertical-align: top; padding: 3pt 5pt 3pt 0; }
tr.title th { padding: 0 0 6pt; border-bottom: 1.5pt solid #000; }
tr.title .t { font-size: 15pt; font-weight: 700; }
tr.title .d { float: right; font-size: 9pt; font-weight: 400; padding-top: 5pt; }
tr.cols th { font-size: 8pt; font-weight: 600; text-transform: uppercase; letter-spacing: .03em; color: #333; border-bottom: .75pt solid #000; padding-top: 5pt; }
tr.row td { border-bottom: .5pt solid #bbb; }
tr.h1 td { font-size: 12pt; font-weight: 700; padding-top: 12pt; border-bottom: 1pt solid #000; }
tr.h2 td { font-size: 10pt; font-weight: 600; padding-top: 8pt; border-bottom: .75pt solid #555; }
tr.h1 .note, tr.h2 .note { float: right; font-weight: 400; font-size: 9pt; }
td.name { font-weight: 500; min-width: 9em; }
.c-count, .c-price, .c-score, .c-rested { text-align: right; white-space: nowrap; }
.c-date_in { white-space: nowrap; }
td.pic { width: 24pt; padding-right: 6pt; }
td.pic img { width: 24pt; height: 24pt; object-fit: cover; display: block; border-radius: 2pt; }
.totals { display: flex; flex-wrap: wrap; gap: 4pt 16pt; margin-top: 10pt; padding-top: 6pt; border-top: 1.5pt solid #000; font-weight: 600; break-inside: avoid; }
.totals .note { font-weight: 400; }
td.empty { padding: 16pt 0; color: #444; }
body.menu { font-family: Georgia, "Times New Roman", serif; }
body.menu tr.title th { text-align: center; border-bottom: none; padding-bottom: 10pt; }
body.menu tr.title .t { font-size: 20pt; font-weight: 400; letter-spacing: .08em; text-transform: uppercase; display: block; }
body.menu tr.title .d { float: none; display: block; padding-top: 2pt; }
body.menu tr.h1 td { text-align: center; font-size: 11pt; font-weight: 400; letter-spacing: .12em; text-transform: uppercase; border-bottom: .5pt solid #000; padding-top: 14pt; }
body.menu td { padding-top: 5pt; padding-bottom: 5pt; }
body.menu tr.row td { border-bottom: none; }
body.menu .item { display: block; font-size: 11pt; }
body.menu .sub { display: block; font-size: 9pt; font-weight: 400; color: #333; font-style: italic; }
body.menu .c-score { font-size: 11pt; vertical-align: middle; }
@media screen {
  html { background: #fff; }
  body { padding: 16px; max-width: 900px; margin: 0 auto; }
}
`;var Is=["location","brand","menu"],jr={location:"Where it is",brand:"By brand",menu:"Menu"},qr={location:"By humidor, shelf and compartment: a list for the humidor door.",brand:"Every cigar by brand, wherever it sits: a collector's master list.",menu:"Brand, cigar, size, strength and your score, to hand to a guest. No prices, counts or places."},Ts=720;function Ur(){let n=window;return n.externalApp?"android":n.webkit?.messageHandlers?.getExternalAuth?"ios":null}var pi=class extends w{constructor(){super(...arguments);this._o={...Xt};this._doc="";this._busy=!1;this._error="";this._scale=1;this._height=400;this._built="";this._token=0;this.fit=()=>{let t=this.renderRoot.querySelector(".paper"),e=this.frame?.contentDocument;!t||!e?.documentElement||(this._scale=Math.min(1,t.clientWidth/Ts),this._height=e.documentElement.scrollHeight)}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_o:{state:!0},_doc:{state:!0},_busy:{state:!0},_error:{state:!0},_scale:{state:!0},_height:{state:!0}}}get prefsKey(){return`vitola.print.${this.hass?.user?.id??"anyone"}`}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(localStorage.getItem(this.prefsKey)??"null");t&&typeof t=="object"&&(this._o={...Xt,...t,grouping:Is.includes(t.grouping)?t.grouping:Xt.grouping,columns:Array.isArray(t.columns)?t.columns.filter(e=>$e.includes(e)):Xt.columns,prices:t.prices===!0})}catch{}this._resize=new ResizeObserver(()=>this.fit())}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect()}firstUpdated(){let t=this.renderRoot.querySelector(".paper");t&&this._resize?.observe(t)}set(t){this._o={...this._o,...t},localStorage.setItem(this.prefsKey,JSON.stringify(this._o))}list(){return Ss(this.hass,this.index,this._o)}updated(){let t=JSON.stringify([this._o,this.index.data.holdings.length,this.index.data.purchases.map(e=>e.updated_at).join()]);t!==this._built&&(this._built=t,this.rebuild())}async signedThumbs(t){let e=[...new Set(t.groups.flatMap(r=>r.rows.map(a=>a.photoId)).filter(r=>!!r))],i=new Map;return await Promise.all(e.map(async r=>{try{let a=new URL(await Nt(this.hass,r,"thumb"),location.origin).href,l=new Image;l.src=a,await l.decode(),i.set(r,a)}catch{}})),i}async rebuild(){let t=++this._token;this._busy=!0;try{let e=this.list(),i=this._o.photos?await this.signedThumbs(e):null;if(t!==this._token)return;this._doc=ui(this.hass,e,i,this.hass.language),this._error=""}catch(e){this._error=x(e)}finally{t===this._token&&(this._busy=!1)}}get frame(){return this.renderRoot.querySelector("iframe")}async imagesReady(t){let e=[...t.images].filter(i=>!i.complete);e.length&&await Promise.race([Promise.all(e.map(i=>new Promise(r=>(i.onload=r,i.onerror=r)))),new Promise(i=>setTimeout(i,8e3))])}async print(){let t=this.frame?.contentWindow;t&&(await this.imagesReady(t.document),t.focus(),t.print())}async file(){let t=this.list(),e=null;if(this._o.photos){e=new Map;for(let[a,l]of await this.signedThumbs(t))try{e.set(a,await Wr(l))}catch{}}let i=ui(this.hass,t,e,this.hass.language),r=`${t.title.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")||"vitola"}.html`;return new File([i],r,{type:"text/html"})}async save(){this._error="";try{let t=await this.file(),e=URL.createObjectURL(t),i=document.createElement("a");i.href=e,i.download=t.name,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(e),6e4)}catch(t){this._error=x(t)}}async share(){this._error="";try{let t=await this.file();await navigator.share({files:[t]})}catch(t){t?.name!=="AbortError"&&(this._error=x(t))}}get canShareFiles(){try{return typeof navigator.share=="function"&&!!navigator.canShare?.({files:[new File([""],"x.html",{type:"text/html"})]})}catch{return!1}}render(){let t=this._o,e=this.index.data.humidors.filter(u=>!u.archived),i=u=>t.humidors==null||t.humidors.includes(u),r=(u,p)=>{let g=e.map(m=>m.id).filter(m=>m===u?p:i(m));this.set({humidors:g.length===e.length?null:g})},a=t.grouping==="menu"?ci:$e.filter(u=>u!=="price"&&!(u==="location"&&t.grouping==="location")),l=(u,p)=>this.set({columns:p?[...t.columns.filter(g=>g!==u),u]:t.columns.filter(g=>g!==u)}),c=Ur(),d=(u,p,g,m=!1)=>o`<label class="check"><input type="checkbox" .checked=${u} ?disabled=${m} @change=${_=>p(_.target.checked)} />${g}</label>`;return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="card">
        <h3>Style</h3>
        ${D(Is,t.grouping,u=>u&&this.set({grouping:u}),{clearable:!1,label:u=>jr[u]})}
        <p class="muted">${qr[t.grouping]}</p>

        ${e.length>1?o`<h3>Humidors</h3>
              <div class="checks">${e.map(u=>d(i(u.id),p=>r(u.id,p),u.name,i(u.id)&&t.humidors?.length===1))}</div>`:h}

        <h3>Columns</h3>
        <div class="checks">${a.map(u=>d(t.columns.includes(u),p=>l(u,p),di[u]))}</div>
        <div class="checks">
          ${d(t.photos,u=>this.set({photos:u}),"Thumbnails")}
          ${t.grouping==="menu"?h:d(t.prices,u=>this.set({prices:u}),"Prices (per stick, and the value in the totals)")}
        </div>

        <h3>Heading</h3>
        <div class="fields">
          <label class="field wide">Title
            <input .value=${t.title} placeholder=${hi[t.grouping]} @change=${u=>this.set({title:u.target.value})} />
          </label>
        </div>
        ${d(t.dateLine,u=>this.set({dateLine:u}),"Today's date under the title")}
      </div>

      <div class="card">
        <div class="actions first">
          ${c?h:o`<button class="primary" ?disabled=${this._busy||!this._doc} @click=${this.print}>Print</button>`}
          ${this.canShareFiles?o`<button class=${c?"primary":""} ?disabled=${this._busy} @click=${this.share}>Share file…</button>`:h}
          <button class=${c&&!this.canShareFiles?"primary":""} ?disabled=${this._busy} @click=${this.save}>Save as file</button>
        </div>
        <p class="muted">
          ${c?o`The Home Assistant app can't print. ${c==="ios"?"Share or save":"Save"} the file and open it in
                ${c==="ios"?"Safari (or Files)":"Chrome"} to print it or save it as a PDF; or open Vitola in your
                phone's browser and print from there.`:"Your browser's print dialog can also save it as a PDF; pick A4 or Letter there."}
          Made on this device; Vitola sends it nowhere.
        </p>
      </div>

      <div class="paper" style=${`height:${Math.ceil(this._height*this._scale)}px`}>
        <iframe
          title="Print preview"
          sandbox="allow-same-origin allow-modals"
          .srcdoc=${this._doc}
          style=${`width:${Ts}px;height:${this._height}px;transform:scale(${this._scale})`}
          @load=${this.fit}
        ></iframe>
      </div>
    `}static{this.styles=[E,k`
      .card h3:first-child {
        margin-top: 0;
      }
      .checks {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .actions.first {
        margin-top: 0;
        justify-content: flex-start;
      }
      .paper {
        position: relative;
        overflow: hidden;
        background: #fff;
        border-radius: 4px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
      }
      iframe {
        border: none;
        display: block;
        transform-origin: 0 0;
        background: #fff;
      }
    `]}};I("vitola-print-view",pi);async function Wr(n){let s=await fetch(n,{credentials:"same-origin"});if(!s.ok)throw new Error(s.statusText);let t=await createImageBitmap(await s.blob()),e=96,i=document.createElement("canvas");i.width=i.height=e;let r=Math.min(t.width,t.height);return i.getContext("2d").drawImage(t,(t.width-r)/2,(t.height-r)/2,r,r,0,0,e,e),i.toDataURL("image/jpeg",.8)}var Gr=["single","pack","box","sampler","gift"],we=["pack","box","sampler"],Vr={pack:"Packs",box:"Boxes",sampler:"Samplers"},Kr=["online","brick_and_mortar","duty_free","private"],G="__new__",Lt="__auto__",$t="__given__",Yr=1,Q=n=>parseInt(n,10)||0,mi=class extends w{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===G&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===G||t.store===Lt?null:t.store,i=[];for(let[r,a]of this._lines.entries()){let l=this.toLine(a,r,e);if(typeof l=="string")return void(this._error=l);i.push(l)}this._busy=!0;try{if(t.store===G){let l=await y.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});i.forEach(c=>c.purchase.store_id=l.id),this._order={...t,store:l.id}}let{purchases:r}=await y.addOrder(this.hass,i),a=new Set(r.map(l=>l.cigar_id));v(this,a.size===1?{view:"cigar",id:r[0].cigar_id}:{view:"humidors"},!0)}catch(r){this._error=x(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},wishlistId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._order)return;this._order={store:Lt,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:Mt(),into_humidor_on:Mt()};let t=this.wishlistId?this.index.data.wishlist?.find(e=>e.id===this.wishlistId):void 0;this._lines=[{...this.newLine(t?.cigar_id??this.cigarId??""),product_url:t?.product_url??""}]}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}lineGoal(t){let e=t.cigar===G?t.newCigar:this.index.cigars.get(t.cigar),i=rs(e,this.index.data.settings);return{aging_goal:i.aging_goal?String(i.aging_goal):"",aging_goal_unit:i.aging_goal_unit}}newLine(t=""){let e=t||(this.index.data.cigars.length?"":G);return{...this.lineGoal({cigar:e,newCigar:{}}),goalTyped:!1,key:Yr++,product_url:"",cigar:e,newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((i,r)=>{if(r!==t)return i;let a={...i,...e};if(("cigar"in e||"newCigar"in e)&&!a.goalTyped&&(a={...a,...this.lineGoal(a)}),("packs"in e||"pack_size"in e||"packaging"in e)&&!a.quantityTyped){let l=Q(a.pack_size);we.includes(a.packaging)&&l&&(a.quantity=String((Q(a.packs)||1)*l))}return a.quantity!==i.quantity&&a.places.length===1&&(a={...a,places:[{...a.places[0],quantity:a.quantity}]}),a})}setPlace(t,e,i){let r=this._lines[t];this.setLine(t,{places:r.places.map((a,l)=>l===e?{...a,...i}:a)})}addPlace(t,e){let i=this._lines[t],r=i.places.reduce((d,u)=>d+Q(u.quantity),0),a=Math.max(0,Q(i.quantity)-r),l=i.places;if(e&&!a&&l.length===1){let d=we.includes(i.packaging)?Q(i.pack_size):0,u=d&&d<Q(l[0].quantity)?d:1;Q(l[0].quantity)>u&&(l=[{...l[0],quantity:String(Q(l[0].quantity)-u)}],a=u)}let c=e?$t:i.places.find(d=>d.humidor_id!==$t)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...l,{humidor_id:c,shelf:"",compartment:"",quantity:a?String(a):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((i,r)=>r!==e)})}removeLine(t){this._lines=this._lines.filter((e,i)=>i!==t)}input(t,e,i,r="text",a={}){return o`<label class="field ${a.class??""}">
      ${i}
      <input
        type=${r}
        inputmode=${a.inputmode??(r==="number"?"decimal":"text")}
        placeholder=${a.placeholder??""}
        min=${a.min??""}
        step=${a.step??"any"}
        .value=${t}
        @input=${l=>e(l.target.value)}
      />
    </label>`}orderInput(t,e,i="text",r={}){return this.input(this._order[t],a=>this.setOrder(t,a),e,i,r)}lineInput(t,e,i,r="text",a={}){return this.input(this._lines[t][e],l=>this.setLine(t,{[e]:l}),i,r,a)}render(){let t=this._order;if(!this.index.data.humidors.filter(d=>!d.archived).length)return o`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let i=this._lines.map(d=>Xi(d.product_url)).find(Boolean),r=i?this.index.data.stores.find(d=>(d.website??"").replace(/^www\./,"")===i):void 0,a=this._lines.length>1,l=this._lines.reduce((d,u)=>d+(u.packaging==="gift"?0:parseFloat(u.price_total)||0),0),c=this._lines.reduce((d,u)=>d+Q(u.quantity),0);return o`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${d=>this.setOrder("store",d.target.value)}>
              <option value=${Lt} ?selected=${t.store===Lt}>
                ${i?r?`${r.name} (from link)`:`New: ${i} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(d=>o`<option value=${d.id} ?selected=${t.store===d.id}>${d.name}</option>`)}
              <option value=${G} ?selected=${t.store===G}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===G?o`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${d=>this.setOrder("new_store_kind",d.target.value)}>
                    ${Kr.map(d=>o`<option value=${d} ?selected=${t.new_store_kind===d}>${b(d)}</option>`)}
                  </select>
                </label>`:h}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((d,u)=>this.renderLine(d,u,a))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${a?o`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${c} sticks</span>
            ${l?o`<strong>${Y(this.hass,l,t.currency)}</strong>`:h}
          </div>`:h}
      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>j(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${a?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let i=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((r,a)=>a===t?{...r,link:{...i,...e}}:r)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let i=await y.readLink(this.hass,e),r=this._lines[t],a={store:this._order.store===Lt&&!!(i.store_id||i.store_name),cigar:!!(i.cigar_id||i.cigar.brand)&&(r.cigar===""||r.cigar===G),pack:!!i.packaging&&!r.quantityTyped,price:i.price!=null&&!r.price_total,image:!1};this.setLink(t,{busy:!1,found:i,ticks:a})}catch(i){this.setLink(t,{busy:!1,error:x(i)})}}async applyLink(t){let e=this._lines[t].link,i=e?.found;if(!e||!i)return;let r=e.ticks,a=this._lines[t],l={};if(r.cigar)if(i.cigar_id)l.cigar=i.cigar_id;else{let c={...a.newCigar};for(let[d,u]of Object.entries(i.cigar)){let p=d;u!=null&&u!==""&&(c[p]==null||c[p]==="")&&(c[p]=u)}l.cigar=G,l.newCigar=c}if(r.pack&&i.packaging&&(l.packaging=i.packaging,i.packaging==="single"?l.quantity="1":i.pack_size&&(l.pack_size=String(i.pack_size),l.packs=a.packs||"1")),r.price&&i.price!=null&&(l.price_total=String(i.price)),this.setLine(t,l),r.price&&i.currency&&i.currency!==this._order.currency&&(this._lines.some((d,u)=>u!==t&&d.price_total)||this.setOrder("currency",i.currency)),r.store&&this._order.store===Lt&&(i.store_id?this.setOrder("store",i.store_id):i.store_name&&(this._order={...this._order,store:G,new_store_name:i.store_name,new_store_kind:"online",new_store_website:i.facts.domain??""})),r.image&&i.image_url&&(l.cigar??a.cigar)===G){this.setLink(t,{busy:!0});try{let c=await y.linkImage(this.hass,i.image_url),d=this._lines[t];this.setLine(t,{newCigar:{...d.newCigar,photo_ids:[...d.newCigar.photo_ids??[],c.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(c){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${x(c)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let i=t.link,r=i?.found,a=o`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||i?.busy} @click=${()=>this.readLink(e)}>
        ${i?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!r)return o`${a}${i?.error?o`<div class="wide error-box">${i.error}</div>`:h}`;let l=(m,_,C=!1)=>o`<label class="tick">
      <input
        type="checkbox"
        .checked=${i.ticks[m]&&!C}
        ?disabled=${C}
        @change=${T=>this.setLink(e,{ticks:{...i.ticks,[m]:T.target.checked}})}
      />
      <span>${_}</span>
    </label>`,c=r.cigar_id?this.index.cigars.get(r.cigar_id):void 0,d=r.store_id?this.index.stores.get(r.store_id)?.name:r.store_name,u=r.cigar,p=c?o`Cigar: <strong>${$(c)}</strong> (already in Vitola)`:o`New cigar: <strong>${[u.brand,u.line].filter(Boolean).join(" ")}</strong>${u.shape?`, ${b(u.shape)}`:""}${u.length_mm&&u.ring_gauge?`, ${u.length_mm} mm \xD7 ${u.ring_gauge}`:""}`,g=!r.cigar_id&&(i.ticks.cigar||t.cigar===G);return o`<div class="wide found">
      <div class="muted small">Found on ${r.facts.domain}: “${r.name||r.facts.product_name}”. Tick what to use:</div>
      ${d?l("store",o`Store: <strong>${d}</strong>${r.store_id?"":" (new)"}`,this._order.store!==Lt):h}
      ${u.brand||c?l("cigar",p):h}
      ${r.packaging?l("pack",o`${b(r.packaging)}${r.pack_size&&r.packaging!=="single"?` of ${r.pack_size}`:""}`):h}
      ${r.price!=null?l("price",o`Price: <strong>${Y(this.hass,r.price,r.currency??this._order.currency)}</strong>`):h}
      ${r.image_url?l("image",o`Use the store's picture as a cigar photo${g?"":" (only for a new cigar)"}`,!g):h}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${i.busy} @click=${()=>this.applyLink(e)}>${i.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,i){let r=[...this.index.data.cigars].sort((p,g)=>$(p).localeCompare($(g))),a=Q(t.quantity),l=t.places.reduce((p,g)=>p+Q(g.quantity),0),c=parseFloat(t.price_total),d=we.includes(t.packaging),u=t.places.some(p=>p.humidor_id===$t);return o`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${i?`Cigar ${e+1}`:"Cigar"}</h3>
          ${i?o`<button class="link danger" @click=${()=>this.removeLine(e)}>Remove</button>`:h}
        </div>
        <div class="fields">
          ${this.lineInput(e,"product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(t,e)}
          <label class="field wide">
            Cigar *
            <select @change=${p=>this.setLine(e,{cigar:p.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${r.map(p=>o`<option value=${p.id} ?selected=${t.cigar===p.id}>${$(p)}</option>`)}
              <option value=${G} ?selected=${t.cigar===G}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===G?o`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${p=>this.setLine(e,{newCigar:p.target.values})}
            ></vitola-cigar-fields>`:h}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${p=>this.setLine(e,{packaging:p.target.value})}>
              ${Gr.map(p=>o`<option value=${p} ?selected=${t.packaging===p}>${b(p)}</option>`)}
            </select>
          </label>
          ${d?o`${this.lineInput(e,"packs",Vr[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:h}
          ${this.input(t.quantity,p=>this.setLine(e,{quantity:p,quantityTyped:p!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?o`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:h}
          ${bt("Rest goal",{amount:t.aging_goal,unit:t.aging_goal_unit},(p,g)=>this.setLine(e,{aging_goal:p,aging_goal_unit:g,goalTyped:!0}))}
        </div>
        ${!isNaN(c)&&a?o`<div class="muted">${Y(this.hass,c/a,this._order.currency)} per stick</div>`:h}
        ${this.readyHint(t)}

        <h4>Put them in</h4>
        ${t.places.map((p,g)=>this.renderPlace(e,g,p,t.places.length))}
        <div class="row">
          <span class="grow muted ${a&&l!==a?"bad":""}">
            ${a?`${l} of ${a} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${u?h:o`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}readyHint(t){let e=ct(t.aging_goal,t.aging_goal_unit),i=this._order,r=i.into_humidor_on||i.received_on||i.ordered_on||Mt();if(!e.aging_goal)return h;let a=je(new Date(r+"T00:00:00"),e.aging_goal,e.aging_goal_unit),l=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`;return o`<div class="muted">
      Ready to smoke on ${z(this.hass,l)} (${et(e.aging_goal,e.aging_goal_unit)})
    </div>`}renderPlace(t,e,i,r){let a=this.index.data.humidors.filter(u=>!u.archived),l=this.index.humidors.get(i.humidor_id),c=i.humidor_id===$t,d=this._lines[t].places.some((u,p)=>p!==e&&u.humidor_id===$t);return o`<div class="placement">
      <label class="field">
        ${c?"Where":"Humidor"}
        <select @change=${u=>this.setPlace(t,e,{humidor_id:u.target.value,shelf:"",compartment:""})}>
          ${a.map(u=>o`<option value=${u.id} ?selected=${u.id===i.humidor_id}>${u.name}</option>`)}
          ${d?h:o`<option value=${$t} ?selected=${c}>Given away</option>`}
        </select>
      </label>
      ${c?o`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${i.to}
              @input=${u=>this.setPlace(t,e,{to:u.target.value})}
            />
          </label>`:l?.shelves.length?_e(l,i,u=>this.setPlace(t,e,u)):o`<span></span>`}
      <label class="field qty">
        Sticks
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${i.quantity}
          @input=${u=>this.setPlace(t,e,{quantity:u.target.value})}
        />
      </label>
      ${r>1?o`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:h}
    </div>`}toLine(t,e,i){let r=this._order,a=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${a}Pick a cigar or add a new one.`;if(t.cigar===G&&!t.newCigar.brand?.trim())return`${a}The new cigar needs a brand.`;let l=Q(t.quantity);if(l<1)return`${a}How many sticks?`;let c=p=>p.trim()===""?null:Number(p),d=t.places.filter(p=>p.humidor_id!==$t).map(p=>({humidor_id:p.humidor_id,shelf:p.shelf||null,compartment:p.shelf&&p.compartment||null,quantity:Q(p.quantity)})),u=t.places.find(p=>p.humidor_id===$t);return{purchase:{cigar_id:t.cigar===G?"new":t.cigar,store_id:i,product_url:t.product_url.trim()||null,order_number:r.order_number,packaging:t.packaging,pack_size:we.includes(t.packaging)?c(t.pack_size):null,quantity:l,price_total:t.packaging==="gift"?null:c(t.price_total),currency:r.currency.trim()||null,ordered_on:r.ordered_on||null,received_on:r.received_on||null,into_humidor_on:r.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes,...ct(t.aging_goal,t.aging_goal_unit)},placements:d,...t.cigar===G?{new_cigar:t.newCigar}:{},...u?{given_away:{quantity:Q(u.quantity),to:u.to.trim()}}:{}}}static{this.styles=[E,k`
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
    `]}};I("vitola-purchase-form",mi);var Jr=["single","pack","box","sampler","gift"],Es=["pack","box","sampler"],Zr=["online","brick_and_mortar","duty_free","private"],Cs="",xe="__new__",mt=n=>n==null?"":String(n),gi=class extends w{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===xe&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=r=>r.trim()===""?null:Number(r),i={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:Es.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes,...ct(t.aging_goal,t.aging_goal_unit)};this._busy=!0;try{let r=t.store||null;if(t.store===xe){let a=await y.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});r=a.id,this._f={...t,store:a.id}}await y.update(this.hass,"purchase",this.purchaseId,{...i,store_id:r}),j(this)}catch(r){this._error=x(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??Cs,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:mt(t.product_url),packaging:t.packaging,pack_size:mt(t.pack_size),price_total:mt(t.price_total),currency:mt(t.currency),ordered_on:mt(t.ordered_on),received_on:mt(t.received_on),into_humidor_on:mt(t.into_humidor_on),box_code:t.box_code,box_date:mt(t.box_date),gifted_by:t.gifted_by,notes:t.notes,aging_goal:mt(t.aging_goal),aging_goal_unit:t.aging_goal_unit||"months"})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,i="text",r={}){return o`<label class="field ${r.class??""}">
      ${e}
      <input
        type=${i}
        inputmode=${r.inputmode??(i==="number"?"decimal":"text")}
        placeholder=${r.placeholder??""}
        min=${r.min??""}
        step=${r.step??"any"}
        .value=${this._f[t]}
        @input=${a=>this.set(t,a.target.value)}
      />
    </label>`}select(t,e,i){return o`<label class="field">
      ${e}
      <select @change=${r=>this.set(t,r.target.value)}>
        ${i.map(([r,a])=>o`<option value=${r} ?selected=${this._f[t]===r}>${a}</option>`)}
      </select>
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return o`<div class="card">This purchase was deleted.</div>`;let i=this.index.cigars.get(t.cigar_id),r=Es.includes(e.packaging),a=parseFloat(e.price_total),l=[[Cs,"None"],...this.index.data.stores.map(c=>[c.id,c.name]),[xe,"New store\u2026"]];return o`
      <div class="card">
        <h3>${$(i)}</h3>
        <p class="muted">
          ${t.quantity} sticks. To correct the count, fix it on the stick in its humidor.
          ${t.order_id?"Changes here apply to this cigar only, not the rest of its order.":h}
        </p>
      </div>

      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          ${this.select("store","Store",l)} ${this.input("order_number","Order number")}
          ${e.store===xe?o`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",Zr.map(c=>[c,b(c)]))}`:h}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
          ${bt("Rest goal",{amount:e.aging_goal,unit:e.aging_goal_unit},(c,d)=>{this._f={...this._f,aging_goal:c,aging_goal_unit:d}})}
        </div>
        <div class="muted">${lt(ot(this.preview(t,e)))} ${fe(this.hass,this.preview(t,e))}</div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",Jr.map(c=>[c,b(c)]))}
          ${r?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):h}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):o`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?o`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:h}
        </div>
        ${e.packaging!=="gift"&&!isNaN(a)?o`<div class="muted">${Y(this.hass,a/t.quantity,e.currency||null)} per stick</div>`:h}
        <label class="field">
          Notes
          <textarea .value=${e.notes} @input=${c=>this.set("notes",c.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>j(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}preview(t,e){return{...t,ordered_on:e.ordered_on||null,received_on:e.received_on||null,into_humidor_on:e.into_humidor_on||null,box_date:e.packaging==="box"&&e.box_date||null,...ct(e.aging_goal,e.aging_goal_unit)}}static{this.styles=[E,k`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};I("vitola-purchase-edit-form",gi);var Ls=[1,2,3,4,5],Qr=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],Xr=["Light","Light\u2013med","Medium","Med\u2013full","Full"],ke=()=>({flavors:[],strength:null,body:null,notes:""});function Se(n,s,t){let e=new Map(s.flavors.map(r=>[r.tag,r.intensity])),i=r=>{let a=((e.get(r)??0)+1)%4,l=s.flavors.filter(c=>c.tag!==r);a&&l.push({tag:r,intensity:a}),t({flavors:l})};return o`
    <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
    ${n.flavorGroups.map(([r,a])=>o`<div class="group">
        <span class="group-name">${r==="mine"?"Yours":b(r.split("_").join(" / "))}</span>
        <div class="flavors">
          ${a.map(l=>{let c=e.get(l)??0;return o`<button class="flavor level-${c}" aria-pressed=${c?"true":"false"} @click=${()=>i(l)}>
              ${l}${c?o`<span class="dots">${"\u2022".repeat(c)}</span>`:h}
            </button>`})}
        </div>
      </div>`)}
    <div class="field-label">Strength</div>
    ${D(Ls,s.strength,r=>t({strength:r}),{label:r=>Qr[r-1]})}
    <div class="field-label">Body</div>
    ${D(Ls,s.body,r=>t({body:r}),{label:r=>Xr[r-1]})}
    <label class="field spaced">
      Notes
      <textarea .value=${s.notes} @input=${r=>t({notes:r.target.value})}></textarea>
    </label>
  `}var Ie=k`
  .field-label {
    font-size: 13px;
    color: var(--secondary-text-color);
    margin: 14px 0 6px;
  }
  .spaced {
    margin-top: 12px;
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
`;var tn=["indoor","outdoor","covered_outdoor"],en=["straight","v_cut","punch","none"],sn=["torch","soft_flame","cedar","matches"],rn=["even","some_correction","canoe","tunnel"],nn=["flaky","medium","firm"],an=["yes","maybe","no"],on=[1,2,3,4,5],ln=["Tight","Firm","Right","Easy","Loose"],cn=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],it="new",Ps=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:ke(),second:ke(),final:ke()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),fi=class extends w{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._startError="";this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.startNow=async()=>{if(this._startError="",!this.cigarId&&this._source!==it)return void(this._startError="Pick what you're smoking.");if(this._source===it&&!this._newCigar.brand?.trim())return void(this._startError="The new cigar needs a brand.");this._busy=!0;try{let t=this.holdingId,e=await y.smokeStart(this.hass,{...t?{holding_id:t}:this._source===it?{new_cigar:this._newCigar}:{cigar_id:this.cigarId},place_id:this._v.place_id,setting:this._v.setting});v(this,{view:"smoke",id:e.id},!0)}catch(t){this._startError=x(t)}finally{this._busy=!1}};this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==it)return void(this._error="Pick what you're smoking.");if(this._source===it&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:i,humidor_id:r,...a}=this._v,l={...a,started_at:Kt(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:ts(this.index.settings,this._score)};this._busy=!0;try{let c;if(this.editing)c=await y.update(this.hass,"review",this.route.id,l);else{let d=this.holdingId;!d&&this._source!==it&&Object.assign(l,{cigar_id:this.cigarId,purchase_id:i,humidor_id:r}),c=await y.logReview(this.hass,l,{holding_id:d,new_cigar:this._source===it?this._newCigar:void 0,fill_conditions:!this._fetched})}v(this,{view:"review",id:c.id},!0)}catch(c){this._error=x(c)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await y.remove(this.hass,"review",this.route.id),v(this,{view:"journal"},!0)}catch(t){this._error=x(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0},_startError:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:a,updated_at:l,created_by:c,smoked_by:d,started_at:u,live:p,...g}=t;this._v=structuredClone({...Ps(),...g}),this._started=Vt(u),this._score=pe(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.entries(t.conditions).filter(([,m])=>!m.source||m.source==="manual").map(([m])=>m)),this._fetched=!0;return}this._v=Ps(),this._started=Vt(null);let e=this.index.reviewsOf()[0],i=e?.place_id&&this.index.places.get(e.place_id)||this.index.data.places[0];if(i&&(this._v={...this._v,place_id:i.id,setting:i.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":it);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await y.conditions(this.hass,{place_id:this._v.place_id,started_at:Kt(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting,duration_min:this._v.duration_min}),e={};for(let[i,r]of Object.entries(this._v.conditions))(this._edited.has(i)||this.editing&&!(i in t))&&(e[i]=r);for(let[i,r]of Object.entries(t))this._edited.has(i)||(e[i]=r);this.set("conditions",e),this._fetched=!0}catch(t){this._error=x(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let i of Object.keys(At))this._v.conditions[i]&&!e.includes(i)&&e.push(i);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let i={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete i[t];else{let r=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(r))return;i[t]={value:r,unit:i[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",i)}render(){let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,i=this.index.settings,r=Number(i.score_scale),a=this.editing?this.index.reviews.get(this.route.id)?.live:null;return o`
      ${this.renderStick()}
      ${a?.auto_closed&&t.duration_min==null?o`<div class="card note">This smoke was still going after ${Math.round(this.index.data.session_limit_min/60)} hours, so Vitola closed it. Fill in how many minutes it lasted.</div>`:h}

      <div class="card">
        <h3>When and where</h3>
        <div class="fields">
          <label class="field started">
            Started
            <input
              type="datetime-local"
              .value=${this._started}
              @change=${l=>{this._started=l.target.value,this.fetchConditions()}}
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
              @input=${l=>{let c=l.target.value;this.set("duration_min",c===""?null:parseInt(c,10)),this.fetchConditions(600)}}
            />
          </label>
          <label class="field wide">
            Place
            <select
              @change=${l=>{let c=l.target.value||null;if(c==="__new__")return v(this,{view:"place-form"});this._v={...this._v,place_id:c,setting:c?this.index.places.get(c).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(l=>o`<option value=${l.id} ?selected=${l.id===t.place_id}>${l.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${D(tn,t.setting,l=>{this.set("setting",l),this.fetchConditions()})}
        <div class="fields spaced">
          <label class="field wide">
            Occasion
            <input .value=${t.occasion} placeholder="After dinner" @input=${l=>this.set("occasion",l.target.value)} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Conditions</h3>
          ${this._fetching?o`<span class="muted">Reading…</span>`:o`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>Fill from Home Assistant</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(l=>{let c=t.conditions[l];return o`<label class="field">
              ${At[l]}${c?.unit&&l!=="condition"?o` (${c.unit})`:h}
              <input
                type=${l==="condition"?"text":"number"}
                inputmode=${l==="condition"?"text":"decimal"}
                step="any"
                .value=${c?.value==null?"":String(c.value)}
                @change=${d=>this.editCondition(l,d.target.value)}
              />
              ${c?.source&&c.source!=="manual"?o`<span class="source">${l==="humidor_humidity_7d"?_t(l,c)+" \xB7 ":c.min!=null&&c.max!=null&&c.min!==c.max?`${c.min}\u2013${c.max} \xB7 `:""}${c.source==="open-meteo"?"Open-Meteo":this.hass.states[c.source]?.attributes.friendly_name??c.source}</span>`:h}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${pt.map(l=>o`<button role="tab" aria-selected=${this._third===l?"true":"false"} @click=${()=>this._third=l}>
              ${b(l)}${t.thirds[l].flavors.length?o` <span class="chip">${t.thirds[l].flavors.length}</span>`:h}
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
            @input=${l=>this._score=Number(l.target.value)}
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
            @input=${l=>{let c=l.target.value;this._score=c===""?null:Number(c)}}
          />
          <span class="muted">/ ${r}</span>
        </div>
        <div class="field-label">Would buy again</div>
        ${D(an,t.would_buy_again,l=>this.set("would_buy_again",l))}
        <label class="check">
          <input type="checkbox" .checked=${t.favorite} @change=${l=>this.set("favorite",l.target.checked)} />
          Favorite
        </label>
        <div class="fields">
          ${this.text("aroma","Aroma")} ${this.text("retrohale","Retrohale")} ${this.text("finish","Finish")}
          <label class="field wide">
            Summary
            <textarea .value=${t.summary} @input=${l=>this.set("summary",l.target.value)}></textarea>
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
          @photos-changed=${l=>this.set("photo_ids",l.detail)}
        ></vitola-photos>
      </div>

      <details class="card">
        <summary><h3>Pairing and prep</h3></summary>
        <div class="fields">
          <label class="field">
            Drink
            <input list="drinks" .value=${t.pairing_drink} @input=${l=>this.set("pairing_drink",l.target.value)} />
            <datalist id="drinks">${cn.map(l=>o`<option value=${l}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${D(en,t.cut,l=>this.set("cut",l),{label:l=>l==="v_cut"?"V-cut":b(l)})}
        <div class="field-label">Light</div>
        ${D(sn,t.light,l=>this.set("light",l))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${D(on,t.draw,l=>this.set("draw",l),{label:l=>ln[l-1]})}
        <div class="field-label">Burn</div>
        ${D(rn,t.burn,l=>this.set("burn",l))}
        <div class="field-label">Ash</div>
        ${D(nn,t.ash_firmness,l=>this.set("ash_firmness",l))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${this.editing?o`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:h}
        <button @click=${()=>j(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this.holdingId?"Save and take from stock":"Save review"}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let i=this.index.cigars.get(this._v.cigar_id);return o`<div class="card">
        <h2>${$(i)}</h2>
        ${this.route.purchaseId?o`<span class="muted">Already taken out of stock.</span>`:h}
        ${this.route.cigarId?o`<span class="muted">Not from your humidors; stock is not changed.</span>`:h}
        ${this.route.cigarId?this.renderStartNow():h}
      </div>`}if(this.route.holdingId){let i=this.index.holdings.get(this.route.holdingId);return i?o`<div class="card">
        <h2>${$(this.index.cigarOf(i))}</h2>
        <span class="muted">${this.holdingText(i.id,!1)} · one stick comes out of stock when you save.</span>
        ${this.renderStartNow()}
      </div>`:o`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((i,r)=>$(this.index.cigarOf(i)).localeCompare($(this.index.cigarOf(r)))),e=[...this.index.data.cigars].sort((i,r)=>$(i).localeCompare($(r)));return o`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${i=>{this._source=i.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${t.length?o`<optgroup label="From my humidors">
                ${t.map(i=>o`<option value=${"h:"+i.id} ?selected=${this._source==="h:"+i.id}>${this.holdingText(i.id,!0)}</option>`)}
              </optgroup>`:h}
          <optgroup label="Not from my humidors">
            ${e.map(i=>o`<option value=${"c:"+i.id} ?selected=${this._source==="c:"+i.id}>${$(i)}</option>`)}
            <option value=${it} ?selected=${this._source===it}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?o`<span class="muted">One stick comes out of stock when you save.</span>`:h}
      ${this._source.startsWith("c:")?o`<span class="muted">Stock is not changed.</span>`:h}
      ${this._source===it?o`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${i=>this._newCigar=i.target.values}
          ></vitola-cigar-fields>`:h}
      ${this.cigarId||this._source===it?this.renderStartNow():h}
    </div>`}renderStartNow(){return o`<div class="row start-now">
      <span class="grow muted">Lighting it now?</span>
      <button ?disabled=${this._busy} @click=${this.startNow}>Start smoke</button>
    </div>
    ${this._startError?o`<div class="error-box">${this._startError}</div>`:h}`}holdingText(t,e){let i=this.index.holdings.get(t),a=[this.index.humidors.get(i.humidor_id)?.name,Ct(i.shelf,i.compartment)].filter(Boolean).join(" \xB7 ");return e?`${$(this.index.cigarOf(i))} \u2014 ${a} (${i.quantity})`:a}conditionsNote(t){if(!t)return o`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let r=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(l=>l.source==="open-meteo")?o`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:r?this.index.settings.online_weather?t.latitude==null||t.longitude==null?o`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?o`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:h:o`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:o`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",i=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&i.push(o`Link sensors to ${t.name}${e?o`, or pick a weather entity in settings,`:h} to fill these in.`),this.index.data.recorder||i.push(o` The recorder is off, so only a smoke happening now can be filled.`),i.length?o`<p class="muted">${i}</p>`:h}renderThird(t){return Se(this.index,this._v.thirds[t],e=>this.setThird(t,e))}text(t,e,i=""){return o`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${i} @input=${r=>this.set(t,r.target.value)} />
    </label>`}static{this.styles=[E,Ie,k`
      h3 {
        margin-top: 0;
      }
      .started {
        grid-column: span 2;
      }
      .start-now {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--divider-color);
      }
      .note {
        border-color: var(--warning-color, #ffa600);
      }
      @media (max-width: 450px) {
        .started {
          grid-column: 1 / -1;
        }
      }
      .source {
        font-size: 12px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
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
    `]}};I("vitola-review-form",fi);var dn=["Tight","Firm","Just right","Easy","Loose"],hn=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],un=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],vi=class extends w{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return o`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,a=this.index.settings,l=[me(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],c=[i?.name,t.setting&&i?.setting!==t.setting?b(t.setting).toLowerCase():""],d=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":b(t.cut)],["Light",b(t.light)],["From",r?r.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,g])=>g),u=[["Draw",t.draw?dn[t.draw-1]:""],["Burn",b(t.burn)],["Ash",[b(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,g])=>g),p=Object.entries(t.conditions).filter(([g,m])=>At[g]&&_t(g,m));return o`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${g=>this.go(g,t.cigar_id)}>${$(e)}</a></h2>
            <div class="muted">${l.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${c.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?o`<span class="score big">${tt(a,t.score)}</span>`:h}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?o`<span class="chip">Buy again: ${t.would_buy_again}</span>`:h}
          ${t.tags.map(g=>o`<span class="chip">${g}</span>`)}
        </div>
        ${t.summary?o`<p class="summary">${t.summary}</p>`:h}
        ${t.would_buy_again==="yes"?o`<vitola-wishlist-toggle class="wish" offer .hass=${this.hass} .index=${this.index} .cigarId=${t.cigar_id}></vitola-wishlist-toggle>`:h}
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      ${t.live?.auto_closed&&t.duration_min==null?o`<div class="card">This smoke was left running, so Vitola closed it. <a href="#" @click=${g=>{g.preventDefault(),v(this,{view:"review-form",id:t.id})}}>Add how long it lasted</a>.</div>`:h}

      ${t.photo_ids.length?o`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:h}

      ${pt.some(g=>this.hasThird(t,g))?o`<div class="card">
            ${pt.filter(g=>this.hasThird(t,g)).map(g=>{let m=t.thirds[g],_=[m.strength?`strength ${hn[m.strength-1].toLowerCase()}`:"",m.body?`body ${un[m.body-1].toLowerCase()}`:""],C=g==="second"?t.live?.second_at:g==="final"?t.live?.final_at:null;return o`<div class="third">
                <h3>${b(g)} third${C?o` <span class="since">· from ${new Date(C).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"})}</span>`:h}</h3>
                <div class="flavors">
                  ${[...m.flavors].sort((T,P)=>P.intensity-T.intensity).map(T=>o`<span class="flavor level-${T.intensity}">${T.tag}</span>`)}
                </div>
                ${_.some(Boolean)?o`<div class="muted">${_.filter(Boolean).join(" \xB7 ")}</div>`:h}
                ${m.notes?o`<p class="notes">${m.notes}</p>`:h}
              </div>`})}
          </div>`:h}

      ${d.length||u.length?o`<div class="card">
            ${d.length?o`<dl>${d.map(([g,m])=>o`<dt>${g}</dt><dd>${m}</dd>`)}</dl>`:h}
            ${u.length?o`<h3>Construction</h3>
                  <dl>${u.map(([g,m])=>o`<dt>${g}</dt><dd>${m}</dd>`)}</dl>`:h}
          </div>`:h}

      ${p.length?o`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${p.map(([g,m])=>o`<dt>${At[g]}</dt>
                  <dd>${_t(g,m)}${m.source==="manual"?o` <span class="muted">(typed)</span>`:h}</dd>`)}
            </dl>
          </div>`:h}

      <div class="actions">
        <button @click=${()=>v(this,{view:"share",reviewId:t.id})}>Share as image</button>
        <button class="primary" @click=${()=>v(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,e){let i=t.thirds[e];return!!(i.flavors.length||i.strength||i.body||i.notes)}go(t,e){t.preventDefault(),v(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await y.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=x(e)}}static{this.styles=[E,k`
      .since {
        text-transform: none;
        letter-spacing: 0;
        font-weight: 400;
      }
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
      .wish {
        display: block;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--divider-color);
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
    `]}};I("vitola-review-view",vi);var pn=["100","10","5"],mn={100:"100 points",10:"10 points",5:"5 stars"},_i=class extends w{constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),i=this.index.settings.custom_flavors,r=Object.values(this.index.data.flavor_wheel).flat();if(!e||i.includes(e)||r.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...i,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await y.settings(this.hass,t)}catch(e){this._error=x(e)}}async download(t){this._error="";try{await y.download(this.hass,t)}catch(e){this._error=x(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await y.importUndo(this.hass,t)}catch(e){this._error=x(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,i)=>i.created_at.localeCompare(e.created_at));return o`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>v(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let i=e.counts;return o`<div class="line static">
          <span class="grow">
            ${me(this.hass,e.created_at)}
            <span class="muted">· ${i.cigars} cigars, ${i.sticks} sticks, ${i.reviews} reviews</span>
          </span>
          ${e.undone_at?o`<span class="muted">Undone</span>`:o`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:h}

      <div class="card">
        <h3>Score</h3>
        ${D(pn,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>mn[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Rest after shipping</h3>
        <div class="fields">
          ${bt("Default rest goal",{amount:t.default_aging_goal==null?"":String(t.default_aging_goal),unit:t.default_aging_goal_unit??"weeks"},(e,i)=>{let r=ct(e,i);this.save({default_aging_goal:r.aging_goal,default_aging_goal_unit:r.aging_goal_unit})})}
        </div>
        <p class="muted">
          New purchases get this rest goal unless their cigar has its own. Each purchase shows fresh, resting or
          ready, and Home Assistant gets a "ready to smoke" event when the goal is reached.
        </p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${Bt(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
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
        <h3>Calendar</h3>
        <label class="check">
          <input
            type="checkbox"
            .checked=${!!t.calendar_smokes}
            @change=${e=>this.save({calendar_smokes:e.target.checked})}
          />
          Show smokes on the Vitola calendar
        </label>
        <p class="muted">
          The Vitola calendar always shows when purchases are ready to smoke and when humidification is due. With this on,
          it also shows each smoke from the journal, with its score. Anyone who can see the calendar sees them.
        </p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Places</h3>
          <button class="link" @click=${()=>v(this,{view:"place-form"})}>Add place</button>
        </div>
        ${this.index.data.places.map(e=>{let i=[e.temperature_entity,e.humidity_entity,e.pm25_entity].filter(Boolean).length;return o`<div class="line" @click=${()=>v(this,{view:"place-form",id:e.id})}>
            <span class="grow">${e.name}</span>
            <span class="muted">${b(e.setting)}${e.is_home?i?` \xB7 ${i} sensor${i>1?"s":""}`:" \xB7 home":" \xB7 away"}</span>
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
          <button @click=${()=>v(this,{view:"print"})}>Print list</button>
        </div>
      </div>

      ${this.renderImports()}

      <div class="card">
        <h3>Your flavors</h3>
        <p class="muted">Added to the flavor wheel under "Yours".</p>
        <div class="row wrap chips">
          ${t.custom_flavors.map(e=>o`<span class="chip">${e}
              <button class="link x" aria-label=${`Remove ${e}`} @click=${()=>this.save({custom_flavors:t.custom_flavors.filter(i=>i!==e)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder="e.g. barnyard" @input=${e=>this._flavor=e.target.value} />
          <button type="submit">Add</button>
        </form>
      </div>
    `}static{this.styles=[E,k`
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
    `]}};I("vitola-settings-view",_i);var Z={top:10,right:10,bottom:22,left:36};function Hs(n){if(n<=0)return 1;let s=10**Math.floor(Math.log10(n));for(let t of[1,2,2.5,5,10])if(n<=t*s)return t*s;return 10*s}var Ms=n=>Math.abs(n)>=1e4?`${Math.round(n/1e3)}k`:Math.abs(n)>=1e3?`${Math.round(n/100)/10}k`:String(Math.round(n*10)/10),bi=class extends w{constructor(){super(...arguments);this.kind="columns";this.points=[];this.dots=[];this.yFormat=Ms;this.xFormat=Ms;this.hint="Tap a column to see it";this.height=160;this._width=0;this._sel=null}static{this.properties={kind:{},points:{attribute:!1},dots:{attribute:!1},yMin:{attribute:!1},yMax:{attribute:!1},xLabel:{attribute:!1},yFormat:{attribute:!1},xFormat:{attribute:!1},hint:{},height:{type:Number},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{let e=Math.floor(t[0].contentRect.width);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(t){(t.has("points")||t.has("dots"))&&(this._sel=null)}pick(t){this._sel=this._sel===t?null:t}render(){let t=this._sel!=null?(this.kind==="dots"?this.dots[this._sel]?.text:this.points[this._sel]?.text)??"":this.hint;return o`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${t}</div>
      ${this._width?this.chart():o`<div style="height:${this.height}px"></div>`}`}chart(){let t=this._width,e=this.height,i=Math.max(10,t-Z.left-Z.right),r=e-Z.top-Z.bottom,a=this.kind==="dots"?this.dots.map(_=>_.y):this.points.map(_=>_.value).filter(_=>_!=null),l=this.yMin??0,c=this.yMax??Hs(Math.max(0,...a)),d=c-l||1,u=_=>Z.top+r-(Math.min(c,Math.max(l,_))-l)/d*r,p=[l,l+d/2,c],g=q`${p.map(_=>q`<line class="grid" x1=${Z.left} x2=${t-Z.right} y1=${u(_)} y2=${u(_)}></line>
        <text class="tick" x=${Z.left-6} y=${u(_)+4} text-anchor="end">${this.yFormat(_)}</text>`)}`,m;return this.kind==="dots"?m=this.dotMarks(i,u):m=this.seriesMarks(i,u,l),o`<svg width=${t} height=${e} viewBox="0 0 ${t} ${e}" role="img">
      ${g}${m}
    </svg>`}seriesMarks(t,e,i){let r=this.points.length||1,a=t/r,l=L=>Z.left+a*L+a/2,c=e(i),d=Math.max(1,Math.ceil(38*r/t)),u=this.points.flatMap((L,f)=>L.major?[f]:[]),p=L=>u.length?this.points[L].major||u.every(f=>Math.abs(f-L)>=d)&&(L-u[0])%d===0:(r-1-L)%d===0,g=this.points.map((L,f)=>p(f)?q`<text class="tick" x=${l(f)} y=${this.height-6} text-anchor="middle">${L.label}</text>`:h),m=this._sel,_=this.points.map((L,f)=>q`<rect class="hit" x=${Z.left+a*f} y=${Z.top} width=${a} height=${c-Z.top+4}
        @click=${()=>this.pick(f)}><title>${L.text}</title></rect>`);if(this.kind==="columns"){let L=Math.max(2,Math.min(28,a-2)),f=Math.min(4,L/2),H=this.points.map((N,S)=>{if(!N.value)return h;let B=e(N.value),A=l(S)-L/2,M=Math.max(2,c-B),R=Math.min(f,M),U=`M${A},${c}V${B+R}Q${A},${B} ${A+R},${B}H${A+L-R}Q${A+L},${B} ${A+L},${B+R}V${c}Z`;return q`<path class="mark ${m!=null&&m!==S?"dim":""}" d=${U}></path>`});return q`${H}<line class="axis" x1=${Z.left} x2=${Z.left+t} y1=${c} y2=${c}></line>${g}${_}`}let C=[],T="";this.points.forEach((L,f)=>{if(L.value==null){T&&C.push(T),T="";return}T+=`${T?"L":"M"}${l(f)},${e(L.value)}`}),T&&C.push(T);let P=this.points.map((L,f)=>L.value==null?h:q`<circle class="dot ${m===f?"on":""}" cx=${l(f)} cy=${e(L.value)} r=${m===f?6:4}></circle>`);return q`${C.map(L=>q`<path class="line" d=${L}></path>`)}${P}${g}${_}`}dotMarks(t,e){let i=this.dots.map(d=>d.x),r=Hs(Math.max(0,...i)),a=d=>Z.left+d/r*t,l=[0,r/2,r],c=this._sel;return q`
      ${l.map((d,u)=>q`<text class="tick" x=${a(d)} y=${this.height-6} text-anchor=${u===0?"start":u===2?"end":"middle"}>${this.xFormat(d)}</text>`)}
      ${this.dots.map((d,u)=>q`<circle class="dot ${c===u?"on":c!=null?"dim":""}" cx=${a(d.x)} cy=${e(d.y)} r=${c===u?7:5}></circle>`)}
      ${this.dots.map((d,u)=>q`<circle class="hit" cx=${a(d.x)} cy=${e(d.y)} r="14" @click=${()=>this.pick(u)}><title>${d.text}</title></circle>`)}`}static{this.styles=k`
    :host {
      display: block;
      margin: 4px 0 8px;
      -webkit-tap-highlight-color: transparent;
    }
    svg {
      display: block;
      overflow: visible;
    }
    .readout {
      font-size: 13px;
      min-height: 18px;
      color: var(--secondary-text-color);
      margin-bottom: 2px;
    }
    .readout.on {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .grid {
      stroke: var(--divider-color);
      stroke-width: 1;
      stroke-dasharray: 2 3;
    }
    .axis {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .tick {
      fill: var(--secondary-text-color);
      font-size: 11px;
      font-family: inherit;
    }
    .mark {
      fill: var(--primary-color);
    }
    .mark.dim,
    .dot.dim {
      opacity: 0.45;
    }
    .line {
      fill: none;
      stroke: var(--primary-color);
      stroke-width: 2;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .dot {
      fill: var(--primary-color);
      stroke: var(--ha-card-background, var(--card-background-color, #fff));
      stroke-width: 2;
    }
    .hit {
      fill: transparent;
      cursor: pointer;
    }
  `}};I("vitola-chart",bi);function As(n,s){let t=s??Math.max(0,...n.map(e=>e.value));return o`<div class="bars">
    ${n.map(e=>o`<div class="bar-row ${e.click?"link":""}" @click=${e.click??h}>
        <div class="bar-label">${e.label}</div>
        <div class="bar-text">${e.text}</div>
        <svg class="bar" width="100%" height="8" aria-hidden="true">
          <rect class="bar-bg" x="0" y="0" width="100%" height="8" rx="4"></rect>
          ${e.value>0?q`<rect class="bar-fill" x="0" y="0" width="${Math.max(2,t?e.value/t*100:0)}%" height="8" rx="4"></rect>`:h}
        </svg>
      </div>`)}
  </div>`}var Rs=k`
  .bars {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 6px 0 4px;
  }
  .bar-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 8px;
    row-gap: 3px;
    align-items: baseline;
    font-size: 14px;
  }
  .bar-row.link {
    cursor: pointer;
  }
  .bar-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .bar-text {
    color: var(--secondary-text-color);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  svg.bar {
    grid-column: 1 / -1;
    display: block;
  }
  .bar-bg {
    fill: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
  }
  .bar-fill {
    fill: var(--primary-color);
  }
`;var gn=["12m","year","all"],fn={"12m":"Last 12 months",year:"This year",all:"All time"},vn=["brand","country","wrapper","strength","shape"],Ns={brand:"Brand",country:"Country",wrapper:"Wrapper",strength:"Strength",shape:"Shape"},_n=["brand","wrapper","strength"],Os=["<1m","1\u20133m","3\u20136m","6\u201312m","1\u20132y","2y+"],Ds=8,X=(n,s,t=`${s}s`)=>`${n} ${n===1?s:t}`;function yi(n){return n>=730?`${V(n/365.25,1)} years`:n>=60?`${Math.floor(n/30.44)} months`:n>=14?`${Math.floor(n/7)} weeks`:X(n,"day")}var $i=class extends w{constructor(){super(...arguments);this._period="12m";this._error="";this._currency="";this._group="brand";this._metric="sticks";this._scoreGroup="brand";this._open=new Set;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_period:{state:!0},_stats:{state:!0},_error:{state:!0},_currency:{state:!0},_group:{state:!0},_metric:{state:!0},_scoreGroup:{state:!0},_open:{state:!0}}}updated(t){(t.has("index")||t.has("_period"))&&this.load()}async load(){let t=++this._asked;try{let e=await y.stats(this.hass,this._period);if(t!==this._asked)return;this._stats=e,this._error="",e.money.currencies.includes(this._currency)||(this._currency=e.money.currencies[0]??"")}catch(e){t===this._asked&&(this._error=x(e))}}score(t){if(t==null)return"\u2013";let e=this._stats?.score_scale??100,i=String(e===100?Math.round(t):V(t,1));return e===5?`${i} \u2605`:i}money(t,e){return Y(this.hass,t,e)}get locale(){return this.hass.locale?.language||this.hass.language}bucketNames(t,e=!1){if(!t.includes("-"))return{short:t,long:t,major:!1};let[i,r]=t.split("-").map(Number),a=new Date(i,r-1,1);return{short:e&&r===1?String(i):a.toLocaleDateString(this.locale,{month:"short"}),long:a.toLocaleDateString(this.locale,{month:"long",year:"numeric"}),major:e&&r===1}}groupLabel(t,e){return e?t==="strength"||t==="shape"?b(e):e:"Not set"}toggle(t){let e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e}top(t,e,i){if(!e.length)return o`<p class="muted">Nothing yet.</p>`;let r=this._open.has(t);return o`${As(r?e:e.slice(0,Ds),i)}
    ${e.length>Ds?o`<button class="link more" @click=${()=>this.toggle(t)}>
          ${r?"Show fewer":`Show all ${e.length}`}
        </button>`:h}`}render(){let t=this._stats;if(!t)return this._error?o`<div class="error-box">${this._error}</div>`:o`<p class="muted">Loading…</p>`;if(t.empty)return o`<div class="card">
        <h2>Nothing to count yet</h2>
        <p class="muted">Stats fill in as you add purchases and log smokes.</p>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>`;let e=t.money.currencies;return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="filters">
        ${D(gn,this._period,i=>i&&(this._period=i),{clearable:!1,label:i=>fn[i]})}
        ${e.length>1?o`<div class="row currency">
              <span class="muted">Currency</span>
              ${D(e,this._currency,i=>i&&(this._currency=i),{clearable:!1,label:i=>i})}
            </div>`:h}
      </div>
      ${this.renderCollection(t)} ${this.renderSmoking(t)} ${this.renderTaste(t)} ${this.renderMoney(t)}
      ${this.renderAging(t)}
    `}tiles(t){return o`<div class="tiles">
      ${t.map(([e,i])=>o`<div class="tile"><div class="tile-value">${i}</div><div class="muted">${e}</div></div>`)}
    </div>`}renderCollection(t){let e=t.collection,i=this._currency,r=e.value.find(c=>c.currency===i),a=this._metric==="value"&&!!i,l=e.by[this._group].map(c=>{let d=c.value[i]??0;return{label:this.groupLabel(this._group,c.key),value:a?d:c.sticks,text:[X(c.sticks,"stick"),d?this.money(d,i):""].filter(Boolean).join(" \xB7 ")}}).filter(c=>!a||c.value>0);return a&&l.sort((c,d)=>d.value-c.value),o`<section class="card">
      <h2>Collection</h2>
      <p class="muted sub">In your humidors now, at purchase price</p>
      ${this.tiles([["Sticks",e.sticks],["Cigars",e.cigars],...e.value.map(c=>[e.value.length>1?`Value, ${X(c.sticks,"stick")}`:"Value",this.money(c.amount,c.currency)])])}
      ${e.unpriced_sticks?o`<p class="muted">${X(e.unpriced_sticks,"stick")} without a price.</p>`:h}
      ${e.sticks?o`<div class="pickers">
              ${D(vn,this._group,c=>c&&(this._group=c),{clearable:!1,label:c=>Ns[c]})}
              ${r?D(["sticks","value"],this._metric,c=>c&&(this._metric=c),{clearable:!1,label:c=>c==="sticks"?"Sticks":`Value (${i})`}):h}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`,l)}`:o`<p class="muted">No sticks in your humidors.</p>`}
    </section>`}renderSmoking(t){let e=t.smoking,i=t.buckets.map(c=>this.bucketNames(c,t.buckets.length>12)),r=e.series.map((c,d)=>({label:i[d].short,major:i[d].major,value:c.smokes,text:`${i[d].long}: ${X(c.smokes,"smoke")}`})),a=e.series.map((c,d)=>({label:i[d].short,major:i[d].major,value:c.average_score,text:c.average_score==null?`${i[d].long}: no scores`:`${i[d].long}: average ${this.score(c.average_score)}`})),l=t.bucket==="year"?"year":"month";return o`<section class="card">
      <h2>Smoking</h2>
      ${this.tiles([["Smokes",e.smokes],["Average score",this.score(e.average_score)],["From your humidors",e.from_stock],["Elsewhere",e.elsewhere]])}
      ${e.smokes?o`
            <h3>Smokes per ${l}</h3>
            <vitola-chart kind="columns" .points=${r} .yFormat=${c=>String(Math.round(c))}></vitola-chart>
            ${e.scored?o`<h3>Average score per ${l}</h3>${this.scoreLine(a)}`:h}
            <h3>Places</h3>
            ${this.top("places",e.places.map(c=>({label:c.key?c.label||"Removed place":"No place",value:c.smokes,text:X(c.smokes,"smoke")})))}
            ${e.settings.some(c=>c.key)?o`<h3>Indoor or outdoor</h3>
                  ${this.top("settings",e.settings.map(c=>({label:c.key?b(c.key):"Not set",value:c.smokes,text:X(c.smokes,"smoke")})))}`:h}
            <h3>Pairings</h3>
            ${this.top("pairings",e.pairings.map(c=>({label:c.label,value:c.smokes,text:X(c.smokes,"smoke")})))}
          `:o`<p class="muted">No smokes in this period.</p>`}
    </section>`}scoreAxis(t){let e=this._stats.score_scale,i=e/10;return{yMin:t.length?Math.max(0,Math.floor((Math.min(...t)-i)/i)*i):0,yMax:e,yFormat:a=>String(V(a,e===100?0:1))}}scoreLine(t,e="Tap a point to see it"){let i=this.scoreAxis(t.map(r=>r.value).filter(r=>r!=null));return o`<vitola-chart
      kind="line"
      hint=${e}
      .points=${t}
      .yMin=${i.yMin}
      .yMax=${i.yMax}
      .yFormat=${i.yFormat}
    ></vitola-chart>`}scoreDots(t,e,i){let r=this.scoreAxis(t.map(a=>a.y));return o`<vitola-chart
      kind="dots"
      hint=${e}
      .dots=${t}
      .xFormat=${i??(a=>String(V(a,1)))}
      .yMin=${r.yMin}
      .yMax=${r.yMax}
      .yFormat=${r.yFormat}
    ></vitola-chart>`}renderTaste(t){let e=t.taste,i=t.score_scale,r=e.score_by[this._scoreGroup].filter(a=>a.average_score!=null).map(a=>({label:this.groupLabel(this._scoreGroup,a.key),value:a.average_score??0,text:`${this.score(a.average_score)} \xB7 ${X(a.smokes,"smoke")}`}));return o`<section class="card">
      <h2>Taste</h2>
      <h3>Flavors you noted most</h3>
      ${e.flavors.length?o`<p class="muted sub">In ${X(e.reviews_with_flavors,"smoke")} with flavors</p>
            ${this.top("flavors",e.flavors.map(a=>({label:a.label,value:a.reviews,text:X(a.reviews,"smoke")})))}`:o`<p class="muted">No flavors noted in this period.</p>`}
      <h3>Average score by</h3>
      <div class="pickers">
        ${D(_n,this._scoreGroup,a=>a&&(this._scoreGroup=a),{clearable:!1,label:a=>Ns[a]})}
      </div>
      ${r.length?this.top(`score-${this._scoreGroup}`,r,i):o`<p class="muted">No scored smokes in this period.</p>`}
    </section>`}renderMoney(t){let e=t.money,i=this._currency,r=e.per_currency.find(u=>u.currency===i),a=t.buckets.map(u=>this.bucketNames(u,t.buckets.length>12)),l=e.series[i],c=e.best_value.filter(u=>u.currency===i&&u.average_score!=null),d=t.bucket==="year"?"year":"month";return o`<section class="card">
      <h2>Money</h2>
      <p class="muted sub">At purchase price${e.currencies.length>1?o`, in ${i}`:h}</p>
      ${r?o`${this.tiles([["Spent",this.money(r.spent,i)],["Sticks bought",r.sticks],["Per stick",r.per_stick!=null?this.money(r.per_stick,i):"\u2013"]])}
            <h3>Spend per ${d}</h3>
            <vitola-chart
              kind="columns"
              .points=${l.map((u,p)=>({label:a[p].short,major:a[p].major,value:u,text:`${a[p].long}: ${this.money(u,i)}`}))}
            ></vitola-chart>`:o`<p class="muted">No priced purchases in this period.</p>`}
      ${e.unpriced_purchases?o`<p class="muted">${X(e.unpriced_purchases,"purchase")} without a price left out.</p>`:h}
      <h3>Best value</h3>
      ${c.length?o`<p class="muted sub">Average score against price per stick; the list is ranked by score for the money.</p>
            ${c.length>1?this.scoreDots(c.map(u=>({x:u.price_per_stick,y:u.average_score,text:`${$(this.index.cigars.get(u.cigar_id))}: ${this.score(u.average_score)} at ${this.money(u.price_per_stick,i)}`})),"Tap a dot to see it; further up and left is better value"):h}
            ${this.top("best",c.map(u=>({label:$(this.index.cigars.get(u.cigar_id)),value:u.value??0,text:`${this.score(u.average_score)} \xB7 ${this.money(u.price_per_stick,i)}`,click:()=>v(this,{view:"cigar",id:u.cigar_id})})))}`:o`<p class="muted">Score a smoke of a cigar you paid for to see it here.</p>`}
    </section>`}renderAging(t){let e=t.aging,i=e.stock.map((l,c)=>({label:Os[c],value:l.sticks,text:`${l.label}: ${X(l.sticks,"stick")}`})),r=e.score_by_rest.some(l=>l.average_score!=null),a=e.score_by_rest.map((l,c)=>({label:Os[c],value:l.average_score,text:l.average_score==null?`${l.label}: no scored smokes`:`${l.label}: average ${this.score(l.average_score)} from ${X(l.smokes,"smoke")}`}));return o`<section class="card">
      <h2>Aging</h2>
      <h3>How long your sticks have rested</h3>
      ${t.collection.sticks?o`${e.median_days!=null?o`<p class="muted sub">Half have rested ${yi(e.median_days)} or more; the oldest ${yi(e.oldest_days??0)}.</p>`:h}
            <vitola-chart kind="columns" .points=${i} .yFormat=${l=>String(Math.round(l))}></vitola-chart>`:o`<p class="muted">No sticks in your humidors.</p>`}
      <h3>Score by rest when smoked</h3>
      ${r?o`<p class="muted sub">Smokes from your humidors, by how long the stick had rested</p>
            ${this.scoreLine(a)}
            ${e.points.length>=3?o`<h3>Each smoke: score against days rested</h3>
                  ${this.scoreDots(e.points.map(l=>({x:l.days,y:l.score,text:`${$(this.index.cigars.get(l.cigar_id))}: ${this.score(l.score)} after ${yi(l.days)}`})),"Tap a dot to see it",l=>`${Math.round(l)} d`)}`:h}`:o`<p class="muted">No scored smokes from your humidors in this period.</p>`}
    </section>`}static{this.styles=[E,Rs,k`
      .filters {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 12px;
      }
      .currency {
        flex-wrap: wrap;
      }
      .sub {
        margin: 0 0 8px;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 8px;
        margin: 8px 0;
      }
      .tile {
        background: var(--secondary-background-color);
        border-radius: 8px;
        padding: 8px 10px;
        min-width: 0;
      }
      .tile-value {
        font-size: 20px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .tile .muted {
        font-size: 12px;
      }
      .pickers {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 12px 0 8px;
      }
      .more {
        margin-top: 4px;
      }
    `]}};I("vitola-stats-view",$i);var bn=["indoor","outdoor","covered_outdoor"],yn=800,wi=n=>String(n).padStart(2,"0");function $n(n){let s=Math.max(0,Math.floor(n/1e3));return`${Math.floor(s/3600)}:${wi(Math.floor(s/60)%60)}:${wi(s%60)}`}function wn(n){let s=Math.max(0,Math.floor(n/6e4));return s<60?`${s} min`:`${Math.floor(s/60)} h ${wi(s%60)} min`}function xi(n){return n.thirds_at.final?"final":n.thirds_at.second?"second":"first"}var ki=class extends w{constructor(){super(...arguments);this._tab="first";this._thirds=null;this._editing=!1;this._busy=!1;this._error="";this._dirty=!1;this._syncedAt="";this.finish=()=>this.run(async()=>{await this.saveThirds();let t=await y.smokeFinish(this.hass,this.sessionId);v(this,{view:"review-form",id:t.id},!0)});this.cancel=()=>{let e=this.session?.from_stock?" The stick goes back in the humidor.":"";confirm(`Cancel this smoke? Nothing is saved to the journal.${e}`)&&this.run(async()=>{window.clearTimeout(this._saveTimer),this._dirty=!1,await y.smokeCancel(this.hass,this.sessionId),v(this,{view:"humidors"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessionId:{attribute:!1},_tab:{state:!0},_thirds:{state:!0},_editing:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),1e3);let t=this.session;t&&(this._tab=xi(t))}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick),this._dirty&&this.saveThirds()}get session(){return this.index.data.sessions.find(t=>t.id===this.sessionId)}willUpdate(){let t=this.session;t&&!this._dirty&&t.updated_at!==this._syncedAt&&(this._thirds=structuredClone(t.thirds),this._syncedAt=t.updated_at)}async run(t){this._busy=!0,this._error="";try{await t()}catch(e){this._error=x(e)}finally{this._busy=!1}}changeThird(t,e){this._thirds&&(this._thirds={...this._thirds,[t]:{...this._thirds[t],...e}},this._dirty=!0,window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>this.saveThirds(),yn))}async saveThirds(){if(window.clearTimeout(this._saveTimer),!this._dirty||!this._thirds)return;let t=this._thirds;this._dirty=!1;try{let e=await y.smokeUpdate(this.hass,this.sessionId,{thirds:t});this._syncedAt=e.updated_at}catch(e){this._dirty=!0,this._error=x(e)}}mark(t){let e=t==="second"?"first":"second";this.run(async()=>{await this.saveThirds(),await y.smokeMark(this.hass,this.sessionId,t),this._tab=e})}saveSession(t){this.run(()=>y.smokeUpdate(this.hass,this.sessionId,t))}render(){let t=this.session;if(!t)return o`<div class="card">
        <h2>This smoke is over</h2>
        <p class="muted">It was finished or cancelled, maybe on another device.</p>
        <button class="primary" @click=${()=>v(this,{view:"journal"},!0)}>Go to the journal</button>
      </div>`;let e=new Date(t.started_at).getTime(),i=Date.now(),r=t.place_id?this.index.places.get(t.place_id):void 0,a=xi(t),l=d=>d?new Date(d).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"}):"",c=Math.round(this.index.data.session_limit_min/60);return o`
      <div class="card live">
        <div class="clock" role="timer" aria-label="Time since it was lit">${$n(i-e)}</div>
        <div class="now">${b(a)} third${a!=="first"?o` · since ${l(t.thirds_at[a])}`:h}</div>
        <div class="muted">
          Lit ${l(t.started_at)}${r?o` · ${r.name}`:h}${t.setting&&t.setting!==r?.setting?o` · ${b(t.setting).toLowerCase()}`:h}
          <button class="link" @click=${()=>this._editing=!this._editing}>${this._editing?"Done":"Change"}</button>
        </div>
        ${this._editing?this.renderEdit(t):h}
        <div class="marks">
          ${["second","final"].map(d=>t.thirds_at[d]?o`<button class="mark done" disabled>✓ ${b(d)} · ${l(t.thirds_at[d])}</button>`:o`<button class="mark" ?disabled=${this._busy} @click=${()=>this.mark(d)}>${b(d)} third</button>`)}
        </div>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:h}

      <div class="actions finish">
        <button class="primary big" ?disabled=${this._busy} @click=${this.finish}>Finish</button>
      </div>

      ${this._thirds?o`<div class="card">
            <h3>Notes as you go</h3>
            <div class="tabs" role="tablist">
              ${pt.map(d=>o`<button role="tab" aria-selected=${this._tab===d?"true":"false"} @click=${()=>this._tab=d}>
                  ${b(d)}${this._thirds[d].flavors.length?o` <span class="chip">${this._thirds[d].flavors.length}</span>`:h}
                </button>`)}
            </div>
            ${Se(this.index,this._thirds[this._tab],d=>this.changeThird(this._tab,d))}
          </div>`:h}

      <div class="card">
        <h3>Photos</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${t.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${d=>this.saveSession({photo_ids:d.detail})}
        ></vitola-photos>
      </div>

      <p class="muted small">
        Finish saves it to the journal straight away and opens the review for the rest. Left running, it is closed after
        ${c} hours.
      </p>
      <div class="actions">
        <button class="danger" ?disabled=${this._busy} @click=${this.cancel}>Cancel smoke</button>
      </div>
    `}renderEdit(t){return o`<div class="edit">
      <div class="fields">
        <label class="field">
          Lit at
          <input
            type="datetime-local"
            .value=${Vt(t.started_at)}
            @change=${e=>{let i=e.target.value;i&&this.saveSession({started_at:Kt(i)})}}
          />
        </label>
        <label class="field">
          Place
          <select @change=${e=>this.saveSession({place_id:e.target.value||null})}>
            <option value="" ?selected=${!t.place_id}>Not set</option>
            ${this.index.data.places.map(e=>o`<option value=${e.id} ?selected=${e.id===t.place_id}>${e.name}</option>`)}
          </select>
        </label>
      </div>
      ${D(bn,t.setting,e=>this.saveSession({setting:e}))}
    </div>`}static{this.styles=[E,Ie,k`
      .live {
        text-align: center;
      }
      .clock {
        font-size: 56px;
        font-weight: 300;
        font-variant-numeric: tabular-nums;
        line-height: 1.1;
        margin: 8px 0 4px;
      }
      .now {
        font-size: 17px;
        margin-bottom: 4px;
      }
      .edit {
        text-align: left;
        margin-top: 12px;
      }
      .marks {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin-top: 16px;
      }
      .mark {
        min-height: 56px;
        border-radius: 14px;
        font-size: 15px;
      }
      .mark.done {
        opacity: 1;
        color: var(--secondary-text-color);
        font-weight: 400;
      }
      .finish {
        margin: 0 0 12px;
      }
      .big {
        width: 100%;
        min-height: 56px;
        border-radius: 16px;
        font-size: 17px;
      }
      .small {
        font-size: 13px;
        margin: 4px 4px 0;
      }
    `]}};I("vitola-smoke-view",ki);var Si=class extends w{constructor(){super(...arguments);this.sessions=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessions:{attribute:!1}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),15e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}render(){return this.sessions.map(t=>o`<button class="bar" @click=${()=>v(this,{view:"smoke",id:t.id})}>
        <span class="dot" aria-hidden="true"></span>
        <span class="grow name">${$(this.index.cigars.get(t.cigar_id))}</span>
        <span class="time">${b(xi(t))} third · ${wn(Date.now()-new Date(t.started_at).getTime())}</span>
      </button>`)}static{this.styles=[E,k`
      .bar {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        min-height: 48px;
        margin-bottom: 12px;
        padding: 8px 14px;
        border-radius: 12px;
        border: none;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        text-align: left;
      }
      .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .time {
        font-weight: 400;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: currentColor;
        animation: glow 2s ease-in-out infinite;
      }
      @keyframes glow {
        50% {
          opacity: 0.3;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .dot {
          animation: none;
        }
      }
    `]}};I("vitola-smoke-bar",Si);var Bs={high:0,normal:1,low:2};function xn(n,s){return s?n.user?.id===s?"you":Object.values(n.states).find(e=>e.entity_id.startsWith("person.")&&e.attributes.user_id===s)?.attributes.friendly_name??"":""}var Ii=class extends w{constructor(){super(...arguments);this._sort="priority";this._editing=null;this._draft={note:"",priority:"normal",product_url:"",quantity:""};this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_sort:{state:!0},_editing:{state:!0},_draft:{state:!0},_busy:{state:!0},_error:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._editing=null}catch(e){this._error=x(e)}finally{this._busy=!1}}sorted(t){let e=(a,l)=>l.created_at.localeCompare(a.created_at),i=a=>$(this.index.cigars.get(a.cigar_id)),r=[...t];return this._sort==="priority"?r.sort((a,l)=>Bs[a.priority]-Bs[l.priority]||e(a,l)):this._sort==="brand"?r.sort((a,l)=>i(a).localeCompare(i(l))):r.sort(e),r}render(){let t=Ze(this.index).filter(r=>this.index.cigars.has(r.cigar_id)),e=this.sorted(t.filter(r=>!r.bought_on)),i=t.filter(r=>r.bought_on).sort((r,a)=>(a.bought_on??"").localeCompare(r.bought_on??""));return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      ${e.length?o`<div class="row bar">
              <span class="muted grow">${e.length} ${e.length===1?"cigar":"cigars"}</span>
              <label class="muted sort">
                Sort
                <select @change=${r=>this._sort=r.target.value}>
                  <option value="priority" ?selected=${this._sort==="priority"}>Priority</option>
                  <option value="newest" ?selected=${this._sort==="newest"}>Date added</option>
                  <option value="brand" ?selected=${this._sort==="brand"}>Brand</option>
                </select>
              </label>
            </div>
            ${e.map(r=>this.renderEntry(r))}`:o`<div class="card empty">
            <h2>Nothing on the wishlist</h2>
            <p class="muted">
              Keep cigars you want to try or buy again here. Add one from its page, from a review you'd buy again, or
              here. Buying it ticks it off.
            </p>
            <button class="primary" @click=${()=>v(this,{view:"wishlist-add"})}>Add a cigar</button>
          </div>`}
      ${i.length?o`<details class="card bought">
            <summary><h3>Bought (${i.length})</h3></summary>
            ${i.map(r=>this.renderBought(r))}
          </details>`:h}
    `}renderEntry(t){let e=this.index.cigars.get(t.cigar_id),i=ft(e),r=this.index.stock(e.id),a=this.index.reviewsOf(e.id).filter(p=>p.smoked_by===this.hass.user?.id),l=this.index.averageScore(a),c=xn(this.hass,t.created_by),d=vt(this.hass,e),u=this._editing===t.id;return o`<div class="card entry">
      <div class="row top">
        ${i?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${i}></vitola-photo>`:o`<div class="thumb blank" aria-hidden="true"></div>`}
        <div class="grow">
          <a href="#" class="name plain" @click=${p=>(p.preventDefault(),v(this,{view:"cigar",id:e.id}))}>
            ${$(e)}
          </a>
          ${d||e.shape?o`<div class="muted">${[b(e.shape),d].filter(Boolean).join(" \xB7 ")}</div>`:h}
          <div class="row wrap chips">
            ${t.priority!=="normal"?o`<span class="chip prio-${t.priority}">${b(t.priority)} priority</span>`:h}
            <span class="chip">${r?`${r} in stock`:"none in stock"}</span>
            ${l!=null?o`<span class="chip">your average ${tt(this.index.settings,l)}</span>`:h}
            ${t.quantity?o`<span class="chip">want ${t.quantity}</span>`:h}
          </div>
        </div>
      </div>
      ${t.note?o`<p class="note">${t.note}</p>`:h}
      <div class="muted small">
        Added ${z(this.hass,t.created_at.slice(0,10))}${c?` by ${c}`:""}${t.product_url?o` · <a href=${t.product_url} target="_blank" rel="noreferrer">link</a>`:h}
      </div>
      <div class="row buttons">
        <button class="primary" @click=${()=>v(this,{view:"purchase",wishlistId:t.id})}>Buy</button>
        <button ?disabled=${this._busy} @click=${()=>this.edit(t)}>${u?"Close":"Edit"}</button>
      </div>
      ${u?this.renderEdit(t):h}
    </div>`}edit(t){if(this._editing===t.id){this._editing=null;return}this._editing=t.id,this._draft={note:t.note,priority:t.priority,product_url:t.product_url??"",quantity:t.quantity?String(t.quantity):""}}renderEdit(t){let e=this._draft,i=r=>this._draft={...e,...r};return o`<div class="drawer fields">
      <label class="field wide">
        Note
        <textarea
          placeholder="Why, or who recommended it"
          .value=${e.note}
          @input=${r=>i({note:r.target.value})}
        ></textarea>
      </label>
      <div class="field wide">
        Priority
        ${D(be,e.priority,r=>i({priority:r??"normal"}),{clearable:!1})}
      </div>
      <label class="field wide">
        Product link
        <input type="url" inputmode="url" placeholder="https://…" .value=${e.product_url} @input=${r=>i({product_url:r.target.value})} />
      </label>
      <label class="field">
        How many you'd like
        <input type="number" inputmode="numeric" min="1" .value=${e.quantity} @input=${r=>i({quantity:r.target.value})} />
      </label>
      <div class="actions wide">
        <button class="danger" ?disabled=${this._busy} @click=${()=>this.run(()=>dt.remove(this.hass,t.id))}>
          Remove from wishlist
        </button>
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>dt.update(this.hass,t.id,{note:e.note,priority:e.priority,product_url:e.product_url.trim()||null,quantity:parseInt(e.quantity,10)||null}))}
        >
          Save
        </button>
      </div>
    </div>`}renderBought(t){let e=this.index.cigars.get(t.cigar_id);return o`<div class="bought-row">
      <div class="grow">
        <a href="#" class="plain" @click=${i=>(i.preventDefault(),v(this,{view:"cigar",id:e.id}))}>${$(e)}</a>
        <div class="muted small">Bought ${z(this.hass,t.bought_on)}${t.note?` \xB7 ${t.note}`:""}</div>
      </div>
      <button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>dt.restore(this.hass,t.id))}>Put back</button>
      <button
        class="link danger"
        ?disabled=${this._busy}
        @click=${()=>confirm(`Delete ${$(e)} from the wishlist?`)&&this.run(()=>dt.remove(this.hass,t.id))}
      >
        Delete
      </button>
    </div>`}static{this.styles=[E,k`
      .bar {
        margin: 0 2px 10px;
      }
      .sort {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .sort select {
        width: auto;
        padding: 6px 8px;
      }
      .entry {
        padding: 12px;
      }
      .top {
        align-items: flex-start;
      }
      .thumb {
        width: 56px;
        height: 56px;
        flex: none;
        border-radius: 8px;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .name {
        font-weight: 500;
        display: block;
      }
      a.plain {
        color: var(--primary-text-color);
        text-decoration: none;
      }
      .chips {
        gap: 4px;
        margin-top: 4px;
      }
      .prio-high {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .note {
        white-space: pre-wrap;
        margin: 10px 0 4px;
      }
      .small {
        font-size: 13px;
      }
      .buttons {
        margin-top: 10px;
      }
      .buttons .primary {
        flex: 1;
        min-height: 44px;
      }
      .buttons button {
        min-height: 44px;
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
      .bought summary {
        cursor: pointer;
        list-style: none;
      }
      .bought summary h3 {
        display: inline;
        margin: 0;
      }
      .bought-row {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 10px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .bought-row:last-child {
        border-bottom: none;
      }
      .empty {
        text-align: center;
      }
    `]}};I("vitola-wishlist-view",Ii);var nt="__new__",Ti=class extends w{constructor(){super(...arguments);this._cigar="";this._newCigar={};this._note="";this._priority="normal";this._url="";this._quantity="";this._useCigar=!0;this._usePicture=!1;this._reading=!1;this._linkError="";this._busy=!1;this._error="";this.save=async()=>{if(this._error="",!this._cigar)return void(this._error="Pick a cigar or add a new one.");if(this._cigar===nt&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");let t={note:this._note,priority:this._priority,product_url:this._url.trim()||null,quantity:parseInt(this._quantity,10)||null};this._busy=!0;try{await dt.add(this.hass,this._cigar===nt?{new_cigar:this._newCigar}:{cigar_id:this._cigar},t),v(this,{view:"wishlist"},!0)}catch(e){this._error=x(e)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_cigar:{state:!0},_newCigar:{state:!0},_note:{state:!0},_priority:{state:!0},_url:{state:!0},_quantity:{state:!0},_found:{state:!0},_useCigar:{state:!0},_usePicture:{state:!0},_reading:{state:!0},_linkError:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._cigar&&!this.index.data.cigars.length&&(this._cigar=nt)}async readLink(){let t=this._url.trim();if(!/^https?:\/\//i.test(t)){this._linkError="Paste a link starting with https://";return}this._reading=!0,this._linkError="",this._found=void 0;try{let e=await y.readLink(this.hass,t);this._found=e,this._useCigar=!!(e.cigar_id||e.cigar.brand)&&(this._cigar===""||this._cigar===nt),this._usePicture=!1}catch(e){this._linkError=x(e)}finally{this._reading=!1}}async useFound(){let t=this._found;if(t){if(this._useCigar)if(t.cigar_id)this._cigar=t.cigar_id;else{let e={...this._newCigar};for(let[i,r]of Object.entries(t.cigar)){let a=i;r!=null&&r!==""&&(e[a]==null||e[a]==="")&&(e[a]=r)}this._cigar=nt,this._newCigar=e}if(this._usePicture&&t.image_url&&this._cigar===nt){this._reading=!0;try{let e=await y.linkImage(this.hass,t.image_url);this._newCigar={...this._newCigar,photo_ids:[...this._newCigar.photo_ids??[],e.id]}}catch(e){this._linkError=`The picture couldn't be fetched: ${x(e)}`}finally{this._reading=!1}}this._found=void 0}}renderFound(t){let e=t.cigar_id?this.index.cigars.get(t.cigar_id):void 0,i=t.cigar,r=!t.cigar_id&&(this._useCigar||this._cigar===nt),a=(l,c,d,u=!1)=>o`<label class="tick">
      <input type="checkbox" .checked=${l&&!u} ?disabled=${u} @change=${p=>c(p.target.checked)} />
      <span>${d}</span>
    </label>`;return o`<div class="wide found">
      <div class="muted small">Found on ${t.facts.domain}: “${t.name||t.facts.product_name}”. Tick what to use:</div>
      ${i.brand||e?a(this._useCigar,l=>this._useCigar=l,e?o`Cigar: <strong>${$(e)}</strong> (already in Vitola)`:o`New cigar: <strong>${[i.brand,i.line].filter(Boolean).join(" ")}</strong>${i.shape?`, ${b(i.shape)}`:""}${i.length_mm&&i.ring_gauge?`, ${i.length_mm} mm \xD7 ${i.ring_gauge}`:""}`):o`<div class="muted small">No cigar details on that page.</div>`}
      ${t.image_url?a(this._usePicture,l=>this._usePicture=l,o`Use the store's picture as a cigar photo${r?"":" (only for a new cigar)"}`,!r):h}
      <div class="row">
        <button class="link" @click=${()=>this._found=void 0}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${this._reading} @click=${()=>this.useFound()}>${this._reading?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save.</div>
    </div>`}render(){let t=[...this.index.data.cigars].sort((i,r)=>$(i).localeCompare($(r))),e=this._cigar&&this._cigar!==nt?Zt(this.index,this._cigar):void 0;return o`
      <div class="card">
        <div class="fields">
          <label class="field wide">
            Product link
            <input type="url" inputmode="url" placeholder="https://… (optional)" .value=${this._url} @input=${i=>this._url=i.target.value} />
          </label>
          <div class="wide row link-row">
            <button class="link" ?disabled=${!this._url.trim()||this._reading} @click=${()=>this.readLink()}>
              ${this._reading?"Reading\u2026":"Fill from link"}
            </button>
            <span class="muted small">Vitola opens this one page and reads its public product details.</span>
          </div>
          ${this._linkError?o`<div class="wide error-box">${this._linkError}</div>`:h}
          ${this._found?this.renderFound(this._found):h}
          <label class="field wide">
            Cigar *
            <select @change=${i=>this._cigar=i.target.value}>
              <option value="" ?selected=${this._cigar===""} disabled>Pick a cigar</option>
              ${t.map(i=>o`<option value=${i.id} ?selected=${this._cigar===i.id}>
                  ${$(i)}${Zt(this.index,i.id)?" (on the wishlist)":""}
                </option>`)}
              <option value=${nt} ?selected=${this._cigar===nt}>New cigar…</option>
            </select>
          </label>
          ${e?o`<div class="wide muted small">Already on the wishlist; saving changes its entry.</div>`:h}
        </div>
        ${this._cigar===nt?o`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${this._newCigar}
              @change=${i=>this._newCigar=i.target.values}
            ></vitola-cigar-fields>`:h}
      </div>

      <div class="card">
        <div class="fields">
          <label class="field wide">
            Note
            <textarea placeholder="Why, or who recommended it" .value=${this._note} @input=${i=>this._note=i.target.value}></textarea>
          </label>
          <div class="field wide">
            Priority
            ${D(be,this._priority,i=>this._priority=i??"normal",{clearable:!1})}
          </div>
          <label class="field">
            How many you'd like
            <input type="number" inputmode="numeric" min="1" placeholder="Optional" .value=${this._quantity} @input=${i=>this._quantity=i.target.value} />
          </label>
        </div>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>j(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Add to wishlist</button>
      </div>
    `}static{this.styles=[E,k`
      .small {
        font-size: 13px;
      }
      .link-row {
        margin: -6px 0 12px;
        gap: 4px;
        flex-wrap: wrap;
      }
      .found {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
        margin-bottom: 12px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .tick {
        display: flex;
        gap: 8px;
        align-items: flex-start;
        color: var(--primary-text-color);
        font-size: 14px;
      }
      .tick input {
        width: auto;
        margin-top: 2px;
      }
    `]}};I("vitola-wishlist-add",Ti);var kn={square:{w:1080,h:1080},story:{w:1080,h:1920}},Sn={light:{bg:"#f6f0e6",ink:"#2a1d14",soft:"#6d5848",accent:"#8a5226",accentInk:"#fff8ee",chip:"#e8dccb"},dark:{bg:"#17110e",ink:"#f4ead9",soft:"#c2ad95",accent:"#d39a5c",accentInk:"#1b130e",chip:"#2e231c"}},In='system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',zt='Georgia, "Times New Roman", "Noto Serif", serif',st=(n,s=400,t=In)=>`${s} ${n}px ${t}`;function zs(n,s,t){let e=[];for(let i of s.split(/\n+/)){let r=i.split(/\s+/).filter(Boolean),a="";for(let l of r){let c=a?`${a} ${l}`:l;a&&n(c)>t?(e.push(a),a=l):a=c}a&&e.push(a)}return e}function Tn(n,s,t,e){if(s.length<=t)return s;let i=s.slice(0,t),r=i[t-1].split(" ");for(;r.length>1&&n(`${r.join(" ")}\u2026`)>e;)r.pop();return i[t-1]=`${r.join(" ").replace(/[\s,;:.–—-]+$/,"")}\u2026`,i}function te(n,s,t,e,i){let r=l=>n.measureText(l).width;for(let l=i.max;l>=i.min;l-=2){n.font=st(l,i.weight,i.family);let c=zs(r,s,t);if(c.length<=e&&c.every(d=>r(d)<=t))return{size:l,lines:c}}n.font=st(i.min,i.weight,i.family);let a=Tn(r,zs(r,s,t),e,t);return a=a.map(l=>{if(r(l)<=t)return l;let c=l;for(;c.length>1&&r(`${c}\u2026`)>t;)c=c.slice(0,-1);return`${c}\u2026`}),{size:i.min,lines:a}}function En(n,s,t,e,i,r){let a=Math.max(i/s.width,r/s.height),l=i/a,c=r/a;n.drawImage(s,(s.width-l)/2,(s.height-c)/2,l,c,t,e,i,r)}function Fs(n,s,t,e,i,r){n.beginPath(),n.moveTo(s+r,t),n.arcTo(s+e,t,s+e,t+i,r),n.arcTo(s+e,t+i,s,t+i,r),n.arcTo(s,t+i,s,t,r),n.arcTo(s,t,s+e,t,r),n.closePath()}function js(n,s,t,e){let{w:i,h:r}=kn[t];n.width=i,n.height=r;let a=n.getContext("2d"),l=Sn[e],c=t==="story",d=c?84:64,u=i-d*2,p=!c&&!!s.photo;a.fillStyle=l.bg,a.fillRect(0,0,i,r),a.textBaseline="alphabetic";let g=d;if(s.photo){let M=c?820:360;En(a,s.photo,0,0,i,M);let R=a.createLinearGradient(0,M-160,0,M);R.addColorStop(0,Cn(l.bg,0)),R.addColorStop(1,l.bg),a.fillStyle=R,a.fillRect(0,M-160,i,160),g=M+(c?20:4)}else c&&(g=220);let m=c?120:84,_=r-m,C=s.score?c?210:176:0,T=u-(C?C+28:0),P=te(a,s.name,T,c?4:p?2:3,{max:c?88:s.photo?64:76,min:c?48:38,weight:600,family:zt}),L=g;a.fillStyle=l.ink,a.font=st(P.size,600,zt);let f=Math.round(P.size*1.14);for(let M of P.lines)g+=f,a.fillText(M,d,g-Math.round(P.size*.22));g+=6;let H=0;if(C){let M=i-d-C,R=L+4,U=c?190:160;a.fillStyle=l.accent,Fs(a,M,R,C,U,28),a.fill(),a.fillStyle=l.accentInk,a.textAlign="center";let O=te(a,s.score,C-24,1,{max:c?104:88,min:40,weight:700});a.font=st(O.size,700),a.fillText(s.score,M+C/2,R+U*.6),a.font=st(c?30:26,500),a.fillText(s.scale,M+C/2,R+U*.6+(c?50:42)),a.textAlign="left",s.scoreNote&&(a.fillStyle=l.soft,a.textAlign="center",a.font=st(c?26:22,400),a.fillText(s.scoreNote,M+C/2,R+U+(c?38:32)),a.textAlign="left"),H=R+U+(s.scoreNote?c?50:42:0)}let N=c?34:28,S=(M,R,U,O=400,F=1)=>{if(!M)return;let at=g+R<H?T:u,gt=te(a,M,at,F,{max:R,min:Math.round(R*.8),weight:O});a.fillStyle=U,a.font=st(gt.size,O);for(let Ys of gt.lines)g+=Math.round(gt.size*1.3),a.fillText(Ys,d,g)};S(s.specs,N,l.soft,400,2);for(let M of s.meta)S(M,N,l.soft,400,1);if(g=Math.max(g,H),g+=c?28:18,s.flavors.length){let M=c?32:26,R=Math.round(M*1.7),U=12;a.font=st(M,500);let O=d,F=0;for(let at of s.flavors){let gt=Math.min(a.measureText(at).width+M*1.2,u);if(O>d&&O+gt>d+u&&(F++,O=d,F>=(p?1:2)))break;a.fillStyle=l.chip,Fs(a,O,g+F*(R+U),gt,R,R/2),a.fill(),a.fillStyle=l.ink,a.fillText(at,O+M*.6,g+F*(R+U)+R*.68,gt-M*1.2),O+=gt+U}g+=(Math.min(F,p?0:1)+1)*(R+U)+(c?20:10)}let B=c?32:26,A=s.pairing?Math.round(B*1.4)+12:0;if(s.summary){let M=c?42:32,R=1.38,U=_-A-g-10;a.font=st(M,400,zt);let O=Math.max(0,Math.floor(U/(M*R)));if(O>0){let F=te(a,s.summary,u,O,{max:M,min:M,family:zt});a.fillStyle=l.ink,a.font=st(F.size,400,zt);for(let at of F.lines)g+=Math.round(F.size*R),a.fillText(at,d,g)}}if(s.pairing){g=_-12;let M=te(a,`With ${s.pairing}`,u,1,{max:B,min:Math.round(B*.8),weight:500});a.fillStyle=l.soft,a.font=st(M.size,500),a.fillText(M.lines[0],d,g)}a.fillStyle=l.accent,a.fillRect(d,r-m+(c?34:24),56,4),a.font=st(c?34:28,600,zt),a.fillStyle=l.soft,a.textAlign="right",a.fillText("Vitola",i-d,r-(c?52:34)),a.textAlign="left"}function Cn(n,s){let t=parseInt(n.slice(1),16);return`rgba(${t>>16&255},${t>>8&255},${t&255},${s})`}var qs=n=>new Promise((s,t)=>n.toBlob(e=>e?s(e):t(new Error("Could not make the image")),"image/jpeg",.92));function Us(n,s){return`vitola-${[n.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,61).replace(/-[^-]*$|-$/,(e,i,r)=>r.length>60?"":e),s].filter(Boolean).join("-")}.jpg`}var Ws=["square","story"],Gs=["light","dark"],Ln={square:"Square",story:"Tall (story)"},Vs="vitola.share",Pn={partlycloudy:"Partly cloudy","clear-night":"Clear night","lightning-rainy":"Thunderstorm","snowy-rainy":"Sleet",windy:"Windy","windy-variant":"Windy, cloudy"},Ei=new Map;function Hn(n,s){let t=Ei.get(s);return t||(t=Nt(n,s,"full").then(async e=>{let i=await fetch(e,{credentials:"same-origin"});if(!i.ok)throw new Error(i.statusText);let r=await i.blob();if("createImageBitmap"in window)return createImageBitmap(r);let a=new Image;return a.src=URL.createObjectURL(r),await a.decode(),a}),t.catch(()=>Ei.delete(s)),Ei.set(s,t)),t}function Ks(n,s=6){let t=new Map;for(let e of n)for(let i of pt)for(let r of e.thirds[i]?.flavors??[])t.set(r.tag,(t.get(r.tag)??0)+r.intensity);return[...t.entries()].sort((e,i)=>i[1]-e[1]||e[0].localeCompare(i[0])).slice(0,s).map(([e])=>e)}var Ci=class extends w{constructor(){super(...arguments);this._shape="square";this._style="light";this._place=!1;this._conditions=!1;this._smoker=!1;this._url="";this._busy=!1;this._note="";this._error="";this._token=0;this._canvas=document.createElement("canvas");this._drawn="";this._for=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},cigarId:{attribute:!1},_shape:{state:!0},_style:{state:!0},_photo:{state:!0},_place:{state:!0},_conditions:{state:!0},_smoker:{state:!0},_url:{state:!0},_file:{state:!0},_busy:{state:!0},_note:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(localStorage.getItem(Vs)??"{}");Ws.includes(t.shape)&&(this._shape=t.shape),Gs.includes(t.style)&&(this._style=t.style)}catch{}}disconnectedCallback(){super.disconnectedCallback(),this._url&&URL.revokeObjectURL(this._url),this._url="",this._drawn=""}get review(){return this.reviewId?this.index.reviews.get(this.reviewId):void 0}get cigar(){let t=this.review?.cigar_id??this.cigarId;return t?this.index.cigars.get(t):void 0}photoChoices(){let t=this.cigar,e=[...this.review?.photo_ids??[],...t?.photo_ids??[],t?.band_photo_id];return[...new Set(e.filter(i=>!!i&&this.index.photos.has(i)))]}smokerName(t){let e=t.smoked_by??t.created_by;if(!e)return null;let i=Object.values(this.hass.states).find(r=>r.entity_id.startsWith("person.")&&r.attributes.user_id===e);return i?.attributes.friendly_name?String(i.attributes.friendly_name):this.hass.user?.id===e?this.hass.user.name:null}conditionsText(t){let e=t.conditions??{};return[e.condition&&(Pn[String(e.condition.value)]??_t("condition",e.condition)),e.temperature&&_t("temperature",e.temperature)].filter(Boolean).join(", ")}scale(){let t=Number(this.index.settings.score_scale);return{scale:t===5?"\u2605 / 5":`/ ${t}`,score:e=>e==null?"":String(V(e*t/100,t===100?0:1))}}content(t){let e=this.cigar,{scale:i,score:r}=this.scale(),a=e?[vt(this.hass,e),[b(e.shape),e.box_pressed?"box-pressed":""].filter(Boolean).join(", ")].filter(Boolean).join(" \xB7 "):"",l=this.review;if(l){let p=this._place&&l.place_id?this.index.places.get(l.place_id)?.name??"":"",g=this._smoker?this.smokerName(l):null;return{name:$(e),specs:a,score:r(l.score),scale:i,scoreNote:"",meta:[[z(this.hass,l.started_at.slice(0,10)),p].filter(Boolean).join(" \xB7 "),[this._conditions?this.conditionsText(l):"",g?`Smoked by ${g}`:""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Ks([l]),summary:l.summary.trim(),pairing:l.pairing_drink.trim(),photo:t}}if(!e)return null;let c=this.index.reviewsOf(e.id),d=this.index.averageScore(c),u=c.filter(p=>p.score!=null).length;return{name:$(e),specs:a,score:r(d),scale:i,scoreNote:u?`average of ${u}`:"",meta:[[e.wrapper,e.country_of_origin,e.strength?`${b(e.strength)} strength`:""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Ks(c),summary:"",pairing:"",photo:t}}willUpdate(){let t=`${this.reviewId??""}|${this.cigarId??""}`;t!==this._for&&(this._for=t,this._place=this._conditions=this._smoker=!1,this._photo=void 0,this._note=""),this._photo===void 0&&this.index&&(this._photo=this.photoChoices()[0]??"")}updated(){let t=JSON.stringify([this.reviewId,this.cigarId,this._shape,this._style,this._photo,this._place,this._conditions,this._smoker,this.review?.updated_at,this.cigar?.updated_at,this.index.settings.score_scale]);t!==this._drawn&&(this._drawn=t,this.redraw())}async redraw(){let t=++this._token;this._busy=!0,this._note="";let e=null;if(this._photo)try{e=await Hn(this.hass,this._photo)}catch{this._note="The photo couldn't be loaded, so the card is laid out without it."}if(t!==this._token)return;let i=this.content(e);if(i)try{js(this._canvas,i,this._shape,this._style);let r=await qs(this._canvas);if(t!==this._token)return;let a=this.review?.started_at.slice(0,10)??"";this._url&&URL.revokeObjectURL(this._url),this._file=new File([r],Us(i.name,a),{type:r.type}),this._url=URL.createObjectURL(r),this._error=""}catch(r){this._error=x(r)}finally{t===this._token&&(this._busy=!1)}}remember(t){t.shape&&(this._shape=t.shape),t.style&&(this._style=t.style),localStorage.setItem(Vs,JSON.stringify({shape:this._shape,style:this._style}))}get canShare(){try{return!!this._file&&typeof navigator.share=="function"&&!!navigator.canShare?.({files:[this._file]})}catch{return!1}}async share(){if(this._file)try{await navigator.share({files:[this._file]})}catch(t){t?.name!=="AbortError"&&(this._error=`Sharing didn't work here (${x(t)}). Save the image instead.`)}}render(){let t=this.review;if(!this.cigar)return o`<div class="card">This ${this.reviewId?"review":"cigar"} was deleted.</div>`;let e=this.photoChoices(),i=t?.place_id?this.index.places.get(t.place_id):void 0,r=t?this.conditionsText(t):"",a=t?this.smokerName(t):null,l=(c,d,u,p)=>o`<label class="check"><input type="checkbox" .checked=${c} @change=${g=>d(g.target.checked)} />
        <span>${u} <span class="muted">${p}</span></span></label>`;return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:h}
      <div class="preview ${this._shape}">
        ${this._url?o`<img src=${this._url} alt="The image that will be shared" />`:o`<div class="blank muted">Making the image…</div>`}
      </div>
      ${this._note?o`<p class="muted center">${this._note}</p>`:h}

      <div class="card">
        <div class="actions first">
          ${this.canShare?o`<button class="primary" ?disabled=${this._busy} @click=${this.share}>Share…</button>`:h}
          ${this._url&&this._file?o`<a class="button ${this.canShare?"":"primary"}" href=${this._url} download=${this._file.name}>Save image</a>`:h}
        </div>
        <p class="muted">
          Made on this device; Vitola sends it nowhere. ${/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?"You can also press and hold the picture above to save it to Photos.":""}
        </p>
      </div>

      <div class="card">
        <h3>Shape</h3>
        ${D(Ws,this._shape,c=>c&&this.remember({shape:c}),{clearable:!1,label:c=>Ln[c]})}
        <h3>Style</h3>
        ${D(Gs,this._style,c=>c&&this.remember({style:c}),{clearable:!1})}
        ${e.length?o`<h3>Photo</h3>
              <div class="photos">
                ${e.map(c=>o`<button class="pick" aria-pressed=${this._photo===c?"true":"false"} aria-label="Use this photo" @click=${()=>this._photo=c}>
                    <vitola-photo .hass=${this.hass} .photoId=${c}></vitola-photo>
                  </button>`)}
                <button class="pick none" aria-pressed=${this._photo===""?"true":"false"} @click=${()=>this._photo=""}>No photo</button>
              </div>`:h}
      </div>

      ${t?o`<div class="card">
            <h3>Also show</h3>
            <p class="muted">Off unless you tick them: this picture leaves your home.</p>
            ${i?l(this._place,c=>this._place=c,"Where",`(${i.name})`):h}
            ${r?l(this._conditions,c=>this._conditions=c,"Weather",`(${r})`):h}
            ${a?l(this._smoker,c=>this._smoker=c,"Who smoked it",`(${a})`):h}
            ${!i&&!r&&!a?o`<p class="muted">Nothing else to add for this smoke.</p>`:h}
            <p class="muted">
              Never on the card: coordinates, humidor names, prices, stores, and notes other than the summary.
            </p>
          </div>`:h}
    `}static{this.styles=[E,k`
      .preview {
        display: flex;
        justify-content: center;
        margin-bottom: 12px;
      }
      .preview img,
      .preview .blank {
        width: 100%;
        max-width: 420px;
        aspect-ratio: 1;
        border-radius: 12px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
        display: block;
        /* Long-press on a phone offers to save or share the picture itself. */
        -webkit-touch-callout: default;
      }
      .preview.story img,
      .preview.story .blank {
        aspect-ratio: 9 / 16;
        max-width: 300px;
      }
      .preview .blank {
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--secondary-background-color);
      }
      .center {
        text-align: center;
      }
      .card h3:first-child {
        margin-top: 0;
      }
      .actions.first {
        margin-top: 0;
        justify-content: flex-start;
      }
      a.button {
        display: inline-flex;
        align-items: center;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        min-height: 36px;
        box-sizing: border-box;
        border: 1px solid var(--divider-color);
        text-decoration: none;
        color: var(--primary-color);
      }
      a.button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-color: var(--primary-color);
      }
      .check {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .photos {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .pick {
        width: 64px;
        height: 64px;
        padding: 0;
        border-radius: 10px;
        border: 2px solid transparent;
        overflow: hidden;
      }
      .pick vitola-photo {
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .pick[aria-pressed="true"] {
        border-color: var(--primary-color);
      }
      .pick.none {
        width: auto;
        padding: 0 12px;
        border: 1px solid var(--divider-color);
        color: var(--primary-text-color);
      }
      .pick.none[aria-pressed="true"] {
        border: 2px solid var(--primary-color);
      }
    `]}};I("vitola-share-view",Ci);var Li=class extends w{constructor(){super(...arguments);this.narrow=!1;this._error="";this._awaited=new Map}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=y.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=x(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new he(await y.data(this.hass)),this._error=""}catch(t){this._error=x(t)}}get current(){return ns(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return $(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"climate":return"Climate";case"journal":case"stats":case"wishlist":return"Vitola";case"wishlist-add":return"Add to wishlist";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?$(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke";case"pick":return"What should I smoke?";case"smoke":{let e=this._index?.data.sessions.find(i=>i.id===t.id);return e?$(this._index?.cigars.get(e.cigar_id)):"Smoke"}case"print":return"Print list";case"share":return"Share as image"}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal"||t.view==="wishlist"||t.view==="stats";return o`
      <header>
        ${e?o`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:o`<button class="icon" aria-label="Back" @click=${()=>j(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?o`<button class="icon" aria-label="Settings" @click=${()=>v(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:h}
      </header>
      ${e?o`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>v(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>v(this,{view:"journal"},!0)}>Journal</button>
            <button role="tab" aria-selected=${t.view==="wishlist"?"true":"false"} @click=${()=>v(this,{view:"wishlist"},!0)}>Wishlist</button>
            <button role="tab" aria-selected=${t.view==="stats"?"true":"false"} @click=${()=>v(this,{view:"stats"},!0)}>Stats</button>
          </nav>`:h}
      <main>
        ${this._error?o`<div class="error-box">${this._error}</div>`:h}
        ${this.renderSmokeBar(t)}
        ${this._index?this.renderView(t,this._index):this._error?h:o`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderSmokeBar(t){let e=this._index;if(!e)return h;let i=e.sessionsFor(this.hass.user?.id).filter(r=>t.view!=="smoke"||r.id!==t.id);return i.length?o`<vitola-smoke-bar .hass=${this.hass} .index=${e} .sessions=${i}></vitola-smoke-bar>`:h}renderFab(t){let e=this._index;if(!e)return h;let i=o`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?o`<button class="fab primary" @click=${()=>v(this,{view:"purchase"})}>${i} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?o`<button class="fab primary" @click=${()=>v(this,{view:"review-form"})}>${i} Log a smoke</button>`:t.view==="wishlist"&&e.data.wishlist?.some(r=>!r.bought_on)?o`<button class="fab primary" @click=${()=>v(this,{view:"wishlist-add"})}>${i} Add a cigar</button>`:h}arriving(t,e){if(e)return this._awaited.delete(t),!1;let i=this._awaited.get(t)??Date.now();return this._awaited.has(t)||(this._awaited.set(t,i),window.setTimeout(()=>this.requestUpdate(),3e3)),Date.now()-i<3e3}renderView(t,e){let i=o`<p class="muted">Loading…</p>`;if(t.view==="smoke"&&this.arriving(`s:${t.id}`,e.data.sessions.some(r=>r.id===t.id)))return i;if(t.view==="review-form"&&t.id){let r=e.reviews.has(t.id);if(this.arriving(`r:${t.id}`,r))return i;if(!r)return o`<div class="card">This review was deleted.</div>`}switch(t.view){case"humidors":return o`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return o`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return o`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
          .wishlistId=${t.wishlistId}
        ></vitola-purchase-form>`;case"purchase-edit":return o`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return o`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return o`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"climate":return o`<vitola-climate-view .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-climate-view>`;case"journal":return o`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"stats":return o`<vitola-stats-view .hass=${this.hass} .index=${e}></vitola-stats-view>`;case"wishlist":return o`<vitola-wishlist-view .hass=${this.hass} .index=${e}></vitola-wishlist-view>`;case"wishlist-add":return o`<vitola-wishlist-add .hass=${this.hass} .index=${e}></vitola-wishlist-add>`;case"import":return o`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return o`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return o`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"pick":return o`<vitola-pick-view .hass=${this.hass} .index=${e}></vitola-pick-view>`;case"print":return o`<vitola-print-view .hass=${this.hass} .index=${e}></vitola-print-view>`;case"share":return o`<vitola-share-view .hass=${this.hass} .index=${e} .reviewId=${t.reviewId} .cigarId=${t.cigarId}></vitola-share-view>`;case"review":return o`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"smoke":return Oe(t.id,o`<vitola-smoke-view .hass=${this.hass} .index=${e} .sessionId=${t.id}></vitola-smoke-view>`);case"review-form":return Oe(this.route?.path??"",o`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[E,k`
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
    `]}};I("vitola-panel",Li);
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
