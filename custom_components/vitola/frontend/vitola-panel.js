function w(a,s){customElements.get(a)||customElements.define(a,s)}var kt=globalThis,St=kt.ShadowRoot&&(kt.ShadyCSS===void 0||kt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Vt=Symbol(),Ae=new WeakMap,ut=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==Vt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(St&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Ae.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Ae.set(t,s))}return s}toString(){return this.cssText}},Me=a=>new ut(typeof a=="string"?a:a+"",void 0,Vt),y=(a,...s)=>{let t=a.length===1?a[0]:s.reduce((e,i,r)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[r+1],a[0]);return new ut(t,a,Vt)},Pe=(a,s)=>{if(St)a.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=kt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,a.appendChild(e)}},Gt=St?a=>a:a=>a instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return Me(t)})(a):a;var{is:Pi,defineProperty:Ri,getOwnPropertyDescriptor:Ni,getOwnPropertyNames:Oi,getOwnPropertySymbols:Di,getPrototypeOf:Bi}=Object,It=globalThis,Re=It.trustedTypes,zi=Re?Re.emptyScript:"",ji=It.reactiveElementPolyfillSupport,pt=(a,s)=>a,Kt={toAttribute(a,s){switch(s){case Boolean:a=a?zi:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,s){let t=a;switch(s){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Oe=(a,s)=>!Pi(a,s),Ne={attribute:!0,type:String,converter:Kt,reflect:!1,useDefault:!1,hasChanged:Oe};Symbol.metadata??=Symbol("metadata"),It.litPropertyMetadata??=new WeakMap;var V=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=Ne){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&Ri(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:r}=Ni(this.prototype,s)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let l=i?.call(this);r?.call(this,n),this.requestUpdate(s,l,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Ne}static _$Ei(){if(this.hasOwnProperty(pt("elementProperties")))return;let s=Bi(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(pt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(pt("properties"))){let t=this.properties,e=[...Oi(t),...Di(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(Gt(i))}else s!==void 0&&t.push(Gt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Pe(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:Kt).toAttribute(t,e.type);this._$Em=s,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let r=e.getPropertyOptions(i),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Kt;this._$Em=i;let l=n.fromAttribute(t,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(s,t,e,i=!1,r){if(s!==void 0){let n=this.constructor;if(i===!1&&(r=this[s]),e??=n.getPropertyOptions(s),!((e.hasChanged??Oe)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(n._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:r},n){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,n??t??this[s]),r!==!0||n!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,r]of e){let{wrapped:n}=r,l=this[i];n!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};V.elementStyles=[],V.shadowRootOptions={mode:"open"},V[pt("elementProperties")]=new Map,V[pt("finalized")]=new Map,ji?.({ReactiveElement:V}),(It.reactiveElementVersions??=[]).push("2.1.2");var Zt=globalThis,De=a=>a,Tt=Zt.trustedTypes,Be=Tt?Tt.createPolicy("lit-html",{createHTML:a=>a}):void 0,Jt="$lit$",G=`lit$${Math.random().toFixed(9).slice(2)}$`,Qt="?"+G,Fi=`<${Qt}>`,et=document,gt=()=>et.createComment(""),vt=a=>a===null||typeof a!="object"&&typeof a!="function",Xt=Array.isArray,We=a=>Xt(a)||typeof a?.[Symbol.iterator]=="function",Yt=`[ 	
\f\r]`,mt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ze=/-->/g,je=/>/g,X=RegExp(`>|${Yt}(?:([^\\s"'>=/]+)(${Yt}*=${Yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Fe=/'/g,qe=/"/g,Ve=/^(?:script|style|textarea|title)$/i,te=a=>(s,...t)=>({_$litType$:a,strings:s,values:t}),o=te(1),L=te(2),Fs=te(3),it=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Ue=new WeakMap,tt=et.createTreeWalker(et,129);function Ge(a,s){if(!Xt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Be!==void 0?Be.createHTML(s):s}var Ke=(a,s)=>{let t=a.length-1,e=[],i,r=s===2?"<svg>":s===3?"<math>":"",n=mt;for(let l=0;l<t;l++){let c=a[l],h,u,m=-1,g=0;for(;g<c.length&&(n.lastIndex=g,u=n.exec(c),u!==null);)g=n.lastIndex,n===mt?u[1]==="!--"?n=ze:u[1]!==void 0?n=je:u[2]!==void 0?(Ve.test(u[2])&&(i=RegExp("</"+u[2],"g")),n=X):u[3]!==void 0&&(n=X):n===X?u[0]===">"?(n=i??mt,m=-1):u[1]===void 0?m=-2:(m=n.lastIndex-u[2].length,h=u[1],n=u[3]===void 0?X:u[3]==='"'?qe:Fe):n===qe||n===Fe?n=X:n===ze||n===je?n=mt:(n=X,i=void 0);let p=n===X&&a[l+1].startsWith("/>")?" ":"";r+=n===mt?c+Fi:m>=0?(e.push(h),c.slice(0,m)+Jt+c.slice(m)+G+p):c+G+(m===-2?l:p)}return[Ge(a,r+(a[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},ft=class a{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let r=0,n=0,l=s.length-1,c=this.parts,[h,u]=Ke(s,t);if(this.el=a.createElement(h,e),tt.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=tt.nextNode())!==null&&c.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(Jt)){let g=u[n++],p=i.getAttribute(m).split(G),v=/([.?@])?(.*)/.exec(g);c.push({type:1,index:r,name:v[2],strings:p,ctor:v[1]==="."?Ct:v[1]==="?"?Lt:v[1]==="@"?Ht:rt}),i.removeAttribute(m)}else m.startsWith(G)&&(c.push({type:6,index:r}),i.removeAttribute(m));if(Ve.test(i.tagName)){let m=i.textContent.split(G),g=m.length-1;if(g>0){i.textContent=Tt?Tt.emptyScript:"";for(let p=0;p<g;p++)i.append(m[p],gt()),tt.nextNode(),c.push({type:2,index:++r});i.append(m[g],gt())}}}else if(i.nodeType===8)if(i.data===Qt)c.push({type:2,index:r});else{let m=-1;for(;(m=i.data.indexOf(G,m+1))!==-1;)c.push({type:7,index:r}),m+=G.length-1}r++}}static createElement(s,t){let e=et.createElement("template");return e.innerHTML=s,e}};function st(a,s,t=a,e){if(s===it)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,r=vt(s)?void 0:s._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(a),i._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=st(a,i._$AS(a,s.values),i,e)),s}var Et=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??et).importNode(t,!0);tt.currentNode=i;let r=tt.nextNode(),n=0,l=0,c=e[0];for(;c!==void 0;){if(n===c.index){let h;c.type===2?h=new ot(r,r.nextSibling,this,s):c.type===1?h=new c.ctor(r,c.name,c.strings,this,s):c.type===6&&(h=new At(r,this,s)),this._$AV.push(h),c=e[++l]}n!==c?.index&&(r=tt.nextNode(),n++)}return tt.currentNode=et,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},ot=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=st(this,s,t),vt(s)?s===d||s==null||s===""?(this._$AH!==d&&this._$AR(),this._$AH=d):s!==this._$AH&&s!==it&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):We(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==d&&vt(this._$AH)?this._$AA.nextSibling.data=s:this.T(et.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=ft.createElement(Ge(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new Et(i,this),n=r.u(this.options);r.p(t),this.T(n),this._$AH=r}}_$AC(s){let t=Ue.get(s.strings);return t===void 0&&Ue.set(s.strings,t=new ft(s)),t}k(s){Xt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let r of s)i===t.length?t.push(e=new a(this.O(gt()),this.O(gt()),this,this.options)):e=t[i],e._$AI(r),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=De(s).nextSibling;De(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},rt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=d}_$AI(s,t=this,e,i){let r=this.strings,n=!1;if(r===void 0)s=st(this,s,t,0),n=!vt(s)||s!==this._$AH&&s!==it,n&&(this._$AH=s);else{let l=s,c,h;for(s=r[0],c=0;c<r.length-1;c++)h=st(this,l[e+c],t,c),h===it&&(h=this._$AH[c]),n||=!vt(h)||h!==this._$AH[c],h===d?s=d:s!==d&&(s+=(h??"")+r[c+1]),this._$AH[c]=h}n&&!i&&this.j(s)}j(s){s===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Ct=class extends rt{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===d?void 0:s}},Lt=class extends rt{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==d)}},Ht=class extends rt{constructor(s,t,e,i,r){super(s,t,e,i,r),this.type=5}_$AI(s,t=this){if((s=st(this,s,t,0)??d)===it)return;let e=this._$AH,i=s===d&&e!==d||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,r=s!==d&&(e===d||i);i&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},At=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){st(this,s)}},Ye={M:Jt,P:G,A:Qt,C:1,L:Ke,R:Et,D:We,V:st,I:ot,H:rt,N:Lt,U:Ht,B:Ct,F:At},qi=Zt.litHtmlPolyfillSupport;qi?.(ft,ot),(Zt.litHtmlVersions??=[]).push("3.3.3");var Ze=(a,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let r=t?.renderBefore??null;e._$litPart$=i=new ot(s.insertBefore(gt(),r),r,void 0,t??{})}return i._$AI(a),i};var ee=globalThis,b=class extends V{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Ze(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return it}};b._$litElement$=!0,b.finalized=!0,ee.litElementHydrateSupport?.({LitElement:b});var Ui=ee.litElementPolyfillSupport;Ui?.({LitElement:b});(ee.litElementVersions??=[]).push("4.2.2");var Je=a=>(...s)=>({_$litDirective$:a,values:s}),Mt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var{I:sr}=Ye;var Wi={},Qe=(a,s=Wi)=>a._$AH=s;var Xe=Je(class extends Mt{constructor(){super(...arguments),this.key=d}render(a,s){return this.key=a,s}update(a,[s,t]){return s!==this.key&&(Qe(a),this.key=s),t}});function Rt(a){return a?.band_photo_id??a?.photo_ids?.[0]}var _t=["first","second","final"],ie=8*1024*1024,f={data:a=>a.callWS({type:"vitola/data"}),subscribe:(a,s)=>a.connection.subscribeMessage(s,{type:"vitola/subscribe"}),create:(a,s,t)=>a.callWS({type:"vitola/create",record_type:s,values:t}),update:(a,s,t,e)=>a.callWS({type:"vitola/update",record_type:s,record_id:t,values:e}),remove:(a,s,t)=>a.callWS({type:"vitola/delete",record_type:s,record_id:t}),addPurchase:(a,s,t,e)=>a.callWS({type:"vitola/add_purchase",purchase:s,placements:t,...e?{new_cigar:e}:{}}),addOrder:(a,s)=>a.callWS({type:"vitola/add_order",lines:s}),move:(a,s,t,e,i,r)=>a.callWS({type:"vitola/move",holding_id:s,humidor_id:t,shelf:e,compartment:i,quantity:r}),takeOut:(a,s,t,e,i)=>a.callWS({type:"vitola/remove",holding_id:s,quantity:t,reason:e,...i?{to:i}:{}}),adjust:(a,s,t)=>a.callWS({type:"vitola/adjust",holding_id:s,quantity:t}),logReview:(a,s,t={})=>a.callWS({type:"vitola/log_review",review:s,...t}),conditions:(a,s)=>a.callWS({type:"vitola/conditions",...s}),settings:(a,s)=>a.callWS({type:"vitola/settings",values:s}),stats:(a,s)=>a.callWS({type:"vitola/stats",period:s}),readLink:(a,s)=>a.callWS({type:"vitola/read_link",url:s}),linkImage:(a,s)=>a.callWS({type:"vitola/link_image",url:s}),importStart:a=>a.callWS({type:"vitola/import/start"}),importPreview:(a,s)=>a.callWS({type:"vitola/import/preview",session:s}),importCommit:(a,s,t)=>a.callWS({type:"vitola/import/commit",session:s,...t}),importCancel:(a,s)=>a.callWS({type:"vitola/import/cancel",session:s}),importUndo:(a,s)=>a.callWS({type:"vitola/import/undo",import_id:s}),async importFile(a,s,t,e){for(let i=0;i<t.size||i===0;i+=ie){let r=t.slice(i,i+ie),n=`/api/vitola/import/${s}?name=${encodeURIComponent(t.name)}&offset=${i}`,l=await a.fetchWithAuth(n,{method:"POST",body:r});if(!l.ok){let c=await l.json().catch(()=>({}));throw new Error(c.message||l.statusText)}if(e(Math.min(i+ie,t.size)),t.size===0)break}},async download(a,s){let{path:t}=await a.callWS({type:"auth/sign_path",path:`/api/vitola/export/${s}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(a,s,t,e="photo.jpg"){let i=new FormData;i.append("file",s,e),i.append("kind",t);let r=await a.fetchWithAuth("/api/vitola/photos",{method:"POST",body:i});if(!r.ok){let n=await r.json().catch(()=>({}));throw new Error(n.message||(r.status===413?"The photo is too large":r.statusText))}return r.json()}},Pt=class{constructor(s){this.data=s;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;s.humidors.forEach(t=>this.humidors.set(t.id,t)),s.stores.forEach(t=>this.stores.set(t.id,t)),s.cigars.forEach(t=>this.cigars.set(t.id,t)),s.purchases.forEach(t=>this.purchases.set(t.id,t)),s.places.forEach(t=>this.places.set(t.id,t)),s.reviews.forEach(t=>this.reviews.set(t.id,t)),s.photos.forEach(t=>this.photos.set(t.id,t)),s.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(s){return this.data.reviews.filter(t=>!s||t.cigar_id===s).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(s){let t=s.filter(e=>e.score!=null);return t.length?t.reduce((e,i)=>e+(i.score??0),0)/t.length:null}get flavorGroups(){let s=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...s,["mine",t]]:s}cigarOf(s){let t=this.purchases.get(s.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(s){return this.data.holdings.filter(t=>t.humidor_id===s)}holdingsOf(s){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===s)}stock(s){return this.holdingsOf(s).reduce((t,e)=>t+e.quantity,0)}};var S=a=>a?[a.brand,a.line,a.vitola_name].filter(Boolean).join(" "):"Unknown cigar",se=a=>a.config.unit_system.length==="mi";function Ot(a,s){return s==null?"":se(a)?`${B(s/25.4,2)}\u2033`:`${B(s,0)} mm`}function ti(a,s){return[Ot(a,s.length_mm),s.ring_gauge?`${s.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var B=(a,s)=>{let t=10**s;return Math.round(a*t)/t},$=a=>a?a.replace(/_/g," ").replace(/^\w/,s=>s.toUpperCase()):"";function Vi(a){return a.into_humidor_on||a.received_on||a.created_at.slice(0,10)}function ei(a){let s=new Date(Vi(a)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-s.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function q(a,s,t){if(s==null)return"";try{return new Intl.NumberFormat(a.locale?.language||a.language,{style:"currency",currency:t||a.config.currency||"USD"}).format(s)}catch{return`${s} ${t??""}`.trim()}}function W(a,s){return s?new Date(s+"T00:00:00").toLocaleDateString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric"}):""}var bt=()=>{let a=new Date,s=t=>String(t).padStart(2,"0");return`${a.getFullYear()}-${s(a.getMonth()+1)}-${s(a.getDate())}`},ii=a=>{try{return new URL(a).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function k(a){return a&&typeof a=="object"&&"message"in a?String(a.message):String(a)}function nt(a,s){if(s==null)return"";let t=Number(a.score_scale),e=B(s*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var Dt=(a,s)=>s==null?null:B(s*Number(a.score_scale)/100,1),si=(a,s)=>s==null?null:s*100/Number(a.score_scale),Nt=a=>String(a).padStart(2,"0");function re(a){let s=a?new Date(a):new Date;return`${s.getFullYear()}-${Nt(s.getMonth()+1)}-${Nt(s.getDate())}T${Nt(s.getHours())}:${Nt(s.getMinutes())}`}var ne=a=>new Date(a).toISOString();function Bt(a,s){return s?new Date(s).toLocaleString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var lt={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function $t(a,s){if(s.value==null||s.value==="")return"";if(a==="condition")return $(String(s.value).replace(/-/g,"_"));let t=s.unit?s.unit==="%"||s.unit.startsWith("\xB0")?s.unit:` ${s.unit}`:"",e=`${s.value}${t}`;return s.min!=null&&s.max!=null&&s.min!==s.max&&(e+=` (${s.min}\u2013${s.max})`),e}var I=y`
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
`;var Gi=24*3600,Ki=12*3600*1e3,ae=new Map;function ri(a,s,t){let e=`/api/vitola/photos/${s}${t==="thumb"?"/thumb":""}`,i=ae.get(e);if(i&&Date.now()-i.at<Ki)return i.url;let r=a.callWS({type:"auth/sign_path",path:e,expires:Gi}).then(n=>n.path);return r.catch(()=>ae.delete(e)),ae.set(e,{at:Date.now(),url:r}),r}var Yi=/image\/avif/i,Zi=15*1024*1024;async function Ji(a){if(!Yi.test(a.type)&&a.size<=Zi)return a;try{return await Qi(a)}catch{return a}}async function Qi(a){let s=await createImageBitmap(a),t=Math.min(1,3e3/Math.max(s.width,s.height)),e=document.createElement("canvas");return e.width=Math.round(s.width*t),e.height=Math.round(s.height*t),e.getContext("2d").drawImage(s,0,0,e.width,e.height),new Promise((i,r)=>e.toBlob(n=>n?i(n):r(new Error("Could not read the photo")),"image/jpeg",.9))}var oe=class extends b{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",ri(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await ri(this.hass,this.photoId,"full")}render(){return o`
      ${this._src?o`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:o`<div class="blank"></div>`}
      ${this._full?o`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:d}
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
  `}};w("vitola-photo",oe);var le=class extends b{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,i=[...e.files??[]];this.max&&(i=i.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let r of i){this._busy++;try{let n=await f.upload(this.hass,await Ji(r),this.kind,r.name);this.emit([...this.photoIds,n.id])}catch(n){this._error=k(n)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?d:o`
      <div class="grid">
        ${this.photoIds.map(t=>o`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?o`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(e=>e!==t))}>✕</button>`:d}
          </div>`)}
        ${this._busy?o`<div class="cell busy muted">Uploading…</div>`:d}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?o`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:d}
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
    `}static{this.styles=[I,y`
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
    `]}};w("vitola-photos",le);var de=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],Xi=["triple_cap","pigtail","flag","sweet_tip"],ts=["mild","mild_medium","medium","medium_full","full"],ce=class extends b{constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,e){this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}text(t,e,i="",r=!1){return o`<label class="field ${r?"wide":""}">
      ${e}
      <input
        .value=${this.values[t]??""}
        placeholder=${i}
        @input=${n=>this.set(t,n.target.value)}
      />
    </label>`}select(t,e,i,r="\u2014"){let n=this.values[t]??"";return o`<label class="field">
      ${e}
      <select @change=${l=>this.set(t,l.target.value||null)}>
        <option value="" ?selected=${!n}>${r}</option>
        ${i.map(l=>o`<option value=${l} ?selected=${l===n}>${$(l)}</option>`)}
      </select>
    </label>`}render(){let t=se(this.hass),e=this.values.length_mm,i=e==null?"":String(t?B(e/25.4,3):B(e,1));return o`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",de)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${i}
          @input=${r=>{let n=r.target.value,l=parseFloat(n);this.set("length_mm",n===""||isNaN(l)?null:B(t?l*25.4:l,1))}}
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
      ${this.select("cap","Cap",Xi,"Plain")}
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
      ${this.select("strength","Strength",ts)}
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
    </div>`}static{this.styles=[I,y`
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
    `]}};w("vitola-cigar-fields",ce);var es="/vitola";function is(a){switch(a.view){case"humidors":return"";case"cigar":return`/cigar/${a.id}`;case"purchase":return a.cigarId?`/purchase/cigar/${a.cigarId}`:a.humidorId?`/purchase/humidor/${a.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${a.id}/edit`;case"humidor-form":return a.id?`/humidor/${a.id}`:"/humidor/new";case"climate":return`/humidor/${a.id}/climate`;case"cigar-form":return`/cigar/${a.id}/edit`;case"journal":return"/journal";case"stats":return"/stats";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return a.id?`/place/${a.id}`:"/place/new";case"review":return`/review/${a.id}`;case"review-form":return a.id?`/review/${a.id}/edit`:a.holdingId?`/review/new/holding/${a.holdingId}`:a.purchaseId?`/review/new/purchase/${a.purchaseId}${a.humidorId?`/${a.humidorId}`:""}`:a.cigarId?`/review/new/cigar/${a.cigarId}`:"/review/new"}}function ni(a){let s=a.split("/").filter(Boolean);return s[0]==="cigar"&&s[1]?s[2]==="edit"?{view:"cigar-form",id:s[1]}:{view:"cigar",id:s[1]}:s[0]==="purchase"?s[1]==="cigar"&&s[2]?{view:"purchase",cigarId:s[2]}:s[1]==="humidor"&&s[2]?{view:"purchase",humidorId:s[2]}:s[1]&&s[2]==="edit"?{view:"purchase-edit",id:s[1]}:{view:"purchase"}:s[0]==="journal"?{view:"journal"}:s[0]==="stats"?{view:"stats"}:s[0]==="settings"?s[1]==="import"?{view:"import"}:{view:"settings"}:s[0]==="place"&&s[1]?s[1]==="new"?{view:"place-form"}:{view:"place-form",id:s[1]}:s[0]==="review"&&s[1]==="new"?s[2]==="holding"&&s[3]?{view:"review-form",holdingId:s[3]}:s[2]==="purchase"&&s[3]?{view:"review-form",purchaseId:s[3],humidorId:s[4]}:s[2]==="cigar"&&s[3]?{view:"review-form",cigarId:s[3]}:{view:"review-form"}:s[0]==="review"&&s[1]?s[2]==="edit"?{view:"review-form",id:s[1]}:{view:"review",id:s[1]}:s[0]==="humidor"&&s[1]&&s[2]==="climate"?{view:"climate",id:s[1]}:s[0]==="humidor"&&s[1]?s[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:s[1]}:{view:"humidors"}}function _(a,s,t=!1){let e=es+is(s);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function H(a){history.state?.vitola?history.back():_(a,{view:"humidors"},!0)}var he=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await f.update(this.hass,"cigar",this.cigarId,e),H(this)}catch(t){this._error=k(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:i,updated_at:r,...n}=t;this._values={...n}}}render(){return this._values?o`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>H(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:o`<div class="card">This cigar was deleted.</div>`}static{this.styles=[I]}};w("vitola-cigar-form",he);var ai=["24h","7d","30d","1y"],ct={history:(a,s,t,e=!0)=>a.callWS({type:"vitola/climate/history",humidor_id:s,period:t,series:e}),purchases:(a,s)=>a.callWS({type:"vitola/climate/purchases",cigar_id:s})},oi={"24h":"24 h","7d":"7 days","30d":"30 days","1y":"1 year"},ss={"24h":"the last 24 hours","7d":"the last 7 days","30d":"the last 30 days","1y":"the last year"};function O(a,s,t=1){if(a==null||isNaN(a))return"\u2014";let e=10**t,i=Math.round(a*e)/e;return s?s==="%"||s.startsWith("\xB0")?`${i}${s}`:`${i} ${s}`:String(i)}var li=a=>a.locale?.language||a.language;function yt(a,s){return new Date(s).toLocaleDateString(li(a),{month:"short",day:"numeric"})}function rs(a,s){return new Date(s).toLocaleTimeString(li(a),{hour:"numeric",minute:"2-digit"})}function ue(a,s,t=2){return a?new Date(a).getTime()-new Date(s).getTime()>t*36e5:!1}function ci(a,s,t,e){let i=t.figures;if(!i)return"";let r=t.unit,n=ue(i.data_from,s.start),l=n?`the time since ${yt(a,i.data_from)}, when its history starts`:ss[s.period],c=[];if(e==="humidity"&&i.in_range!=null){let{min:h,max:u}=s.target;c.push(`In range ${Math.round(i.in_range)}% of ${l} (target ${h}\u2013${u}%).`),c.push(`Average ${O(i.average,r)}, lowest ${O(i.min,r)}, highest ${O(i.max,r)}.`)}else c.push(`${n?`Since ${yt(a,i.data_from)}, when its history starts`:`Over ${l}`}: average ${O(i.average,r)}, lowest ${O(i.min,r)}, highest ${O(i.max,r)}.`);if(i.swing&&i.swing.value>0){let h=s.period==="24h"?`at ${rs(a,i.swing.at)}`:`on ${yt(a,i.swing.at)}`;c.push(`Largest swing within a day: ${O(i.swing.value,r)}, ${h}.`)}return c.join(" ")}function di(a){let s=a.humidity?.figures;if(!s)return"";let t=a.humidity.unit,e=`${O(s.min,t,0)}\u2013${O(s.max,t,0)}`;return s.in_range!=null?`7 days: ${Math.round(s.in_range)}% in range \xB7 ${e}`:`7 days: ${e}`}function hi(a,s){switch(a.status){case"no_statistics":return s==="24h"||s==="7d"?`No history for ${a.entity_id} in this period.`:`${a.entity_id} keeps no long-term statistics (it has no state class), so only recent history can be shown: pick 24 hours or 7 days.`;case"no_data":return`No history for ${a.entity_id} in this period yet.`;default:return""}}var ui="",dt=(a,s)=>`${a}${ui}${s}`;function ns(a){let[s="",t=""]=a.split(ui);return{shelf:s,compartment:t}}var xt=(a,s)=>s&&a?.compartments?.[s]||[],zt=(a,s)=>[a,a?s:null].filter(Boolean).join(" \xB7 ");function jt(a,s,t){if(!a?.shelves.length)return d;let e=dt(s.shelf,s.shelf?s.compartment:"");return o`<label class="field">
    Shelf
    <select @change=${i=>t(ns(i.target.value))}>
      <option value=${dt("","")} ?selected=${!s.shelf}>No shelf</option>
      ${a.shelves.map(i=>o`<option value=${dt(i,"")} ?selected=${e===dt(i,"")}>${i}</option>
          ${xt(a,i).map(r=>o`<option value=${dt(i,r)} ?selected=${e===dt(i,r)}>${i} › ${r}</option>`)}`)}
    </select>
  </label>`}var pe=class extends b{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this._rested=[];this._restedKey="";this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await f.remove(this.hass,"cigar",this.cigarId),H(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0},_rested:{state:!0}}}willUpdate(t){if(!t.has("index")&&!t.has("cigarId"))return;let e=this.index.data.purchases.filter(l=>l.cigar_id===this.cigarId),i=new Set(e.map(l=>l.id)),r=JSON.stringify([this.cigarId,e.map(l=>[l.id,l.into_humidor_on,l.received_on]),this.index.data.holdings.filter(l=>i.has(l.purchase_id)).map(l=>l.humidor_id),this.index.data.humidors.map(l=>[l.id,l.humidity_entity,l.temperature_entity])]);if(r===this._restedKey)return;this._restedKey=r;let n=this.cigarId;ct.purchases(this.hass,n).then(l=>{n===this.cigarId&&(this._rested=l.purchases)}).catch(()=>this._rested=[])}renderRested(t){return this._rested.filter(e=>e.purchase_id===t).map(e=>{let i=[e.humidity,e.temperature].filter(l=>l&&l.status==="ok"&&l.average!=null);if(!i.length)return d;let r=this.index.humidors.get(e.humidor_id),n=i.map(l=>l.data_from).sort().pop();return o`<div class="muted rested">
          Rested in ${r?.name??"a humidor"} at ${i.map(l=>O(l.average,l.unit)).join(" and ")} on
          average${ue(n,e.since,24)?` since ${yt(this.hass,n)}, when its history starts`:""}
        </div>`})}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=k(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return o`<div class="card">This cigar was deleted.</div>`;let e=this.index.holdingsOf(t.id),i=e.reduce((l,c)=>l+c.quantity,0),r=this.index.data.purchases.filter(l=>l.cigar_id===t.id).sort((l,c)=>(c.received_on??c.created_at).localeCompare(l.received_on??l.created_at)),n=[["Shape",[$(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",$(t.cap)],["Size",ti(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",$(t.strength)]].filter(([,l])=>l);return o`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?o`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:d}
          <div class="grow">
            <h2>${S(t)}</h2>
            <span class="muted">${i} in stock${t.low_stock_threshold!=null&&i<=t.low_stock_threshold?o` · <span class="bad">low</span>`:d}</span>
          </div>
          <button class="link" @click=${()=>_(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${n.length?o`<dl>${n.map(([l,c])=>o`<dt>${l}</dt><dd>${c}</dd>`)}</dl>`:d}
        ${t.notes?o`<p class="notes">${t.notes}</p>`:d}
        ${t.photo_ids.length?o`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:d}
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      ${this._smoked?o`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${()=>_(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              Review it
            </button>
          </div>`:d}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${()=>_(this,{view:"purchase",cigarId:t.id})}>Add more</button>
        </div>
        ${e.length?e.map(l=>this.renderHolding(l)):o`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${r.map(l=>{let c=l.store_id?this.index.stores.get(l.store_id):void 0,h=l.price_total!=null?l.price_total/l.quantity:null;return o`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${l.quantity} × ${$(l.packaging)}${c?o` · ${c.name}`:d}
              </span>
              <span>${q(this.hass,l.price_total,l.currency)}</span>
            </div>
            <div class="muted">
              ${W(this.hass,l.received_on??l.ordered_on??l.created_at.slice(0,10))}
              ${h!=null?o` · ${q(this.hass,h,l.currency)} each`:d}
              ${l.smoked_count?o` · ${l.smoked_count} smoked`:d}
              ${l.given_away_count?o` · ${as(l)}`:d}
              ${l.order_id?o` · ${os(this.index,l)}`:d}
              ${l.box_code?o` · box ${l.box_code}`:d}
              ${l.product_url?o` · <a href=${l.product_url} target="_blank" rel="noreferrer">link</a>`:d}
            </div>
            ${this.renderRested(l.id)}
            <div class="actions small">
              <button class="link" @click=${()=>_(this,{view:"purchase-edit",id:l.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(l.id,l.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!r.length&&!this.index.reviewsOf(t.id).length?o`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:d}
    `}renderHolding(t){let e=this.index.humidors.get(t.humidor_id),i=this.index.purchases.get(t.purchase_id),r=this._open?.holdingId===t.id?this._open.action:null;return o`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${e?.name??"?"}${t.shelf?o` · ${zt(t.shelf,t.compartment)}`:d}</div>
          <div class="muted">${ei(i)}</div>
        </div>
        <span class="count">${t.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>_(this,{view:"review-form",holdingId:t.id})}>
          Smoke and review
        </button>
        <button ?disabled=${this._busy} @click=${()=>this.smoke(t)}>
          ${this._confirmSmoke===t.id?"Confirm":"Smoke one"}
        </button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"move")}>Move</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"give")}>Give away</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"count")}>Fix count</button>
      </div>
      ${r==="move"?this.renderMove(t):d}
      ${r==="give"?this.renderGive(t):d}
      ${r==="count"?this.renderCount(t):d}
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await f.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),i=this.index.averageScore(e),r=this.index.settings;return o`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${i!=null?o` <span class="muted normal">· average ${nt(r,i)}</span>`:d}
        </h3>
        <button class="link" @click=${()=>_(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(n=>o`<div class="review" @click=${()=>_(this,{view:"review",id:n.id})}>
              <div class="grow">
                <div>${n.favorite?o`<span class="star">★</span> `:d}${W(this.hass,n.started_at.slice(0,10))}${n.place_id?o` · ${this.index.places.get(n.place_id)?.name??""}`:d}</div>
                ${n.summary?o`<div class="muted clip">${n.summary}</div>`:d}
              </div>
              ${n.score!=null?o`<span class="score">${nt(r,n.score)}</span>`:d}
            </div>`):o`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),i=(e?.shelves??[]).flatMap(c=>[{shelf:c,compartment:""},...xt(e,c).map(h=>({shelf:c,compartment:h}))]),r=c=>c.shelf===(t.shelf??"")&&c.compartment===(t.compartment??""),n=i.find(c=>c.shelf===t.shelf&&!r(c))??i.find(c=>!r(c));if(n)return{humidorId:t.humidor_id,...n};let l=this.index.data.humidors.find(c=>!c.archived&&c.id!==t.humidor_id);return l?{humidorId:l.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let i=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...i,quantity:e==="give"?1:t.quantity},this._giveTo=""}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return o`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${i=>this._moveTo={...this._moveTo,humidorId:i.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(i=>!i.archived).map(i=>o`<option value=${i.id} ?selected=${i.id===this._moveTo.humidorId}>${i.name}</option>`)}
        </select>
      </label>
      ${jt(e,this._moveTo,i=>this._moveTo={...this._moveTo,...i})}
      ${this.quantityField(t.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>f.move(this.hass,t.id,this._moveTo.humidorId,this._moveTo.shelf||null,this._moveTo.shelf&&this._moveTo.compartment||null,this._moveTo.quantity))}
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
          @click=${()=>this.run(()=>f.takeOut(this.hass,t.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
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
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>f.adjust(this.hass,t.id,this._moveTo.quantity))}>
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
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>f.remove(this.hass,"purchase",t))}static{this.styles=[I,y`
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
    `]}};function as(a){let s=[...new Set((a.given_away??[]).map(t=>t.to).filter(Boolean))];return`${a.given_away_count} given away${s.length?` (to ${s.join(", ")})`:""}`}function os(a,s){let t=a.data.purchases.filter(i=>i.order_id===s.order_id&&i.id!==s.id).length,e=s.order_number?`order ${s.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}w("vitola-cigar-view",pe);var Y=180,M={left:40,right:10,top:10,bottom:24},pi={"24h":5*6e4,"7d":30*6e4,"30d":36e5,"1y":864e5};function ls(a){let s=a/4;for(let t of[.2,.5,1,2,5,10,20,50])if(t>=s)return t;return 100}var me=class extends b{constructor(){super(...arguments);this.points=[];this.period="7d";this.start="";this.end="";this.unit=null;this.band=null;this.marker=null;this.locale="en";this.color="var(--primary-color)";this.label="";this._width=0;this._picked=null}static{this.properties={points:{attribute:!1},period:{attribute:!1},start:{attribute:!1},end:{attribute:!1},unit:{attribute:!1},band:{attribute:!1},marker:{attribute:!1},locale:{attribute:!1},color:{attribute:!1},label:{attribute:!1},_width:{state:!0},_picked:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{let e=Math.floor(t[0].contentRect.width);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(t){(t.has("points")||t.has("period"))&&(this._picked=null)}render(){let t=this._width,e=new Date(this.start).getTime(),i=new Date(this.end).getTime();if(!t||!(i>e))return o`<div style="height:${Y}px"></div>`;let r=this.points,n=t-M.left-M.right,l=Y-M.top-M.bottom,c=1/0,h=-1/0;for(let[,,T,R]of r)c=Math.min(c,T),h=Math.max(h,R);if(this.band&&(c=Math.min(c,this.band.min),h=Math.max(h,this.band.max)),!isFinite(c))return d;h-c<1&&(c-=.5,h+=.5);let u=ls(h-c);c=Math.floor(c/u)*u,h=Math.ceil(h/u)*u;let m=T=>M.left+(T-e)/(i-e)*n,g=T=>M.top+(1-(T-c)/(h-c))*l,p=pi[this.period]/2,v=[],E=[];for(let T of r)E.length&&T[0]-E[E.length-1][0]>pi[this.period]*2.5&&(v.push(E),E=[]),E.push(T);E.length&&v.push(E);let x=T=>T.map((R,U)=>`${U?"L":"M"}${m(R[0]+p).toFixed(1)},${g(R[1]).toFixed(1)}`).join("")+(T.length===1?"h2":""),Wt=T=>T.map((R,U)=>`${U?"L":"M"}${m(R[0]+p).toFixed(1)},${g(R[3]).toFixed(1)}`).join("")+[...T].reverse().map(R=>`L${m(R[0]+p).toFixed(1)},${g(R[2]).toFixed(1)}`).join("")+"Z",C=[];for(let T=c;T<=h+1e-9;T+=u)C.push(Math.round(T*100)/100);let P=this.xTicks(e,i),K=this.marker?new Date(this.marker+"T00:00:00").getTime():NaN,D=this._picked!=null?r[this._picked]:null;return o`
      <div class="readout" aria-live="polite">
        ${D?o`<span>${this.when(D[0]+p)}</span>
              <b>${O(D[1],this.unit)}</b>
              ${D[2]!==D[3]?o`<span class="muted">${O(D[2],this.unit)}–${O(D[3],this.unit)}</span>`:d}`:o`<span class="muted">${this.label}</span>`}
      </div>
      <svg
        width=${t}
        height=${Y}
        viewBox="0 0 ${t} ${Y}"
        role="img"
        aria-label=${this.label}
        @pointerdown=${this.pick}
        @pointermove=${this.pick}
      >
        ${this.band?L`<rect class="band" x=${M.left} width=${n}
              y=${g(this.band.max)} height=${Math.max(g(this.band.min)-g(this.band.max),0)}></rect>`:d}
        ${C.map(T=>L`<line class="grid" x1=${M.left} x2=${t-M.right} y1=${g(T)} y2=${g(T)}></line>
            <text class="axis" x=${M.left-6} y=${g(T)+4} text-anchor="end">${O(T,this.unit,1)}</text>`)}
        ${P.map(([T,R])=>L`<line class="grid" x1=${m(T)} x2=${m(T)} y1=${M.top} y2=${Y-M.bottom}></line>
            <text class="axis" x=${m(T)} y=${Y-6} text-anchor="middle">${R}</text>`)}
        ${v.map(T=>L`<path class="envelope" style="fill:${this.color}" d=${Wt(T)}></path>
            <path class="line" style="stroke:${this.color}" d=${x(T)}></path>`)}
        ${K>=e&&K<=i?L`<line class="marker" x1=${m(K)} x2=${m(K)} y1=${M.top} y2=${Y-M.bottom}></line>
              <text class="marker-text" x=${Math.min(m(K)+4,t-M.right-4)} y=${M.top+10}
                text-anchor=${m(K)>t-90?"end":"start"}>Humidification</text>`:d}
        ${D?L`<line class="pick" x1=${m(D[0]+p)} x2=${m(D[0]+p)} y1=${M.top} y2=${Y-M.bottom}></line>
              <circle class="dot" style="fill:${this.color}" cx=${m(D[0]+p)} cy=${g(D[1])} r="4"></circle>`:d}
      </svg>
    `}pick(t){if(t.type==="pointermove"&&t.pointerType!=="mouse")return;let e=this.points;if(!e.length)return;let i=t.currentTarget.getBoundingClientRect(),r=new Date(this.start).getTime(),n=new Date(this.end).getTime(),l=r+(t.clientX-i.left-M.left)/(i.width-M.left-M.right)*(n-r),c=0;for(let h=1;h<e.length;h++)Math.abs(e[h][0]-l)<Math.abs(e[c][0]-l)&&(c=h);this._picked=c}when(t){let e=new Date(t);return this.period==="1y"?e.toLocaleDateString(this.locale,{month:"short",day:"numeric"}):e.toLocaleString(this.locale,{weekday:this.period==="30d"?void 0:"short",month:this.period==="30d"?"short":void 0,day:this.period==="30d"?"numeric":void 0,hour:"numeric",minute:"2-digit"})}xTicks(t,e){let i=[],r=new Date(t),n=h=>u=>new Date(u).toLocaleString(this.locale,h),l,c;for(this.period==="24h"?(r.setMinutes(0,0,0),r.setHours(Math.ceil(r.getHours()/6)*6),l=n({hour:"numeric"}),c=h=>h.setHours(h.getHours()+6)):this.period==="7d"?(r.setHours(24,0,0,0),l=n({weekday:"short"}),c=h=>h.setDate(h.getDate()+1)):this.period==="30d"?(r.setHours(24,0,0,0),l=n({month:"short",day:"numeric"}),c=h=>h.setDate(h.getDate()+7)):(r.setHours(0,0,0,0),r.setDate(1),r.setMonth(r.getMonth()+1),l=n({month:"short"}),c=h=>h.setMonth(h.getMonth()+(this._width<500?2:1)));r.getTime()<e;c(r))r.getTime()>t&&i.push([r.getTime(),l(r.getTime())]);return i}static{this.styles=y`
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
  `}};w("vitola-climate-graph",me);function A(a,s,t,e={}){let i=e.label??(n=>$(String(n))),r=e.clearable??!0;return o`<div class="segmented" role="group">
    ${a.map(n=>o`<button
        type="button"
        aria-pressed=${n===s?"true":"false"}
        @click=${()=>t(n===s&&r?null:n)}
      >
        ${i(n)}
      </button>`)}
  </div>`}var ge=class extends b{constructor(){super(...arguments);this._period="7d";this._climate=null;this._error="";this._loading=!1;this._loadedKey="";this._request=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_period:{state:!0},_climate:{state:!0},_error:{state:!0},_loading:{state:!0}}}willUpdate(t){let e=this.index?.humidors.get(this.humidorId),i=e?[e.id,this._period,e.humidity_entity,e.temperature_entity,e.target_humidity_min,e.target_humidity_max,e.humidification_changed_on].join("|"):"";i&&i!==this._loadedKey&&(t.has("index")||t.has("_period")||t.has("humidorId"))&&(this._loadedKey=i,this.load())}async load(){let t=++this._request;this._loading=!0,this._error="";try{let e=await ct.history(this.hass,this.humidorId,this._period);t===this._request&&(this._climate=e)}catch(e){t===this._request&&(this._error=k(e))}finally{t===this._request&&(this._loading=!1)}}render(){let t=this.index.humidors.get(this.humidorId);if(!t)return o`<div class="card">This humidor was deleted.</div>`;let e=this._climate?.period===this._period&&this._climate.humidor_id===t.id?this._climate:null;return o`
      <div class="card">
        <div class="row">
          <h2 class="grow">${t.name}</h2>
          <button class="link" @click=${()=>_(this,{view:"humidor-form",id:t.id})}>Edit</button>
        </div>
        ${A(ai,this._period,i=>i&&(this._period=i),{clearable:!1,label:i=>oi[i]})}
        ${this._error?o`<div class="error-box">${this._error}</div>`:d}
        ${e?this.renderClimate(e):o`<p class="muted">${this._loading?"Loading\u2026":""}</p>`}
      </div>
    `}renderClimate(t){if(t.status==="no_sensor")return o`<p class="muted">
        Link a humidity or temperature sensor to this humidor to see its history.
      </p>`;if(t.status==="no_recorder")return o`<p class="muted">
        Home Assistant's recorder is not running, so there is no history to show. The live readings on the
        humidor's card still work.
      </p>`;let e=t.humidification_changed_on;return o`
      ${t.humidity?this.renderSensor(t,t.humidity,"humidity"):d}
      ${t.temperature?this.renderSensor(t,t.temperature,"temperature"):d}
      ${e?o`<p class="muted small">
            Humidification last changed ${W(this.hass,e)}${new Date(e+"T00:00:00").getTime()>=new Date(t.start).getTime()?" (the dashed line)":""}.
          </p>`:d}
      ${[t.humidity,t.temperature].some(i=>i?.source==="statistics"&&i.figures)?o`<p class="muted small">
            ${t.period==="1y"?"Daily":"Hourly"} averages from Home Assistant's long-term statistics; the
            shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.
          </p>`:d}
    `}renderSensor(t,e,i){let r=i==="humidity"?"Humidity":"Temperature";return!e.figures||!e.points?.length?o`<h3>${r}</h3>
        <p class="muted">${hi(e,t.period)||`No history for ${e.entity_id} in this period yet.`}</p>`:o`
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
      <p class="figure">${ci(this.hass,t,e,i)}</p>
    `}static{this.styles=[I,y`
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
    `]}};w("vitola-climate-view",ge);var cs=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],ds=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],mi=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,notes:"",archived:!1}),ve=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((r,n)=>{let l=r.trim();if(!l)return;t.push(l);let c=(this._comps[n]??[]).map(h=>h.trim()).filter(Boolean);c.length&&(e[l]=c)});let i={...this._v,shelves:t,compartments:e};if(!i.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await f.update(this.hass,"humidor",this.humidorId,i):await f.create(this.hass,"humidor",i),H(this)}catch(r){this._error=k(r)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await f.remove(this.hass,"humidor",this.humidorId),H(this)}catch(t){this._error=k(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...n}=t;this._v={...mi(),...n,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(l=>[...t.compartments?.[l]??[]])}else this._v=mi()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,i)=>e.name.localeCompare(i.name))}entitySelect(t,e,i){let r=this._v[t],n=this.sensors(i);return r&&!n.some(l=>l.id===r)&&n.unshift({id:r,name:r}),o`<label class="field wide">
      ${e}
      <select @change=${l=>this.set(t,l.target.value||null)}>
        <option value="" ?selected=${!r}>None</option>
        ${n.map(l=>o`<option value=${l.id} ?selected=${l.id===r}>${l.name}</option>`)}
      </select>
    </label>`}number(t,e,i=""){let r=this._v[t];return o`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${i}
        .value=${r==null?"":String(r)}
        @input=${n=>{let l=n.target.value;this.set(t,l===""?t==="capacity"?null:0:Number(l))}}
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
              ${cs.map(i=>o`<option value=${i} ?selected=${i===t.type}>${$(i)}</option>`)}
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
                @input=${n=>{let l=[...t.shelves];l[r]=n.target.value,this.set("shelves",l)}}
              />
              <button class="link" ?disabled=${r===0} aria-label="Move up" @click=${()=>this.moveShelf(r,-1)}>↑</button>
              <button class="link danger" aria-label="Remove shelf" @click=${()=>this.removeShelf(r)}>✕</button>
            </div>
            ${(this._comps[r]??[]).map((n,l)=>o`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${n}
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
              ${ds.map(i=>o`<option value=${i} ?selected=${i===t.humidification}>${$(i).replace("Boveda ","Boveda ")}</option>`)}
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
                <button @click=${()=>this.set("humidification_changed_on",bt())}>Changed today</button>
              </div>`:d}
        </div>
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${i=>this.set("notes",i.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${e?o`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>Delete</button>`:d}
        <span class="grow"></span>
        <button @click=${()=>H(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${e?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,e){let i=[...this._v.shelves];[i[t+e],i[t]]=[i[t],i[t+e]];let r=[...this._comps];[r[t+e],r[t]]=[r[t]??[],r[t+e]??[]],this._comps=r,this.set("shelves",i)}removeShelf(t){this._comps=this._comps.filter((e,i)=>i!==t),this.set("shelves",this._v.shelves.filter((e,i)=>i!==t))}setComps(t,e){let i=[...this._comps];for(;i.length<=t;)i.push([]);i[t]=e,this._comps=i}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,i){this.setComps(t,(this._comps[t]??[]).map((r,n)=>n===e?i:r))}moveComp(t,e){let i=[...this._comps[t]??[]];[i[e-1],i[e]]=[i[e],i[e-1]],this.setComps(t,i)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((i,r)=>r!==e))}static{this.styles=[I,y`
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
    `]}};w("vitola-humidor-form",ve);var gi=a=>[...a.values()].sort((s,t)=>s.name.localeCompare(t.name));function vi(a,s){let t=new Map;for(let e of[...s.shelves,""]){let i=new Map([["",new Map]]);for(let r of xt(s,e))i.set(r,new Map);t.set(e,i)}for(let e of a.holdingsIn(s.id)){let i=a.cigarOf(e);if(!i)continue;let r=t.get(e.shelf??"")??t.get(""),n=r.get(e.compartment??"")??r.get(""),l=n.get(i.id)??{cigarId:i.id,name:S(i),count:0};l.count+=e.quantity,n.set(i.id,l)}return[...t.entries()].filter(([e,i])=>e!==""||i.get("").size).map(([e,i])=>({name:e,loose:gi(i.get("")),compartments:[...i.entries()].filter(([r])=>r!=="").map(([r,n])=>({name:r,lines:gi(n)}))}))}var fi=(a,s)=>a.holdingsIn(s.id).reduce((t,e)=>t+e.quantity,0);function _i(a,s){if(!s.humidity_entity)return null;let t=parseFloat(a[s.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<s.target_humidity_min||t>s.target_humidity_max)}}function bi(a,s){if(!s.temperature_entity)return null;let t=a[s.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var fe=class extends b{constructor(){super(...arguments);this._climate=new Map}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_climate:{state:!0}}}willUpdate(t){if(t.has("index"))for(let e of this.index.data.humidors){if(e.archived||!e.humidity_entity)continue;let i=[e.humidity_entity,e.target_humidity_min,e.target_humidity_max].join("|");this._climate.get(e.id)?.key!==i&&(this._climate.set(e.id,{key:i,line:""}),ct.history(this.hass,e.id,"7d",!1).then(r=>{this._climate=new Map(this._climate).set(e.id,{key:i,line:di(r)})}).catch(()=>{}))}}render(){let t=this.index.data.humidors.filter(i=>!i.archived);if(!t.length)return o`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>_(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let e=this.index.data.holdings.reduce((i,r)=>i+r.quantity,0);return o`
      <div class="row summary">
        <span class="muted grow">${e} sticks in ${t.length} ${t.length===1?"humidor":"humidors"}</span>
        <button class="link" @click=${()=>_(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${t.map(i=>this.renderHumidor(i))}
    `}renderHumidor(t){let e=fi(this.index,t);return o`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${t.name}</h2>
          ${$(t.type).toLowerCase()!==t.name.toLowerCase()?o`<span class="muted">${$(t.type)}</span>`:d}
        </div>
        <button class="link" @click=${()=>_(this,{view:"humidor-form",id:t.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(t)} ${this.renderTemperature(t)}
        <div class="stat">
          <span class="value">${e}${t.capacity?o`<small> / ${t.capacity}</small>`:d}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${t.humidity_entity||t.temperature_entity?o`<div class="row climate">
            <span class="muted grow">${this._climate.get(t.id)?.line??""}</span>
            <button class="link" @click=${()=>_(this,{view:"climate",id:t.id})}>Climate</button>
          </div>`:d}
      ${vi(this.index,t).map(i=>o`
          ${t.shelves.length?o`<h3>${i.name||"No shelf"}</h3>`:d}
          ${i.loose.length||!i.compartments.length?this.renderLines(i.loose):d}
          ${i.compartments.map(r=>o`<div class="compartment">
              <h4>${r.name}</h4>
              ${this.renderLines(r.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>_(this,{view:"purchase",humidorId:t.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(t){if(!t.length)return o`<div class="muted empty-shelf">Empty</div>`;let e=r=>Rt(this.index.cigars.get(r.cigarId)),i=t.some(e);return t.map(r=>o`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>_(this,{view:"cigar",id:r.cigarId})}
          @keydown=${n=>n.key==="Enter"&&_(this,{view:"cigar",id:r.cigarId})}
        >
          ${i?e(r)?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e(r)}></vitola-photo>`:o`<span class="thumb"></span>`:d}
          <span class="grow">${r.name}</span><span class="count">${r.count}</span>
        </div>`)}renderHumidity(t){let e=_i(this.hass.states,t);if(!e)return d;let{value:i,out:r}=e;return o`<div class="stat">
      <span class="value ${r?"bad":""}">${isNaN(i)?"\u2014":`${Math.round(i)}%`}</span>
      <span class="muted">humidity · ${t.target_humidity_min}–${t.target_humidity_max}%</span>
    </div>`}renderTemperature(t){let e=bi(this.hass.states,t);if(!e)return d;let{value:i,unit:r}=e;return o`<div class="stat">
      <span class="value">${isNaN(i)?"\u2014":`${Math.round(i*10)/10}${r}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[I,y`
      .summary {
        margin: 0 4px 8px;
      }
      .climate {
        margin: 0 0 4px;
        min-height: 32px;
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
    `]}};w("vitola-humidors-view",fe);function $i(a,s){return new Intl.DateTimeFormat("en-CA",{timeZone:a.config.time_zone}).format(new Date(s))}var _e=class extends b{constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&f.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,i=[...e.files??[]];if(e.value="",!!i.length){this._error="",this._step="upload",this._total=i.reduce((r,n)=>r+n.size,0),this._sent=0;try{this._session&&await f.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await f.importStart(this.hass)).session;let r=0;for(let n of i)await f.importFile(this.hass,this._session,n,l=>this._sent=r+l),r+=n.size;this.start(await f.importPreview(this.hass,this._session))}catch(r){this._error=k(r),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${S(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let i=$i(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(n=>n.started_at&&$i(this.hass,n.started_at)===i)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,i=!1){return i?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(l=>this.ticked(l.key,this.stockReason(l),l.quantity<1)),i=t.smokes.filter(l=>this.ticked(l.key,this.smokeReason(l))),r=new Set([...e.map(l=>l.cigar),...i.map(l=>l.cigar)]),n=new Set(e.map(l=>l.box??""));return{stock:e,smokes:i,cigarKeys:r,boxKeys:n}}cigarFills(t,e){let i=this.index.cigars.get(e);if(!i)return[];let r=[];return!i.shape&&t.shape&&t.shape!=="other"&&r.push(`shape ${$(t.shape)}`),!i.vitola_name&&t.vitola_name&&r.push(`vitola name ${t.vitola_name}`),i.length_mm==null&&t.length_mm&&r.push(`length ${Ot(this.hass,t.length_mm)}`),i.ring_gauge==null&&t.ring_gauge&&r.push(`ring ${t.ring_gauge}`),!i.strength&&t.strength&&r.push(`strength ${$(t.strength)}`),!i.photo_ids.length&&!i.band_photo_id&&t.has_photo&&r.push("a photo"),r}async commit(){let{stock:t,smokes:e,cigarKeys:i,boxKeys:r}=this.chosen,n={currency:this._currency||null,boxes:Object.fromEntries([...r].map(l=>[l,{humidor_id:this._boxes[l]?.humidorId??null,shelf:this._boxes[l]?.shelf??null}])),cigars:Object.fromEntries([...i].map(l=>{let c=this._cigars[l];return[l,c.cigarId?{cigar_id:c.cigarId}:{brand:c.brand.trim(),line:c.line.trim(),vitola_name:c.vitolaName.trim(),shape:c.shape}]})),stock:t.map(l=>l.key),smokes:e.map(l=>l.key)};this._error="",this._step="saving";try{this._result=await f.importCommit(this.hass,this._session,n),this._step="done"}catch(l){this._error=k(l),this._step="preview"}}async undo(){if(this._result){this._error="";try{await f.importUndo(this.hass,this._result.id),_(this,{view:"settings"},!0)}catch(t){this._error=k(t)}}}render(){let t=this._error?o`<div class="error-box">${this._error}</div>`:d;switch(this._step){case"pick":return o`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return o`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return o`${t}${this.renderPreview()}`;case"done":return o`${t}${this.renderDone()}`}}renderPick(){return o`<div class="card">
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
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:i,cigarKeys:r,boxKeys:n}=this.chosen,l=[...r].filter(p=>!this._cigars[p].cigarId).length,c=e.reduce((p,v)=>p+v.quantity,0),h=[...r].some(p=>!this._cigars[p].cigarId&&!this._cigars[p].brand.trim()),u=this._step==="saving",m=this.index.data.humidors.filter(p=>!p.archived),g=[...this.index.cigars.values()].sort((p,v)=>S(p).localeCompare(S(v)));return o`
      ${n.size?o`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(p=>n.has(p.key)).map(p=>{let v=this._boxes[p.key],E=v.humidorId?this.index.humidors.get(v.humidorId):void 0;return o`<div class="item">
                  <div class="row"><strong class="grow">${p.name}</strong><span class="muted">${p.size?`${p.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${x=>this.setBox(p.key,{humidorId:x.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!v.humidorId}>New humidor “${p.name}”</option>
                        ${m.map(x=>o`<option value=${x.id} ?selected=${x.id===v.humidorId}>${x.name}</option>`)}
                      </select>
                    </label>
                    ${E?.shelves.length?o`<label class="field">
                          Shelf
                          <select @change=${x=>this.setBox(p.key,{...v,shelf:x.target.value||null})}>
                            <option value="" ?selected=${!v.shelf}>No shelf</option>
                            ${E.shelves.map(x=>o`<option value=${x} ?selected=${x===v.shelf}>${x}</option>`)}
                          </select>
                        </label>`:d}
                  </div>
                  ${E&&E.capacity==null&&p.size?o`<p class="muted fill">Fills in: capacity ${p.size}</p>`:d}
                </div>`})}
          </div>`:d}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(p=>r.has(p.key)).map(p=>{let v=this._cigars[p.key],E=v.cigarId?this.cigarFills(p,v.cigarId):[];return o`<div class="item">
              <div class="row"><strong class="grow">${p.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${x=>this.setCigar(p.key,{cigarId:x.target.value||null})}>
                    <option value="" ?selected=${!v.cigarId}>New cigar</option>
                    ${g.map(x=>o`<option value=${x.id} ?selected=${x.id===v.cigarId}>${S(x)}</option>`)}
                  </select>
                </label>
                ${v.cigarId?d:o`
                      ${this.text(p.key,"brand","Brand")} ${this.text(p.key,"line","Line")}
                      ${this.text(p.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${x=>this.setCigar(p.key,{shape:x.target.value||null})}>
                          <option value="" ?selected=${!v.shape}>—</option>
                          ${de.map(x=>o`<option value=${x} ?selected=${x===v.shape}>${$(x)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${v.cigarId?o`<p class="muted fill">${E.length?`Fills in: ${E.join(", ")}`:"Nothing on it changes."}</p>`:p.length_mm||p.ring_gauge?o`<p class="muted fill">${[p.length_mm?Ot(this.hass,p.length_mm):"",p.ring_gauge?`ring ${p.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:d}
            </div>`})}
        ${r.size?d:o`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${p=>this._currency=p.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(p=>{let v=this.stockReason(p),E=t.boxes.find(x=>x.key===p.box);return this.tickRow(p.key,v,p.quantity<1,o`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.quantity} · ${E?.name??"\u2014"}${p.added_on?` \xB7 ${W(this.hass,p.added_on)}`:""}${p.price?` \xB7 ${q(this.hass,p.price,this._currency||null)}`:""}${p.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(p=>this.tickRow(p.key,this.smokeReason(p),!1,o`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.smoked_on?W(this.hass,p.smoked_on):""}${p.score!=null?` \xB7 ${p.score}`:""}${p.photos?" \xB7 photo":""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          Adds ${l} new cigar${l===1?"":"s"}, ${e.length} purchase${e.length===1?"":"s"}
          (${c} stick${c===1?"":"s"}) and ${i.length} review${i.length===1?"":"s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${()=>_(this,{view:"settings"},!0)}>Cancel</button>
          <button class="primary" ?disabled=${u||h||!(e.length+i.length)} @click=${this.commit}>
            ${u?"Importing\u2026":"Import"}
          </button>
        </div>
        ${h?o`<p class="bad">Every new cigar needs a brand.</p>`:d}
      </div>
    `}renderDone(){let t=this._result.counts;return o`<div class="card">
      <h3>Imported</h3>
      <p>
        ${t.humidors?`${t.humidors} humidor${t.humidors===1?"":"s"}, `:""}${t.cigars} cigar${t.cigars===1?"":"s"},
        ${t.purchases} purchase${t.purchases===1?"":"s"} (${t.sticks} sticks), ${t.reviews} review${t.reviews===1?"":"s"}
        and ${t.photos} photo${t.photos===1?"":"s"}${t.fields_filled?`; ${t.fields_filled} empty field${t.fields_filled===1?"":"s"} filled`:""}.
      </p>
      ${t.photos_skipped?o`<p class="muted">${t.photos_skipped} photo${t.photos_skipped===1?"":"s"} could not be read and ${t.photos_skipped===1?"was":"were"} left out.</p>`:d}
      <div class="actions">
        <button class="danger" @click=${this.undo}>Undo import</button>
        <button class="primary" @click=${()=>_(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,i,r){let n=this.ticked(t,e,i);return o`<label class="tick ${i?"off":""}">
      <input type="checkbox" .checked=${n} ?disabled=${i} @change=${l=>this._ticks={...this._ticks,[t]:l.target.checked}} />
      <span class="grow">
        <span class="row wrap">${r}</span>
        ${e?o`<span class="reason">${e}</span>`:d}
      </span>
    </label>`}text(t,e,i){return o`<label class="field">
      ${i}
      <input .value=${this._cigars[t][e]} @input=${r=>this.setCigar(t,{[e]:r.target.value})} />
    </label>`}setCigar(t,e){this._cigars={...this._cigars,[t]:{...this._cigars[t],...e}}}setBox(t,e){this._boxes={...this._boxes,[t]:e}}static{this.styles=[I,y`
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
    `]}};w("vitola-import-view",_e);var be=class extends b{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),i=this.index.reviewsOf().filter(r=>{if(this._favorites&&!r.favorite||this._place&&r.place_id!==this._place||e!=null&&(Dt(this.index.settings,r.score)??-1)<e)return!1;if(t){let n=this.index.cigars.get(r.cigar_id);if(![S(n),n?.wrapper,r.summary,r.pairing_drink,...r.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&i.sort((r,n)=>(n.score??-1)-(r.score??-1)),i}render(){if(!this.index.data.reviews.length)return o`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>_(this,{view:"review-form"})}>Log a smoke</button>
      </div>`;let e=this.filtered(),i=this.index.averageScore(e),r=Number(this.index.settings.score_scale),n=r===100?[95,90,85,80]:r===10?[9,8,7]:[4.5,4,3];return o`
      <div class="filters">
        <input type="search" placeholder="Search cigars, notes, drinks" .value=${this._q} @input=${l=>this._q=l.target.value} />
        <div class="filter-grid">
          <select @change=${l=>this._place=l.target.value}>
            <option value="">All places</option>
            ${this.index.data.places.map(l=>o`<option value=${l.id} ?selected=${l.id===this._place}>${l.name}</option>`)}
          </select>
          <select @change=${l=>this._min=l.target.value}>
            <option value="">Any score</option>
            ${n.map(l=>o`<option value=${l} ?selected=${String(l)===this._min}>${l}+</option>`)}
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
        ${e.length} ${e.length===1?"smoke":"smokes"}${i!=null?o` · average ${r===100?Math.round(i*r/100):B(i*r/100,1)}`:d}
      </div>
      ${e.map(l=>this.renderRow(l))}
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.photo_ids[0]??Rt(e);return o`<div class="card review" @click=${()=>_(this,{view:"review",id:t.id})}>
      ${r?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${n=>n.stopPropagation()}></vitola-photo>`:d}
      <div class="grow">
        <div class="name">${t.favorite?o`<span class="star">★</span> `:d}${S(e)}</div>
        <div class="muted">${[W(this.hass,t.started_at.slice(0,10)),i?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?o`<div class="muted clip">${t.summary}</div>`:d}
      </div>
      ${t.score!=null?o`<span class="score">${nt(this.index.settings,t.score)}</span>`:d}
    </div>`}static{this.styles=[I,y`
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
    `]}};w("vitola-journal-view",be);function ht(a,s,t,e,i){let r=Object.values(a.states).filter(n=>e(n.entity_id,n.attributes)).map(n=>({id:n.entity_id,name:n.attributes.friendly_name||n.entity_id})).sort((n,l)=>n.name.localeCompare(l.name));return t&&!r.some(n=>n.id===t)&&r.unshift({id:t,name:t}),o`<label class="field wide">
    ${s}
    <select @change=${n=>i(n.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${r.map(n=>o`<option value=${n.id} ?selected=${n.id===t}>${n.name}</option>`)}
    </select>
  </label>`}var Ft=(...a)=>(s,t)=>s.startsWith("sensor.")&&a.includes(t.device_class);var hs=["indoor","outdoor","covered_outdoor"],yi=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),$e=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await f.update(this.hass,"place",this.placeId,this._v):await f.create(this.hass,"place",this._v),H(this)}catch(t){this._error=k(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await f.remove(this.hass,"place",this.placeId),H(this)}catch(t){this._error=k(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...n}=t;this._v={...yi(),...n}}else this._v=yi()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return o`<label class="field">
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
        ${A(hs,t.setting,i=>i&&this.set("setting",i),{clearable:!1})}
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
              ${ht(this.hass,"Temperature",t.temperature_entity,Ft("temperature"),i=>this.set("temperature_entity",i))}
              ${ht(this.hass,"Humidity",t.humidity_entity,Ft("humidity"),i=>this.set("humidity_entity",i))}
              ${ht(this.hass,"PM2.5",t.pm25_entity,Ft("pm25"),i=>this.set("pm25_entity",i))}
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

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${this.placeId?o`<button class="danger" ?disabled=${this._busy||e>0} title=${e?`${e} reviews were smoked here`:""} @click=${this.deletePlace}>Delete</button>`:d}
        <span class="grow"></span>
        <button @click=${()=>H(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?"Save":"Add place"}</button>
      </div>
    `}static{this.styles=[I,y`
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
    `]}};w("vitola-place-form",$e);var us=["single","pack","box","sampler","gift"],qt=["pack","box","sampler"],ps={pack:"Packs",box:"Boxes",sampler:"Samplers"},ms=["online","brick_and_mortar","duty_free","private"],N="__new__",at="__auto__",Z="__given__",gs=1,j=a=>parseInt(a,10)||0,ye=class extends b{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===N&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===N||t.store===at?null:t.store,i=[];for(let[r,n]of this._lines.entries()){let l=this.toLine(n,r,e);if(typeof l=="string")return void(this._error=l);i.push(l)}this._busy=!0;try{if(t.store===N){let l=await f.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});i.forEach(c=>c.purchase.store_id=l.id),this._order={...t,store:l.id}}let{purchases:r}=await f.addOrder(this.hass,i),n=new Set(r.map(l=>l.cigar_id));_(this,n.size===1?{view:"cigar",id:r[0].cigar_id}:{view:"humidors"},!0)}catch(r){this._error=k(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._order&&(this._order={store:at,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:bt(),into_humidor_on:bt()},this._lines=[this.newLine(this.cigarId??"")])}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}newLine(t=""){return{key:gs++,product_url:"",cigar:t||(this.index.data.cigars.length?"":N),newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((i,r)=>{if(r!==t)return i;let n={...i,...e};if(("packs"in e||"pack_size"in e||"packaging"in e)&&!n.quantityTyped){let l=j(n.pack_size);qt.includes(n.packaging)&&l&&(n.quantity=String((j(n.packs)||1)*l))}return n.quantity!==i.quantity&&n.places.length===1&&(n={...n,places:[{...n.places[0],quantity:n.quantity}]}),n})}setPlace(t,e,i){let r=this._lines[t];this.setLine(t,{places:r.places.map((n,l)=>l===e?{...n,...i}:n)})}addPlace(t,e){let i=this._lines[t],r=i.places.reduce((h,u)=>h+j(u.quantity),0),n=Math.max(0,j(i.quantity)-r),l=i.places;if(e&&!n&&l.length===1){let h=qt.includes(i.packaging)?j(i.pack_size):0,u=h&&h<j(l[0].quantity)?h:1;j(l[0].quantity)>u&&(l=[{...l[0],quantity:String(j(l[0].quantity)-u)}],n=u)}let c=e?Z:i.places.find(h=>h.humidor_id!==Z)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...l,{humidor_id:c,shelf:"",compartment:"",quantity:n?String(n):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((i,r)=>r!==e)})}removeLine(t){this._lines=this._lines.filter((e,i)=>i!==t)}input(t,e,i,r="text",n={}){return o`<label class="field ${n.class??""}">
      ${i}
      <input
        type=${r}
        inputmode=${n.inputmode??(r==="number"?"decimal":"text")}
        placeholder=${n.placeholder??""}
        min=${n.min??""}
        step=${n.step??"any"}
        .value=${t}
        @input=${l=>e(l.target.value)}
      />
    </label>`}orderInput(t,e,i="text",r={}){return this.input(this._order[t],n=>this.setOrder(t,n),e,i,r)}lineInput(t,e,i,r="text",n={}){return this.input(this._lines[t][e],l=>this.setLine(t,{[e]:l}),i,r,n)}render(){let t=this._order;if(!this.index.data.humidors.filter(h=>!h.archived).length)return o`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>_(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let i=this._lines.map(h=>ii(h.product_url)).find(Boolean),r=i?this.index.data.stores.find(h=>(h.website??"").replace(/^www\./,"")===i):void 0,n=this._lines.length>1,l=this._lines.reduce((h,u)=>h+(u.packaging==="gift"?0:parseFloat(u.price_total)||0),0),c=this._lines.reduce((h,u)=>h+j(u.quantity),0);return o`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${h=>this.setOrder("store",h.target.value)}>
              <option value=${at} ?selected=${t.store===at}>
                ${i?r?`${r.name} (from link)`:`New: ${i} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(h=>o`<option value=${h.id} ?selected=${t.store===h.id}>${h.name}</option>`)}
              <option value=${N} ?selected=${t.store===N}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===N?o`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${h=>this.setOrder("new_store_kind",h.target.value)}>
                    ${ms.map(h=>o`<option value=${h} ?selected=${t.new_store_kind===h}>${$(h)}</option>`)}
                  </select>
                </label>`:d}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((h,u)=>this.renderLine(h,u,n))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${n?o`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${c} sticks</span>
            ${l?o`<strong>${q(this.hass,l,t.currency)}</strong>`:d}
          </div>`:d}
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>H(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${n?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let i=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((r,n)=>n===t?{...r,link:{...i,...e}}:r)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let i=await f.readLink(this.hass,e),r=this._lines[t],n={store:this._order.store===at&&!!(i.store_id||i.store_name),cigar:!!(i.cigar_id||i.cigar.brand)&&(r.cigar===""||r.cigar===N),pack:!!i.packaging&&!r.quantityTyped,price:i.price!=null&&!r.price_total,image:!1};this.setLink(t,{busy:!1,found:i,ticks:n})}catch(i){this.setLink(t,{busy:!1,error:k(i)})}}async applyLink(t){let e=this._lines[t].link,i=e?.found;if(!e||!i)return;let r=e.ticks,n=this._lines[t],l={};if(r.cigar)if(i.cigar_id)l.cigar=i.cigar_id;else{let c={...n.newCigar};for(let[h,u]of Object.entries(i.cigar)){let m=h;u!=null&&u!==""&&(c[m]==null||c[m]==="")&&(c[m]=u)}l.cigar=N,l.newCigar=c}if(r.pack&&i.packaging&&(l.packaging=i.packaging,i.packaging==="single"?l.quantity="1":i.pack_size&&(l.pack_size=String(i.pack_size),l.packs=n.packs||"1")),r.price&&i.price!=null&&(l.price_total=String(i.price)),this.setLine(t,l),r.price&&i.currency&&i.currency!==this._order.currency&&(this._lines.some((h,u)=>u!==t&&h.price_total)||this.setOrder("currency",i.currency)),r.store&&this._order.store===at&&(i.store_id?this.setOrder("store",i.store_id):i.store_name&&(this._order={...this._order,store:N,new_store_name:i.store_name,new_store_kind:"online",new_store_website:i.facts.domain??""})),r.image&&i.image_url&&(l.cigar??n.cigar)===N){this.setLink(t,{busy:!0});try{let c=await f.linkImage(this.hass,i.image_url),h=this._lines[t];this.setLine(t,{newCigar:{...h.newCigar,photo_ids:[...h.newCigar.photo_ids??[],c.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(c){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${k(c)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let i=t.link,r=i?.found,n=o`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||i?.busy} @click=${()=>this.readLink(e)}>
        ${i?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!r)return o`${n}${i?.error?o`<div class="wide error-box">${i.error}</div>`:d}`;let l=(p,v,E=!1)=>o`<label class="tick">
      <input
        type="checkbox"
        .checked=${i.ticks[p]&&!E}
        ?disabled=${E}
        @change=${x=>this.setLink(e,{ticks:{...i.ticks,[p]:x.target.checked}})}
      />
      <span>${v}</span>
    </label>`,c=r.cigar_id?this.index.cigars.get(r.cigar_id):void 0,h=r.store_id?this.index.stores.get(r.store_id)?.name:r.store_name,u=r.cigar,m=c?o`Cigar: <strong>${S(c)}</strong> (already in Vitola)`:o`New cigar: <strong>${[u.brand,u.line].filter(Boolean).join(" ")}</strong>${u.shape?`, ${$(u.shape)}`:""}${u.length_mm&&u.ring_gauge?`, ${u.length_mm} mm \xD7 ${u.ring_gauge}`:""}`,g=!r.cigar_id&&(i.ticks.cigar||t.cigar===N);return o`<div class="wide found">
      <div class="muted small">Found on ${r.facts.domain}: “${r.name||r.facts.product_name}”. Tick what to use:</div>
      ${h?l("store",o`Store: <strong>${h}</strong>${r.store_id?"":" (new)"}`,this._order.store!==at):d}
      ${u.brand||c?l("cigar",m):d}
      ${r.packaging?l("pack",o`${$(r.packaging)}${r.pack_size&&r.packaging!=="single"?` of ${r.pack_size}`:""}`):d}
      ${r.price!=null?l("price",o`Price: <strong>${q(this.hass,r.price,r.currency??this._order.currency)}</strong>`):d}
      ${r.image_url?l("image",o`Use the store's picture as a cigar photo${g?"":" (only for a new cigar)"}`,!g):d}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${i.busy} @click=${()=>this.applyLink(e)}>${i.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,i){let r=[...this.index.data.cigars].sort((m,g)=>S(m).localeCompare(S(g))),n=j(t.quantity),l=t.places.reduce((m,g)=>m+j(g.quantity),0),c=parseFloat(t.price_total),h=qt.includes(t.packaging),u=t.places.some(m=>m.humidor_id===Z);return o`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${i?`Cigar ${e+1}`:"Cigar"}</h3>
          ${i?o`<button class="link danger" @click=${()=>this.removeLine(e)}>Remove</button>`:d}
        </div>
        <div class="fields">
          ${this.lineInput(e,"product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(t,e)}
          <label class="field wide">
            Cigar *
            <select @change=${m=>this.setLine(e,{cigar:m.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${r.map(m=>o`<option value=${m.id} ?selected=${t.cigar===m.id}>${S(m)}</option>`)}
              <option value=${N} ?selected=${t.cigar===N}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===N?o`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${m=>this.setLine(e,{newCigar:m.target.values})}
            ></vitola-cigar-fields>`:d}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${m=>this.setLine(e,{packaging:m.target.value})}>
              ${us.map(m=>o`<option value=${m} ?selected=${t.packaging===m}>${$(m)}</option>`)}
            </select>
          </label>
          ${h?o`${this.lineInput(e,"packs",ps[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:d}
          ${this.input(t.quantity,m=>this.setLine(e,{quantity:m,quantityTyped:m!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?o`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:d}
        </div>
        ${!isNaN(c)&&n?o`<div class="muted">${q(this.hass,c/n,this._order.currency)} per stick</div>`:d}

        <h4>Put them in</h4>
        ${t.places.map((m,g)=>this.renderPlace(e,g,m,t.places.length))}
        <div class="row">
          <span class="grow muted ${n&&l!==n?"bad":""}">
            ${n?`${l} of ${n} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${u?d:o`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}renderPlace(t,e,i,r){let n=this.index.data.humidors.filter(u=>!u.archived),l=this.index.humidors.get(i.humidor_id),c=i.humidor_id===Z,h=this._lines[t].places.some((u,m)=>m!==e&&u.humidor_id===Z);return o`<div class="placement">
      <label class="field">
        ${c?"Where":"Humidor"}
        <select @change=${u=>this.setPlace(t,e,{humidor_id:u.target.value,shelf:"",compartment:""})}>
          ${n.map(u=>o`<option value=${u.id} ?selected=${u.id===i.humidor_id}>${u.name}</option>`)}
          ${h?d:o`<option value=${Z} ?selected=${c}>Given away</option>`}
        </select>
      </label>
      ${c?o`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${i.to}
              @input=${u=>this.setPlace(t,e,{to:u.target.value})}
            />
          </label>`:l?.shelves.length?jt(l,i,u=>this.setPlace(t,e,u)):o`<span></span>`}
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
      ${r>1?o`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:d}
    </div>`}toLine(t,e,i){let r=this._order,n=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${n}Pick a cigar or add a new one.`;if(t.cigar===N&&!t.newCigar.brand?.trim())return`${n}The new cigar needs a brand.`;let l=j(t.quantity);if(l<1)return`${n}How many sticks?`;let c=m=>m.trim()===""?null:Number(m),h=t.places.filter(m=>m.humidor_id!==Z).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:j(m.quantity)})),u=t.places.find(m=>m.humidor_id===Z);return{purchase:{cigar_id:t.cigar===N?"new":t.cigar,store_id:i,product_url:t.product_url.trim()||null,order_number:r.order_number,packaging:t.packaging,pack_size:qt.includes(t.packaging)?c(t.pack_size):null,quantity:l,price_total:t.packaging==="gift"?null:c(t.price_total),currency:r.currency.trim()||null,ordered_on:r.ordered_on||null,received_on:r.received_on||null,into_humidor_on:r.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes},placements:h,...t.cigar===N?{new_cigar:t.newCigar}:{},...u?{given_away:{quantity:j(u.quantity),to:u.to.trim()}}:{}}}static{this.styles=[I,y`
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
    `]}};w("vitola-purchase-form",ye);var vs=["single","pack","box","sampler","gift"],xi=["pack","box","sampler"],fs=["online","brick_and_mortar","duty_free","private"],wi="",Ut="__new__",J=a=>a==null?"":String(a),xe=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===Ut&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=r=>r.trim()===""?null:Number(r),i={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:xi.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes};this._busy=!0;try{let r=t.store||null;if(t.store===Ut){let n=await f.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});r=n.id,this._f={...t,store:n.id}}await f.update(this.hass,"purchase",this.purchaseId,{...i,store_id:r}),H(this)}catch(r){this._error=k(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??wi,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:J(t.product_url),packaging:t.packaging,pack_size:J(t.pack_size),price_total:J(t.price_total),currency:J(t.currency),ordered_on:J(t.ordered_on),received_on:J(t.received_on),into_humidor_on:J(t.into_humidor_on),box_code:t.box_code,box_date:J(t.box_date),gifted_by:t.gifted_by,notes:t.notes})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,i="text",r={}){return o`<label class="field ${r.class??""}">
      ${e}
      <input
        type=${i}
        inputmode=${r.inputmode??(i==="number"?"decimal":"text")}
        placeholder=${r.placeholder??""}
        min=${r.min??""}
        step=${r.step??"any"}
        .value=${this._f[t]}
        @input=${n=>this.set(t,n.target.value)}
      />
    </label>`}select(t,e,i){return o`<label class="field">
      ${e}
      <select @change=${r=>this.set(t,r.target.value)}>
        ${i.map(([r,n])=>o`<option value=${r} ?selected=${this._f[t]===r}>${n}</option>`)}
      </select>
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return o`<div class="card">This purchase was deleted.</div>`;let i=this.index.cigars.get(t.cigar_id),r=xi.includes(e.packaging),n=parseFloat(e.price_total),l=[[wi,"None"],...this.index.data.stores.map(c=>[c.id,c.name]),[Ut,"New store\u2026"]];return o`
      <div class="card">
        <h3>${S(i)}</h3>
        <p class="muted">
          ${t.quantity} sticks. To correct the count, fix it on the stick in its humidor.
          ${t.order_id?"Changes here apply to this cigar only, not the rest of its order.":d}
        </p>
      </div>

      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          ${this.select("store","Store",l)} ${this.input("order_number","Order number")}
          ${e.store===Ut?o`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",fs.map(c=>[c,$(c)]))}`:d}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
        </div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",vs.map(c=>[c,$(c)]))}
          ${r?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):d}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):o`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?o`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:d}
        </div>
        ${e.packaging!=="gift"&&!isNaN(n)?o`<div class="muted">${q(this.hass,n/t.quantity,e.currency||null)} per stick</div>`:d}
        <label class="field">
          Notes
          <textarea .value=${e.notes} @input=${c=>this.set("notes",c.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>H(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}static{this.styles=[I,y`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};w("vitola-purchase-edit-form",xe);var _s=["indoor","outdoor","covered_outdoor"],bs=["straight","v_cut","punch","none"],$s=["torch","soft_flame","cedar","matches"],ys=["even","some_correction","canoe","tunnel"],xs=["flaky","medium","firm"],ws=["yes","maybe","no"],we=[1,2,3,4,5],ks=["Tight","Firm","Right","Easy","Loose"],Ss=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],Is=["Light","Light\u2013med","Medium","Med\u2013full","Full"],Ts=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],Q="new",ke=()=>({flavors:[],strength:null,body:null,notes:""}),ki=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:ke(),second:ke(),final:ke()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),Se=class extends b{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==Q)return void(this._error="Pick what you're smoking.");if(this._source===Q&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:i,humidor_id:r,...n}=this._v,l={...n,started_at:ne(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:si(this.index.settings,this._score)};this._busy=!0;try{let c;if(this.editing)c=await f.update(this.hass,"review",this.route.id,l);else{let h=this.holdingId;!h&&this._source!==Q&&Object.assign(l,{cigar_id:this.cigarId,purchase_id:i,humidor_id:r}),c=await f.logReview(this.hass,l,{holding_id:h,new_cigar:this._source===Q?this._newCigar:void 0,fill_conditions:!this._fetched})}_(this,{view:"review",id:c.id},!0)}catch(c){this._error=k(c)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await f.remove(this.hass,"review",this.route.id),_(this,{view:"journal"},!0)}catch(t){this._error=k(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:n,updated_at:l,created_by:c,smoked_by:h,started_at:u,...m}=t;this._v=structuredClone({...ki(),...m}),this._started=re(u),this._score=Dt(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.keys(t.conditions)),this._fetched=!0;return}this._v=ki(),this._started=re(null);let e=this.index.reviewsOf()[0],i=e?.place_id&&this.index.places.get(e.place_id)||this.index.data.places[0];if(i&&(this._v={...this._v,place_id:i.id,setting:i.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":Q);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await f.conditions(this.hass,{place_id:this._v.place_id,started_at:ne(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting}),e={};for(let[i,r]of Object.entries(this._v.conditions))this._edited.has(i)&&(e[i]=r);for(let[i,r]of Object.entries(t))this._edited.has(i)||(e[i]=r);this.set("conditions",e),this._fetched=!0}catch(t){this._error=k(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let i of Object.keys(lt))this._v.conditions[i]&&!e.includes(i)&&e.push(i);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let i={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete i[t];else{let r=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(r))return;i[t]={value:r,unit:i[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",i)}render(){let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,i=this.index.settings,r=Number(i.score_scale);return o`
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
              @input=${n=>{let l=n.target.value;this.set("duration_min",l===""?null:parseInt(l,10))}}
            />
          </label>
          <label class="field wide">
            Place
            <select
              @change=${n=>{let l=n.target.value||null;if(l==="__new__")return _(this,{view:"place-form"});this._v={...this._v,place_id:l,setting:l?this.index.places.get(l).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(n=>o`<option value=${n.id} ?selected=${n.id===t.place_id}>${n.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${A(_s,t.setting,n=>{this.set("setting",n),this.fetchConditions()})}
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
          ${this._fetching?o`<span class="muted">Reading…</span>`:o`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>Fill from Home Assistant</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(n=>{let l=t.conditions[n];return o`<label class="field">
              ${lt[n]}${l?.unit&&n!=="condition"?o` (${l.unit})`:d}
              <input
                type=${n==="condition"?"text":"number"}
                inputmode=${n==="condition"?"text":"decimal"}
                step="any"
                .value=${l?.value==null?"":String(l.value)}
                @change=${c=>this.editCondition(n,c.target.value)}
              />
              ${l?.source&&l.source!=="manual"?o`<span class="source">${n==="humidor_humidity_7d"?$t(n,l)+" \xB7 ":""}${l.source==="open-meteo"?"Open-Meteo":this.hass.states[l.source]?.attributes.friendly_name??l.source}</span>`:d}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${_t.map(n=>o`<button role="tab" aria-selected=${this._third===n?"true":"false"} @click=${()=>this._third=n}>
              ${$(n)}${t.thirds[n].flavors.length?o` <span class="chip">${t.thirds[n].flavors.length}</span>`:d}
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
            @input=${n=>{let l=n.target.value;this._score=l===""?null:Number(l)}}
          />
          <span class="muted">/ ${r}</span>
        </div>
        <div class="field-label">Would buy again</div>
        ${A(ws,t.would_buy_again,n=>this.set("would_buy_again",n))}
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
            <datalist id="drinks">${Ts.map(n=>o`<option value=${n}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${A(bs,t.cut,n=>this.set("cut",n),{label:n=>n==="v_cut"?"V-cut":$(n)})}
        <div class="field-label">Light</div>
        ${A($s,t.light,n=>this.set("light",n))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${A(we,t.draw,n=>this.set("draw",n),{label:n=>ks[n-1]})}
        <div class="field-label">Burn</div>
        ${A(ys,t.burn,n=>this.set("burn",n))}
        <div class="field-label">Ash</div>
        ${A(xs,t.ash_firmness,n=>this.set("ash_firmness",n))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${this.editing?o`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:d}
        <button @click=${()=>H(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this.holdingId?"Save and take from stock":"Save review"}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let i=this.index.cigars.get(this._v.cigar_id);return o`<div class="card">
        <h2>${S(i)}</h2>
        ${this.route.purchaseId?o`<span class="muted">Already taken out of stock.</span>`:d}
        ${this.route.cigarId?o`<span class="muted">Not from your humidors; stock is not changed.</span>`:d}
      </div>`}if(this.route.holdingId){let i=this.index.holdings.get(this.route.holdingId);return i?o`<div class="card">
        <h2>${S(this.index.cigarOf(i))}</h2>
        <span class="muted">${this.holdingText(i.id,!1)} · one stick comes out of stock when you save.</span>
      </div>`:o`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((i,r)=>S(this.index.cigarOf(i)).localeCompare(S(this.index.cigarOf(r)))),e=[...this.index.data.cigars].sort((i,r)=>S(i).localeCompare(S(r)));return o`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${i=>{this._source=i.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${t.length?o`<optgroup label="From my humidors">
                ${t.map(i=>o`<option value=${"h:"+i.id} ?selected=${this._source==="h:"+i.id}>${this.holdingText(i.id,!0)}</option>`)}
              </optgroup>`:d}
          <optgroup label="Not from my humidors">
            ${e.map(i=>o`<option value=${"c:"+i.id} ?selected=${this._source==="c:"+i.id}>${S(i)}</option>`)}
            <option value=${Q} ?selected=${this._source===Q}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?o`<span class="muted">One stick comes out of stock when you save.</span>`:d}
      ${this._source.startsWith("c:")?o`<span class="muted">Stock is not changed.</span>`:d}
      ${this._source===Q?o`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${i=>this._newCigar=i.target.values}
          ></vitola-cigar-fields>`:d}
    </div>`}holdingText(t,e){let i=this.index.holdings.get(t),n=[this.index.humidors.get(i.humidor_id)?.name,zt(i.shelf,i.compartment)].filter(Boolean).join(" \xB7 ");return e?`${S(this.index.cigarOf(i))} \u2014 ${n} (${i.quantity})`:n}conditionsNote(t){if(!t)return o`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let r=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(l=>l.source==="open-meteo")?o`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:r?this.index.settings.online_weather?t.latitude==null||t.longitude==null?o`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?o`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:d:o`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:o`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",i=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&i.push(o`Link sensors to ${t.name}${e?o`, or pick a weather entity in settings,`:d} to fill these in.`),this.index.data.recorder||i.push(o` The recorder is off, so only a smoke happening now can be filled.`),i.length?o`<p class="muted">${i}</p>`:d}renderThird(t){let e=this._v.thirds[t],i=new Map(e.flavors.map(n=>[n.tag,n.intensity])),r=n=>{let l=((i.get(n)??0)+1)%4,c=e.flavors.filter(h=>h.tag!==n);l&&c.push({tag:n,intensity:l}),this.setThird(t,{flavors:c})};return o`
      <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
      ${this.index.flavorGroups.map(([n,l])=>o`<div class="group">
          <span class="group-name">${n==="mine"?"Yours":$(n.split("_").join(" / "))}</span>
          <div class="flavors">
            ${l.map(c=>{let h=i.get(c)??0;return o`<button class="flavor level-${h}" aria-pressed=${h?"true":"false"} @click=${()=>r(c)}>
                ${c}${h?o`<span class="dots">${"\u2022".repeat(h)}</span>`:d}
              </button>`})}
          </div>
        </div>`)}
      <div class="field-label">Strength</div>
      ${A(we,e.strength,n=>this.setThird(t,{strength:n}),{label:n=>Ss[n-1]})}
      <div class="field-label">Body</div>
      ${A(we,e.body,n=>this.setThird(t,{body:n}),{label:n=>Is[n-1]})}
      <label class="field spaced">
        Notes
        <textarea .value=${e.notes} @input=${n=>this.setThird(t,{notes:n.target.value})}></textarea>
      </label>
    `}text(t,e,i=""){return o`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${i} @input=${r=>this.set(t,r.target.value)} />
    </label>`}static{this.styles=[I,y`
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
    `]}};w("vitola-review-form",Se);var Es=["Tight","Firm","Just right","Easy","Loose"],Cs=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],Ls=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],Ie=class extends b{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return o`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,n=this.index.settings,l=[Bt(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],c=[i?.name,t.setting&&i?.setting!==t.setting?$(t.setting).toLowerCase():""],h=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":$(t.cut)],["Light",$(t.light)],["From",r?r.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,g])=>g),u=[["Draw",t.draw?Es[t.draw-1]:""],["Burn",$(t.burn)],["Ash",[$(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,g])=>g),m=Object.entries(t.conditions).filter(([g,p])=>lt[g]&&$t(g,p));return o`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${g=>this.go(g,t.cigar_id)}>${S(e)}</a></h2>
            <div class="muted">${l.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${c.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?o`<span class="score big">${nt(n,t.score)}</span>`:d}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?o`<span class="chip">Buy again: ${t.would_buy_again}</span>`:d}
          ${t.tags.map(g=>o`<span class="chip">${g}</span>`)}
        </div>
        ${t.summary?o`<p class="summary">${t.summary}</p>`:d}
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}

      ${t.photo_ids.length?o`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:d}

      ${_t.some(g=>this.hasThird(t,g))?o`<div class="card">
            ${_t.filter(g=>this.hasThird(t,g)).map(g=>{let p=t.thirds[g],v=[p.strength?`strength ${Cs[p.strength-1].toLowerCase()}`:"",p.body?`body ${Ls[p.body-1].toLowerCase()}`:""];return o`<div class="third">
                <h3>${$(g)} third</h3>
                <div class="flavors">
                  ${[...p.flavors].sort((E,x)=>x.intensity-E.intensity).map(E=>o`<span class="flavor level-${E.intensity}">${E.tag}</span>`)}
                </div>
                ${v.some(Boolean)?o`<div class="muted">${v.filter(Boolean).join(" \xB7 ")}</div>`:d}
                ${p.notes?o`<p class="notes">${p.notes}</p>`:d}
              </div>`})}
          </div>`:d}

      ${h.length||u.length?o`<div class="card">
            ${h.length?o`<dl>${h.map(([g,p])=>o`<dt>${g}</dt><dd>${p}</dd>`)}</dl>`:d}
            ${u.length?o`<h3>Construction</h3>
                  <dl>${u.map(([g,p])=>o`<dt>${g}</dt><dd>${p}</dd>`)}</dl>`:d}
          </div>`:d}

      ${m.length?o`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${m.map(([g,p])=>o`<dt>${lt[g]}</dt>
                  <dd>${$t(g,p)}${p.source==="manual"?o` <span class="muted">(typed)</span>`:d}</dd>`)}
            </dl>
          </div>`:d}

      <div class="actions">
        <button class="primary" @click=${()=>_(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,e){let i=t.thirds[e];return!!(i.flavors.length||i.strength||i.body||i.notes)}go(t,e){t.preventDefault(),_(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await f.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=k(e)}}static{this.styles=[I,y`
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
    `]}};w("vitola-review-view",Ie);var Hs=["100","10","5"],As={100:"100 points",10:"10 points",5:"5 stars"},Te=class extends b{constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),i=this.index.settings.custom_flavors,r=Object.values(this.index.data.flavor_wheel).flat();if(!e||i.includes(e)||r.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...i,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await f.settings(this.hass,t)}catch(e){this._error=k(e)}}async download(t){this._error="";try{await f.download(this.hass,t)}catch(e){this._error=k(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await f.importUndo(this.hass,t)}catch(e){this._error=k(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,i)=>i.created_at.localeCompare(e.created_at));return o`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>_(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let i=e.counts;return o`<div class="line static">
          <span class="grow">
            ${Bt(this.hass,e.created_at)}
            <span class="muted">· ${i.cigars} cigars, ${i.sticks} sticks, ${i.reviews} reviews</span>
          </span>
          ${e.undone_at?o`<span class="muted">Undone</span>`:o`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}

      <div class="card">
        <h3>Score</h3>
        ${A(Hs,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>As[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${ht(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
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
          <button class="link" @click=${()=>_(this,{view:"place-form"})}>Add place</button>
        </div>
        ${this.index.data.places.map(e=>{let i=[e.temperature_entity,e.humidity_entity,e.pm25_entity].filter(Boolean).length;return o`<div class="line" @click=${()=>_(this,{view:"place-form",id:e.id})}>
            <span class="grow">${e.name}</span>
            <span class="muted">${$(e.setting)}${e.is_home?i?` \xB7 ${i} sensor${i>1?"s":""}`:" \xB7 home":" \xB7 away"}</span>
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
          ${t.custom_flavors.map(e=>o`<span class="chip">${e}
              <button class="link x" aria-label=${`Remove ${e}`} @click=${()=>this.save({custom_flavors:t.custom_flavors.filter(i=>i!==e)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder="e.g. barnyard" @input=${e=>this._flavor=e.target.value} />
          <button type="submit">Add</button>
        </form>
      </div>
    `}static{this.styles=[I,y`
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
    `]}};w("vitola-settings-view",Te);var z={top:10,right:10,bottom:22,left:36};function Si(a){if(a<=0)return 1;let s=10**Math.floor(Math.log10(a));for(let t of[1,2,2.5,5,10])if(a<=t*s)return t*s;return 10*s}var Ii=a=>Math.abs(a)>=1e4?`${Math.round(a/1e3)}k`:Math.abs(a)>=1e3?`${Math.round(a/100)/10}k`:String(Math.round(a*10)/10),Ee=class extends b{constructor(){super(...arguments);this.kind="columns";this.points=[];this.dots=[];this.yFormat=Ii;this.xFormat=Ii;this.hint="Tap a column to see it";this.height=160;this._width=0;this._sel=null}static{this.properties={kind:{},points:{attribute:!1},dots:{attribute:!1},yMin:{attribute:!1},yMax:{attribute:!1},xLabel:{attribute:!1},yFormat:{attribute:!1},xFormat:{attribute:!1},hint:{},height:{type:Number},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{let e=Math.floor(t[0].contentRect.width);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(t){(t.has("points")||t.has("dots"))&&(this._sel=null)}pick(t){this._sel=this._sel===t?null:t}render(){let t=this._sel!=null?(this.kind==="dots"?this.dots[this._sel]?.text:this.points[this._sel]?.text)??"":this.hint;return o`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${t}</div>
      ${this._width?this.chart():o`<div style="height:${this.height}px"></div>`}`}chart(){let t=this._width,e=this.height,i=Math.max(10,t-z.left-z.right),r=e-z.top-z.bottom,n=this.kind==="dots"?this.dots.map(v=>v.y):this.points.map(v=>v.value).filter(v=>v!=null),l=this.yMin??0,c=this.yMax??Si(Math.max(0,...n)),h=c-l||1,u=v=>z.top+r-(Math.min(c,Math.max(l,v))-l)/h*r,m=[l,l+h/2,c],g=L`${m.map(v=>L`<line class="grid" x1=${z.left} x2=${t-z.right} y1=${u(v)} y2=${u(v)}></line>
        <text class="tick" x=${z.left-6} y=${u(v)+4} text-anchor="end">${this.yFormat(v)}</text>`)}`,p;return this.kind==="dots"?p=this.dotMarks(i,u):p=this.seriesMarks(i,u,l),o`<svg width=${t} height=${e} viewBox="0 0 ${t} ${e}" role="img">
      ${g}${p}
    </svg>`}seriesMarks(t,e,i){let r=this.points.length||1,n=t/r,l=C=>z.left+n*C+n/2,c=e(i),h=Math.max(1,Math.ceil(38*r/t)),u=this.points.flatMap((C,P)=>C.major?[P]:[]),m=C=>u.length?this.points[C].major||u.every(P=>Math.abs(P-C)>=h)&&(C-u[0])%h===0:(r-1-C)%h===0,g=this.points.map((C,P)=>m(P)?L`<text class="tick" x=${l(P)} y=${this.height-6} text-anchor="middle">${C.label}</text>`:d),p=this._sel,v=this.points.map((C,P)=>L`<rect class="hit" x=${z.left+n*P} y=${z.top} width=${n} height=${c-z.top+4}
        @click=${()=>this.pick(P)}><title>${C.text}</title></rect>`);if(this.kind==="columns"){let C=Math.max(2,Math.min(28,n-2)),P=Math.min(4,C/2),K=this.points.map((D,T)=>{if(!D.value)return d;let R=e(D.value),U=l(T)-C/2,Ai=Math.max(2,c-R),wt=Math.min(P,Ai),Mi=`M${U},${c}V${R+wt}Q${U},${R} ${U+wt},${R}H${U+C-wt}Q${U+C},${R} ${U+C},${R+wt}V${c}Z`;return L`<path class="mark ${p!=null&&p!==T?"dim":""}" d=${Mi}></path>`});return L`${K}<line class="axis" x1=${z.left} x2=${z.left+t} y1=${c} y2=${c}></line>${g}${v}`}let E=[],x="";this.points.forEach((C,P)=>{if(C.value==null){x&&E.push(x),x="";return}x+=`${x?"L":"M"}${l(P)},${e(C.value)}`}),x&&E.push(x);let Wt=this.points.map((C,P)=>C.value==null?d:L`<circle class="dot ${p===P?"on":""}" cx=${l(P)} cy=${e(C.value)} r=${p===P?6:4}></circle>`);return L`${E.map(C=>L`<path class="line" d=${C}></path>`)}${Wt}${g}${v}`}dotMarks(t,e){let i=this.dots.map(h=>h.x),r=Si(Math.max(0,...i)),n=h=>z.left+h/r*t,l=[0,r/2,r],c=this._sel;return L`
      ${l.map((h,u)=>L`<text class="tick" x=${n(h)} y=${this.height-6} text-anchor=${u===0?"start":u===2?"end":"middle"}>${this.xFormat(h)}</text>`)}
      ${this.dots.map((h,u)=>L`<circle class="dot ${c===u?"on":c!=null?"dim":""}" cx=${n(h.x)} cy=${e(h.y)} r=${c===u?7:5}></circle>`)}
      ${this.dots.map((h,u)=>L`<circle class="hit" cx=${n(h.x)} cy=${e(h.y)} r="14" @click=${()=>this.pick(u)}><title>${h.text}</title></circle>`)}`}static{this.styles=y`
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
  `}};w("vitola-chart",Ee);function Ti(a,s){let t=s??Math.max(0,...a.map(e=>e.value));return o`<div class="bars">
    ${a.map(e=>o`<div class="bar-row ${e.click?"link":""}" @click=${e.click??d}>
        <div class="bar-label">${e.label}</div>
        <div class="bar-text">${e.text}</div>
        <svg class="bar" width="100%" height="8" aria-hidden="true">
          <rect class="bar-bg" x="0" y="0" width="100%" height="8" rx="4"></rect>
          ${e.value>0?L`<rect class="bar-fill" x="0" y="0" width="${Math.max(2,t?e.value/t*100:0)}%" height="8" rx="4"></rect>`:d}
        </svg>
      </div>`)}
  </div>`}var Ei=y`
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
`;var Ms=["12m","year","all"],Ps={"12m":"Last 12 months",year:"This year",all:"All time"},Rs=["brand","country","wrapper","strength","shape"],Ci={brand:"Brand",country:"Country",wrapper:"Wrapper",strength:"Strength",shape:"Shape"},Ns=["brand","wrapper","strength"],Li=["<1m","1\u20133m","3\u20136m","6\u201312m","1\u20132y","2y+"],Hi=8,F=(a,s,t=`${s}s`)=>`${a} ${a===1?s:t}`;function Ce(a){return a>=730?`${B(a/365.25,1)} years`:a>=60?`${Math.floor(a/30.44)} months`:a>=14?`${Math.floor(a/7)} weeks`:F(a,"day")}var Le=class extends b{constructor(){super(...arguments);this._period="12m";this._error="";this._currency="";this._group="brand";this._metric="sticks";this._scoreGroup="brand";this._open=new Set;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_period:{state:!0},_stats:{state:!0},_error:{state:!0},_currency:{state:!0},_group:{state:!0},_metric:{state:!0},_scoreGroup:{state:!0},_open:{state:!0}}}updated(t){(t.has("index")||t.has("_period"))&&this.load()}async load(){let t=++this._asked;try{let e=await f.stats(this.hass,this._period);if(t!==this._asked)return;this._stats=e,this._error="",e.money.currencies.includes(this._currency)||(this._currency=e.money.currencies[0]??"")}catch(e){t===this._asked&&(this._error=k(e))}}score(t){if(t==null)return"\u2013";let e=this._stats?.score_scale??100,i=String(e===100?Math.round(t):B(t,1));return e===5?`${i} \u2605`:i}money(t,e){return q(this.hass,t,e)}get locale(){return this.hass.locale?.language||this.hass.language}bucketNames(t,e=!1){if(!t.includes("-"))return{short:t,long:t,major:!1};let[i,r]=t.split("-").map(Number),n=new Date(i,r-1,1);return{short:e&&r===1?String(i):n.toLocaleDateString(this.locale,{month:"short"}),long:n.toLocaleDateString(this.locale,{month:"long",year:"numeric"}),major:e&&r===1}}groupLabel(t,e){return e?t==="strength"||t==="shape"?$(e):e:"Not set"}toggle(t){let e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e}top(t,e,i){if(!e.length)return o`<p class="muted">Nothing yet.</p>`;let r=this._open.has(t);return o`${Ti(r?e:e.slice(0,Hi),i)}
    ${e.length>Hi?o`<button class="link more" @click=${()=>this.toggle(t)}>
          ${r?"Show fewer":`Show all ${e.length}`}
        </button>`:d}`}render(){let t=this._stats;if(!t)return this._error?o`<div class="error-box">${this._error}</div>`:o`<p class="muted">Loading…</p>`;if(t.empty)return o`<div class="card">
        <h2>Nothing to count yet</h2>
        <p class="muted">Stats fill in as you add purchases and log smokes.</p>
        <button class="primary" @click=${()=>_(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>`;let e=t.money.currencies;return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="filters">
        ${A(Ms,this._period,i=>i&&(this._period=i),{clearable:!1,label:i=>Ps[i]})}
        ${e.length>1?o`<div class="row currency">
              <span class="muted">Currency</span>
              ${A(e,this._currency,i=>i&&(this._currency=i),{clearable:!1,label:i=>i})}
            </div>`:d}
      </div>
      ${this.renderCollection(t)} ${this.renderSmoking(t)} ${this.renderTaste(t)} ${this.renderMoney(t)}
      ${this.renderAging(t)}
    `}tiles(t){return o`<div class="tiles">
      ${t.map(([e,i])=>o`<div class="tile"><div class="tile-value">${i}</div><div class="muted">${e}</div></div>`)}
    </div>`}renderCollection(t){let e=t.collection,i=this._currency,r=e.value.find(c=>c.currency===i),n=this._metric==="value"&&!!i,l=e.by[this._group].map(c=>{let h=c.value[i]??0;return{label:this.groupLabel(this._group,c.key),value:n?h:c.sticks,text:[F(c.sticks,"stick"),h?this.money(h,i):""].filter(Boolean).join(" \xB7 ")}}).filter(c=>!n||c.value>0);return n&&l.sort((c,h)=>h.value-c.value),o`<section class="card">
      <h2>Collection</h2>
      <p class="muted sub">In your humidors now, at purchase price</p>
      ${this.tiles([["Sticks",e.sticks],["Cigars",e.cigars],...e.value.map(c=>[e.value.length>1?`Value, ${F(c.sticks,"stick")}`:"Value",this.money(c.amount,c.currency)])])}
      ${e.unpriced_sticks?o`<p class="muted">${F(e.unpriced_sticks,"stick")} without a price.</p>`:d}
      ${e.sticks?o`<div class="pickers">
              ${A(Rs,this._group,c=>c&&(this._group=c),{clearable:!1,label:c=>Ci[c]})}
              ${r?A(["sticks","value"],this._metric,c=>c&&(this._metric=c),{clearable:!1,label:c=>c==="sticks"?"Sticks":`Value (${i})`}):d}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`,l)}`:o`<p class="muted">No sticks in your humidors.</p>`}
    </section>`}renderSmoking(t){let e=t.smoking,i=t.buckets.map(c=>this.bucketNames(c,t.buckets.length>12)),r=e.series.map((c,h)=>({label:i[h].short,major:i[h].major,value:c.smokes,text:`${i[h].long}: ${F(c.smokes,"smoke")}`})),n=e.series.map((c,h)=>({label:i[h].short,major:i[h].major,value:c.average_score,text:c.average_score==null?`${i[h].long}: no scores`:`${i[h].long}: average ${this.score(c.average_score)}`})),l=t.bucket==="year"?"year":"month";return o`<section class="card">
      <h2>Smoking</h2>
      ${this.tiles([["Smokes",e.smokes],["Average score",this.score(e.average_score)],["From your humidors",e.from_stock],["Elsewhere",e.elsewhere]])}
      ${e.smokes?o`
            <h3>Smokes per ${l}</h3>
            <vitola-chart kind="columns" .points=${r} .yFormat=${c=>String(Math.round(c))}></vitola-chart>
            ${e.scored?o`<h3>Average score per ${l}</h3>${this.scoreLine(n)}`:d}
            <h3>Places</h3>
            ${this.top("places",e.places.map(c=>({label:c.key?c.label||"Removed place":"No place",value:c.smokes,text:F(c.smokes,"smoke")})))}
            ${e.settings.some(c=>c.key)?o`<h3>Indoor or outdoor</h3>
                  ${this.top("settings",e.settings.map(c=>({label:c.key?$(c.key):"Not set",value:c.smokes,text:F(c.smokes,"smoke")})))}`:d}
            <h3>Pairings</h3>
            ${this.top("pairings",e.pairings.map(c=>({label:c.label,value:c.smokes,text:F(c.smokes,"smoke")})))}
          `:o`<p class="muted">No smokes in this period.</p>`}
    </section>`}scoreAxis(t){let e=this._stats.score_scale,i=e/10;return{yMin:t.length?Math.max(0,Math.floor((Math.min(...t)-i)/i)*i):0,yMax:e,yFormat:n=>String(B(n,e===100?0:1))}}scoreLine(t,e="Tap a point to see it"){let i=this.scoreAxis(t.map(r=>r.value).filter(r=>r!=null));return o`<vitola-chart
      kind="line"
      hint=${e}
      .points=${t}
      .yMin=${i.yMin}
      .yMax=${i.yMax}
      .yFormat=${i.yFormat}
    ></vitola-chart>`}scoreDots(t,e,i){let r=this.scoreAxis(t.map(n=>n.y));return o`<vitola-chart
      kind="dots"
      hint=${e}
      .dots=${t}
      .xFormat=${i??(n=>String(B(n,1)))}
      .yMin=${r.yMin}
      .yMax=${r.yMax}
      .yFormat=${r.yFormat}
    ></vitola-chart>`}renderTaste(t){let e=t.taste,i=t.score_scale,r=e.score_by[this._scoreGroup].filter(n=>n.average_score!=null).map(n=>({label:this.groupLabel(this._scoreGroup,n.key),value:n.average_score??0,text:`${this.score(n.average_score)} \xB7 ${F(n.smokes,"smoke")}`}));return o`<section class="card">
      <h2>Taste</h2>
      <h3>Flavors you noted most</h3>
      ${e.flavors.length?o`<p class="muted sub">In ${F(e.reviews_with_flavors,"smoke")} with flavors</p>
            ${this.top("flavors",e.flavors.map(n=>({label:n.label,value:n.reviews,text:F(n.reviews,"smoke")})))}`:o`<p class="muted">No flavors noted in this period.</p>`}
      <h3>Average score by</h3>
      <div class="pickers">
        ${A(Ns,this._scoreGroup,n=>n&&(this._scoreGroup=n),{clearable:!1,label:n=>Ci[n]})}
      </div>
      ${r.length?this.top(`score-${this._scoreGroup}`,r,i):o`<p class="muted">No scored smokes in this period.</p>`}
    </section>`}renderMoney(t){let e=t.money,i=this._currency,r=e.per_currency.find(u=>u.currency===i),n=t.buckets.map(u=>this.bucketNames(u,t.buckets.length>12)),l=e.series[i],c=e.best_value.filter(u=>u.currency===i&&u.average_score!=null),h=t.bucket==="year"?"year":"month";return o`<section class="card">
      <h2>Money</h2>
      <p class="muted sub">At purchase price${e.currencies.length>1?o`, in ${i}`:d}</p>
      ${r?o`${this.tiles([["Spent",this.money(r.spent,i)],["Sticks bought",r.sticks],["Per stick",r.per_stick!=null?this.money(r.per_stick,i):"\u2013"]])}
            <h3>Spend per ${h}</h3>
            <vitola-chart
              kind="columns"
              .points=${l.map((u,m)=>({label:n[m].short,major:n[m].major,value:u,text:`${n[m].long}: ${this.money(u,i)}`}))}
            ></vitola-chart>`:o`<p class="muted">No priced purchases in this period.</p>`}
      ${e.unpriced_purchases?o`<p class="muted">${F(e.unpriced_purchases,"purchase")} without a price left out.</p>`:d}
      <h3>Best value</h3>
      ${c.length?o`<p class="muted sub">Average score against price per stick; the list is ranked by score for the money.</p>
            ${c.length>1?this.scoreDots(c.map(u=>({x:u.price_per_stick,y:u.average_score,text:`${S(this.index.cigars.get(u.cigar_id))}: ${this.score(u.average_score)} at ${this.money(u.price_per_stick,i)}`})),"Tap a dot to see it; further up and left is better value"):d}
            ${this.top("best",c.map(u=>({label:S(this.index.cigars.get(u.cigar_id)),value:u.value??0,text:`${this.score(u.average_score)} \xB7 ${this.money(u.price_per_stick,i)}`,click:()=>_(this,{view:"cigar",id:u.cigar_id})})))}`:o`<p class="muted">Score a smoke of a cigar you paid for to see it here.</p>`}
    </section>`}renderAging(t){let e=t.aging,i=e.stock.map((l,c)=>({label:Li[c],value:l.sticks,text:`${l.label}: ${F(l.sticks,"stick")}`})),r=e.score_by_rest.some(l=>l.average_score!=null),n=e.score_by_rest.map((l,c)=>({label:Li[c],value:l.average_score,text:l.average_score==null?`${l.label}: no scored smokes`:`${l.label}: average ${this.score(l.average_score)} from ${F(l.smokes,"smoke")}`}));return o`<section class="card">
      <h2>Aging</h2>
      <h3>How long your sticks have rested</h3>
      ${t.collection.sticks?o`${e.median_days!=null?o`<p class="muted sub">Half have rested ${Ce(e.median_days)} or more; the oldest ${Ce(e.oldest_days??0)}.</p>`:d}
            <vitola-chart kind="columns" .points=${i} .yFormat=${l=>String(Math.round(l))}></vitola-chart>`:o`<p class="muted">No sticks in your humidors.</p>`}
      <h3>Score by rest when smoked</h3>
      ${r?o`<p class="muted sub">Smokes from your humidors, by how long the stick had rested</p>
            ${this.scoreLine(n)}
            ${e.points.length>=3?o`<h3>Each smoke: score against days rested</h3>
                  ${this.scoreDots(e.points.map(l=>({x:l.days,y:l.score,text:`${S(this.index.cigars.get(l.cigar_id))}: ${this.score(l.score)} after ${Ce(l.days)}`})),"Tap a dot to see it",l=>`${Math.round(l)} d`)}`:d}`:o`<p class="muted">No scored smokes from your humidors in this period.</p>`}
    </section>`}static{this.styles=[I,Ei,y`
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
    `]}};w("vitola-stats-view",Le);var He=class extends b{constructor(){super(...arguments);this.narrow=!1;this._error=""}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=f.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=k(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new Pt(await f.data(this.hass)),this._error=""}catch(t){this._error=k(t)}}get current(){return ni(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return S(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"climate":return"Climate";case"journal":case"stats":return"Vitola";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?S(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke"}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal"||t.view==="stats";return o`
      <header>
        ${e?o`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:o`<button class="icon" aria-label="Back" @click=${()=>H(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?o`<button class="icon" aria-label="Settings" @click=${()=>_(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:d}
      </header>
      ${e?o`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>_(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>_(this,{view:"journal"},!0)}>Journal</button>
            <button role="tab" aria-selected=${t.view==="stats"?"true":"false"} @click=${()=>_(this,{view:"stats"},!0)}>Stats</button>
          </nav>`:d}
      <main>
        ${this._error?o`<div class="error-box">${this._error}</div>`:d}
        ${this._index?this.renderView(t,this._index):this._error?d:o`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderFab(t){let e=this._index;if(!e)return d;let i=o`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?o`<button class="fab primary" @click=${()=>_(this,{view:"purchase"})}>${i} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?o`<button class="fab primary" @click=${()=>_(this,{view:"review-form"})}>${i} Log a smoke</button>`:d}renderView(t,e){switch(t.view){case"humidors":return o`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return o`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return o`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
        ></vitola-purchase-form>`;case"purchase-edit":return o`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return o`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return o`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"climate":return o`<vitola-climate-view .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-climate-view>`;case"journal":return o`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"stats":return o`<vitola-stats-view .hass=${this.hass} .index=${e}></vitola-stats-view>`;case"import":return o`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return o`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return o`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"review":return o`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"review-form":return Xe(this.route?.path??"",o`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[I,y`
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
    `]}};w("vitola-panel",He);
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
