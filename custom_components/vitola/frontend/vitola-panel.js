function w(n,i){customElements.get(n)||customElements.define(n,i)}var ct=globalThis,ht=ct.ShadowRoot&&(ct.ShadyCSS===void 0||ct.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Mt=Symbol(),ge=new WeakMap,Q=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==Mt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(ht&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=ge.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&ge.set(t,i))}return i}toString(){return this.cssText}},ve=n=>new Q(typeof n=="string"?n:n+"",void 0,Mt),y=(n,...i)=>{let t=n.length===1?n[0]:i.reduce((e,s,r)=>e+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[r+1],n[0]);return new Q(t,n,Mt)},_e=(n,i)=>{if(ht)n.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),s=ct.litNonce;s!==void 0&&e.setAttribute("nonce",s),e.textContent=t.cssText,n.appendChild(e)}},Rt=ht?n=>n:n=>n instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return ve(t)})(n):n;var{is:ii,defineProperty:si,getOwnPropertyDescriptor:ri,getOwnPropertyNames:ni,getOwnPropertySymbols:ai,getPrototypeOf:oi}=Object,ut=globalThis,fe=ut.trustedTypes,li=fe?fe.emptyScript:"",di=ut.reactiveElementPolyfillSupport,tt=(n,i)=>n,Nt={toAttribute(n,i){switch(i){case Boolean:n=n?li:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,i){let t=n;switch(i){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},$e=(n,i)=>!ii(n,i),be={attribute:!0,type:String,converter:Nt,reflect:!1,useDefault:!1,hasChanged:$e};Symbol.metadata??=Symbol("metadata"),ut.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=be){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),s=this.getPropertyDescriptor(i,e,t);s!==void 0&&si(this.prototype,i,s)}}static getPropertyDescriptor(i,t,e){let{get:s,set:r}=ri(this.prototype,i)??{get(){return this[t]},set(l){this[t]=l}};return{get:s,set(l){let o=s?.call(this);r?.call(this,l),this.requestUpdate(i,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??be}static _$Ei(){if(this.hasOwnProperty(tt("elementProperties")))return;let i=oi(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(tt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(tt("properties"))){let t=this.properties,e=[...ni(t),...ai(t)];for(let s of e)this.createProperty(s,t[s])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,s]of t)this.elementProperties.set(e,s)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let s=this._$Eu(t,e);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let s of e)t.unshift(Rt(s))}else i!==void 0&&t.push(Rt(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _e(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,e);if(s!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:Nt).toAttribute(t,e.type);this._$Em=i,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(i,t){let e=this.constructor,s=e._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let r=e.getPropertyOptions(s),l=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Nt;this._$Em=s;let o=l.fromAttribute(t,r.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(i,t,e,s=!1,r){if(i!==void 0){let l=this.constructor;if(s===!1&&(r=this[i]),e??=l.getPropertyOptions(i),!((e.hasChanged??$e)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(i)&&!this.hasAttribute(l._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:s,wrapped:r},l){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,l??t??this[i]),r!==!0||l!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[s,r]of e){let{wrapped:l}=r,o=this[s];l!==!0||this._$AL.has(s)||o===void 0||this.C(s,void 0,r,o)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[tt("elementProperties")]=new Map,R[tt("finalized")]=new Map,di?.({ReactiveElement:R}),(ut.reactiveElementVersions??=[]).push("2.1.2");var Bt=globalThis,ye=n=>n,pt=Bt.trustedTypes,xe=pt?pt.createPolicy("lit-html",{createHTML:n=>n}):void 0,zt="$lit$",N=`lit$${Math.random().toFixed(9).slice(2)}$`,Dt="?"+N,ci=`<${Dt}>`,F=document,it=()=>F.createComment(""),st=n=>n===null||typeof n!="object"&&typeof n!="function",qt=Array.isArray,Ee=n=>qt(n)||typeof n?.[Symbol.iterator]=="function",Ot=`[ 	
\f\r]`,et=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,we=/-->/g,ke=/>/g,D=RegExp(`>|${Ot}(?:([^\\s"'>=/]+)(${Ot}*=${Ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ie=/'/g,Se=/"/g,Ce=/^(?:script|style|textarea|title)$/i,Ft=n=>(i,...t)=>({_$litType$:n,strings:i,values:t}),a=Ft(1),ls=Ft(2),ds=Ft(3),U=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Te=new WeakMap,q=F.createTreeWalker(F,129);function Le(n,i){if(!qt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return xe!==void 0?xe.createHTML(i):i}var He=(n,i)=>{let t=n.length-1,e=[],s,r=i===2?"<svg>":i===3?"<math>":"",l=et;for(let o=0;o<t;o++){let c=n[o],h,p,m=-1,_=0;for(;_<c.length&&(l.lastIndex=_,p=l.exec(c),p!==null);)_=l.lastIndex,l===et?p[1]==="!--"?l=we:p[1]!==void 0?l=ke:p[2]!==void 0?(Ce.test(p[2])&&(s=RegExp("</"+p[2],"g")),l=D):p[3]!==void 0&&(l=D):l===D?p[0]===">"?(l=s??et,m=-1):p[1]===void 0?m=-2:(m=l.lastIndex-p[2].length,h=p[1],l=p[3]===void 0?D:p[3]==='"'?Se:Ie):l===Se||l===Ie?l=D:l===we||l===ke?l=et:(l=D,s=void 0);let u=l===D&&n[o+1].startsWith("/>")?" ":"";r+=l===et?c+ci:m>=0?(e.push(h),c.slice(0,m)+zt+c.slice(m)+N+u):c+N+(m===-2?o:u)}return[Le(n,r+(n[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},rt=class n{constructor({strings:i,_$litType$:t},e){let s;this.parts=[];let r=0,l=0,o=i.length-1,c=this.parts,[h,p]=He(i,t);if(this.el=n.createElement(h,e),q.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(s=q.nextNode())!==null&&c.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(let m of s.getAttributeNames())if(m.endsWith(zt)){let _=p[l++],u=s.getAttribute(m).split(N),I=/([.?@])?(.*)/.exec(_);c.push({type:1,index:r,name:I[2],strings:u,ctor:I[1]==="."?gt:I[1]==="?"?vt:I[1]==="@"?_t:W}),s.removeAttribute(m)}else m.startsWith(N)&&(c.push({type:6,index:r}),s.removeAttribute(m));if(Ce.test(s.tagName)){let m=s.textContent.split(N),_=m.length-1;if(_>0){s.textContent=pt?pt.emptyScript:"";for(let u=0;u<_;u++)s.append(m[u],it()),q.nextNode(),c.push({type:2,index:++r});s.append(m[_],it())}}}else if(s.nodeType===8)if(s.data===Dt)c.push({type:2,index:r});else{let m=-1;for(;(m=s.data.indexOf(N,m+1))!==-1;)c.push({type:7,index:r}),m+=N.length-1}r++}}static createElement(i,t){let e=F.createElement("template");return e.innerHTML=i,e}};function j(n,i,t=n,e){if(i===U)return i;let s=e!==void 0?t._$Co?.[e]:t._$Cl,r=st(i)?void 0:i._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(n),s._$AT(n,t,e)),e!==void 0?(t._$Co??=[])[e]=s:t._$Cl=s),s!==void 0&&(i=j(n,s._$AS(n,i.values),s,e)),i}var mt=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,s=(i?.creationScope??F).importNode(t,!0);q.currentNode=s;let r=q.nextNode(),l=0,o=0,c=e[0];for(;c!==void 0;){if(l===c.index){let h;c.type===2?h=new Y(r,r.nextSibling,this,i):c.type===1?h=new c.ctor(r,c.name,c.strings,this,i):c.type===6&&(h=new ft(r,this,i)),this._$AV.push(h),c=e[++o]}l!==c?.index&&(r=q.nextNode(),l++)}return q.currentNode=F,s}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},Y=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=j(this,i,t),st(i)?i===d||i==null||i===""?(this._$AH!==d&&this._$AR(),this._$AH=d):i!==this._$AH&&i!==U&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Ee(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==d&&st(this._$AH)?this._$AA.nextSibling.data=i:this.T(F.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,s=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=rt.createElement(Le(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new mt(s,this),l=r.u(this.options);r.p(t),this.T(l),this._$AH=r}}_$AC(i){let t=Te.get(i.strings);return t===void 0&&Te.set(i.strings,t=new rt(i)),t}k(i){qt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,s=0;for(let r of i)s===t.length?t.push(e=new n(this.O(it()),this.O(it()),this,this.options)):e=t[s],e._$AI(r),s++;s<t.length&&(this._$AR(e&&e._$AB.nextSibling,s),t.length=s)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=ye(i).nextSibling;ye(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},W=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,s,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=i,this.name=t,this._$AM=s,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=d}_$AI(i,t=this,e,s){let r=this.strings,l=!1;if(r===void 0)i=j(this,i,t,0),l=!st(i)||i!==this._$AH&&i!==U,l&&(this._$AH=i);else{let o=i,c,h;for(i=r[0],c=0;c<r.length-1;c++)h=j(this,o[e+c],t,c),h===U&&(h=this._$AH[c]),l||=!st(h)||h!==this._$AH[c],h===d?i=d:i!==d&&(i+=(h??"")+r[c+1]),this._$AH[c]=h}l&&!s&&this.j(i)}j(i){i===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},gt=class extends W{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===d?void 0:i}},vt=class extends W{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==d)}},_t=class extends W{constructor(i,t,e,s,r){super(i,t,e,s,r),this.type=5}_$AI(i,t=this){if((i=j(this,i,t,0)??d)===U)return;let e=this._$AH,s=i===d&&e!==d||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,r=i!==d&&(e===d||s);s&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},ft=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){j(this,i)}},Ae={M:zt,P:N,A:Dt,C:1,L:He,R:mt,D:Ee,V:j,I:Y,H:W,N:vt,U:_t,B:gt,F:ft},hi=Bt.litHtmlPolyfillSupport;hi?.(rt,Y),(Bt.litHtmlVersions??=[]).push("3.3.3");var Pe=(n,i,t)=>{let e=t?.renderBefore??i,s=e._$litPart$;if(s===void 0){let r=t?.renderBefore??null;e._$litPart$=s=new Y(i.insertBefore(it(),r),r,void 0,t??{})}return s._$AI(n),s};var Ut=globalThis,b=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Pe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};b._$litElement$=!0,b.finalized=!0,Ut.litElementHydrateSupport?.({LitElement:b});var ui=Ut.litElementPolyfillSupport;ui?.({LitElement:b});(Ut.litElementVersions??=[]).push("4.2.2");var Me=n=>(...i)=>({_$litDirective$:n,values:i}),bt=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,e){this._$Ct=i,this._$AM=t,this._$Ci=e}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};var{I:ks}=Ae;var pi={},Re=(n,i=pi)=>n._$AH=i;var jt=Me(class extends bt{constructor(){super(...arguments),this.key=d}render(n,i){return this.key=n,i}update(n,[i,t]){return i!==this.key&&(Re(n),this.key=i),t}});function yt(n){return n?.band_photo_id??n?.photo_ids?.[0]}var V=["first","second","final"],Wt=8*1024*1024,g={data:n=>n.callWS({type:"vitola/data"}),subscribe:(n,i)=>n.connection.subscribeMessage(i,{type:"vitola/subscribe"}),create:(n,i,t)=>n.callWS({type:"vitola/create",record_type:i,values:t}),update:(n,i,t,e)=>n.callWS({type:"vitola/update",record_type:i,record_id:t,values:e}),remove:(n,i,t)=>n.callWS({type:"vitola/delete",record_type:i,record_id:t}),addPurchase:(n,i,t,e)=>n.callWS({type:"vitola/add_purchase",purchase:i,placements:t,...e?{new_cigar:e}:{}}),addOrder:(n,i)=>n.callWS({type:"vitola/add_order",lines:i}),move:(n,i,t,e,s,r)=>n.callWS({type:"vitola/move",holding_id:i,humidor_id:t,shelf:e,compartment:s,quantity:r}),takeOut:(n,i,t,e,s)=>n.callWS({type:"vitola/remove",holding_id:i,quantity:t,reason:e,...s?{to:s}:{}}),adjust:(n,i,t)=>n.callWS({type:"vitola/adjust",holding_id:i,quantity:t}),logReview:(n,i,t={})=>n.callWS({type:"vitola/log_review",review:i,...t}),conditions:(n,i)=>n.callWS({type:"vitola/conditions",...i}),smokeStart:(n,i)=>n.callWS({type:"vitola/smoke/start",...i}),smokeUpdate:(n,i,t)=>n.callWS({type:"vitola/smoke/update",session_id:i,values:t}),smokeMark:(n,i,t)=>n.callWS({type:"vitola/smoke/mark",session_id:i,third:t}),smokeFinish:(n,i,t)=>n.callWS({type:"vitola/smoke/finish",session_id:i,...t!=null?{duration_min:t}:{}}),smokeCancel:(n,i)=>n.callWS({type:"vitola/smoke/cancel",session_id:i}),settings:(n,i)=>n.callWS({type:"vitola/settings",values:i}),readLink:(n,i)=>n.callWS({type:"vitola/read_link",url:i}),linkImage:(n,i)=>n.callWS({type:"vitola/link_image",url:i}),importStart:n=>n.callWS({type:"vitola/import/start"}),importPreview:(n,i)=>n.callWS({type:"vitola/import/preview",session:i}),importCommit:(n,i,t)=>n.callWS({type:"vitola/import/commit",session:i,...t}),importCancel:(n,i)=>n.callWS({type:"vitola/import/cancel",session:i}),importUndo:(n,i)=>n.callWS({type:"vitola/import/undo",import_id:i}),async importFile(n,i,t,e){for(let s=0;s<t.size||s===0;s+=Wt){let r=t.slice(s,s+Wt),l=`/api/vitola/import/${i}?name=${encodeURIComponent(t.name)}&offset=${s}`,o=await n.fetchWithAuth(l,{method:"POST",body:r});if(!o.ok){let c=await o.json().catch(()=>({}));throw new Error(c.message||o.statusText)}if(e(Math.min(s+Wt,t.size)),t.size===0)break}},async download(n,i){let{path:t}=await n.callWS({type:"auth/sign_path",path:`/api/vitola/export/${i}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(n,i,t,e="photo.jpg"){let s=new FormData;s.append("file",i,e),s.append("kind",t);let r=await n.fetchWithAuth("/api/vitola/photos",{method:"POST",body:s});if(!r.ok){let l=await r.json().catch(()=>({}));throw new Error(l.message||(r.status===413?"The photo is too large":r.statusText))}return r.json()}},$t=class{constructor(i){this.data=i;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;i.humidors.forEach(t=>this.humidors.set(t.id,t)),i.stores.forEach(t=>this.stores.set(t.id,t)),i.cigars.forEach(t=>this.cigars.set(t.id,t)),i.purchases.forEach(t=>this.purchases.set(t.id,t)),i.places.forEach(t=>this.places.set(t.id,t)),i.reviews.forEach(t=>this.reviews.set(t.id,t)),i.photos.forEach(t=>this.photos.set(t.id,t)),i.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(i){return this.data.reviews.filter(t=>!i||t.cigar_id===i).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(i){let t=i.filter(e=>e.score!=null);return t.length?t.reduce((e,s)=>e+(s.score??0),0)/t.length:null}get flavorGroups(){let i=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...i,["mine",t]]:i}cigarOf(i){let t=this.purchases.get(i.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(i){return this.data.holdings.filter(t=>t.humidor_id===i)}holdingsOf(i){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===i)}stock(i){return this.holdingsOf(i).reduce((t,e)=>t+e.quantity,0)}sessionsFor(i){return(this.data.sessions??[]).filter(t=>t.smoked_by==null||t.smoked_by===i)}defaultPlace(i){let t=this.data.places.filter(o=>o.is_home),e=o=>t.find(c=>c.id===o.place_id),s=this.reviewsOf(),r=s.find(o=>o.smoked_by===i&&e(o)),l=s.find(o=>e(o));return r&&e(r)||l&&e(l)||t.find(o=>o.setting==="indoor")||t[0]}};var x=n=>n?[n.brand,n.line,n.vitola_name].filter(Boolean).join(" "):"Unknown cigar",Vt=n=>n.config.unit_system.length==="mi";function wt(n,i){return i==null?"":Vt(n)?`${M(i/25.4,2)}\u2033`:`${M(i,0)} mm`}function Ne(n,i){return[wt(n,i.length_mm),i.ring_gauge?`${i.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var M=(n,i)=>{let t=10**i;return Math.round(n*t)/t},f=n=>n?n.replace(/_/g," ").replace(/^\w/,i=>i.toUpperCase()):"";function mi(n){return n.into_humidor_on||n.received_on||n.created_at.slice(0,10)}function Oe(n){let i=new Date(mi(n)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-i.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function P(n,i,t){if(i==null)return"";try{return new Intl.NumberFormat(n.locale?.language||n.language,{style:"currency",currency:t||n.config.currency||"USD"}).format(i)}catch{return`${i} ${t??""}`.trim()}}function O(n,i){return i?new Date(i+"T00:00:00").toLocaleDateString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric"}):""}var nt=()=>{let n=new Date,i=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${i(n.getMonth()+1)}-${i(n.getDate())}`},Be=n=>{try{return new URL(n).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function $(n){return n&&typeof n=="object"&&"message"in n?String(n.message):String(n)}function K(n,i){if(i==null)return"";let t=Number(n.score_scale),e=M(i*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var kt=(n,i)=>i==null?null:M(i*Number(n.score_scale)/100,1),ze=(n,i)=>i==null?null:i*100/Number(n.score_scale),xt=n=>String(n).padStart(2,"0");function at(n){let i=n?new Date(n):new Date;return`${i.getFullYear()}-${xt(i.getMonth()+1)}-${xt(i.getDate())}T${xt(i.getHours())}:${xt(i.getMinutes())}`}var ot=n=>new Date(n).toISOString();function It(n,i){return i?new Date(i).toLocaleString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var Z={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function lt(n,i){if(i.value==null||i.value==="")return"";if(n==="condition")return f(String(i.value).replace(/-/g,"_"));let t=i.unit?i.unit==="%"||i.unit.startsWith("\xB0")?i.unit:` ${i.unit}`:"",e=`${i.value}${t}`;return i.min!=null&&i.max!=null&&i.min!==i.max&&(e+=` (${i.min}\u2013${i.max})`),e}var k=y`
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
`;var gi=24*3600,vi=12*3600*1e3,Kt=new Map;function De(n,i,t){let e=`/api/vitola/photos/${i}${t==="thumb"?"/thumb":""}`,s=Kt.get(e);if(s&&Date.now()-s.at<vi)return s.url;let r=n.callWS({type:"auth/sign_path",path:e,expires:gi}).then(l=>l.path);return r.catch(()=>Kt.delete(e)),Kt.set(e,{at:Date.now(),url:r}),r}var _i=/image\/avif/i,fi=15*1024*1024;async function bi(n){if(!_i.test(n.type)&&n.size<=fi)return n;try{return await $i(n)}catch{return n}}async function $i(n){let i=await createImageBitmap(n),t=Math.min(1,3e3/Math.max(i.width,i.height)),e=document.createElement("canvas");return e.width=Math.round(i.width*t),e.height=Math.round(i.height*t),e.getContext("2d").drawImage(i,0,0,e.width,e.height),new Promise((s,r)=>e.toBlob(l=>l?s(l):r(new Error("Could not read the photo")),"image/jpeg",.9))}var Gt=class extends b{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",De(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await De(this.hass,this.photoId,"full")}render(){return a`
      ${this._src?a`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:a`<div class="blank"></div>`}
      ${this._full?a`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:d}
    `}static{this.styles=y`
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
  `}};w("vitola-photo",Gt);var Yt=class extends b{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,s=[...e.files??[]];this.max&&(s=s.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let r of s){this._busy++;try{let l=await g.upload(this.hass,await bi(r),this.kind,r.name);this.emit([...this.photoIds,l.id])}catch(l){this._error=$(l)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?d:a`
      <div class="grid">
        ${this.photoIds.map(t=>a`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?a`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(e=>e!==t))}>✕</button>`:d}
          </div>`)}
        ${this._busy?a`<div class="cell busy muted">Uploading…</div>`:d}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?a`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:d}
      </div>
      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
    `}static{this.styles=[k,y`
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
    `]}};w("vitola-photos",Yt);var Jt=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],yi=["triple_cap","pigtail","flag","sweet_tip"],xi=["mild","mild_medium","medium","medium_full","full"],Zt=class extends b{constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,e){this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}text(t,e,s="",r=!1){return a`<label class="field ${r?"wide":""}">
      ${e}
      <input
        .value=${this.values[t]??""}
        placeholder=${s}
        @input=${l=>this.set(t,l.target.value)}
      />
    </label>`}select(t,e,s,r="\u2014"){let l=this.values[t]??"";return a`<label class="field">
      ${e}
      <select @change=${o=>this.set(t,o.target.value||null)}>
        <option value="" ?selected=${!l}>${r}</option>
        ${s.map(o=>a`<option value=${o} ?selected=${o===l}>${f(o)}</option>`)}
      </select>
    </label>`}render(){let t=Vt(this.hass),e=this.values.length_mm,s=e==null?"":String(t?M(e/25.4,3):M(e,1));return a`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",Jt)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${s}
          @input=${r=>{let l=r.target.value,o=parseFloat(l);this.set("length_mm",l===""||isNaN(o)?null:M(t?o*25.4:o,1))}}
        />
      </label>
      <label class="field">
        Ring gauge
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${this.values.ring_gauge==null?"":String(this.values.ring_gauge)}
          @input=${r=>{let l=parseInt(r.target.value,10);this.set("ring_gauge",isNaN(l)?null:l)}}
        />
      </label>
      ${this.select("cap","Cap",yi,"Plain")}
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
          @change=${r=>this.set("filler",r.target.value.split(",").map(l=>l.trim()).filter(Boolean))}
        />
      </label>
      ${this.text("country_of_origin","Country of origin","Nicaragua")}
      ${this.select("strength","Strength",xi)}
      <label class="field">
        Low-stock warning at
        <input
          type="number"
          inputmode="numeric"
          min="0"
          placeholder="Off"
          .value=${this.values.low_stock_threshold==null?"":String(this.values.low_stock_threshold)}
          @input=${r=>{let l=parseInt(r.target.value,10);this.set("low_stock_threshold",isNaN(l)?null:l)}}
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
    </div>`}static{this.styles=[k,y`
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
    `]}};w("vitola-cigar-fields",Zt);var wi="/vitola";function ki(n){switch(n.view){case"humidors":return"";case"cigar":return`/cigar/${n.id}`;case"purchase":return n.cigarId?`/purchase/cigar/${n.cigarId}`:n.humidorId?`/purchase/humidor/${n.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${n.id}/edit`;case"humidor-form":return n.id?`/humidor/${n.id}`:"/humidor/new";case"cigar-form":return`/cigar/${n.id}/edit`;case"journal":return"/journal";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return n.id?`/place/${n.id}`:"/place/new";case"review":return`/review/${n.id}`;case"smoke":return`/smoke/${n.id}`;case"review-form":return n.id?`/review/${n.id}/edit`:n.holdingId?`/review/new/holding/${n.holdingId}`:n.purchaseId?`/review/new/purchase/${n.purchaseId}${n.humidorId?`/${n.humidorId}`:""}`:n.cigarId?`/review/new/cigar/${n.cigarId}`:"/review/new"}}function qe(n){let i=n.split("/").filter(Boolean);return i[0]==="cigar"&&i[1]?i[2]==="edit"?{view:"cigar-form",id:i[1]}:{view:"cigar",id:i[1]}:i[0]==="purchase"?i[1]==="cigar"&&i[2]?{view:"purchase",cigarId:i[2]}:i[1]==="humidor"&&i[2]?{view:"purchase",humidorId:i[2]}:i[1]&&i[2]==="edit"?{view:"purchase-edit",id:i[1]}:{view:"purchase"}:i[0]==="journal"?{view:"journal"}:i[0]==="smoke"&&i[1]?{view:"smoke",id:i[1]}:i[0]==="settings"?i[1]==="import"?{view:"import"}:{view:"settings"}:i[0]==="place"&&i[1]?i[1]==="new"?{view:"place-form"}:{view:"place-form",id:i[1]}:i[0]==="review"&&i[1]==="new"?i[2]==="holding"&&i[3]?{view:"review-form",holdingId:i[3]}:i[2]==="purchase"&&i[3]?{view:"review-form",purchaseId:i[3],humidorId:i[4]}:i[2]==="cigar"&&i[3]?{view:"review-form",cigarId:i[3]}:{view:"review-form"}:i[0]==="review"&&i[1]?i[2]==="edit"?{view:"review-form",id:i[1]}:{view:"review",id:i[1]}:i[0]==="humidor"&&i[1]?i[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:i[1]}:{view:"humidors"}}function v(n,i,t=!1){let e=wi+ki(i);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function T(n){history.state?.vitola?history.back():v(n,{view:"humidors"},!0)}var Xt=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await g.update(this.hass,"cigar",this.cigarId,e),T(this)}catch(t){this._error=$(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:s,updated_at:r,...l}=t;this._values={...l}}}render(){return this._values?a`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>T(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:a`<div class="card">This cigar was deleted.</div>`}static{this.styles=[k]}};w("vitola-cigar-form",Xt);var Fe="",J=(n,i)=>`${n}${Fe}${i}`;function Ii(n){let[i="",t=""]=n.split(Fe);return{shelf:i,compartment:t}}var dt=(n,i)=>i&&n?.compartments?.[i]||[],St=(n,i)=>[n,n?i:null].filter(Boolean).join(" \xB7 ");function Tt(n,i,t){if(!n?.shelves.length)return d;let e=J(i.shelf,i.shelf?i.compartment:"");return a`<label class="field">
    Shelf
    <select @change=${s=>t(Ii(s.target.value))}>
      <option value=${J("","")} ?selected=${!i.shelf}>No shelf</option>
      ${n.shelves.map(s=>a`<option value=${J(s,"")} ?selected=${e===J(s,"")}>${s}</option>
          ${dt(n,s).map(r=>a`<option value=${J(s,r)} ?selected=${e===J(s,r)}>${s} › ${r}</option>`)}`)}
    </select>
  </label>`}var Qt=class extends b{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this._startPlace="";this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await g.remove(this.hass,"cigar",this.cigarId),T(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0},_startPlace:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=$(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return a`<div class="card">This cigar was deleted.</div>`;let e=this.index.holdingsOf(t.id),s=e.reduce((o,c)=>o+c.quantity,0),r=this.index.data.purchases.filter(o=>o.cigar_id===t.id).sort((o,c)=>(c.received_on??c.created_at).localeCompare(o.received_on??o.created_at)),l=[["Shape",[f(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",f(t.cap)],["Size",Ne(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",f(t.strength)]].filter(([,o])=>o);return a`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?a`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:d}
          <div class="grow">
            <h2>${x(t)}</h2>
            <span class="muted">${s} in stock${t.low_stock_threshold!=null&&s<=t.low_stock_threshold?a` · <span class="bad">low</span>`:d}</span>
          </div>
          <button class="link" @click=${()=>v(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${l.length?a`<dl>${l.map(([o,c])=>a`<dt>${o}</dt><dd>${c}</dd>`)}</dl>`:d}
        ${t.notes?a`<p class="notes">${t.notes}</p>`:d}
        ${t.photo_ids.length?a`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:d}
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      ${this._smoked?a`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${()=>v(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              Review it
            </button>
          </div>`:d}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${()=>v(this,{view:"purchase",cigarId:t.id})}>Add more</button>
        </div>
        ${e.length?e.map(o=>this.renderHolding(o)):a`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${r.map(o=>{let c=o.store_id?this.index.stores.get(o.store_id):void 0,h=o.price_total!=null?o.price_total/o.quantity:null;return a`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${o.quantity} × ${f(o.packaging)}${c?a` · ${c.name}`:d}
              </span>
              <span>${P(this.hass,o.price_total,o.currency)}</span>
            </div>
            <div class="muted">
              ${O(this.hass,o.received_on??o.ordered_on??o.created_at.slice(0,10))}
              ${h!=null?a` · ${P(this.hass,h,o.currency)} each`:d}
              ${o.smoked_count?a` · ${o.smoked_count} smoked`:d}
              ${o.given_away_count?a` · ${Si(o)}`:d}
              ${o.order_id?a` · ${Ti(this.index,o)}`:d}
              ${o.box_code?a` · box ${o.box_code}`:d}
              ${o.product_url?a` · <a href=${o.product_url} target="_blank" rel="noreferrer">link</a>`:d}
            </div>
            <div class="actions small">
              <button class="link" @click=${()=>v(this,{view:"purchase-edit",id:o.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(o.id,o.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!r.length&&!this.index.reviewsOf(t.id).length?a`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:d}
    `}renderHolding(t){let e=this.index.humidors.get(t.humidor_id),s=this.index.purchases.get(t.purchase_id),r=this._open?.holdingId===t.id?this._open.action:null;return a`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${e?.name??"?"}${t.shelf?a` · ${St(t.shelf,t.compartment)}`:d}</div>
          <div class="muted">${Oe(s)}</div>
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
      ${r==="start"?this.renderStart(t):d}
      ${r==="move"?this.renderMove(t):d}
      ${r==="give"?this.renderGive(t):d}
      ${r==="count"?this.renderCount(t):d}
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await g.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),s=this.index.averageScore(e),r=this.index.settings;return a`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${s!=null?a` <span class="muted normal">· average ${K(r,s)}</span>`:d}
        </h3>
        <button class="link" @click=${()=>v(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(l=>a`<div class="review" @click=${()=>v(this,{view:"review",id:l.id})}>
              <div class="grow">
                <div>${l.favorite?a`<span class="star">★</span> `:d}${O(this.hass,l.started_at.slice(0,10))}${l.place_id?a` · ${this.index.places.get(l.place_id)?.name??""}`:d}</div>
                ${l.summary?a`<div class="muted clip">${l.summary}</div>`:d}
              </div>
              ${l.score!=null?a`<span class="score">${K(r,l.score)}</span>`:d}
            </div>`):a`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),s=(e?.shelves??[]).flatMap(c=>[{shelf:c,compartment:""},...dt(e,c).map(h=>({shelf:c,compartment:h}))]),r=c=>c.shelf===(t.shelf??"")&&c.compartment===(t.compartment??""),l=s.find(c=>c.shelf===t.shelf&&!r(c))??s.find(c=>!r(c));if(l)return{humidorId:t.humidor_id,...l};let o=this.index.data.humidors.find(c=>!c.archived&&c.id!==t.humidor_id);return o?{humidorId:o.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let s=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...s,quantity:e==="give"?1:t.quantity},this._giveTo="",this._startPlace=this.index.defaultPlace(this.hass.user?.id)?.id??""}renderStart(t){let e=this.index.sessionsFor(this.hass.user?.id).find(s=>s.smoked_by===this.hass.user?.id);return e?a`<div class="drawer row">
        <span class="grow">You have a smoke going: ${x(this.index.cigars.get(e.cigar_id))}.</span>
        <button class="primary" @click=${()=>v(this,{view:"smoke",id:e.id})}>Open it</button>
      </div>`:a`<div class="drawer fields">
      <label class="field">
        Where
        <select @change=${s=>this._startPlace=s.target.value}>
          <option value="" ?selected=${!this._startPlace}>Not set</option>
          ${this.index.data.places.map(s=>a`<option value=${s.id} ?selected=${s.id===this._startPlace}>${s.name}</option>`)}
        </select>
      </label>
      <p class="muted wide">The timer starts now and one stick comes out of stock. Cancel puts it back.</p>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(async()=>{let s=await g.smokeStart(this.hass,{holding_id:t.id,place_id:this._startPlace||null});v(this,{view:"smoke",id:s.id})})}
        >
          Start
        </button>
      </div>
    </div>`}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return a`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${s=>this._moveTo={...this._moveTo,humidorId:s.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(s=>!s.archived).map(s=>a`<option value=${s.id} ?selected=${s.id===this._moveTo.humidorId}>${s.name}</option>`)}
        </select>
      </label>
      ${Tt(e,this._moveTo,s=>this._moveTo={...this._moveTo,...s})}
      ${this.quantityField(t.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>g.move(this.hass,t.id,this._moveTo.humidorId,this._moveTo.shelf||null,this._moveTo.shelf&&this._moveTo.compartment||null,this._moveTo.quantity))}
        >
          Move ${this._moveTo.quantity}
        </button>
      </div>
    </div>`}renderGive(t){return a`<div class="drawer fields">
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
          @click=${()=>this.run(()=>g.takeOut(this.hass,t.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
        >
          Give away ${this._moveTo.quantity}
        </button>
      </div>
    </div>`}renderCount(t){return a`<div class="drawer fields">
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
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>g.adjust(this.hass,t.id,this._moveTo.quantity))}>
          Set to ${this._moveTo.quantity}
        </button>
      </div>
    </div>`}quantityField(t){return a`<label class="field">
      How many (of ${t})
      <input
        type="number"
        inputmode="numeric"
        min="1"
        max=${t}
        .value=${String(this._moveTo.quantity)}
        @input=${e=>this._moveTo={...this._moveTo,quantity:parseInt(e.target.value,10)||1}}
      />
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>g.remove(this.hass,"purchase",t))}static{this.styles=[k,y`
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
    `]}};function Si(n){let i=[...new Set((n.given_away??[]).map(t=>t.to).filter(Boolean))];return`${n.given_away_count} given away${i.length?` (to ${i.join(", ")})`:""}`}function Ti(n,i){let t=n.data.purchases.filter(s=>s.order_id===i.order_id&&s.id!==i.id).length,e=i.order_number?`order ${i.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}w("vitola-cigar-view",Qt);var Ei=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],Ci=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],Ue=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,notes:"",archived:!1}),te=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((r,l)=>{let o=r.trim();if(!o)return;t.push(o);let c=(this._comps[l]??[]).map(h=>h.trim()).filter(Boolean);c.length&&(e[o]=c)});let s={...this._v,shelves:t,compartments:e};if(!s.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await g.update(this.hass,"humidor",this.humidorId,s):await g.create(this.hass,"humidor",s),T(this)}catch(r){this._error=$(r)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await g.remove(this.hass,"humidor",this.humidorId),T(this)}catch(t){this._error=$(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:s,updated_at:r,...l}=t;this._v={...Ue(),...l,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(o=>[...t.compartments?.[o]??[]])}else this._v=Ue()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,s)=>e.name.localeCompare(s.name))}entitySelect(t,e,s){let r=this._v[t],l=this.sensors(s);return r&&!l.some(o=>o.id===r)&&l.unshift({id:r,name:r}),a`<label class="field wide">
      ${e}
      <select @change=${o=>this.set(t,o.target.value||null)}>
        <option value="" ?selected=${!r}>None</option>
        ${l.map(o=>a`<option value=${o.id} ?selected=${o.id===r}>${o.name}</option>`)}
      </select>
    </label>`}number(t,e,s=""){let r=this._v[t];return a`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${s}
        .value=${r==null?"":String(r)}
        @input=${l=>{let o=l.target.value;this.set(t,o===""?t==="capacity"?null:0:Number(o))}}
      />
    </label>`}render(){let t=this._v,e=!!this.humidorId;return a`
      <div class="card">
        <div class="fields">
          <label class="field">
            Name *
            <input .value=${t.name} placeholder="Cabinet" @input=${s=>this.set("name",s.target.value)} />
          </label>
          <label class="field">
            Type
            <select @change=${s=>this.set("type",s.target.value)}>
              ${Ei.map(s=>a`<option value=${s} ?selected=${s===t.type}>${f(s)}</option>`)}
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
        ${t.shelves.map((s,r)=>a`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${s}
                placeholder="Shelf name"
                @input=${l=>{let o=[...t.shelves];o[r]=l.target.value,this.set("shelves",o)}}
              />
              <button class="link" ?disabled=${r===0} aria-label="Move up" @click=${()=>this.moveShelf(r,-1)}>↑</button>
              <button class="link danger" aria-label="Remove shelf" @click=${()=>this.removeShelf(r)}>✕</button>
            </div>
            ${(this._comps[r]??[]).map((l,o)=>a`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${l}
                  placeholder="Compartment name"
                  @input=${c=>this.setComp(r,o,c.target.value)}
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
              ${Ci.map(s=>a`<option value=${s} ?selected=${s===t.humidification}>${f(s).replace("Boveda ","Boveda ")}</option>`)}
            </select>
          </label>
          ${t.humidification!=="none"&&t.humidification!=="active"?a`<label class="field">
                Last changed
                <input
                  type="date"
                  .value=${t.humidification_changed_on??""}
                  @input=${s=>this.set("humidification_changed_on",s.target.value||null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${()=>this.set("humidification_changed_on",nt())}>Changed today</button>
              </div>`:d}
        </div>
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${s=>this.set("notes",s.target.value)}></textarea>
        </label>
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${e?a`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>Delete</button>`:d}
        <span class="grow"></span>
        <button @click=${()=>T(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${e?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,e){let s=[...this._v.shelves];[s[t+e],s[t]]=[s[t],s[t+e]];let r=[...this._comps];[r[t+e],r[t]]=[r[t]??[],r[t+e]??[]],this._comps=r,this.set("shelves",s)}removeShelf(t){this._comps=this._comps.filter((e,s)=>s!==t),this.set("shelves",this._v.shelves.filter((e,s)=>s!==t))}setComps(t,e){let s=[...this._comps];for(;s.length<=t;)s.push([]);s[t]=e,this._comps=s}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,s){this.setComps(t,(this._comps[t]??[]).map((r,l)=>l===e?s:r))}moveComp(t,e){let s=[...this._comps[t]??[]];[s[e-1],s[e]]=[s[e],s[e-1]],this.setComps(t,s)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((s,r)=>r!==e))}static{this.styles=[k,y`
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
    `]}};w("vitola-humidor-form",te);var je=n=>[...n.values()].sort((i,t)=>i.name.localeCompare(t.name));function We(n,i){let t=new Map;for(let e of[...i.shelves,""]){let s=new Map([["",new Map]]);for(let r of dt(i,e))s.set(r,new Map);t.set(e,s)}for(let e of n.holdingsIn(i.id)){let s=n.cigarOf(e);if(!s)continue;let r=t.get(e.shelf??"")??t.get(""),l=r.get(e.compartment??"")??r.get(""),o=l.get(s.id)??{cigarId:s.id,name:x(s),count:0};o.count+=e.quantity,l.set(s.id,o)}return[...t.entries()].filter(([e,s])=>e!==""||s.get("").size).map(([e,s])=>({name:e,loose:je(s.get("")),compartments:[...s.entries()].filter(([r])=>r!=="").map(([r,l])=>({name:r,lines:je(l)}))}))}var Ve=(n,i)=>n.holdingsIn(i.id).reduce((t,e)=>t+e.quantity,0);function Ke(n,i){if(!i.humidity_entity)return null;let t=parseFloat(n[i.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<i.target_humidity_min||t>i.target_humidity_max)}}function Ge(n,i){if(!i.temperature_entity)return null;let t=n[i.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var ee=class extends b{static{this.properties={hass:{attribute:!1},index:{attribute:!1}}}render(){let i=this.index.data.humidors.filter(e=>!e.archived);if(!i.length)return a`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let t=this.index.data.holdings.reduce((e,s)=>e+s.quantity,0);return a`
      <div class="row summary">
        <span class="muted grow">${t} sticks in ${i.length} ${i.length===1?"humidor":"humidors"}</span>
        <button class="link" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${i.map(e=>this.renderHumidor(e))}
    `}renderHumidor(i){let t=Ve(this.index,i);return a`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${i.name}</h2>
          ${f(i.type).toLowerCase()!==i.name.toLowerCase()?a`<span class="muted">${f(i.type)}</span>`:d}
        </div>
        <button class="link" @click=${()=>v(this,{view:"humidor-form",id:i.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(i)} ${this.renderTemperature(i)}
        <div class="stat">
          <span class="value">${t}${i.capacity?a`<small> / ${i.capacity}</small>`:d}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${We(this.index,i).map(e=>a`
          ${i.shelves.length?a`<h3>${e.name||"No shelf"}</h3>`:d}
          ${e.loose.length||!e.compartments.length?this.renderLines(e.loose):d}
          ${e.compartments.map(s=>a`<div class="compartment">
              <h4>${s.name}</h4>
              ${this.renderLines(s.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>v(this,{view:"purchase",humidorId:i.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(i){if(!i.length)return a`<div class="muted empty-shelf">Empty</div>`;let t=s=>yt(this.index.cigars.get(s.cigarId)),e=i.some(t);return i.map(s=>a`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>v(this,{view:"cigar",id:s.cigarId})}
          @keydown=${r=>r.key==="Enter"&&v(this,{view:"cigar",id:s.cigarId})}
        >
          ${e?t(s)?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(s)}></vitola-photo>`:a`<span class="thumb"></span>`:d}
          <span class="grow">${s.name}</span><span class="count">${s.count}</span>
        </div>`)}renderHumidity(i){let t=Ke(this.hass.states,i);if(!t)return d;let{value:e,out:s}=t;return a`<div class="stat">
      <span class="value ${s?"bad":""}">${isNaN(e)?"\u2014":`${Math.round(e)}%`}</span>
      <span class="muted">humidity · ${i.target_humidity_min}–${i.target_humidity_max}%</span>
    </div>`}renderTemperature(i){let t=Ge(this.hass.states,i);if(!t)return d;let{value:e,unit:s}=t;return a`<div class="stat">
      <span class="value">${isNaN(e)?"\u2014":`${Math.round(e*10)/10}${s}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[k,y`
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
    `]}};w("vitola-humidors-view",ee);function Ye(n,i){return new Intl.DateTimeFormat("en-CA",{timeZone:n.config.time_zone}).format(new Date(i))}var ie=class extends b{constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&g.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,s=[...e.files??[]];if(e.value="",!!s.length){this._error="",this._step="upload",this._total=s.reduce((r,l)=>r+l.size,0),this._sent=0;try{this._session&&await g.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await g.importStart(this.hass)).session;let r=0;for(let l of s)await g.importFile(this.hass,this._session,l,o=>this._sent=r+o),r+=l.size;this.start(await g.importPreview(this.hass,this._session))}catch(r){this._error=$(r),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${x(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let s=Ye(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(l=>l.started_at&&Ye(this.hass,l.started_at)===s)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,s=!1){return s?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(o=>this.ticked(o.key,this.stockReason(o),o.quantity<1)),s=t.smokes.filter(o=>this.ticked(o.key,this.smokeReason(o))),r=new Set([...e.map(o=>o.cigar),...s.map(o=>o.cigar)]),l=new Set(e.map(o=>o.box??""));return{stock:e,smokes:s,cigarKeys:r,boxKeys:l}}cigarFills(t,e){let s=this.index.cigars.get(e);if(!s)return[];let r=[];return!s.shape&&t.shape&&t.shape!=="other"&&r.push(`shape ${f(t.shape)}`),!s.vitola_name&&t.vitola_name&&r.push(`vitola name ${t.vitola_name}`),s.length_mm==null&&t.length_mm&&r.push(`length ${wt(this.hass,t.length_mm)}`),s.ring_gauge==null&&t.ring_gauge&&r.push(`ring ${t.ring_gauge}`),!s.strength&&t.strength&&r.push(`strength ${f(t.strength)}`),!s.photo_ids.length&&!s.band_photo_id&&t.has_photo&&r.push("a photo"),r}async commit(){let{stock:t,smokes:e,cigarKeys:s,boxKeys:r}=this.chosen,l={currency:this._currency||null,boxes:Object.fromEntries([...r].map(o=>[o,{humidor_id:this._boxes[o]?.humidorId??null,shelf:this._boxes[o]?.shelf??null}])),cigars:Object.fromEntries([...s].map(o=>{let c=this._cigars[o];return[o,c.cigarId?{cigar_id:c.cigarId}:{brand:c.brand.trim(),line:c.line.trim(),vitola_name:c.vitolaName.trim(),shape:c.shape}]})),stock:t.map(o=>o.key),smokes:e.map(o=>o.key)};this._error="",this._step="saving";try{this._result=await g.importCommit(this.hass,this._session,l),this._step="done"}catch(o){this._error=$(o),this._step="preview"}}async undo(){if(this._result){this._error="";try{await g.importUndo(this.hass,this._result.id),v(this,{view:"settings"},!0)}catch(t){this._error=$(t)}}}render(){let t=this._error?a`<div class="error-box">${this._error}</div>`:d;switch(this._step){case"pick":return a`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return a`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return a`${t}${this.renderPreview()}`;case"done":return a`${t}${this.renderDone()}`}}renderPick(){return a`<div class="card">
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
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:s,cigarKeys:r,boxKeys:l}=this.chosen,o=[...r].filter(u=>!this._cigars[u].cigarId).length,c=e.reduce((u,I)=>u+I.quantity,0),h=[...r].some(u=>!this._cigars[u].cigarId&&!this._cigars[u].brand.trim()),p=this._step==="saving",m=this.index.data.humidors.filter(u=>!u.archived),_=[...this.index.cigars.values()].sort((u,I)=>x(u).localeCompare(x(I)));return a`
      ${l.size?a`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(u=>l.has(u.key)).map(u=>{let I=this._boxes[u.key],L=I.humidorId?this.index.humidors.get(I.humidorId):void 0;return a`<div class="item">
                  <div class="row"><strong class="grow">${u.name}</strong><span class="muted">${u.size?`${u.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${S=>this.setBox(u.key,{humidorId:S.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!I.humidorId}>New humidor “${u.name}”</option>
                        ${m.map(S=>a`<option value=${S.id} ?selected=${S.id===I.humidorId}>${S.name}</option>`)}
                      </select>
                    </label>
                    ${L?.shelves.length?a`<label class="field">
                          Shelf
                          <select @change=${S=>this.setBox(u.key,{...I,shelf:S.target.value||null})}>
                            <option value="" ?selected=${!I.shelf}>No shelf</option>
                            ${L.shelves.map(S=>a`<option value=${S} ?selected=${S===I.shelf}>${S}</option>`)}
                          </select>
                        </label>`:d}
                  </div>
                  ${L&&L.capacity==null&&u.size?a`<p class="muted fill">Fills in: capacity ${u.size}</p>`:d}
                </div>`})}
          </div>`:d}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(u=>r.has(u.key)).map(u=>{let I=this._cigars[u.key],L=I.cigarId?this.cigarFills(u,I.cigarId):[];return a`<div class="item">
              <div class="row"><strong class="grow">${u.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${S=>this.setCigar(u.key,{cigarId:S.target.value||null})}>
                    <option value="" ?selected=${!I.cigarId}>New cigar</option>
                    ${_.map(S=>a`<option value=${S.id} ?selected=${S.id===I.cigarId}>${x(S)}</option>`)}
                  </select>
                </label>
                ${I.cigarId?d:a`
                      ${this.text(u.key,"brand","Brand")} ${this.text(u.key,"line","Line")}
                      ${this.text(u.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${S=>this.setCigar(u.key,{shape:S.target.value||null})}>
                          <option value="" ?selected=${!I.shape}>—</option>
                          ${Jt.map(S=>a`<option value=${S} ?selected=${S===I.shape}>${f(S)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${I.cigarId?a`<p class="muted fill">${L.length?`Fills in: ${L.join(", ")}`:"Nothing on it changes."}</p>`:u.length_mm||u.ring_gauge?a`<p class="muted fill">${[u.length_mm?wt(this.hass,u.length_mm):"",u.ring_gauge?`ring ${u.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:d}
            </div>`})}
        ${r.size?d:a`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${u=>this._currency=u.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(u=>{let I=this.stockReason(u),L=t.boxes.find(S=>S.key===u.box);return this.tickRow(u.key,I,u.quantity<1,a`
            <span class="grow">${u.name}</span>
            <span class="muted">${u.quantity} · ${L?.name??"\u2014"}${u.added_on?` \xB7 ${O(this.hass,u.added_on)}`:""}${u.price?` \xB7 ${P(this.hass,u.price,this._currency||null)}`:""}${u.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(u=>this.tickRow(u.key,this.smokeReason(u),!1,a`
            <span class="grow">${u.name}</span>
            <span class="muted">${u.smoked_on?O(this.hass,u.smoked_on):""}${u.score!=null?` \xB7 ${u.score}`:""}${u.photos?" \xB7 photo":""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          Adds ${o} new cigar${o===1?"":"s"}, ${e.length} purchase${e.length===1?"":"s"}
          (${c} stick${c===1?"":"s"}) and ${s.length} review${s.length===1?"":"s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${()=>v(this,{view:"settings"},!0)}>Cancel</button>
          <button class="primary" ?disabled=${p||h||!(e.length+s.length)} @click=${this.commit}>
            ${p?"Importing\u2026":"Import"}
          </button>
        </div>
        ${h?a`<p class="bad">Every new cigar needs a brand.</p>`:d}
      </div>
    `}renderDone(){let t=this._result.counts;return a`<div class="card">
      <h3>Imported</h3>
      <p>
        ${t.humidors?`${t.humidors} humidor${t.humidors===1?"":"s"}, `:""}${t.cigars} cigar${t.cigars===1?"":"s"},
        ${t.purchases} purchase${t.purchases===1?"":"s"} (${t.sticks} sticks), ${t.reviews} review${t.reviews===1?"":"s"}
        and ${t.photos} photo${t.photos===1?"":"s"}${t.fields_filled?`; ${t.fields_filled} empty field${t.fields_filled===1?"":"s"} filled`:""}.
      </p>
      ${t.photos_skipped?a`<p class="muted">${t.photos_skipped} photo${t.photos_skipped===1?"":"s"} could not be read and ${t.photos_skipped===1?"was":"were"} left out.</p>`:d}
      <div class="actions">
        <button class="danger" @click=${this.undo}>Undo import</button>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,s,r){let l=this.ticked(t,e,s);return a`<label class="tick ${s?"off":""}">
      <input type="checkbox" .checked=${l} ?disabled=${s} @change=${o=>this._ticks={...this._ticks,[t]:o.target.checked}} />
      <span class="grow">
        <span class="row wrap">${r}</span>
        ${e?a`<span class="reason">${e}</span>`:d}
      </span>
    </label>`}text(t,e,s){return a`<label class="field">
      ${s}
      <input .value=${this._cigars[t][e]} @input=${r=>this.setCigar(t,{[e]:r.target.value})} />
    </label>`}setCigar(t,e){this._cigars={...this._cigars,[t]:{...this._cigars[t],...e}}}setBox(t,e){this._boxes={...this._boxes,[t]:e}}static{this.styles=[k,y`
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
    `]}};w("vitola-import-view",ie);var se=class extends b{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),s=this.index.reviewsOf().filter(r=>{if(this._favorites&&!r.favorite||this._place&&r.place_id!==this._place||e!=null&&(kt(this.index.settings,r.score)??-1)<e)return!1;if(t){let l=this.index.cigars.get(r.cigar_id);if(![x(l),l?.wrapper,r.summary,r.pairing_drink,...r.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&s.sort((r,l)=>(l.score??-1)-(r.score??-1)),s}render(){if(!this.index.data.reviews.length)return a`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>v(this,{view:"review-form"})}>Log a smoke</button>
      </div>`;let e=this.filtered(),s=this.index.averageScore(e),r=Number(this.index.settings.score_scale),l=r===100?[95,90,85,80]:r===10?[9,8,7]:[4.5,4,3];return a`
      <div class="filters">
        <input type="search" placeholder="Search cigars, notes, drinks" .value=${this._q} @input=${o=>this._q=o.target.value} />
        <div class="filter-grid">
          <select @change=${o=>this._place=o.target.value}>
            <option value="">All places</option>
            ${this.index.data.places.map(o=>a`<option value=${o.id} ?selected=${o.id===this._place}>${o.name}</option>`)}
          </select>
          <select @change=${o=>this._min=o.target.value}>
            <option value="">Any score</option>
            ${l.map(o=>a`<option value=${o} ?selected=${String(o)===this._min}>${o}+</option>`)}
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
        ${e.length} ${e.length===1?"smoke":"smokes"}${s!=null?a` · average ${r===100?Math.round(s*r/100):M(s*r/100,1)}`:d}
      </div>
      ${e.map(o=>this.renderRow(o))}
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,r=t.photo_ids[0]??yt(e);return a`<div class="card review" @click=${()=>v(this,{view:"review",id:t.id})}>
      ${r?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${l=>l.stopPropagation()}></vitola-photo>`:d}
      <div class="grow">
        <div class="name">${t.favorite?a`<span class="star">★</span> `:d}${x(e)}</div>
        <div class="muted">${[O(this.hass,t.started_at.slice(0,10)),s?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?a`<div class="muted clip">${t.summary}</div>`:d}
      </div>
      ${t.score!=null?a`<span class="score">${K(this.index.settings,t.score)}</span>`:d}
    </div>`}static{this.styles=[k,y`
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
    `]}};w("vitola-journal-view",se);function X(n,i,t,e,s){let r=Object.values(n.states).filter(l=>e(l.entity_id,l.attributes)).map(l=>({id:l.entity_id,name:l.attributes.friendly_name||l.entity_id})).sort((l,o)=>l.name.localeCompare(o.name));return t&&!r.some(l=>l.id===t)&&r.unshift({id:t,name:t}),a`<label class="field wide">
    ${i}
    <select @change=${l=>s(l.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${r.map(l=>a`<option value=${l.id} ?selected=${l.id===t}>${l.name}</option>`)}
    </select>
  </label>`}var Et=(...n)=>(i,t)=>i.startsWith("sensor.")&&n.includes(t.device_class);function C(n,i,t,e={}){let s=e.label??(l=>f(String(l))),r=e.clearable??!0;return a`<div class="segmented" role="group">
    ${n.map(l=>a`<button
        type="button"
        aria-pressed=${l===i?"true":"false"}
        @click=${()=>t(l===i&&r?null:l)}
      >
        ${s(l)}
      </button>`)}
  </div>`}var Li=["indoor","outdoor","covered_outdoor"],Ze=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),re=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await g.update(this.hass,"place",this.placeId,this._v):await g.create(this.hass,"place",this._v),T(this)}catch(t){this._error=$(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await g.remove(this.hass,"place",this.placeId),T(this)}catch(t){this._error=$(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:s,updated_at:r,...l}=t;this._v={...Ze(),...l}}else this._v=Ze()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return a`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[t]==null?"":String(this._v[t])}
        @input=${s=>{let r=s.target.value;this.set(t,r===""?null:Number(r))}}
      />
    </label>`}render(){let t=this._v,e=this.placeId?this.index.data.reviews.filter(s=>s.place_id===this.placeId).length:0;return a`
      <div class="card">
        <label class="field">
          Name *
          <input .value=${t.name} placeholder="Veranda" @input=${s=>this.set("name",s.target.value)} />
        </label>
        ${C(Li,t.setting,s=>s&&this.set("setting",s),{clearable:!1})}
        <label class="check">
          <input type="checkbox" .checked=${t.is_home} @change=${s=>this.set("is_home",s.target.checked)} />
          At home
        </label>
      </div>

      ${t.is_home?a`<div class="card">
            <h3>Sensors</h3>
            <p class="muted">
              Read for the time of each smoke here. ${t.setting==="indoor"?"Indoors only these are used.":"Outdoors these take precedence over the weather entity set in Vitola's settings."}
            </p>
            <div class="fields">
              ${X(this.hass,"Temperature",t.temperature_entity,Et("temperature"),s=>this.set("temperature_entity",s))}
              ${X(this.hass,"Humidity",t.humidity_entity,Et("humidity"),s=>this.set("humidity_entity",s))}
              ${X(this.hass,"PM2.5",t.pm25_entity,Et("pm25"),s=>this.set("pm25_entity",s))}
            </div>
          </div>`:a`<div class="card">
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

      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${this.placeId?a`<button class="danger" ?disabled=${this._busy||e>0} title=${e?`${e} reviews were smoked here`:""} @click=${this.deletePlace}>Delete</button>`:d}
        <span class="grow"></span>
        <button @click=${()=>T(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?"Save":"Add place"}</button>
      </div>
    `}static{this.styles=[k,y`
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
    `]}};w("vitola-place-form",re);var Hi=["single","pack","box","sampler","gift"],Ct=["pack","box","sampler"],Ai={pack:"Packs",box:"Boxes",sampler:"Samplers"},Pi=["online","brick_and_mortar","duty_free","private"],E="__new__",G="__auto__",B="__given__",Mi=1,H=n=>parseInt(n,10)||0,ne=class extends b{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===E&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===E||t.store===G?null:t.store,s=[];for(let[r,l]of this._lines.entries()){let o=this.toLine(l,r,e);if(typeof o=="string")return void(this._error=o);s.push(o)}this._busy=!0;try{if(t.store===E){let o=await g.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});s.forEach(c=>c.purchase.store_id=o.id),this._order={...t,store:o.id}}let{purchases:r}=await g.addOrder(this.hass,s),l=new Set(r.map(o=>o.cigar_id));v(this,l.size===1?{view:"cigar",id:r[0].cigar_id}:{view:"humidors"},!0)}catch(r){this._error=$(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._order&&(this._order={store:G,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:nt(),into_humidor_on:nt()},this._lines=[this.newLine(this.cigarId??"")])}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}newLine(t=""){return{key:Mi++,product_url:"",cigar:t||(this.index.data.cigars.length?"":E),newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((s,r)=>{if(r!==t)return s;let l={...s,...e};if(("packs"in e||"pack_size"in e||"packaging"in e)&&!l.quantityTyped){let o=H(l.pack_size);Ct.includes(l.packaging)&&o&&(l.quantity=String((H(l.packs)||1)*o))}return l.quantity!==s.quantity&&l.places.length===1&&(l={...l,places:[{...l.places[0],quantity:l.quantity}]}),l})}setPlace(t,e,s){let r=this._lines[t];this.setLine(t,{places:r.places.map((l,o)=>o===e?{...l,...s}:l)})}addPlace(t,e){let s=this._lines[t],r=s.places.reduce((h,p)=>h+H(p.quantity),0),l=Math.max(0,H(s.quantity)-r),o=s.places;if(e&&!l&&o.length===1){let h=Ct.includes(s.packaging)?H(s.pack_size):0,p=h&&h<H(o[0].quantity)?h:1;H(o[0].quantity)>p&&(o=[{...o[0],quantity:String(H(o[0].quantity)-p)}],l=p)}let c=e?B:s.places.find(h=>h.humidor_id!==B)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...o,{humidor_id:c,shelf:"",compartment:"",quantity:l?String(l):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((s,r)=>r!==e)})}removeLine(t){this._lines=this._lines.filter((e,s)=>s!==t)}input(t,e,s,r="text",l={}){return a`<label class="field ${l.class??""}">
      ${s}
      <input
        type=${r}
        inputmode=${l.inputmode??(r==="number"?"decimal":"text")}
        placeholder=${l.placeholder??""}
        min=${l.min??""}
        step=${l.step??"any"}
        .value=${t}
        @input=${o=>e(o.target.value)}
      />
    </label>`}orderInput(t,e,s="text",r={}){return this.input(this._order[t],l=>this.setOrder(t,l),e,s,r)}lineInput(t,e,s,r="text",l={}){return this.input(this._lines[t][e],o=>this.setLine(t,{[e]:o}),s,r,l)}render(){let t=this._order;if(!this.index.data.humidors.filter(h=>!h.archived).length)return a`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let s=this._lines.map(h=>Be(h.product_url)).find(Boolean),r=s?this.index.data.stores.find(h=>(h.website??"").replace(/^www\./,"")===s):void 0,l=this._lines.length>1,o=this._lines.reduce((h,p)=>h+(p.packaging==="gift"?0:parseFloat(p.price_total)||0),0),c=this._lines.reduce((h,p)=>h+H(p.quantity),0);return a`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${h=>this.setOrder("store",h.target.value)}>
              <option value=${G} ?selected=${t.store===G}>
                ${s?r?`${r.name} (from link)`:`New: ${s} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(h=>a`<option value=${h.id} ?selected=${t.store===h.id}>${h.name}</option>`)}
              <option value=${E} ?selected=${t.store===E}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===E?a`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${h=>this.setOrder("new_store_kind",h.target.value)}>
                    ${Pi.map(h=>a`<option value=${h} ?selected=${t.new_store_kind===h}>${f(h)}</option>`)}
                  </select>
                </label>`:d}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((h,p)=>this.renderLine(h,p,l))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${l?a`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${c} sticks</span>
            ${o?a`<strong>${P(this.hass,o,t.currency)}</strong>`:d}
          </div>`:d}
      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>T(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${l?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let s=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((r,l)=>l===t?{...r,link:{...s,...e}}:r)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let s=await g.readLink(this.hass,e),r=this._lines[t],l={store:this._order.store===G&&!!(s.store_id||s.store_name),cigar:!!(s.cigar_id||s.cigar.brand)&&(r.cigar===""||r.cigar===E),pack:!!s.packaging&&!r.quantityTyped,price:s.price!=null&&!r.price_total,image:!1};this.setLink(t,{busy:!1,found:s,ticks:l})}catch(s){this.setLink(t,{busy:!1,error:$(s)})}}async applyLink(t){let e=this._lines[t].link,s=e?.found;if(!e||!s)return;let r=e.ticks,l=this._lines[t],o={};if(r.cigar)if(s.cigar_id)o.cigar=s.cigar_id;else{let c={...l.newCigar};for(let[h,p]of Object.entries(s.cigar)){let m=h;p!=null&&p!==""&&(c[m]==null||c[m]==="")&&(c[m]=p)}o.cigar=E,o.newCigar=c}if(r.pack&&s.packaging&&(o.packaging=s.packaging,s.packaging==="single"?o.quantity="1":s.pack_size&&(o.pack_size=String(s.pack_size),o.packs=l.packs||"1")),r.price&&s.price!=null&&(o.price_total=String(s.price)),this.setLine(t,o),r.price&&s.currency&&s.currency!==this._order.currency&&(this._lines.some((h,p)=>p!==t&&h.price_total)||this.setOrder("currency",s.currency)),r.store&&this._order.store===G&&(s.store_id?this.setOrder("store",s.store_id):s.store_name&&(this._order={...this._order,store:E,new_store_name:s.store_name,new_store_kind:"online",new_store_website:s.facts.domain??""})),r.image&&s.image_url&&(o.cigar??l.cigar)===E){this.setLink(t,{busy:!0});try{let c=await g.linkImage(this.hass,s.image_url),h=this._lines[t];this.setLine(t,{newCigar:{...h.newCigar,photo_ids:[...h.newCigar.photo_ids??[],c.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(c){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${$(c)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let s=t.link,r=s?.found,l=a`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||s?.busy} @click=${()=>this.readLink(e)}>
        ${s?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!r)return a`${l}${s?.error?a`<div class="wide error-box">${s.error}</div>`:d}`;let o=(u,I,L=!1)=>a`<label class="tick">
      <input
        type="checkbox"
        .checked=${s.ticks[u]&&!L}
        ?disabled=${L}
        @change=${S=>this.setLink(e,{ticks:{...s.ticks,[u]:S.target.checked}})}
      />
      <span>${I}</span>
    </label>`,c=r.cigar_id?this.index.cigars.get(r.cigar_id):void 0,h=r.store_id?this.index.stores.get(r.store_id)?.name:r.store_name,p=r.cigar,m=c?a`Cigar: <strong>${x(c)}</strong> (already in Vitola)`:a`New cigar: <strong>${[p.brand,p.line].filter(Boolean).join(" ")}</strong>${p.shape?`, ${f(p.shape)}`:""}${p.length_mm&&p.ring_gauge?`, ${p.length_mm} mm \xD7 ${p.ring_gauge}`:""}`,_=!r.cigar_id&&(s.ticks.cigar||t.cigar===E);return a`<div class="wide found">
      <div class="muted small">Found on ${r.facts.domain}: “${r.name||r.facts.product_name}”. Tick what to use:</div>
      ${h?o("store",a`Store: <strong>${h}</strong>${r.store_id?"":" (new)"}`,this._order.store!==G):d}
      ${p.brand||c?o("cigar",m):d}
      ${r.packaging?o("pack",a`${f(r.packaging)}${r.pack_size&&r.packaging!=="single"?` of ${r.pack_size}`:""}`):d}
      ${r.price!=null?o("price",a`Price: <strong>${P(this.hass,r.price,r.currency??this._order.currency)}</strong>`):d}
      ${r.image_url?o("image",a`Use the store's picture as a cigar photo${_?"":" (only for a new cigar)"}`,!_):d}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${s.busy} @click=${()=>this.applyLink(e)}>${s.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,s){let r=[...this.index.data.cigars].sort((m,_)=>x(m).localeCompare(x(_))),l=H(t.quantity),o=t.places.reduce((m,_)=>m+H(_.quantity),0),c=parseFloat(t.price_total),h=Ct.includes(t.packaging),p=t.places.some(m=>m.humidor_id===B);return a`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${s?`Cigar ${e+1}`:"Cigar"}</h3>
          ${s?a`<button class="link danger" @click=${()=>this.removeLine(e)}>Remove</button>`:d}
        </div>
        <div class="fields">
          ${this.lineInput(e,"product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(t,e)}
          <label class="field wide">
            Cigar *
            <select @change=${m=>this.setLine(e,{cigar:m.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${r.map(m=>a`<option value=${m.id} ?selected=${t.cigar===m.id}>${x(m)}</option>`)}
              <option value=${E} ?selected=${t.cigar===E}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===E?a`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${m=>this.setLine(e,{newCigar:m.target.values})}
            ></vitola-cigar-fields>`:d}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${m=>this.setLine(e,{packaging:m.target.value})}>
              ${Hi.map(m=>a`<option value=${m} ?selected=${t.packaging===m}>${f(m)}</option>`)}
            </select>
          </label>
          ${h?a`${this.lineInput(e,"packs",Ai[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:d}
          ${this.input(t.quantity,m=>this.setLine(e,{quantity:m,quantityTyped:m!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?a`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:d}
        </div>
        ${!isNaN(c)&&l?a`<div class="muted">${P(this.hass,c/l,this._order.currency)} per stick</div>`:d}

        <h4>Put them in</h4>
        ${t.places.map((m,_)=>this.renderPlace(e,_,m,t.places.length))}
        <div class="row">
          <span class="grow muted ${l&&o!==l?"bad":""}">
            ${l?`${o} of ${l} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${p?d:a`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}renderPlace(t,e,s,r){let l=this.index.data.humidors.filter(p=>!p.archived),o=this.index.humidors.get(s.humidor_id),c=s.humidor_id===B,h=this._lines[t].places.some((p,m)=>m!==e&&p.humidor_id===B);return a`<div class="placement">
      <label class="field">
        ${c?"Where":"Humidor"}
        <select @change=${p=>this.setPlace(t,e,{humidor_id:p.target.value,shelf:"",compartment:""})}>
          ${l.map(p=>a`<option value=${p.id} ?selected=${p.id===s.humidor_id}>${p.name}</option>`)}
          ${h?d:a`<option value=${B} ?selected=${c}>Given away</option>`}
        </select>
      </label>
      ${c?a`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${s.to}
              @input=${p=>this.setPlace(t,e,{to:p.target.value})}
            />
          </label>`:o?.shelves.length?Tt(o,s,p=>this.setPlace(t,e,p)):a`<span></span>`}
      <label class="field qty">
        Sticks
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${s.quantity}
          @input=${p=>this.setPlace(t,e,{quantity:p.target.value})}
        />
      </label>
      ${r>1?a`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:d}
    </div>`}toLine(t,e,s){let r=this._order,l=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${l}Pick a cigar or add a new one.`;if(t.cigar===E&&!t.newCigar.brand?.trim())return`${l}The new cigar needs a brand.`;let o=H(t.quantity);if(o<1)return`${l}How many sticks?`;let c=m=>m.trim()===""?null:Number(m),h=t.places.filter(m=>m.humidor_id!==B).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:H(m.quantity)})),p=t.places.find(m=>m.humidor_id===B);return{purchase:{cigar_id:t.cigar===E?"new":t.cigar,store_id:s,product_url:t.product_url.trim()||null,order_number:r.order_number,packaging:t.packaging,pack_size:Ct.includes(t.packaging)?c(t.pack_size):null,quantity:o,price_total:t.packaging==="gift"?null:c(t.price_total),currency:r.currency.trim()||null,ordered_on:r.ordered_on||null,received_on:r.received_on||null,into_humidor_on:r.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes},placements:h,...t.cigar===E?{new_cigar:t.newCigar}:{},...p?{given_away:{quantity:H(p.quantity),to:p.to.trim()}}:{}}}static{this.styles=[k,y`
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
    `]}};w("vitola-purchase-form",ne);var Ri=["single","pack","box","sampler","gift"],Je=["pack","box","sampler"],Ni=["online","brick_and_mortar","duty_free","private"],Xe="",Lt="__new__",z=n=>n==null?"":String(n),ae=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===Lt&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=r=>r.trim()===""?null:Number(r),s={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:Je.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes};this._busy=!0;try{let r=t.store||null;if(t.store===Lt){let l=await g.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});r=l.id,this._f={...t,store:l.id}}await g.update(this.hass,"purchase",this.purchaseId,{...s,store_id:r}),T(this)}catch(r){this._error=$(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??Xe,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:z(t.product_url),packaging:t.packaging,pack_size:z(t.pack_size),price_total:z(t.price_total),currency:z(t.currency),ordered_on:z(t.ordered_on),received_on:z(t.received_on),into_humidor_on:z(t.into_humidor_on),box_code:t.box_code,box_date:z(t.box_date),gifted_by:t.gifted_by,notes:t.notes})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,s="text",r={}){return a`<label class="field ${r.class??""}">
      ${e}
      <input
        type=${s}
        inputmode=${r.inputmode??(s==="number"?"decimal":"text")}
        placeholder=${r.placeholder??""}
        min=${r.min??""}
        step=${r.step??"any"}
        .value=${this._f[t]}
        @input=${l=>this.set(t,l.target.value)}
      />
    </label>`}select(t,e,s){return a`<label class="field">
      ${e}
      <select @change=${r=>this.set(t,r.target.value)}>
        ${s.map(([r,l])=>a`<option value=${r} ?selected=${this._f[t]===r}>${l}</option>`)}
      </select>
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return a`<div class="card">This purchase was deleted.</div>`;let s=this.index.cigars.get(t.cigar_id),r=Je.includes(e.packaging),l=parseFloat(e.price_total),o=[[Xe,"None"],...this.index.data.stores.map(c=>[c.id,c.name]),[Lt,"New store\u2026"]];return a`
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
          ${this.select("store","Store",o)} ${this.input("order_number","Order number")}
          ${e.store===Lt?a`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",Ni.map(c=>[c,f(c)]))}`:d}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
        </div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",Ri.map(c=>[c,f(c)]))}
          ${r?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):d}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):a`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?a`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:d}
        </div>
        ${e.packaging!=="gift"&&!isNaN(l)?a`<div class="muted">${P(this.hass,l/t.quantity,e.currency||null)} per stick</div>`:d}
        <label class="field">
          Notes
          <textarea .value=${e.notes} @input=${c=>this.set("notes",c.target.value)}></textarea>
        </label>
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>T(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}static{this.styles=[k,y`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};w("vitola-purchase-edit-form",ae);var Qe=[1,2,3,4,5],Oi=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],Bi=["Light","Light\u2013med","Medium","Med\u2013full","Full"],Ht=()=>({flavors:[],strength:null,body:null,notes:""});function At(n,i,t){let e=new Map(i.flavors.map(r=>[r.tag,r.intensity])),s=r=>{let l=((e.get(r)??0)+1)%4,o=i.flavors.filter(c=>c.tag!==r);l&&o.push({tag:r,intensity:l}),t({flavors:o})};return a`
    <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
    ${n.flavorGroups.map(([r,l])=>a`<div class="group">
        <span class="group-name">${r==="mine"?"Yours":f(r.split("_").join(" / "))}</span>
        <div class="flavors">
          ${l.map(o=>{let c=e.get(o)??0;return a`<button class="flavor level-${c}" aria-pressed=${c?"true":"false"} @click=${()=>s(o)}>
              ${o}${c?a`<span class="dots">${"\u2022".repeat(c)}</span>`:d}
            </button>`})}
        </div>
      </div>`)}
    <div class="field-label">Strength</div>
    ${C(Qe,i.strength,r=>t({strength:r}),{label:r=>Oi[r-1]})}
    <div class="field-label">Body</div>
    ${C(Qe,i.body,r=>t({body:r}),{label:r=>Bi[r-1]})}
    <label class="field spaced">
      Notes
      <textarea .value=${i.notes} @input=${r=>t({notes:r.target.value})}></textarea>
    </label>
  `}var Pt=y`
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
`;var zi=["indoor","outdoor","covered_outdoor"],Di=["straight","v_cut","punch","none"],qi=["torch","soft_flame","cedar","matches"],Fi=["even","some_correction","canoe","tunnel"],Ui=["flaky","medium","firm"],ji=["yes","maybe","no"],Wi=[1,2,3,4,5],Vi=["Tight","Firm","Right","Easy","Loose"],Ki=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],A="new",ti=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:Ht(),second:Ht(),final:Ht()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),oe=class extends b{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._startError="";this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.startNow=async()=>{if(this._startError="",!this.cigarId&&this._source!==A)return void(this._startError="Pick what you're smoking.");if(this._source===A&&!this._newCigar.brand?.trim())return void(this._startError="The new cigar needs a brand.");this._busy=!0;try{let t=this.holdingId,e=await g.smokeStart(this.hass,{...t?{holding_id:t}:this._source===A?{new_cigar:this._newCigar}:{cigar_id:this.cigarId},place_id:this._v.place_id,setting:this._v.setting});v(this,{view:"smoke",id:e.id},!0)}catch(t){this._startError=$(t)}finally{this._busy=!1}};this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==A)return void(this._error="Pick what you're smoking.");if(this._source===A&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:s,humidor_id:r,...l}=this._v,o={...l,started_at:ot(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:ze(this.index.settings,this._score)};this._busy=!0;try{let c;if(this.editing)c=await g.update(this.hass,"review",this.route.id,o);else{let h=this.holdingId;!h&&this._source!==A&&Object.assign(o,{cigar_id:this.cigarId,purchase_id:s,humidor_id:r}),c=await g.logReview(this.hass,o,{holding_id:h,new_cigar:this._source===A?this._newCigar:void 0,fill_conditions:!this._fetched})}v(this,{view:"review",id:c.id},!0)}catch(c){this._error=$(c)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await g.remove(this.hass,"review",this.route.id),v(this,{view:"journal"},!0)}catch(t){this._error=$(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0},_startError:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:l,updated_at:o,created_by:c,smoked_by:h,started_at:p,live:m,..._}=t;this._v=structuredClone({...ti(),..._}),this._started=at(p),this._score=kt(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.entries(t.conditions).filter(([,u])=>!u.source||u.source==="manual").map(([u])=>u)),this._fetched=!0;return}this._v=ti(),this._started=at(null);let e=this.index.reviewsOf()[0],s=e?.place_id&&this.index.places.get(e.place_id)||this.index.data.places[0];if(s&&(this._v={...this._v,place_id:s.id,setting:s.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":A);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await g.conditions(this.hass,{place_id:this._v.place_id,started_at:ot(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting,duration_min:this._v.duration_min}),e={};for(let[s,r]of Object.entries(this._v.conditions))(this._edited.has(s)||this.editing&&!(s in t))&&(e[s]=r);for(let[s,r]of Object.entries(t))this._edited.has(s)||(e[s]=r);this.set("conditions",e),this._fetched=!0}catch(t){this._error=$(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let s of Object.keys(Z))this._v.conditions[s]&&!e.includes(s)&&e.push(s);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let s={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete s[t];else{let r=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(r))return;s[t]={value:r,unit:s[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",s)}render(){let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,s=this.index.settings,r=Number(s.score_scale),l=this.editing?this.index.reviews.get(this.route.id)?.live:null;return a`
      ${this.renderStick()}
      ${l?.auto_closed&&t.duration_min==null?a`<div class="card note">This smoke was still going after ${Math.round(this.index.data.session_limit_min/60)} hours, so Vitola closed it. Fill in how many minutes it lasted.</div>`:d}

      <div class="card">
        <h3>When and where</h3>
        <div class="fields">
          <label class="field started">
            Started
            <input
              type="datetime-local"
              .value=${this._started}
              @change=${o=>{this._started=o.target.value,this.fetchConditions()}}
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
              @input=${o=>{let c=o.target.value;this.set("duration_min",c===""?null:parseInt(c,10)),this.fetchConditions(600)}}
            />
          </label>
          <label class="field wide">
            Place
            <select
              @change=${o=>{let c=o.target.value||null;if(c==="__new__")return v(this,{view:"place-form"});this._v={...this._v,place_id:c,setting:c?this.index.places.get(c).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(o=>a`<option value=${o.id} ?selected=${o.id===t.place_id}>${o.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${C(zi,t.setting,o=>{this.set("setting",o),this.fetchConditions()})}
        <div class="fields spaced">
          <label class="field wide">
            Occasion
            <input .value=${t.occasion} placeholder="After dinner" @input=${o=>this.set("occasion",o.target.value)} />
          </label>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Conditions</h3>
          ${this._fetching?a`<span class="muted">Reading…</span>`:a`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>Fill from Home Assistant</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(o=>{let c=t.conditions[o];return a`<label class="field">
              ${Z[o]}${c?.unit&&o!=="condition"?a` (${c.unit})`:d}
              <input
                type=${o==="condition"?"text":"number"}
                inputmode=${o==="condition"?"text":"decimal"}
                step="any"
                .value=${c?.value==null?"":String(c.value)}
                @change=${h=>this.editCondition(o,h.target.value)}
              />
              ${c?.source&&c.source!=="manual"?a`<span class="source">${o==="humidor_humidity_7d"?lt(o,c)+" \xB7 ":c.min!=null&&c.max!=null&&c.min!==c.max?`${c.min}\u2013${c.max} \xB7 `:""}${c.source==="open-meteo"?"Open-Meteo":this.hass.states[c.source]?.attributes.friendly_name??c.source}</span>`:d}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${V.map(o=>a`<button role="tab" aria-selected=${this._third===o?"true":"false"} @click=${()=>this._third=o}>
              ${f(o)}${t.thirds[o].flavors.length?a` <span class="chip">${t.thirds[o].flavors.length}</span>`:d}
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
            @input=${o=>this._score=Number(o.target.value)}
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
            @input=${o=>{let c=o.target.value;this._score=c===""?null:Number(c)}}
          />
          <span class="muted">/ ${r}</span>
        </div>
        <div class="field-label">Would buy again</div>
        ${C(ji,t.would_buy_again,o=>this.set("would_buy_again",o))}
        <label class="check">
          <input type="checkbox" .checked=${t.favorite} @change=${o=>this.set("favorite",o.target.checked)} />
          Favorite
        </label>
        <div class="fields">
          ${this.text("aroma","Aroma")} ${this.text("retrohale","Retrohale")} ${this.text("finish","Finish")}
          <label class="field wide">
            Summary
            <textarea .value=${t.summary} @input=${o=>this.set("summary",o.target.value)}></textarea>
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
          @photos-changed=${o=>this.set("photo_ids",o.detail)}
        ></vitola-photos>
      </div>

      <details class="card">
        <summary><h3>Pairing and prep</h3></summary>
        <div class="fields">
          <label class="field">
            Drink
            <input list="drinks" .value=${t.pairing_drink} @input=${o=>this.set("pairing_drink",o.target.value)} />
            <datalist id="drinks">${Ki.map(o=>a`<option value=${o}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${C(Di,t.cut,o=>this.set("cut",o),{label:o=>o==="v_cut"?"V-cut":f(o)})}
        <div class="field-label">Light</div>
        ${C(qi,t.light,o=>this.set("light",o))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${C(Wi,t.draw,o=>this.set("draw",o),{label:o=>Vi[o-1]})}
        <div class="field-label">Burn</div>
        ${C(Fi,t.burn,o=>this.set("burn",o))}
        <div class="field-label">Ash</div>
        ${C(Ui,t.ash_firmness,o=>this.set("ash_firmness",o))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${this.editing?a`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:d}
        <button @click=${()=>T(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this.holdingId?"Save and take from stock":"Save review"}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let s=this.index.cigars.get(this._v.cigar_id);return a`<div class="card">
        <h2>${x(s)}</h2>
        ${this.route.purchaseId?a`<span class="muted">Already taken out of stock.</span>`:d}
        ${this.route.cigarId?a`<span class="muted">Not from your humidors; stock is not changed.</span>`:d}
        ${this.route.cigarId?this.renderStartNow():d}
      </div>`}if(this.route.holdingId){let s=this.index.holdings.get(this.route.holdingId);return s?a`<div class="card">
        <h2>${x(this.index.cigarOf(s))}</h2>
        <span class="muted">${this.holdingText(s.id,!1)} · one stick comes out of stock when you save.</span>
        ${this.renderStartNow()}
      </div>`:a`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((s,r)=>x(this.index.cigarOf(s)).localeCompare(x(this.index.cigarOf(r)))),e=[...this.index.data.cigars].sort((s,r)=>x(s).localeCompare(x(r)));return a`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${s=>{this._source=s.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${t.length?a`<optgroup label="From my humidors">
                ${t.map(s=>a`<option value=${"h:"+s.id} ?selected=${this._source==="h:"+s.id}>${this.holdingText(s.id,!0)}</option>`)}
              </optgroup>`:d}
          <optgroup label="Not from my humidors">
            ${e.map(s=>a`<option value=${"c:"+s.id} ?selected=${this._source==="c:"+s.id}>${x(s)}</option>`)}
            <option value=${A} ?selected=${this._source===A}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?a`<span class="muted">One stick comes out of stock when you save.</span>`:d}
      ${this._source.startsWith("c:")?a`<span class="muted">Stock is not changed.</span>`:d}
      ${this._source===A?a`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${s=>this._newCigar=s.target.values}
          ></vitola-cigar-fields>`:d}
      ${this.cigarId||this._source===A?this.renderStartNow():d}
    </div>`}renderStartNow(){return a`<div class="row start-now">
      <span class="grow muted">Lighting it now?</span>
      <button ?disabled=${this._busy} @click=${this.startNow}>Start smoke</button>
    </div>
    ${this._startError?a`<div class="error-box">${this._startError}</div>`:d}`}holdingText(t,e){let s=this.index.holdings.get(t),l=[this.index.humidors.get(s.humidor_id)?.name,St(s.shelf,s.compartment)].filter(Boolean).join(" \xB7 ");return e?`${x(this.index.cigarOf(s))} \u2014 ${l} (${s.quantity})`:l}conditionsNote(t){if(!t)return a`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let r=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(o=>o.source==="open-meteo")?a`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:r?this.index.settings.online_weather?t.latitude==null||t.longitude==null?a`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?a`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:d:a`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:a`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",s=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&s.push(a`Link sensors to ${t.name}${e?a`, or pick a weather entity in settings,`:d} to fill these in.`),this.index.data.recorder||s.push(a` The recorder is off, so only a smoke happening now can be filled.`),s.length?a`<p class="muted">${s}</p>`:d}renderThird(t){return At(this.index,this._v.thirds[t],e=>this.setThird(t,e))}text(t,e,s=""){return a`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${s} @input=${r=>this.set(t,r.target.value)} />
    </label>`}static{this.styles=[k,Pt,y`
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
    `]}};w("vitola-review-form",oe);var Gi=["Tight","Firm","Just right","Easy","Loose"],Yi=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],Zi=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],le=class extends b{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return a`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,r=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,l=this.index.settings,o=[It(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],c=[s?.name,t.setting&&s?.setting!==t.setting?f(t.setting).toLowerCase():""],h=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":f(t.cut)],["Light",f(t.light)],["From",r?r.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,_])=>_),p=[["Draw",t.draw?Gi[t.draw-1]:""],["Burn",f(t.burn)],["Ash",[f(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,_])=>_),m=Object.entries(t.conditions).filter(([_,u])=>Z[_]&&lt(_,u));return a`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${_=>this.go(_,t.cigar_id)}>${x(e)}</a></h2>
            <div class="muted">${o.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${c.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?a`<span class="score big">${K(l,t.score)}</span>`:d}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?a`<span class="chip">Buy again: ${t.would_buy_again}</span>`:d}
          ${t.tags.map(_=>a`<span class="chip">${_}</span>`)}
        </div>
        ${t.summary?a`<p class="summary">${t.summary}</p>`:d}
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      ${t.live?.auto_closed&&t.duration_min==null?a`<div class="card">This smoke was left running, so Vitola closed it. <a href="#" @click=${_=>{_.preventDefault(),v(this,{view:"review-form",id:t.id})}}>Add how long it lasted</a>.</div>`:d}

      ${t.photo_ids.length?a`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:d}

      ${V.some(_=>this.hasThird(t,_))?a`<div class="card">
            ${V.filter(_=>this.hasThird(t,_)).map(_=>{let u=t.thirds[_],I=[u.strength?`strength ${Yi[u.strength-1].toLowerCase()}`:"",u.body?`body ${Zi[u.body-1].toLowerCase()}`:""],L=_==="second"?t.live?.second_at:_==="final"?t.live?.final_at:null;return a`<div class="third">
                <h3>${f(_)} third${L?a` <span class="since">· from ${new Date(L).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"})}</span>`:d}</h3>
                <div class="flavors">
                  ${[...u.flavors].sort((S,ei)=>ei.intensity-S.intensity).map(S=>a`<span class="flavor level-${S.intensity}">${S.tag}</span>`)}
                </div>
                ${I.some(Boolean)?a`<div class="muted">${I.filter(Boolean).join(" \xB7 ")}</div>`:d}
                ${u.notes?a`<p class="notes">${u.notes}</p>`:d}
              </div>`})}
          </div>`:d}

      ${h.length||p.length?a`<div class="card">
            ${h.length?a`<dl>${h.map(([_,u])=>a`<dt>${_}</dt><dd>${u}</dd>`)}</dl>`:d}
            ${p.length?a`<h3>Construction</h3>
                  <dl>${p.map(([_,u])=>a`<dt>${_}</dt><dd>${u}</dd>`)}</dl>`:d}
          </div>`:d}

      ${m.length?a`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${m.map(([_,u])=>a`<dt>${Z[_]}</dt>
                  <dd>${lt(_,u)}${u.source==="manual"?a` <span class="muted">(typed)</span>`:d}</dd>`)}
            </dl>
          </div>`:d}

      <div class="actions">
        <button class="primary" @click=${()=>v(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,e){let s=t.thirds[e];return!!(s.flavors.length||s.strength||s.body||s.notes)}go(t,e){t.preventDefault(),v(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await g.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=$(e)}}static{this.styles=[k,y`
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
    `]}};w("vitola-review-view",le);var Ji=["100","10","5"],Xi={100:"100 points",10:"10 points",5:"5 stars"},de=class extends b{constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),s=this.index.settings.custom_flavors,r=Object.values(this.index.data.flavor_wheel).flat();if(!e||s.includes(e)||r.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...s,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await g.settings(this.hass,t)}catch(e){this._error=$(e)}}async download(t){this._error="";try{await g.download(this.hass,t)}catch(e){this._error=$(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await g.importUndo(this.hass,t)}catch(e){this._error=$(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,s)=>s.created_at.localeCompare(e.created_at));return a`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>v(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let s=e.counts;return a`<div class="line static">
          <span class="grow">
            ${It(this.hass,e.created_at)}
            <span class="muted">· ${s.cigars} cigars, ${s.sticks} sticks, ${s.reviews} reviews</span>
          </span>
          ${e.undone_at?a`<span class="muted">Undone</span>`:a`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return a`
      ${this._error?a`<div class="error-box">${this._error}</div>`:d}

      <div class="card">
        <h3>Score</h3>
        ${C(Ji,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>Xi[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${X(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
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
          <h3 class="grow">Places</h3>
          <button class="link" @click=${()=>v(this,{view:"place-form"})}>Add place</button>
        </div>
        ${this.index.data.places.map(e=>{let s=[e.temperature_entity,e.humidity_entity,e.pm25_entity].filter(Boolean).length;return a`<div class="line" @click=${()=>v(this,{view:"place-form",id:e.id})}>
            <span class="grow">${e.name}</span>
            <span class="muted">${f(e.setting)}${e.is_home?s?` \xB7 ${s} sensor${s>1?"s":""}`:" \xB7 home":" \xB7 away"}</span>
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
          ${t.custom_flavors.map(e=>a`<span class="chip">${e}
              <button class="link x" aria-label=${`Remove ${e}`} @click=${()=>this.save({custom_flavors:t.custom_flavors.filter(s=>s!==e)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder="e.g. barnyard" @input=${e=>this._flavor=e.target.value} />
          <button type="submit">Add</button>
        </form>
      </div>
    `}static{this.styles=[k,y`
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
    `]}};w("vitola-settings-view",de);var Qi=["indoor","outdoor","covered_outdoor"],ts=800,ce=n=>String(n).padStart(2,"0");function es(n){let i=Math.max(0,Math.floor(n/1e3));return`${Math.floor(i/3600)}:${ce(Math.floor(i/60)%60)}:${ce(i%60)}`}function is(n){let i=Math.max(0,Math.floor(n/6e4));return i<60?`${i} min`:`${Math.floor(i/60)} h ${ce(i%60)} min`}function he(n){return n.thirds_at.final?"final":n.thirds_at.second?"second":"first"}var ue=class extends b{constructor(){super(...arguments);this._tab="first";this._thirds=null;this._editing=!1;this._busy=!1;this._error="";this._dirty=!1;this._syncedAt="";this.finish=()=>this.run(async()=>{await this.saveThirds();let t=await g.smokeFinish(this.hass,this.sessionId);v(this,{view:"review-form",id:t.id},!0)});this.cancel=()=>{let e=this.session?.from_stock?" The stick goes back in the humidor.":"";confirm(`Cancel this smoke? Nothing is saved to the journal.${e}`)&&this.run(async()=>{window.clearTimeout(this._saveTimer),this._dirty=!1,await g.smokeCancel(this.hass,this.sessionId),v(this,{view:"humidors"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessionId:{attribute:!1},_tab:{state:!0},_thirds:{state:!0},_editing:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),1e3);let t=this.session;t&&(this._tab=he(t))}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick),this._dirty&&this.saveThirds()}get session(){return this.index.data.sessions.find(t=>t.id===this.sessionId)}willUpdate(){let t=this.session;t&&!this._dirty&&t.updated_at!==this._syncedAt&&(this._thirds=structuredClone(t.thirds),this._syncedAt=t.updated_at)}async run(t){this._busy=!0,this._error="";try{await t()}catch(e){this._error=$(e)}finally{this._busy=!1}}changeThird(t,e){this._thirds&&(this._thirds={...this._thirds,[t]:{...this._thirds[t],...e}},this._dirty=!0,window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>this.saveThirds(),ts))}async saveThirds(){if(window.clearTimeout(this._saveTimer),!this._dirty||!this._thirds)return;let t=this._thirds;this._dirty=!1;try{let e=await g.smokeUpdate(this.hass,this.sessionId,{thirds:t});this._syncedAt=e.updated_at}catch(e){this._dirty=!0,this._error=$(e)}}mark(t){let e=t==="second"?"first":"second";this.run(async()=>{await this.saveThirds(),await g.smokeMark(this.hass,this.sessionId,t),this._tab=e})}saveSession(t){this.run(()=>g.smokeUpdate(this.hass,this.sessionId,t))}render(){let t=this.session;if(!t)return a`<div class="card">
        <h2>This smoke is over</h2>
        <p class="muted">It was finished or cancelled, maybe on another device.</p>
        <button class="primary" @click=${()=>v(this,{view:"journal"},!0)}>Go to the journal</button>
      </div>`;let e=new Date(t.started_at).getTime(),s=Date.now(),r=t.place_id?this.index.places.get(t.place_id):void 0,l=he(t),o=h=>h?new Date(h).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"}):"",c=Math.round(this.index.data.session_limit_min/60);return a`
      <div class="card live">
        <div class="clock" role="timer" aria-label="Time since it was lit">${es(s-e)}</div>
        <div class="now">${f(l)} third${l!=="first"?a` · since ${o(t.thirds_at[l])}`:d}</div>
        <div class="muted">
          Lit ${o(t.started_at)}${r?a` · ${r.name}`:d}${t.setting&&t.setting!==r?.setting?a` · ${f(t.setting).toLowerCase()}`:d}
          <button class="link" @click=${()=>this._editing=!this._editing}>${this._editing?"Done":"Change"}</button>
        </div>
        ${this._editing?this.renderEdit(t):d}
        <div class="marks">
          ${["second","final"].map(h=>t.thirds_at[h]?a`<button class="mark done" disabled>✓ ${f(h)} · ${o(t.thirds_at[h])}</button>`:a`<button class="mark" ?disabled=${this._busy} @click=${()=>this.mark(h)}>${f(h)} third</button>`)}
        </div>
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:d}

      <div class="actions finish">
        <button class="primary big" ?disabled=${this._busy} @click=${this.finish}>Finish</button>
      </div>

      ${this._thirds?a`<div class="card">
            <h3>Notes as you go</h3>
            <div class="tabs" role="tablist">
              ${V.map(h=>a`<button role="tab" aria-selected=${this._tab===h?"true":"false"} @click=${()=>this._tab=h}>
                  ${f(h)}${this._thirds[h].flavors.length?a` <span class="chip">${this._thirds[h].flavors.length}</span>`:d}
                </button>`)}
            </div>
            ${At(this.index,this._thirds[this._tab],h=>this.changeThird(this._tab,h))}
          </div>`:d}

      <div class="card">
        <h3>Photos</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${t.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${h=>this.saveSession({photo_ids:h.detail})}
        ></vitola-photos>
      </div>

      <p class="muted small">
        Finish saves it to the journal straight away and opens the review for the rest. Left running, it is closed after
        ${c} hours.
      </p>
      <div class="actions">
        <button class="danger" ?disabled=${this._busy} @click=${this.cancel}>Cancel smoke</button>
      </div>
    `}renderEdit(t){return a`<div class="edit">
      <div class="fields">
        <label class="field">
          Lit at
          <input
            type="datetime-local"
            .value=${at(t.started_at)}
            @change=${e=>{let s=e.target.value;s&&this.saveSession({started_at:ot(s)})}}
          />
        </label>
        <label class="field">
          Place
          <select @change=${e=>this.saveSession({place_id:e.target.value||null})}>
            <option value="" ?selected=${!t.place_id}>Not set</option>
            ${this.index.data.places.map(e=>a`<option value=${e.id} ?selected=${e.id===t.place_id}>${e.name}</option>`)}
          </select>
        </label>
      </div>
      ${C(Qi,t.setting,e=>this.saveSession({setting:e}))}
    </div>`}static{this.styles=[k,Pt,y`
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
    `]}};w("vitola-smoke-view",ue);var pe=class extends b{constructor(){super(...arguments);this.sessions=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessions:{attribute:!1}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),15e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}render(){return this.sessions.map(t=>a`<button class="bar" @click=${()=>v(this,{view:"smoke",id:t.id})}>
        <span class="dot" aria-hidden="true"></span>
        <span class="grow name">${x(this.index.cigars.get(t.cigar_id))}</span>
        <span class="time">${f(he(t))} third · ${is(Date.now()-new Date(t.started_at).getTime())}</span>
      </button>`)}static{this.styles=[k,y`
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
    `]}};w("vitola-smoke-bar",pe);var me=class extends b{constructor(){super(...arguments);this.narrow=!1;this._error="";this._awaited=new Map}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=g.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=$(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new $t(await g.data(this.hass)),this._error=""}catch(t){this._error=$(t)}}get current(){return qe(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return x(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"journal":return"Vitola";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?x(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke";case"smoke":{let e=this._index?.data.sessions.find(s=>s.id===t.id);return e?x(this._index?.cigars.get(e.cigar_id)):"Smoke"}}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal";return a`
      <header>
        ${e?a`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:a`<button class="icon" aria-label="Back" @click=${()=>T(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?a`<button class="icon" aria-label="Settings" @click=${()=>v(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:d}
      </header>
      ${e?a`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>v(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>v(this,{view:"journal"},!0)}>Journal</button>
          </nav>`:d}
      <main>
        ${this._error?a`<div class="error-box">${this._error}</div>`:d}
        ${this.renderSmokeBar(t)}
        ${this._index?this.renderView(t,this._index):this._error?d:a`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderSmokeBar(t){let e=this._index;if(!e)return d;let s=e.sessionsFor(this.hass.user?.id).filter(r=>t.view!=="smoke"||r.id!==t.id);return s.length?a`<vitola-smoke-bar .hass=${this.hass} .index=${e} .sessions=${s}></vitola-smoke-bar>`:d}renderFab(t){let e=this._index;if(!e)return d;let s=a`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?a`<button class="fab primary" @click=${()=>v(this,{view:"purchase"})}>${s} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?a`<button class="fab primary" @click=${()=>v(this,{view:"review-form"})}>${s} Log a smoke</button>`:d}arriving(t,e){if(e)return this._awaited.delete(t),!1;let s=this._awaited.get(t)??Date.now();return this._awaited.has(t)||(this._awaited.set(t,s),window.setTimeout(()=>this.requestUpdate(),3e3)),Date.now()-s<3e3}renderView(t,e){let s=a`<p class="muted">Loading…</p>`;if(t.view==="smoke"&&this.arriving(`s:${t.id}`,e.data.sessions.some(r=>r.id===t.id)))return s;if(t.view==="review-form"&&t.id){let r=e.reviews.has(t.id);if(this.arriving(`r:${t.id}`,r))return s;if(!r)return a`<div class="card">This review was deleted.</div>`}switch(t.view){case"humidors":return a`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return a`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return a`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
        ></vitola-purchase-form>`;case"purchase-edit":return a`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return a`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return a`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"journal":return a`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"import":return a`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return a`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return a`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"review":return a`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"smoke":return jt(t.id,a`<vitola-smoke-view .hass=${this.hass} .index=${e} .sessionId=${t.id}></vitola-smoke-view>`);case"review-form":return jt(this.route?.path??"",a`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[k,y`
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
    `]}};w("vitola-panel",me);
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
