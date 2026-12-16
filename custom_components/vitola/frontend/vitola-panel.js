function k(a,s){customElements.get(a)||customElements.define(a,s)}var xt=globalThis,wt=xt.ShadowRoot&&(xt.ShadyCSS===void 0||xt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Kt=Symbol(),Me=new WeakMap,ot=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==Kt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(wt&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Me.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Me.set(t,s))}return s}toString(){return this.cssText}},Re=a=>new ot(typeof a=="string"?a:a+"",void 0,Kt),w=(a,...s)=>{let t=a.length===1?a[0]:s.reduce((e,i,r)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[r+1],a[0]);return new ot(t,a,Kt)},Ne=(a,s)=>{if(wt)a.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=xt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,a.appendChild(e)}},Gt=wt?a=>a:a=>a instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return Re(t)})(a):a;var{is:ki,defineProperty:Ii,getOwnPropertyDescriptor:Ci,getOwnPropertyNames:Si,getOwnPropertySymbols:Ti,getPrototypeOf:Ei}=Object,kt=globalThis,Oe=kt.trustedTypes,Hi=Oe?Oe.emptyScript:"",Li=kt.reactiveElementPolyfillSupport,lt=(a,s)=>a,Yt={toAttribute(a,s){switch(s){case Boolean:a=a?Hi:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,s){let t=a;switch(s){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Be=(a,s)=>!ki(a,s),qe={attribute:!0,type:String,converter:Yt,reflect:!1,useDefault:!1,hasChanged:Be};Symbol.metadata??=Symbol("metadata"),kt.litPropertyMetadata??=new WeakMap;var O=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=qe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&Ii(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:r}=Ci(this.prototype,s)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let l=i?.call(this);r?.call(this,n),this.requestUpdate(s,l,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??qe}static _$Ei(){if(this.hasOwnProperty(lt("elementProperties")))return;let s=Ei(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(lt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(lt("properties"))){let t=this.properties,e=[...Si(t),...Ti(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(Gt(i))}else s!==void 0&&t.push(Gt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ne(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:Yt).toAttribute(t,e.type);this._$Em=s,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let r=e.getPropertyOptions(i),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Yt;this._$Em=i;let l=n.fromAttribute(t,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(s,t,e,i=!1,r){if(s!==void 0){let n=this.constructor;if(i===!1&&(r=this[s]),e??=n.getPropertyOptions(s),!((e.hasChanged??Be)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(n._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:r},n){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,n??t??this[s]),r!==!0||n!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,r]of e){let{wrapped:n}=r,l=this[i];n!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};O.elementStyles=[],O.shadowRootOptions={mode:"open"},O[lt("elementProperties")]=new Map,O[lt("finalized")]=new Map,Li?.({ReactiveElement:O}),(kt.reactiveElementVersions??=[]).push("2.1.2");var Zt=globalThis,ze=a=>a,It=Zt.trustedTypes,De=It?It.createPolicy("lit-html",{createHTML:a=>a}):void 0,Xt="$lit$",q=`lit$${Math.random().toFixed(9).slice(2)}$`,Qt="?"+q,Ai=`<${Qt}>`,V=document,ct=()=>V.createComment(""),ut=a=>a===null||typeof a!="object"&&typeof a!="function",te=Array.isArray,Ke=a=>te(a)||typeof a?.[Symbol.iterator]=="function",Jt=`[ 	
\f\r]`,dt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Fe=/-->/g,We=/>/g,j=RegExp(`>|${Jt}(?:([^\\s"'>=/]+)(${Jt}*=${Jt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),je=/'/g,Ue=/"/g,Ge=/^(?:script|style|textarea|title)$/i,ee=a=>(s,...t)=>({_$litType$:a,strings:s,values:t}),o=ee(1),Is=ee(2),Cs=ee(3),K=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Ve=new WeakMap,U=V.createTreeWalker(V,129);function Ye(a,s){if(!te(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return De!==void 0?De.createHTML(s):s}var Je=(a,s)=>{let t=a.length-1,e=[],i,r=s===2?"<svg>":s===3?"<math>":"",n=dt;for(let l=0;l<t;l++){let d=a[l],u,p,m=-1,g=0;for(;g<d.length&&(n.lastIndex=g,p=n.exec(d),p!==null);)g=n.lastIndex,n===dt?p[1]==="!--"?n=Fe:p[1]!==void 0?n=We:p[2]!==void 0?(Ge.test(p[2])&&(i=RegExp("</"+p[2],"g")),n=j):p[3]!==void 0&&(n=j):n===j?p[0]===">"?(n=i??dt,m=-1):p[1]===void 0?m=-2:(m=n.lastIndex-p[2].length,u=p[1],n=p[3]===void 0?j:p[3]==='"'?Ue:je):n===Ue||n===je?n=j:n===Fe||n===We?n=dt:(n=j,i=void 0);let h=n===j&&a[l+1].startsWith("/>")?" ":"";r+=n===dt?d+Ai:m>=0?(e.push(u),d.slice(0,m)+Xt+d.slice(m)+q+h):d+q+(m===-2?l:h)}return[Ye(a,r+(a[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},ht=class a{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let r=0,n=0,l=s.length-1,d=this.parts,[u,p]=Je(s,t);if(this.el=a.createElement(u,e),U.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=U.nextNode())!==null&&d.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(Xt)){let g=p[n++],h=i.getAttribute(m).split(q),_=/([.?@])?(.*)/.exec(g);d.push({type:1,index:r,name:_[2],strings:h,ctor:_[1]==="."?St:_[1]==="?"?Tt:_[1]==="@"?Et:Y}),i.removeAttribute(m)}else m.startsWith(q)&&(d.push({type:6,index:r}),i.removeAttribute(m));if(Ge.test(i.tagName)){let m=i.textContent.split(q),g=m.length-1;if(g>0){i.textContent=It?It.emptyScript:"";for(let h=0;h<g;h++)i.append(m[h],ct()),U.nextNode(),d.push({type:2,index:++r});i.append(m[g],ct())}}}else if(i.nodeType===8)if(i.data===Qt)d.push({type:2,index:r});else{let m=-1;for(;(m=i.data.indexOf(q,m+1))!==-1;)d.push({type:7,index:r}),m+=q.length-1}r++}}static createElement(s,t){let e=V.createElement("template");return e.innerHTML=s,e}};function G(a,s,t=a,e){if(s===K)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,r=ut(s)?void 0:s._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(a),i._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=G(a,i._$AS(a,s.values),i,e)),s}var Ct=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??V).importNode(t,!0);U.currentNode=i;let r=U.nextNode(),n=0,l=0,d=e[0];for(;d!==void 0;){if(n===d.index){let u;d.type===2?u=new Q(r,r.nextSibling,this,s):d.type===1?u=new d.ctor(r,d.name,d.strings,this,s):d.type===6&&(u=new Ht(r,this,s)),this._$AV.push(u),d=e[++l]}n!==d?.index&&(r=U.nextNode(),n++)}return U.currentNode=V,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},Q=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=G(this,s,t),ut(s)?s===c||s==null||s===""?(this._$AH!==c&&this._$AR(),this._$AH=c):s!==this._$AH&&s!==K&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):Ke(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==c&&ut(this._$AH)?this._$AA.nextSibling.data=s:this.T(V.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=ht.createElement(Ye(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new Ct(i,this),n=r.u(this.options);r.p(t),this.T(n),this._$AH=r}}_$AC(s){let t=Ve.get(s.strings);return t===void 0&&Ve.set(s.strings,t=new ht(s)),t}k(s){te(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let r of s)i===t.length?t.push(e=new a(this.O(ct()),this.O(ct()),this,this.options)):e=t[i],e._$AI(r),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=ze(s).nextSibling;ze(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},Y=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,r){this.type=1,this._$AH=c,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=c}_$AI(s,t=this,e,i){let r=this.strings,n=!1;if(r===void 0)s=G(this,s,t,0),n=!ut(s)||s!==this._$AH&&s!==K,n&&(this._$AH=s);else{let l=s,d,u;for(s=r[0],d=0;d<r.length-1;d++)u=G(this,l[e+d],t,d),u===K&&(u=this._$AH[d]),n||=!ut(u)||u!==this._$AH[d],u===c?s=c:s!==c&&(s+=(u??"")+r[d+1]),this._$AH[d]=u}n&&!i&&this.j(s)}j(s){s===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},St=class extends Y{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===c?void 0:s}},Tt=class extends Y{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==c)}},Et=class extends Y{constructor(s,t,e,i,r){super(s,t,e,i,r),this.type=5}_$AI(s,t=this){if((s=G(this,s,t,0)??c)===K)return;let e=this._$AH,i=s===c&&e!==c||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,r=s!==c&&(e===c||i);i&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Ht=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){G(this,s)}},Ze={M:Xt,P:q,A:Qt,C:1,L:Je,R:Ct,D:Ke,V:G,I:Q,H:Y,N:Tt,U:Et,B:St,F:Ht},Pi=Zt.litHtmlPolyfillSupport;Pi?.(ht,Q),(Zt.litHtmlVersions??=[]).push("3.3.3");var Xe=(a,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let r=t?.renderBefore??null;e._$litPart$=i=new Q(s.insertBefore(ct(),r),r,void 0,t??{})}return i._$AI(a),i};var ie=globalThis,$=class extends O{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Xe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}};$._$litElement$=!0,$.finalized=!0,ie.litElementHydrateSupport?.({LitElement:$});var Mi=ie.litElementPolyfillSupport;Mi?.({LitElement:$});(ie.litElementVersions??=[]).push("4.2.2");var Qe=a=>(...s)=>({_$litDirective$:a,values:s}),Lt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var{I:Ds}=Ze;var Ri={},ti=(a,s=Ri)=>a._$AH=s;var ei=Qe(class extends Lt{constructor(){super(...arguments),this.key=c}render(a,s){return this.key=a,s}update(a,[s,t]){return s!==this.key&&(ti(a),this.key=s),t}});function tt(a){return a?.band_photo_id??a?.photo_ids?.[0]}var pt=["first","second","final"],se=8*1024*1024,f={data:a=>a.callWS({type:"vitola/data"}),subscribe:(a,s)=>a.connection.subscribeMessage(s,{type:"vitola/subscribe"}),create:(a,s,t)=>a.callWS({type:"vitola/create",record_type:s,values:t}),update:(a,s,t,e)=>a.callWS({type:"vitola/update",record_type:s,record_id:t,values:e}),remove:(a,s,t)=>a.callWS({type:"vitola/delete",record_type:s,record_id:t}),addPurchase:(a,s,t,e)=>a.callWS({type:"vitola/add_purchase",purchase:s,placements:t,...e?{new_cigar:e}:{}}),addOrder:(a,s)=>a.callWS({type:"vitola/add_order",lines:s}),move:(a,s,t,e,i,r)=>a.callWS({type:"vitola/move",holding_id:s,humidor_id:t,shelf:e,compartment:i,quantity:r}),takeOut:(a,s,t,e,i)=>a.callWS({type:"vitola/remove",holding_id:s,quantity:t,reason:e,...i?{to:i}:{}}),adjust:(a,s,t)=>a.callWS({type:"vitola/adjust",holding_id:s,quantity:t}),logReview:(a,s,t={})=>a.callWS({type:"vitola/log_review",review:s,...t}),conditions:(a,s)=>a.callWS({type:"vitola/conditions",...s}),settings:(a,s)=>a.callWS({type:"vitola/settings",values:s}),readLink:(a,s)=>a.callWS({type:"vitola/read_link",url:s}),linkImage:(a,s)=>a.callWS({type:"vitola/link_image",url:s}),importStart:a=>a.callWS({type:"vitola/import/start"}),importPreview:(a,s)=>a.callWS({type:"vitola/import/preview",session:s}),importCommit:(a,s,t)=>a.callWS({type:"vitola/import/commit",session:s,...t}),importCancel:(a,s)=>a.callWS({type:"vitola/import/cancel",session:s}),importUndo:(a,s)=>a.callWS({type:"vitola/import/undo",import_id:s}),async importFile(a,s,t,e){for(let i=0;i<t.size||i===0;i+=se){let r=t.slice(i,i+se),n=`/api/vitola/import/${s}?name=${encodeURIComponent(t.name)}&offset=${i}`,l=await a.fetchWithAuth(n,{method:"POST",body:r});if(!l.ok){let d=await l.json().catch(()=>({}));throw new Error(d.message||l.statusText)}if(e(Math.min(i+se,t.size)),t.size===0)break}},async download(a,s){let{path:t}=await a.callWS({type:"auth/sign_path",path:`/api/vitola/export/${s}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(a,s,t,e="photo.jpg"){let i=new FormData;i.append("file",s,e),i.append("kind",t);let r=await a.fetchWithAuth("/api/vitola/photos",{method:"POST",body:i});if(!r.ok){let n=await r.json().catch(()=>({}));throw new Error(n.message||(r.status===413?"The photo is too large":r.statusText))}return r.json()}},At=class{constructor(s){this.data=s;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;s.humidors.forEach(t=>this.humidors.set(t.id,t)),s.stores.forEach(t=>this.stores.set(t.id,t)),s.cigars.forEach(t=>this.cigars.set(t.id,t)),s.purchases.forEach(t=>this.purchases.set(t.id,t)),s.places.forEach(t=>this.places.set(t.id,t)),s.reviews.forEach(t=>this.reviews.set(t.id,t)),s.photos.forEach(t=>this.photos.set(t.id,t)),s.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(s){return this.data.reviews.filter(t=>!s||t.cigar_id===s).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(s){let t=s.filter(e=>e.score!=null);return t.length?t.reduce((e,i)=>e+(i.score??0),0)/t.length:null}get flavorGroups(){let s=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...s,["mine",t]]:s}cigarOf(s){let t=this.purchases.get(s.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(s){return this.data.holdings.filter(t=>t.humidor_id===s)}holdingsOf(s){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===s)}stock(s){return this.holdingsOf(s).reduce((t,e)=>t+e.quantity,0)}};var b=a=>a?[a.brand,a.line,a.vitola_name].filter(Boolean).join(" "):"Unknown cigar",re=a=>a.config.unit_system.length==="mi";function Mt(a,s){return s==null?"":re(a)?`${R(s/25.4,2)}\u2033`:`${R(s,0)} mm`}function mt(a,s){return[Mt(a,s.length_mm),s.ring_gauge?`${s.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var R=(a,s)=>{let t=10**s;return Math.round(a*t)/t},x=a=>a?a.replace(/_/g," ").replace(/^\w/,s=>s.toUpperCase()):"";function Ni(a){return a.into_humidor_on||a.received_on||a.created_at.slice(0,10)}function ii(a){let s=new Date(Ni(a)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-s.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function M(a,s,t){if(s==null)return"";try{return new Intl.NumberFormat(a.locale?.language||a.language,{style:"currency",currency:t||a.config.currency||"USD"}).format(s)}catch{return`${s} ${t??""}`.trim()}}function N(a,s){return s?new Date(s+"T00:00:00").toLocaleDateString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric"}):""}var gt=()=>{let a=new Date,s=t=>String(t).padStart(2,"0");return`${a.getFullYear()}-${s(a.getMonth()+1)}-${s(a.getDate())}`},si=a=>{try{return new URL(a).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function y(a){return a&&typeof a=="object"&&"message"in a?String(a.message):String(a)}function J(a,s){if(s==null)return"";let t=Number(a.score_scale),e=R(s*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var Rt=(a,s)=>s==null?null:R(s*Number(a.score_scale)/100,1),ri=(a,s)=>s==null?null:s*100/Number(a.score_scale),Pt=a=>String(a).padStart(2,"0");function ne(a){let s=a?new Date(a):new Date;return`${s.getFullYear()}-${Pt(s.getMonth()+1)}-${Pt(s.getDate())}T${Pt(s.getHours())}:${Pt(s.getMinutes())}`}var ae=a=>new Date(a).toISOString();function et(a,s){return s?new Date(s).toLocaleString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var it={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function vt(a,s){if(s.value==null||s.value==="")return"";if(a==="condition")return x(String(s.value).replace(/-/g,"_"));let t=s.unit?s.unit==="%"||s.unit.startsWith("\xB0")?s.unit:` ${s.unit}`:"",e=`${s.value}${t}`;return s.min!=null&&s.max!=null&&s.min!==s.max&&(e+=` (${s.min}\u2013${s.max})`),e}var I=w`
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
`;var Oi=24*3600,qi=12*3600*1e3,oe=new Map;function ni(a,s,t){let e=`/api/vitola/photos/${s}${t==="thumb"?"/thumb":""}`,i=oe.get(e);if(i&&Date.now()-i.at<qi)return i.url;let r=a.callWS({type:"auth/sign_path",path:e,expires:Oi}).then(n=>n.path);return r.catch(()=>oe.delete(e)),oe.set(e,{at:Date.now(),url:r}),r}var Bi=/image\/avif/i,zi=15*1024*1024;async function Di(a){if(!Bi.test(a.type)&&a.size<=zi)return a;try{return await Fi(a)}catch{return a}}async function Fi(a){let s=await createImageBitmap(a),t=Math.min(1,3e3/Math.max(s.width,s.height)),e=document.createElement("canvas");return e.width=Math.round(s.width*t),e.height=Math.round(s.height*t),e.getContext("2d").drawImage(s,0,0,e.width,e.height),new Promise((i,r)=>e.toBlob(n=>n?i(n):r(new Error("Could not read the photo")),"image/jpeg",.9))}var le=class extends ${constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",ni(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await ni(this.hass,this.photoId,"full")}render(){return o`
      ${this._src?o`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:o`<div class="blank"></div>`}
      ${this._full?o`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:c}
    `}static{this.styles=w`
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
  `}};k("vitola-photo",le);var de=class extends ${constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,i=[...e.files??[]];this.max&&(i=i.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let r of i){this._busy++;try{let n=await f.upload(this.hass,await Di(r),this.kind,r.name);this.emit([...this.photoIds,n.id])}catch(n){this._error=y(n)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?c:o`
      <div class="grid">
        ${this.photoIds.map(t=>o`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?o`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(e=>e!==t))}>✕</button>`:c}
          </div>`)}
        ${this._busy?o`<div class="cell busy muted">Uploading…</div>`:c}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?o`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:c}
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
    `}static{this.styles=[I,w`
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
    `]}};k("vitola-photos",de);var ue=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],Wi=["triple_cap","pigtail","flag","sweet_tip"],ji=["mild","mild_medium","medium","medium_full","full"],ce=class extends ${constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,e){this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}text(t,e,i="",r=!1){return o`<label class="field ${r?"wide":""}">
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
        ${i.map(l=>o`<option value=${l} ?selected=${l===n}>${x(l)}</option>`)}
      </select>
    </label>`}render(){let t=re(this.hass),e=this.values.length_mm,i=e==null?"":String(t?R(e/25.4,3):R(e,1));return o`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",ue)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${i}
          @input=${r=>{let n=r.target.value,l=parseFloat(n);this.set("length_mm",n===""||isNaN(l)?null:R(t?l*25.4:l,1))}}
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
      ${this.select("cap","Cap",Wi,"Plain")}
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
      ${this.select("strength","Strength",ji)}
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
    </div>`}static{this.styles=[I,w`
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
    `]}};k("vitola-cigar-fields",ce);var Ui="/vitola";function Vi(a){switch(a.view){case"humidors":return"";case"cigar":return`/cigar/${a.id}`;case"purchase":return a.cigarId?`/purchase/cigar/${a.cigarId}`:a.humidorId?`/purchase/humidor/${a.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${a.id}/edit`;case"humidor-form":return a.id?`/humidor/${a.id}`:"/humidor/new";case"cigar-form":return`/cigar/${a.id}/edit`;case"journal":return"/journal";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return a.id?`/place/${a.id}`:"/place/new";case"review":return`/review/${a.id}`;case"count":return`/count/${a.id}`;case"count-history":return`/counts/${a.humidorId}`;case"review-form":return a.id?`/review/${a.id}/edit`:a.holdingId?`/review/new/holding/${a.holdingId}`:a.purchaseId?`/review/new/purchase/${a.purchaseId}${a.humidorId?`/${a.humidorId}`:""}`:a.cigarId?`/review/new/cigar/${a.cigarId}`:"/review/new"}}function ai(a){let s=a.split("/").filter(Boolean);return s[0]==="cigar"&&s[1]?s[2]==="edit"?{view:"cigar-form",id:s[1]}:{view:"cigar",id:s[1]}:s[0]==="purchase"?s[1]==="cigar"&&s[2]?{view:"purchase",cigarId:s[2]}:s[1]==="humidor"&&s[2]?{view:"purchase",humidorId:s[2]}:s[1]&&s[2]==="edit"?{view:"purchase-edit",id:s[1]}:{view:"purchase"}:s[0]==="journal"?{view:"journal"}:s[0]==="count"&&s[1]?{view:"count",id:s[1]}:s[0]==="counts"&&s[1]?{view:"count-history",humidorId:s[1]}:s[0]==="settings"?s[1]==="import"?{view:"import"}:{view:"settings"}:s[0]==="place"&&s[1]?s[1]==="new"?{view:"place-form"}:{view:"place-form",id:s[1]}:s[0]==="review"&&s[1]==="new"?s[2]==="holding"&&s[3]?{view:"review-form",holdingId:s[3]}:s[2]==="purchase"&&s[3]?{view:"review-form",purchaseId:s[3],humidorId:s[4]}:s[2]==="cigar"&&s[3]?{view:"review-form",cigarId:s[3]}:{view:"review-form"}:s[0]==="review"&&s[1]?s[2]==="edit"?{view:"review-form",id:s[1]}:{view:"review",id:s[1]}:s[0]==="humidor"&&s[1]?s[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:s[1]}:{view:"humidors"}}function v(a,s,t=!1){let e=Ui+Vi(s);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function S(a){history.state?.vitola?history.back():v(a,{view:"humidors"},!0)}var he=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await f.update(this.hass,"cigar",this.cigarId,e),S(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:i,updated_at:r,...n}=t;this._values={...n}}}render(){return this._values?o`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>S(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:o`<div class="card">This cigar was deleted.</div>`}static{this.styles=[I]}};k("vitola-cigar-form",he);var oi="",st=(a,s)=>`${a}${oi}${s}`;function Ki(a){let[s="",t=""]=a.split(oi);return{shelf:s,compartment:t}}var ft=(a,s)=>s&&a?.compartments?.[s]||[],Nt=(a,s)=>[a,a?s:null].filter(Boolean).join(" \xB7 ");function Ot(a,s,t){if(!a?.shelves.length)return c;let e=st(s.shelf,s.shelf?s.compartment:"");return o`<label class="field">
    Shelf
    <select @change=${i=>t(Ki(i.target.value))}>
      <option value=${st("","")} ?selected=${!s.shelf}>No shelf</option>
      ${a.shelves.map(i=>o`<option value=${st(i,"")} ?selected=${e===st(i,"")}>${i}</option>
          ${ft(a,i).map(r=>o`<option value=${st(i,r)} ?selected=${e===st(i,r)}>${i} › ${r}</option>`)}`)}
    </select>
  </label>`}var pe=class extends ${constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await f.remove(this.hass,"cigar",this.cigarId),S(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=y(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return o`<div class="card">This cigar was deleted.</div>`;let e=this.index.holdingsOf(t.id),i=e.reduce((l,d)=>l+d.quantity,0),r=this.index.data.purchases.filter(l=>l.cigar_id===t.id).sort((l,d)=>(d.received_on??d.created_at).localeCompare(l.received_on??l.created_at)),n=[["Shape",[x(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",x(t.cap)],["Size",mt(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",x(t.strength)]].filter(([,l])=>l);return o`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?o`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:c}
          <div class="grow">
            <h2>${b(t)}</h2>
            <span class="muted">${i} in stock${t.low_stock_threshold!=null&&i<=t.low_stock_threshold?o` · <span class="bad">low</span>`:c}</span>
          </div>
          <button class="link" @click=${()=>v(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${n.length?o`<dl>${n.map(([l,d])=>o`<dt>${l}</dt><dd>${d}</dd>`)}</dl>`:c}
        ${t.notes?o`<p class="notes">${t.notes}</p>`:c}
        ${t.photo_ids.length?o`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:c}
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
      ${this._smoked?o`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${()=>v(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              Review it
            </button>
          </div>`:c}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${()=>v(this,{view:"purchase",cigarId:t.id})}>Add more</button>
        </div>
        ${e.length?e.map(l=>this.renderHolding(l)):o`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${r.map(l=>{let d=l.store_id?this.index.stores.get(l.store_id):void 0,u=l.price_total!=null?l.price_total/l.quantity:null;return o`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${l.quantity} × ${x(l.packaging)}${d?o` · ${d.name}`:c}
              </span>
              <span>${M(this.hass,l.price_total,l.currency)}</span>
            </div>
            <div class="muted">
              ${N(this.hass,l.received_on??l.ordered_on??l.created_at.slice(0,10))}
              ${u!=null?o` · ${M(this.hass,u,l.currency)} each`:c}
              ${l.smoked_count?o` · ${l.smoked_count} smoked`:c}
              ${l.given_away_count?o` · ${Gi(l)}`:c}
              ${l.written_off_count?o` · ${l.written_off_count} written off`:c}
              ${l.order_id?o` · ${Yi(this.index,l)}`:c}
              ${l.box_code?o` · box ${l.box_code}`:c}
              ${l.product_url?o` · <a href=${l.product_url} target="_blank" rel="noreferrer">link</a>`:c}
            </div>
            <div class="actions small">
              <button class="link" @click=${()=>v(this,{view:"purchase-edit",id:l.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(l.id,l.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!r.length&&!this.index.reviewsOf(t.id).length?o`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:c}
    `}renderHolding(t){let e=this.index.humidors.get(t.humidor_id),i=this.index.purchases.get(t.purchase_id),r=this._open?.holdingId===t.id?this._open.action:null;return o`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${e?.name??"?"}${t.shelf?o` · ${Nt(t.shelf,t.compartment)}`:c}</div>
          <div class="muted">${ii(i)}</div>
        </div>
        <span class="count">${t.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>v(this,{view:"review-form",holdingId:t.id})}>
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
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await f.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),i=this.index.averageScore(e),r=this.index.settings;return o`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${i!=null?o` <span class="muted normal">· average ${J(r,i)}</span>`:c}
        </h3>
        <button class="link" @click=${()=>v(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(n=>o`<div class="review" @click=${()=>v(this,{view:"review",id:n.id})}>
              <div class="grow">
                <div>${n.favorite?o`<span class="star">★</span> `:c}${N(this.hass,n.started_at.slice(0,10))}${n.place_id?o` · ${this.index.places.get(n.place_id)?.name??""}`:c}</div>
                ${n.summary?o`<div class="muted clip">${n.summary}</div>`:c}
              </div>
              ${n.score!=null?o`<span class="score">${J(r,n.score)}</span>`:c}
            </div>`):o`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),i=(e?.shelves??[]).flatMap(d=>[{shelf:d,compartment:""},...ft(e,d).map(u=>({shelf:d,compartment:u}))]),r=d=>d.shelf===(t.shelf??"")&&d.compartment===(t.compartment??""),n=i.find(d=>d.shelf===t.shelf&&!r(d))??i.find(d=>!r(d));if(n)return{humidorId:t.humidor_id,...n};let l=this.index.data.humidors.find(d=>!d.archived&&d.id!==t.humidor_id);return l?{humidorId:l.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let i=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...i,quantity:e==="give"?1:t.quantity},this._giveTo=""}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return o`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${i=>this._moveTo={...this._moveTo,humidorId:i.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(i=>!i.archived).map(i=>o`<option value=${i.id} ?selected=${i.id===this._moveTo.humidorId}>${i.name}</option>`)}
        </select>
      </label>
      ${Ot(e,this._moveTo,i=>this._moveTo={...this._moveTo,...i})}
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
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>f.remove(this.hass,"purchase",t))}static{this.styles=[I,w`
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
    `]}};function Gi(a){let s=[...new Set((a.given_away??[]).map(t=>t.to).filter(Boolean))];return`${a.given_away_count} given away${s.length?` (to ${s.join(", ")})`:""}`}function Yi(a,s){let t=a.data.purchases.filter(i=>i.order_id===s.order_id&&i.id!==s.id).length,e=s.order_number?`order ${s.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}k("vitola-cigar-view",pe);var A={start:(a,s,t)=>a.callWS({type:"vitola/count/start",humidor_id:s,shelf:t}),get:(a,s)=>a.callWS({type:"vitola/count/get",count_id:s}),set:(a,s,t,e)=>a.callWS({type:"vitola/count/set",count_id:s,rows:t,...e!=null?{step:e}:{}}),addRow:(a,s,t,e,i,r)=>a.callWS({type:"vitola/count/add_row",count_id:s,shelf:t,compartment:e,cigar_id:i,counted:r}),removeRow:(a,s,t)=>a.callWS({type:"vitola/count/remove_row",count_id:s,row_id:t}),refresh:(a,s)=>a.callWS({type:"vitola/count/refresh",count_id:s}),discard:(a,s)=>a.callWS({type:"vitola/count/discard",count_id:s}),apply:(a,s)=>a.callWS({type:"vitola/count/apply",count_id:s}),undo:(a,s)=>a.callWS({type:"vitola/count/undo",count_id:s})},qt=(a,s)=>(a.data.counts??[]).filter(t=>t.humidor_id===s),Bt=(a,s)=>qt(a,s).find(t=>t.status==="open"),li=(a,s)=>qt(a,s).filter(t=>t.status==="applied").sort((t,e)=>(e.applied_at??"").localeCompare(t.applied_at??""))[0],di=a=>(a.data.counts??[]).filter(s=>s.status==="applied").sort((s,t)=>(t.applied_at??"").localeCompare(s.applied_at??""))[0];function P(a,s,t){return a?s?`${a} \xB7 ${s}`:a:t&&!t.shelves.length?"In the humidor":"Outside any shelf"}var z=a=>a.shelf?`Shelf ${a.shelf}`:"Whole humidor";function Z(a,s){if(!s)return"";let t=Math.floor((Date.now()-new Date(s).getTime())/864e5),e=new Intl.RelativeTimeFormat(a.locale?.language||a.language,{numeric:"auto"});return t<1?"today":t<14?e.format(-t,"day"):t<60?e.format(-Math.floor(t/7),"week"):t<730?e.format(-Math.floor(t/30.44),"month"):e.format(-Math.floor(t/365),"year")}var ci=(a,s)=>a.shelf===s.shelf&&a.compartment===s.compartment;function me(a,s){let t=[],e=s.shelf?[s.shelf]:a.shelves;for(let i of e){let r=a.compartments?.[i]??[];(!r.length||s.rows.some(n=>n.shelf===i&&!n.compartment))&&t.push({shelf:i,compartment:null}),r.forEach(n=>t.push({shelf:i,compartment:n}))}s.shelf||t.push({shelf:null,compartment:null});for(let i of s.rows){let r={shelf:i.shelf,compartment:i.compartment};t.some(n=>ci(n,r))||t.push(r)}return t}var ge=(a,s)=>a.rows.filter(t=>ci(t,s)),zt=(a,s,t)=>s===a.humidor_id&&(a.shelf==null||t===a.shelf);function Dt(a){let s=new Map;for(let t of a.rows)if(!(t.counted==null||t.counted>=t.expected))for(let e of t.resolutions){if(e.action!=="moved"||e.humidor_id!==a.humidor_id)continue;let i=e.shelf||null,r=i&&e.compartment||null;if(!zt(a,a.humidor_id,i))continue;let n=a.rows.find(l=>l.cigar_id===t.cigar_id&&l.shelf===i&&l.compartment===r);n&&n!==t&&s.set(n.id,(s.get(n.id)??0)+(e.quantity||0))}return s}var B=(a,s)=>a.counted==null?0:a.counted-a.expected-(s.get(a.id)??0),_t=["smoked","given_away","moved","written_off"],bt=["moved_here","still_here","quantity"],$t={smoked:"Smoked",given_away:"Given away",moved:"Moved",written_off:"Lost or damaged",moved_here:"Moved here",still_here:"Still here",quantity:"Bought more"};function yt(a,s,t){return a.holdingsOf(t).filter(e=>!zt(s,e.humidor_id,e.shelf)).sort((e,i)=>i.quantity-e.quantity)}var rt=(a,s)=>a.data.purchases.filter(t=>t.cigar_id===s).sort((t,e)=>(e.received_on??e.created_at).localeCompare(t.received_on??t.created_at));function nt(a,s,t){return t==="smoked"?s.smoked_count-a.data.reviews.filter(e=>e.purchase_id===s.id).length:t==="given_away"?s.given_away_count:s.written_off_count??0}function ui(a,s,t,e){if(e<0)return[{action:"smoked",quantity:-e}];if(e===0)return[];let i=yt(a,s,t.cigar_id)[0];if(i)return[{action:"moved_here",quantity:e,holding_id:i.id}];let r=Object.keys(t.holdings).map(n=>a.holdings.get(n)?.purchase_id).find(Boolean);return[{action:"quantity",quantity:e,purchase_id:r??rt(a,t.cigar_id)[0]?.id??null}]}function Ft(a,s){if(s===0)return!0;let t=s<0?_t:bt;return a.resolutions.length>0&&a.resolutions.every(e=>t.includes(e.action)&&e.quantity>=1)&&a.resolutions.reduce((e,i)=>e+i.quantity,0)===Math.abs(s)}var ve=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_error:{state:!0},_busy:{state:!0}}}render(){let t=this.index.humidors.get(this.humidorId),e=Bt(this.index,this.humidorId),i=qt(this.index,this.humidorId).filter(n=>n.status!=="open").sort((n,l)=>(l.applied_at??"").localeCompare(n.applied_at??"")),r=di(this.index);return o`
      <div class="row summary">
        <span class="grow muted">${t?.name??i[0]?.humidor_name??""}</span>
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
      ${e?o`<div class="card row">
            <span class="grow">A count is open (${z(e)}, started ${Z(this.hass,e.started_at)}).</span>
            <button class="primary" @click=${()=>v(this,{view:"count",id:e.id})}>Resume</button>
          </div>`:c}
      ${i.length?i.map(n=>this.renderCount(n,n.id===r?.id)):o`<p class="muted">No counts yet.</p>`}
    `}renderCount(t,e){return o`<div class="card ${t.status==="undone"?"undone":""}">
      <div class="row">
        <div class="grow">
          <h2>${et(this.hass,t.applied_at)}</h2>
          <div class="muted">
            ${z(t)} · ${t.rows_checked} ${t.rows_checked===1?"row":"rows"} checked
            ${t.applied_by_name?o` · ${t.applied_by_name}`:c}
          </div>
        </div>
        ${t.status==="undone"?o`<span class="chip">Undone</span>`:o`<span class="chip">${t.differences.length?`${t.differences.length} off`:"All matched"}</span>`}
      </div>
      ${t.differences.map(i=>this.renderDifference(i))}
      ${e?o`<div class="actions">
            <button class="danger" ?disabled=${this._busy} @click=${()=>this.undo(t)}>Undo this count</button>
          </div>`:c}
    </div>`}renderDifference(t){let e=this.index.humidors.get(this.humidorId);return o`<div class="diff">
      <div class="row">
        <span class="grow">${t.cigar}</span>
        <span class="muted">${t.expected} → ${t.counted}</span>
      </div>
      <div class="muted">
        ${P(t.shelf,t.compartment,e)}${t.found?" \xB7 found":""}${t.moved_in?` \xB7 ${t.moved_in} moved here in this count`:""}
      </div>
      ${t.resolutions.length?o`<ul>
            ${t.resolutions.map(i=>o`<li>${this.partText(i)}</li>`)}
          </ul>`:c}
    </div>`}partText(t){let e=`${t.quantity} ${t.quantity===1?"stick":"sticks"}`;switch(t.action){case"smoked":return`${e} smoked without a review${t.on?`, ${t.on}`:""}`;case"given_away":return`${e} given away${t.to?` to ${t.to}`:""}`;case"written_off":return`${e} written off (${t.reason??"unknown"})`;case"moved":return`${e} moved to ${t.humidor??"another humidor"}${t.shelf?` \xB7 ${P(t.shelf,t.compartment??null)}`:""}`;case"moved_here":{let i=t.from_spot;return`${e} moved here from ${i?`${i.humidor??""}${i.shelf?` \xB7 ${P(i.shelf,i.compartment)}`:""}`:"elsewhere"}`}case"still_here":return`${e} still here, no longer ${($t[t.from??""]??"").toLowerCase()}`;case"quantity":return`${e} more than the purchase said; quantity raised`}return e}async undo(t){if(confirm("Undo this count? Every stick it changed goes back to how it was before.")){this._busy=!0,this._error="";try{await A.undo(this.hass,t.id)}catch(e){this._error=y(e)}finally{this._busy=!1}}}static{this.styles=[I,w`
      .summary {
        margin: 0 4px 8px;
      }
      .undone {
        opacity: 0.6;
      }
      .diff {
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
        margin-top: 10px;
      }
      ul {
        margin: 4px 0 0;
        padding-left: 20px;
        font-size: 14px;
      }
    `]}};k("vitola-count-history",ve);function E(a,s,t,e={}){let i=e.label??(n=>x(String(n))),r=e.clearable??!0;return o`<div class="segmented" role="group">
    ${a.map(n=>o`<button
        type="button"
        aria-pressed=${n===s?"true":"false"}
        @click=${()=>t(n===s&&r?null:n)}
      >
        ${i(n)}
      </button>`)}
  </div>`}var Wt=o`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" /></svg>`,fe=class extends ${constructor(){super(...arguments);this._step=0;this._error="";this._busy=!1;this._finder=!1;this._query="";this._seq=0;this._loaded="";this.recount=async()=>{let t=this._view;if(!t)return;let e=t.changed;if(this._busy=!0,await this.call(()=>A.refresh(this.hass,t.count.id))){let i=this._view.count,n=this.steps(i).findIndex(l=>e.some(d=>d.shelf===l.shelf&&d.compartment===l.compartment));n>=0&&this.goTo(n)}this._busy=!1};this.apply=async()=>{let t=this._view;if(t){this._busy=!0,this._error="";try{this._done=await A.apply(this.hass,t.count.id)}catch(e){this._error=y(e),await this.fetch(!1)}finally{this._busy=!1}}};this.discard=async()=>{let t=this._view;if(!(!t||!confirm("Discard this count? Nothing in stock has changed.")))try{await A.discard(this.hass,t.count.id),v(this,{view:"humidors"},!0)}catch(e){this._error=y(e)}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},countId:{attribute:!1},_view:{state:!0},_step:{state:!0},_error:{state:!0},_busy:{state:!0},_finder:{state:!0},_query:{state:!0},_done:{state:!0}}}willUpdate(t){t.has("countId")&&this.countId!==this._loaded?(this._loaded=this.countId,this._view=void 0,this._done=void 0,this.fetch(!0)):t.has("index")&&this._view&&!this._done&&this.fetch(!1)}async fetch(t){await this.call(()=>A.get(this.hass,this.countId),t)}async call(t,e=!1){let i=++this._seq;try{let r=await t();return i===this._seq&&(this._view=r,e&&(this._step=Math.min(r.count.step,this.steps(r.count).length))),this._error="",!0}catch(r){return this._error=y(r),i===this._seq&&r?.code==="not_found"&&(this._view=void 0),!1}}get humidor(){return this._view?this.index.humidors.get(this._view.count.humidor_id):void 0}steps(t){let e=this.index.humidors.get(t.humidor_id);return e?me(e,t):[]}edit(t){let e=this._view;if(!e)return;let i=e.count.rows.map(r=>{let n=t.find(l=>l.row.id===r.id);return n?{...r,..."counted"in n?{counted:n.counted??null}:{},...n.resolutions?{resolutions:n.resolutions}:{}}:r});this._view={...e,count:{...e.count,rows:i}},this.call(()=>A.set(this.hass,e.count.id,t.map(({row:r,...n})=>({id:r.id,...n}))))}setCount(t,e){this.edit([{row:t,counted:Math.max(0,e)}])}goTo(t){let e=this._view;e&&(this._step=t,this._finder=!1,window.scrollTo?.({top:0}),this.call(()=>A.set(this.hass,e.count.id,[],t)))}render(){if(this._done)return this.renderDone(this._done);let t=this._view;if(!t)return this._error?o`<div class="error-box">${this._error}</div>
            <button @click=${()=>v(this,{view:"humidors"},!0)}>Back to humidors</button>`:o`<p class="muted">Loading…</p>`;let e=t.count;if(e.status!=="open")return o`<div class="card">
        <p>This count is finished.</p>
        <button @click=${()=>v(this,{view:"count-history",humidorId:e.humidor_id})}>Past counts</button>
      </div>`;let i=this.humidor;if(!i)return o`<div class="card">
        <p>The humidor of this count is gone.</p>
        <button class="danger" @click=${this.discard}>Discard count</button>
      </div>`;let r=me(i,e),n=Math.min(this._step,r.length);return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
      ${t.changed.length?this.renderChanged(t.changed,i):c}
      ${n<r.length?this.renderStep(e,i,r,n):this.renderReview(e,i,r)}
      <div class="leave">
        <button class="link" @click=${()=>v(this,{view:"humidors"})}>Leave for later</button>
        <button class="link danger" @click=${this.discard}>Discard count</button>
      </div>
    `}renderChanged(t,e){return o`<div class="card warn" role="alert">
      <h2>Stock changed since you started</h2>
      <p class="muted">These were smoked, moved or added while the count was open. Count them again before applying.</p>
      <ul>
        ${t.map(i=>o`<li>${i.cigar} · ${P(i.shelf,i.compartment,e)}: ${i.before} → ${i.after}</li>`)}
      </ul>
      <button class="primary" ?disabled=${this._busy} @click=${this.recount}>Count these again</button>
    </div>`}renderStep(t,e,i,r){let n=i[r],l=ge(t,n).sort((p,m)=>b(this.index.cigars.get(p.cigar_id)).localeCompare(b(this.index.cigars.get(m.cigar_id)))),d=l.filter(p=>p.counted==null),u=t.rows.filter(p=>p.counted!=null).length;return o`
      <div class="card head">
        <div class="row">
          <div class="grow">
            <div class="muted">${e.name} · ${z(t)}</div>
            <h2>${P(n.shelf,n.compartment,e)}</h2>
          </div>
          <span class="chip">${r+1} of ${i.length}</span>
        </div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax=${i.length} aria-valuenow=${r+1}>
          <span style="width:${(r+1)/i.length*100}%"></span>
        </div>
        <div class="muted small">${u} of ${t.rows.length} rows counted</div>
      </div>
      <div class="card">
        ${l.length?l.map(p=>this.renderRow(p)):o`<p class="muted">Vitola lists nothing here. Anything you find, add below.</p>`}
        <div class="spot-actions">
          ${d.length?o`<button class="primary wide" @click=${()=>this.edit(d.map(p=>({row:p,counted:p.expected})))}>
                ${Wt} All correct here
              </button>`:c}
          <button class="wide" @click=${()=>this._finder=!this._finder} aria-expanded=${this._finder?"true":"false"}>
            Add a found cigar
          </button>
        </div>
        ${this._finder?this.renderFinder(t,n):c}
      </div>
      <div class="bottom">
        <button ?disabled=${r===0} @click=${()=>this.goTo(r-1)}>Back</button>
        <button class="primary" @click=${()=>this.goTo(r+1)}>
          ${r+1<i.length?"Next":"Review"}
        </button>
      </div>
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),i=tt(e),r=t.counted!=null&&t.counted===t.expected,n=t.counted!=null?t.counted-t.expected:0,l=t.counted??t.expected;return o`<div class="crow ${t.counted==null?"":r?"is-ok":"is-diff"}">
      <div class="row">
        ${i?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${i}></vitola-photo>`:o`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${b(e)}${t.found?o` <span class="chip">found</span>`:c}</div>
          <div class="muted">
            ${e&&mt(this.hass,e)?o`${mt(this.hass,e)} · `:c}expected ${t.expected}
            ${t.counted!=null&&!r?o` · <span class="bad">${n>0?"+":"\u2212"}${Math.abs(n)}</span>`:c}
          </div>
        </div>
        ${t.found&&!t.expected?o`<button class="link" aria-label="Remove" @click=${()=>this.removeRow(t)}>Remove</button>`:c}
      </div>
      <div class="controls">
        <button
          class="tick"
          aria-pressed=${r?"true":"false"}
          @click=${()=>this.edit([{row:t,counted:r?null:t.expected}])}
        >
          ${Wt} Correct
        </button>
        <div class="stepper" role="group" aria-label="Counted">
          <button aria-label="One fewer" ?disabled=${l<=0} @click=${()=>this.setCount(t,l-1)}>−</button>
          <input
            type="number"
            inputmode="numeric"
            min="0"
            aria-label="Counted"
            .value=${t.counted==null?"":String(t.counted)}
            placeholder=${String(t.expected)}
            @change=${d=>{let u=d.target.value;this.edit([{row:t,counted:u===""?null:Math.max(0,parseInt(u,10)||0)}])}}
          />
          <button aria-label="One more" @click=${()=>this.setCount(t,l+1)}>+</button>
        </div>
      </div>
    </div>`}async removeRow(t){let e=this._view;e&&await this.call(()=>A.removeRow(this.hass,e.count.id,t.id))}renderFinder(t,e){let i=this._query.trim().toLowerCase(),r=new Set(ge(t,e).map(l=>l.cigar_id)),n=this.index.data.cigars.filter(l=>!r.has(l.id)).map(l=>({c:l,elsewhere:yt(this.index,t,l.id).reduce((d,u)=>d+u.quantity,0)})).filter(({c:l})=>!i||b(l).toLowerCase().includes(i)).sort((l,d)=>+(d.elsewhere>0)-+(l.elsewhere>0)||b(l.c).localeCompare(b(d.c))).slice(0,30);return o`<div class="finder">
      <input
        type="search"
        placeholder="Find a cigar"
        aria-label="Find a cigar"
        .value=${this._query}
        @input=${l=>this._query=l.target.value}
      />
      ${n.map(({c:l,elsewhere:d})=>o`<button class="pick" @click=${()=>this.addFound(e,l.id)}>
          <span class="grow">${b(l)}</span>
          <span class="muted">${d?`${d} elsewhere`:"none in stock"}</span>
        </button>`)}
      <p class="muted">
        Not in Vitola?
        <button class="link" @click=${()=>v(this,{view:"purchase",humidorId:t.humidor_id})}>Add purchase</button>
        — put it on ${P(e.shelf,e.compartment,this.humidor)}; the count will ask for it again.
      </p>
    </div>`}async addFound(t,e){let i=this._view;i&&(this._finder=!1,this._query="",await this.call(()=>A.addRow(this.hass,i.count.id,t.shelf,t.compartment,e,1)))}updated(){let t=this._view;if(!t||t.count.status!=="open"||this._done)return;let e=this.steps(t.count);if(this._step<e.length)return;let i=Dt(t.count),r=t.count.rows.filter(n=>n.counted!=null).map(n=>({row:n,n:B(n,i)})).filter(({row:n,n:l})=>l!==0&&!Ft(n,l)).map(({row:n,n:l})=>this.kindFits(n,l)?n.resolutions.length===1?{row:n,resolutions:[{...n.resolutions[0],quantity:Math.abs(l)}]}:null:{row:n,resolutions:ui(this.index,t.count,n,l)}).filter(n=>n!==null);r.length&&this.edit(r)}kindFits(t,e){let i=e<0?_t:bt;return t.resolutions.length>0&&t.resolutions.every(r=>i.includes(r.action))}renderReview(t,e,i){let r=Dt(t),n=t.rows.filter(h=>h.counted==null),l=h=>i.findIndex(_=>_.shelf===h.shelf&&_.compartment===h.compartment),d=t.rows.filter(h=>h.counted!=null&&B(h,r)!==0).sort((h,_)=>l(h)-l(_)),u=t.rows.filter(h=>h.counted!=null&&h.counted!==h.expected).length,p=t.rows.filter(h=>h.counted!=null&&B(h,r)===0&&(r.get(h.id)??0)>0),m=!n.length&&d.every(h=>Ft(h,B(h,r)))&&!this._view?.changed.length,g=i.findIndex(h=>n.some(_=>_.shelf===h.shelf&&_.compartment===h.compartment));return o`
      <div class="card head">
        <div class="muted">${e.name} · ${z(t)} · started ${Z(this.hass,t.started_at)}</div>
        <h2>Review</h2>
        <div class="muted">${t.rows.length} rows · ${u} ${u===1?"difference":"differences"}</div>
      </div>
      ${n.length?o`<div class="card warn">
            ${n.length} ${n.length===1?"row isn't":"rows aren't"} counted yet.
            <button class="link" @click=${()=>this.goTo(Math.max(0,g))}>Go there</button>
          </div>`:c}
      ${!d.length&&!n.length?o`<div class="card ok-card">
            <h2>${Wt} Everything matches</h2>
            <p class="muted">Vitola agrees with your hand count. Saving records the count.</p>
          </div>`:c}
      ${d.map(h=>this.renderDiff(t,e,h,B(h,r),r.get(h.id)??0))}
      ${p.length?o`<div class="card">
            <h3>Explained by moves in this count</h3>
            ${p.map(h=>o`<div class="muted">
                ${b(this.index.cigars.get(h.cigar_id))} · ${P(h.shelf,h.compartment,e)}: ${r.get(h.id)} moved here
              </div>`)}
          </div>`:c}
      <div class="bottom">
        <button @click=${()=>this.goTo(Math.max(0,i.length-1))}>Back</button>
        <button class="primary" ?disabled=${!m||this._busy} @click=${this.apply}>
          ${d.length?"Apply count":"Save count"}
        </button>
      </div>
    `}renderDiff(t,e,i,r,n){let l=this.index.cigars.get(i.cigar_id),d=i.resolutions,u=d.reduce((g,h)=>g+h.quantity,0),p=Ft(i,r),m=g=>this.edit([{row:i,resolutions:g}]);return o`<div class="card diff">
      <div class="row">
        <div class="grow">
          <div class="name">${b(l)}</div>
          <div class="muted">
            ${P(i.shelf,i.compartment,e)} · expected ${i.expected}, counted ${i.counted}
            ${n?o` · ${n} moved here`:c}
          </div>
        </div>
        <span class="chip ${r<0?"minus":"plus"}">${Math.abs(r)} ${r<0?"missing":"extra"}</span>
      </div>
      <h3>${r<0?"What happened to them?":"Where did they come from?"}</h3>
      ${d.map((g,h)=>this.renderPart(t,i,r,g,h,m))}
      ${p?c:o`<div class="bad small">Reasons cover ${u} of ${Math.abs(r)}.</div>`}
      ${Math.abs(r)>1&&d.length<Math.abs(r)?o`<button class="link" @click=${()=>m(this.split(d,r))}>Split over another reason</button>`:c}
    </div>`}split(t,e){let i=t.map(u=>({...u})),r=i.reduce((u,p)=>p.quantity>u.quantity?p:u,i[0]);r&&r.quantity>1&&(r.quantity-=1);let n=new Set(i.map(u=>u.action)),l=e<0?_t:bt,d=l.find(u=>!n.has(u))??l[0];return[...i,{action:d,quantity:r&&r.quantity>=1?1:Math.abs(e)}]}renderPart(t,e,i,r,n,l){let d=e.resolutions,u=m=>l(d.map((g,h)=>h===n?{...g,...m}:g)),p=i<0?_t:bt;return o`<div class="part">
      ${d.length>1?o`<div class="row">
            <div class="stepper small" role="group" aria-label="Sticks">
              <button aria-label="One fewer" ?disabled=${r.quantity<=1} @click=${()=>u({quantity:r.quantity-1})}>−</button>
              <span class="qty">${r.quantity}</span>
              <button aria-label="One more" @click=${()=>u({quantity:r.quantity+1})}>+</button>
            </div>
            <span class="grow muted">${r.quantity===1?"stick":"sticks"}</span>
            <button class="link" @click=${()=>l(d.filter((m,g)=>g!==n))}>Remove</button>
          </div>`:c}
      ${E(p,r.action,m=>m&&u(this.fresh(t,e,m,r.quantity)),{clearable:!1,label:m=>$t[m]})}
      ${this.renderDetails(t,e,r,u,l,n)}
    </div>`}fresh(t,e,i,r){let n={action:i,quantity:r};if(i==="moved_here"&&(n.holding_id=yt(this.index,t,e.cigar_id)[0]?.id??null),i==="quantity"){let l=Object.keys(e.holdings).map(d=>this.index.holdings.get(d)?.purchase_id).find(Boolean);n.purchase_id=l??rt(this.index,e.cigar_id)[0]?.id??null}if(i==="still_here"){let l=rt(this.index,e.cigar_id).find(d=>["smoked","given_away","written_off"].some(u=>nt(this.index,d,u)>0));n.purchase_id=l?.id??null,n.from=l?["smoked","given_away","written_off"].find(d=>nt(this.index,l,d)>0)??null:null}if(i==="written_off"&&(n.reason="unknown"),i==="moved"){let l=this.index.data.humidors.find(d=>d.id!==t.humidor_id&&!d.archived);n.humidor_id=l?.id??t.humidor_id}return n}renderDetails(t,e,i,r,n,l){let d=u=>o`<label class="field">
      ${u}
      <input type="date" .value=${i.on??""} @change=${p=>r({on:p.target.value||null})} />
    </label>`;switch(i.action){case"smoked":return o`<div class="fields">${d("Smoked on (optional)")}</div>
          <div class="muted small">Counts as smoked; no review is made.</div>`;case"given_away":return o`<div class="fields">
          <label class="field">
            To (optional)
            <input .value=${i.to??""} @change=${u=>r({to:u.target.value})} />
          </label>
          ${d("On (optional)")}
        </div>`;case"written_off":return o`${E(["lost","damaged","unknown"],i.reason??"unknown",u=>u&&r({reason:u}),{clearable:!1})}
          <div class="fields">${d("Noticed on (optional)")}</div>
          <div class="muted small">Written off: still bought and paid for, never counted as smoked.</div>`;case"moved":return this.renderMoveTo(t,e,i,r);case"moved_here":return this.renderMoveFrom(t,e,i,r,n,l);case"still_here":return this.renderStillHere(e,i,r);case"quantity":{let u=rt(this.index,e.cigar_id);return o`<label class="field">
            Purchase
            <select @change=${p=>r({purchase_id:p.target.value})}>
              ${u.map(p=>o`<option value=${p.id} ?selected=${p.id===i.purchase_id}>${this.purchaseText(p.id)}</option>`)}
            </select>
          </label>
          <div class="muted small">Its quantity goes up. The total paid stays, so the price per stick falls.</div>`}}}purchaseText(t){let e=this.index.purchases.get(t);if(!e)return"";let i=e.store_id?this.index.stores.get(e.store_id)?.name:"",r=e.received_on??e.ordered_on??e.created_at.slice(0,10);return[`${e.quantity} bought`,N(this.hass,r),i].filter(Boolean).join(" \xB7 ")}renderMoveTo(t,e,i,r){let n=[];for(let u of this.index.data.humidors.filter(p=>!p.archived||p.id===t.humidor_id)){let p=(m,g)=>{if(u.id===t.humidor_id&&m===e.shelf&&g===e.compartment)return;let h=zt(t,u.id,m);n.push({value:JSON.stringify([u.id,m,g]),text:`${u.name}${m?` \xB7 ${P(m,g)}`:""}${h?" (in this count)":""}`,inCount:h})};p(null,null);for(let m of u.shelves){p(m,null);for(let g of u.compartments?.[m]??[])p(m,g)}}let l=JSON.stringify([i.humidor_id??null,i.shelf||null,i.shelf&&i.compartment||null]),d=n.find(u=>u.value===l);return o`<label class="field">
        Moved to
        <select
          @change=${u=>{let[p,m,g]=JSON.parse(u.target.value);r({humidor_id:p,shelf:m,compartment:g})}}
        >
          ${d?c:o`<option selected disabled value="">Pick where</option>`}
          ${n.map(u=>o`<option value=${u.value} ?selected=${u.value===l}>${u.text}</option>`)}
        </select>
      </label>
      ${d?.inCount?o`<div class="muted small">Count them there too; that row needs no reason then.</div>`:c}`}renderMoveFrom(t,e,i,r,n,l){let d=Dt(t),u=yt(this.index,t,e.cigar_id),p=t.rows.filter(g=>g.id!==e.id&&g.cigar_id===e.cigar_id&&B(g,d)<0),m=g=>{let h=this.index.holdings.get(g);return h?`${this.index.humidors.get(h.humidor_id)?.name??""}${h.shelf?` \xB7 ${P(h.shelf,h.compartment??null)}`:""} \xB7 ${h.quantity} there`:""};return!u.length&&!p.length?o`<div class="muted small">This cigar has no stock anywhere else. Pick "Still here" or "Bought more".</div>`:o`<label class="field">
      Came from
      <select
        @change=${g=>{let h=g.target.value;if(h.startsWith("row:")){let _=t.rows.find(Pe=>Pe.id===h.slice(4)),T=-B(_,d),C=Math.min(i.quantity,T),Ae=[{action:"moved",quantity:C,humidor_id:t.humidor_id,shelf:e.shelf,compartment:e.compartment}];T>C&&Ae.push({action:"smoked",quantity:T-C}),this.edit([{row:_,resolutions:Ae},{row:e,resolutions:e.resolutions.filter((Pe,wi)=>wi!==l)}])}else r({holding_id:h})}}
      >
        ${i.holding_id?c:o`<option selected disabled value="">Pick where</option>`}
        ${p.map(g=>o`<option value=${`row:${g.id}`}>
            ${P(g.shelf,g.compartment,this.humidor)} (${-B(g,d)} short in this count)
          </option>`)}
        ${u.map(g=>o`<option value=${g.id} ?selected=${g.id===i.holding_id}>${m(g.id)}</option>`)}
      </select>
    </label>`}renderStillHere(t,e,i){let r=["smoked","given_away","written_off"],n=rt(this.index,t.cigar_id).filter(u=>r.some(p=>nt(this.index,u,p)>0));if(!n.length)return o`<div class="muted small">No stick of this cigar is marked smoked, given away or written off that could be taken back.</div>`;let l=this.index.purchases.get(e.purchase_id??"")??n[0],d=r.filter(u=>nt(this.index,l,u)>0);return o`<label class="field">
        Purchase
        <select @change=${u=>i({purchase_id:u.target.value,from:null})}>
          ${n.map(u=>o`<option value=${u.id} ?selected=${u.id===l.id}>${this.purchaseText(u.id)}</option>`)}
        </select>
      </label>
      <div class="muted small">It was marked as</div>
      ${E(d,e.from??null,u=>i({purchase_id:l.id,from:u}),{clearable:!1,label:u=>`${$t[u]??u} (${nt(this.index,l,u)})`})}
      ${e.from==null?o`<div class="bad small">Pick one.</div>`:c}
      <div class="muted small">A smoke that has a review stays smoked.</div>`}renderDone(t){let e=t.differences.length;return o`<div class="card ok-card">
      <h2>${Wt} Count ${e?"applied":"saved"}</h2>
      <p>
        ${t.rows_checked} ${t.rows_checked===1?"row":"rows"} checked,
        ${e?`${e} ${e===1?"difference":"differences"} put right`:"everything matched"}.
        ${t.humidor_name} now matches your hand count.
      </p>
      <div class="actions">
        <button @click=${()=>v(this,{view:"count-history",humidorId:t.humidor_id},!0)}>Past counts</button>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>Done</button>
      </div>
    </div>`}static{this.styles=[I,w`
      .head h2 {
        margin: 2px 0 8px;
      }
      .progress {
        height: 6px;
        border-radius: 3px;
        background: var(--divider-color);
        overflow: hidden;
        margin-bottom: 6px;
      }
      .progress span {
        display: block;
        height: 100%;
        background: var(--primary-color);
        transition: width 0.2s;
      }
      .small {
        font-size: 13px;
      }
      svg {
        width: 20px;
        height: 20px;
        fill: currentColor;
        vertical-align: -4px;
      }
      .crow {
        padding: 12px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .crow:last-of-type {
        border-bottom: none;
      }
      .name {
        font-weight: 500;
      }
      .thumb {
        width: 44px;
        height: 44px;
        flex: none;
        border-radius: 6px;
      }
      .thumb.blank {
        background: var(--secondary-background-color);
      }
      .controls {
        display: flex;
        gap: 10px;
        margin-top: 10px;
      }
      .tick {
        flex: 1;
        min-height: 48px;
        font-size: 16px;
        border-radius: 24px;
        color: var(--primary-text-color);
      }
      .tick[aria-pressed="true"] {
        background: var(--success-color, #43a047);
        border-color: var(--success-color, #43a047);
        color: #fff;
      }
      .is-diff .tick {
        border-color: var(--warning-color, #ffa600);
      }
      .stepper {
        display: flex;
        align-items: center;
        border: 1px solid var(--divider-color);
        border-radius: 24px;
        overflow: hidden;
      }
      .stepper button {
        border: none;
        border-radius: 0;
        width: 48px;
        min-height: 48px;
        font-size: 22px;
        padding: 0;
        color: var(--primary-text-color);
      }
      .stepper input {
        width: 52px;
        border: none;
        border-radius: 0;
        text-align: center;
        background: transparent;
        padding: 0;
        min-height: 48px;
        -moz-appearance: textfield;
      }
      .stepper input::-webkit-inner-spin-button,
      .stepper input::-webkit-outer-spin-button {
        -webkit-appearance: none;
      }
      .is-diff .stepper {
        border-color: var(--warning-color, #ffa600);
      }
      .stepper.small button {
        width: 40px;
        min-height: 36px;
      }
      .qty {
        min-width: 28px;
        text-align: center;
        font-weight: 500;
      }
      .spot-actions {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 12px;
      }
      .wide {
        min-height: 48px;
        font-size: 15px;
      }
      .finder {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: 12px;
      }
      .pick {
        display: flex;
        gap: 8px;
        align-items: center;
        text-align: left;
        min-height: 48px;
        color: var(--primary-text-color);
        border-radius: 12px;
      }
      .bottom {
        position: sticky;
        bottom: 0;
        z-index: 1;
        display: flex;
        gap: 12px;
        padding: 12px 0 calc(12px + env(safe-area-inset-bottom));
        background: var(--primary-background-color);
      }
      .bottom button {
        flex: 1;
        min-height: 52px;
        font-size: 16px;
        border-radius: 26px;
      }
      .leave {
        display: flex;
        justify-content: space-between;
        margin-top: 8px;
      }
      .warn {
        border-color: var(--warning-color, #ffa600);
      }
      .warn ul {
        padding-left: 20px;
        margin: 8px 0 12px;
      }
      .ok-card h2 {
        color: var(--success-color, #43a047);
      }
      .diff h3 {
        margin-top: 12px;
      }
      .chip.minus {
        background: rgba(219, 68, 55, 0.15);
        color: var(--error-color, #db4437);
      }
      .chip.plus {
        background: rgba(255, 166, 0, 0.18);
        color: var(--primary-text-color);
      }
      .part {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px dashed var(--divider-color);
      }
      h3 + .part {
        border-top: none;
      }
      .part .field {
        margin-bottom: 0;
      }
    `]}};k("vitola-count-view",fe);var Ji=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],Zi=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],hi=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,notes:"",archived:!1}),_e=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((r,n)=>{let l=r.trim();if(!l)return;t.push(l);let d=(this._comps[n]??[]).map(u=>u.trim()).filter(Boolean);d.length&&(e[l]=d)});let i={...this._v,shelves:t,compartments:e};if(!i.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await f.update(this.hass,"humidor",this.humidorId,i):await f.create(this.hass,"humidor",i),S(this)}catch(r){this._error=y(r)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await f.remove(this.hass,"humidor",this.humidorId),S(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...n}=t;this._v={...hi(),...n,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(l=>[...t.compartments?.[l]??[]])}else this._v=hi()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,i)=>e.name.localeCompare(i.name))}entitySelect(t,e,i){let r=this._v[t],n=this.sensors(i);return r&&!n.some(l=>l.id===r)&&n.unshift({id:r,name:r}),o`<label class="field wide">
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
              ${Ji.map(i=>o`<option value=${i} ?selected=${i===t.type}>${x(i)}</option>`)}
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
                  @input=${d=>this.setComp(r,l,d.target.value)}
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
              ${Zi.map(i=>o`<option value=${i} ?selected=${i===t.humidification}>${x(i).replace("Boveda ","Boveda ")}</option>`)}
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
                <button @click=${()=>this.set("humidification_changed_on",gt())}>Changed today</button>
              </div>`:c}
        </div>
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${i=>this.set("notes",i.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        ${e?o`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>Delete</button>`:c}
        <span class="grow"></span>
        <button @click=${()=>S(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${e?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,e){let i=[...this._v.shelves];[i[t+e],i[t]]=[i[t],i[t+e]];let r=[...this._comps];[r[t+e],r[t]]=[r[t]??[],r[t+e]??[]],this._comps=r,this.set("shelves",i)}removeShelf(t){this._comps=this._comps.filter((e,i)=>i!==t),this.set("shelves",this._v.shelves.filter((e,i)=>i!==t))}setComps(t,e){let i=[...this._comps];for(;i.length<=t;)i.push([]);i[t]=e,this._comps=i}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,i){this.setComps(t,(this._comps[t]??[]).map((r,n)=>n===e?i:r))}moveComp(t,e){let i=[...this._comps[t]??[]];[i[e-1],i[e]]=[i[e],i[e-1]],this.setComps(t,i)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((i,r)=>r!==e))}static{this.styles=[I,w`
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
    `]}};k("vitola-humidor-form",_e);var pi=a=>[...a.values()].sort((s,t)=>s.name.localeCompare(t.name));function mi(a,s){let t=new Map;for(let e of[...s.shelves,""]){let i=new Map([["",new Map]]);for(let r of ft(s,e))i.set(r,new Map);t.set(e,i)}for(let e of a.holdingsIn(s.id)){let i=a.cigarOf(e);if(!i)continue;let r=t.get(e.shelf??"")??t.get(""),n=r.get(e.compartment??"")??r.get(""),l=n.get(i.id)??{cigarId:i.id,name:b(i),count:0};l.count+=e.quantity,n.set(i.id,l)}return[...t.entries()].filter(([e,i])=>e!==""||i.get("").size).map(([e,i])=>({name:e,loose:pi(i.get("")),compartments:[...i.entries()].filter(([r])=>r!=="").map(([r,n])=>({name:r,lines:pi(n)}))}))}var gi=(a,s)=>a.holdingsIn(s.id).reduce((t,e)=>t+e.quantity,0);function vi(a,s){if(!s.humidity_entity)return null;let t=parseFloat(a[s.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<s.target_humidity_min||t>s.target_humidity_max)}}function fi(a,s){if(!s.temperature_entity)return null;let t=a[s.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var be=class extends ${constructor(){super(...arguments);this._open=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidor:{attribute:!1},_open:{state:!0},_busy:{state:!0},_error:{state:!0}}}render(){let t=this.humidor,e=Bt(this.index,t.id),i=li(this.index,t.id);return o`
      <div class="row bar">
        <span class="muted grow">
          ${e?o`Count open since ${Z(this.hass,e.started_at)}`:i?o`Last counted ${Z(this.hass,i.applied_at)}${i.shelf?` (${i.shelf})`:""}`:"Never counted"}
        </span>
        ${e?o`<button class="primary" @click=${()=>v(this,{view:"count",id:e.id})}>Resume count</button>`:o`<button aria-expanded=${this._open?"true":"false"} @click=${()=>this._open=!this._open}>Count</button>`}
      </div>
      ${this._open&&!e?o`<div class="sheet" role="menu">
            <p class="muted">Count what's really there, shelf by shelf. Nothing changes until you apply it.</p>
            <button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(null)}>
              Whole humidor
            </button>
            ${t.shelves.map(r=>o`<button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(r)}>
                Shelf ${r}
              </button>`)}
            ${i||this.index.data.counts?.some(r=>r.humidor_id===t.id&&r.status!=="open")?o`<button class="link" @click=${()=>v(this,{view:"count-history",humidorId:t.id})}>
                  Past counts
                </button>`:c}
            ${this._error?o`<div class="error-box">${this._error}</div>`:c}
          </div>`:c}
      ${e?o`<div class="muted small">${z(e)} · ${e.rows.filter(r=>r.counted!=null).length} of ${e.rows.length} counted</div>`:c}
    `}async start(t){this._busy=!0,this._error="";try{let{count:e}=await A.start(this.hass,this.humidor.id,t);v(this,{view:"count",id:e.id})}catch(e){this._error=y(e)}finally{this._busy=!1}}static{this.styles=[I,w`
      .bar {
        margin-top: 8px;
      }
      .sheet {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 8px;
        padding: 12px;
        border-radius: 12px;
        background: var(--secondary-background-color);
      }
      .sheet p {
        margin: 0 0 4px;
      }
      .choice {
        min-height: 48px;
        text-align: left;
        color: var(--primary-text-color);
        background: var(--card-background-color);
        border-radius: 12px;
      }
      .sheet .link {
        align-self: flex-start;
      }
      .small {
        font-size: 13px;
        margin-top: 2px;
      }
    `]}};k("vitola-count-start",be);var $e=class extends ${static{this.properties={hass:{attribute:!1},index:{attribute:!1}}}render(){let s=this.index.data.humidors.filter(e=>!e.archived);if(!s.length)return o`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let t=this.index.data.holdings.reduce((e,i)=>e+i.quantity,0);return o`
      <div class="row summary">
        <span class="muted grow">${t} sticks in ${s.length} ${s.length===1?"humidor":"humidors"}</span>
        <button class="link" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${s.map(e=>this.renderHumidor(e))}
    `}renderHumidor(s){let t=gi(this.index,s);return o`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${s.name}</h2>
          ${x(s.type).toLowerCase()!==s.name.toLowerCase()?o`<span class="muted">${x(s.type)}</span>`:c}
        </div>
        <button class="link" @click=${()=>v(this,{view:"humidor-form",id:s.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(s)} ${this.renderTemperature(s)}
        <div class="stat">
          <span class="value">${t}${s.capacity?o`<small> / ${s.capacity}</small>`:c}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      <vitola-count-start .hass=${this.hass} .index=${this.index} .humidor=${s}></vitola-count-start>
      ${mi(this.index,s).map(e=>o`
          ${s.shelves.length?o`<h3>${e.name||"No shelf"}</h3>`:c}
          ${e.loose.length||!e.compartments.length?this.renderLines(e.loose):c}
          ${e.compartments.map(i=>o`<div class="compartment">
              <h4>${i.name}</h4>
              ${this.renderLines(i.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>v(this,{view:"purchase",humidorId:s.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(s){if(!s.length)return o`<div class="muted empty-shelf">Empty</div>`;let t=i=>tt(this.index.cigars.get(i.cigarId)),e=s.some(t);return s.map(i=>o`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>v(this,{view:"cigar",id:i.cigarId})}
          @keydown=${r=>r.key==="Enter"&&v(this,{view:"cigar",id:i.cigarId})}
        >
          ${e?t(i)?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(i)}></vitola-photo>`:o`<span class="thumb"></span>`:c}
          <span class="grow">${i.name}</span><span class="count">${i.count}</span>
        </div>`)}renderHumidity(s){let t=vi(this.hass.states,s);if(!t)return c;let{value:e,out:i}=t;return o`<div class="stat">
      <span class="value ${i?"bad":""}">${isNaN(e)?"\u2014":`${Math.round(e)}%`}</span>
      <span class="muted">humidity · ${s.target_humidity_min}–${s.target_humidity_max}%</span>
    </div>`}renderTemperature(s){let t=fi(this.hass.states,s);if(!t)return c;let{value:e,unit:i}=t;return o`<div class="stat">
      <span class="value">${isNaN(e)?"\u2014":`${Math.round(e*10)/10}${i}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[I,w`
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
    `]}};k("vitola-humidors-view",$e);function _i(a,s){return new Intl.DateTimeFormat("en-CA",{timeZone:a.config.time_zone}).format(new Date(s))}var ye=class extends ${constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&f.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,i=[...e.files??[]];if(e.value="",!!i.length){this._error="",this._step="upload",this._total=i.reduce((r,n)=>r+n.size,0),this._sent=0;try{this._session&&await f.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await f.importStart(this.hass)).session;let r=0;for(let n of i)await f.importFile(this.hass,this._session,n,l=>this._sent=r+l),r+=n.size;this.start(await f.importPreview(this.hass,this._session))}catch(r){this._error=y(r),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${b(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let i=_i(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(n=>n.started_at&&_i(this.hass,n.started_at)===i)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,i=!1){return i?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(l=>this.ticked(l.key,this.stockReason(l),l.quantity<1)),i=t.smokes.filter(l=>this.ticked(l.key,this.smokeReason(l))),r=new Set([...e.map(l=>l.cigar),...i.map(l=>l.cigar)]),n=new Set(e.map(l=>l.box??""));return{stock:e,smokes:i,cigarKeys:r,boxKeys:n}}cigarFills(t,e){let i=this.index.cigars.get(e);if(!i)return[];let r=[];return!i.shape&&t.shape&&t.shape!=="other"&&r.push(`shape ${x(t.shape)}`),!i.vitola_name&&t.vitola_name&&r.push(`vitola name ${t.vitola_name}`),i.length_mm==null&&t.length_mm&&r.push(`length ${Mt(this.hass,t.length_mm)}`),i.ring_gauge==null&&t.ring_gauge&&r.push(`ring ${t.ring_gauge}`),!i.strength&&t.strength&&r.push(`strength ${x(t.strength)}`),!i.photo_ids.length&&!i.band_photo_id&&t.has_photo&&r.push("a photo"),r}async commit(){let{stock:t,smokes:e,cigarKeys:i,boxKeys:r}=this.chosen,n={currency:this._currency||null,boxes:Object.fromEntries([...r].map(l=>[l,{humidor_id:this._boxes[l]?.humidorId??null,shelf:this._boxes[l]?.shelf??null}])),cigars:Object.fromEntries([...i].map(l=>{let d=this._cigars[l];return[l,d.cigarId?{cigar_id:d.cigarId}:{brand:d.brand.trim(),line:d.line.trim(),vitola_name:d.vitolaName.trim(),shape:d.shape}]})),stock:t.map(l=>l.key),smokes:e.map(l=>l.key)};this._error="",this._step="saving";try{this._result=await f.importCommit(this.hass,this._session,n),this._step="done"}catch(l){this._error=y(l),this._step="preview"}}async undo(){if(this._result){this._error="";try{await f.importUndo(this.hass,this._result.id),v(this,{view:"settings"},!0)}catch(t){this._error=y(t)}}}render(){let t=this._error?o`<div class="error-box">${this._error}</div>`:c;switch(this._step){case"pick":return o`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return o`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return o`${t}${this.renderPreview()}`;case"done":return o`${t}${this.renderDone()}`}}renderPick(){return o`<div class="card">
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
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:i,cigarKeys:r,boxKeys:n}=this.chosen,l=[...r].filter(h=>!this._cigars[h].cigarId).length,d=e.reduce((h,_)=>h+_.quantity,0),u=[...r].some(h=>!this._cigars[h].cigarId&&!this._cigars[h].brand.trim()),p=this._step==="saving",m=this.index.data.humidors.filter(h=>!h.archived),g=[...this.index.cigars.values()].sort((h,_)=>b(h).localeCompare(b(_)));return o`
      ${n.size?o`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(h=>n.has(h.key)).map(h=>{let _=this._boxes[h.key],T=_.humidorId?this.index.humidors.get(_.humidorId):void 0;return o`<div class="item">
                  <div class="row"><strong class="grow">${h.name}</strong><span class="muted">${h.size?`${h.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${C=>this.setBox(h.key,{humidorId:C.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!_.humidorId}>New humidor “${h.name}”</option>
                        ${m.map(C=>o`<option value=${C.id} ?selected=${C.id===_.humidorId}>${C.name}</option>`)}
                      </select>
                    </label>
                    ${T?.shelves.length?o`<label class="field">
                          Shelf
                          <select @change=${C=>this.setBox(h.key,{..._,shelf:C.target.value||null})}>
                            <option value="" ?selected=${!_.shelf}>No shelf</option>
                            ${T.shelves.map(C=>o`<option value=${C} ?selected=${C===_.shelf}>${C}</option>`)}
                          </select>
                        </label>`:c}
                  </div>
                  ${T&&T.capacity==null&&h.size?o`<p class="muted fill">Fills in: capacity ${h.size}</p>`:c}
                </div>`})}
          </div>`:c}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(h=>r.has(h.key)).map(h=>{let _=this._cigars[h.key],T=_.cigarId?this.cigarFills(h,_.cigarId):[];return o`<div class="item">
              <div class="row"><strong class="grow">${h.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${C=>this.setCigar(h.key,{cigarId:C.target.value||null})}>
                    <option value="" ?selected=${!_.cigarId}>New cigar</option>
                    ${g.map(C=>o`<option value=${C.id} ?selected=${C.id===_.cigarId}>${b(C)}</option>`)}
                  </select>
                </label>
                ${_.cigarId?c:o`
                      ${this.text(h.key,"brand","Brand")} ${this.text(h.key,"line","Line")}
                      ${this.text(h.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${C=>this.setCigar(h.key,{shape:C.target.value||null})}>
                          <option value="" ?selected=${!_.shape}>—</option>
                          ${ue.map(C=>o`<option value=${C} ?selected=${C===_.shape}>${x(C)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${_.cigarId?o`<p class="muted fill">${T.length?`Fills in: ${T.join(", ")}`:"Nothing on it changes."}</p>`:h.length_mm||h.ring_gauge?o`<p class="muted fill">${[h.length_mm?Mt(this.hass,h.length_mm):"",h.ring_gauge?`ring ${h.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:c}
            </div>`})}
        ${r.size?c:o`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${h=>this._currency=h.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(h=>{let _=this.stockReason(h),T=t.boxes.find(C=>C.key===h.box);return this.tickRow(h.key,_,h.quantity<1,o`
            <span class="grow">${h.name}</span>
            <span class="muted">${h.quantity} · ${T?.name??"\u2014"}${h.added_on?` \xB7 ${N(this.hass,h.added_on)}`:""}${h.price?` \xB7 ${M(this.hass,h.price,this._currency||null)}`:""}${h.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(h=>this.tickRow(h.key,this.smokeReason(h),!1,o`
            <span class="grow">${h.name}</span>
            <span class="muted">${h.smoked_on?N(this.hass,h.smoked_on):""}${h.score!=null?` \xB7 ${h.score}`:""}${h.photos?" \xB7 photo":""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          Adds ${l} new cigar${l===1?"":"s"}, ${e.length} purchase${e.length===1?"":"s"}
          (${d} stick${d===1?"":"s"}) and ${i.length} review${i.length===1?"":"s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${()=>v(this,{view:"settings"},!0)}>Cancel</button>
          <button class="primary" ?disabled=${p||u||!(e.length+i.length)} @click=${this.commit}>
            ${p?"Importing\u2026":"Import"}
          </button>
        </div>
        ${u?o`<p class="bad">Every new cigar needs a brand.</p>`:c}
      </div>
    `}renderDone(){let t=this._result.counts;return o`<div class="card">
      <h3>Imported</h3>
      <p>
        ${t.humidors?`${t.humidors} humidor${t.humidors===1?"":"s"}, `:""}${t.cigars} cigar${t.cigars===1?"":"s"},
        ${t.purchases} purchase${t.purchases===1?"":"s"} (${t.sticks} sticks), ${t.reviews} review${t.reviews===1?"":"s"}
        and ${t.photos} photo${t.photos===1?"":"s"}${t.fields_filled?`; ${t.fields_filled} empty field${t.fields_filled===1?"":"s"} filled`:""}.
      </p>
      ${t.photos_skipped?o`<p class="muted">${t.photos_skipped} photo${t.photos_skipped===1?"":"s"} could not be read and ${t.photos_skipped===1?"was":"were"} left out.</p>`:c}
      <div class="actions">
        <button class="danger" @click=${this.undo}>Undo import</button>
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,i,r){let n=this.ticked(t,e,i);return o`<label class="tick ${i?"off":""}">
      <input type="checkbox" .checked=${n} ?disabled=${i} @change=${l=>this._ticks={...this._ticks,[t]:l.target.checked}} />
      <span class="grow">
        <span class="row wrap">${r}</span>
        ${e?o`<span class="reason">${e}</span>`:c}
      </span>
    </label>`}text(t,e,i){return o`<label class="field">
      ${i}
      <input .value=${this._cigars[t][e]} @input=${r=>this.setCigar(t,{[e]:r.target.value})} />
    </label>`}setCigar(t,e){this._cigars={...this._cigars,[t]:{...this._cigars[t],...e}}}setBox(t,e){this._boxes={...this._boxes,[t]:e}}static{this.styles=[I,w`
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
    `]}};k("vitola-import-view",ye);var xe=class extends ${constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),i=this.index.reviewsOf().filter(r=>{if(this._favorites&&!r.favorite||this._place&&r.place_id!==this._place||e!=null&&(Rt(this.index.settings,r.score)??-1)<e)return!1;if(t){let n=this.index.cigars.get(r.cigar_id);if(![b(n),n?.wrapper,r.summary,r.pairing_drink,...r.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&i.sort((r,n)=>(n.score??-1)-(r.score??-1)),i}render(){if(!this.index.data.reviews.length)return o`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>v(this,{view:"review-form"})}>Log a smoke</button>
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
        ${e.length} ${e.length===1?"smoke":"smokes"}${i!=null?o` · average ${r===100?Math.round(i*r/100):R(i*r/100,1)}`:c}
      </div>
      ${e.map(l=>this.renderRow(l))}
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.photo_ids[0]??tt(e);return o`<div class="card review" @click=${()=>v(this,{view:"review",id:t.id})}>
      ${r?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${n=>n.stopPropagation()}></vitola-photo>`:c}
      <div class="grow">
        <div class="name">${t.favorite?o`<span class="star">★</span> `:c}${b(e)}</div>
        <div class="muted">${[N(this.hass,t.started_at.slice(0,10)),i?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?o`<div class="muted clip">${t.summary}</div>`:c}
      </div>
      ${t.score!=null?o`<span class="score">${J(this.index.settings,t.score)}</span>`:c}
    </div>`}static{this.styles=[I,w`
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
    `]}};k("vitola-journal-view",xe);function at(a,s,t,e,i){let r=Object.values(a.states).filter(n=>e(n.entity_id,n.attributes)).map(n=>({id:n.entity_id,name:n.attributes.friendly_name||n.entity_id})).sort((n,l)=>n.name.localeCompare(l.name));return t&&!r.some(n=>n.id===t)&&r.unshift({id:t,name:t}),o`<label class="field wide">
    ${s}
    <select @change=${n=>i(n.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${r.map(n=>o`<option value=${n.id} ?selected=${n.id===t}>${n.name}</option>`)}
    </select>
  </label>`}var jt=(...a)=>(s,t)=>s.startsWith("sensor.")&&a.includes(t.device_class);var Xi=["indoor","outdoor","covered_outdoor"],bi=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),we=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await f.update(this.hass,"place",this.placeId,this._v):await f.create(this.hass,"place",this._v),S(this)}catch(t){this._error=y(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await f.remove(this.hass,"place",this.placeId),S(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...n}=t;this._v={...bi(),...n}}else this._v=bi()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return o`<label class="field">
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
        ${E(Xi,t.setting,i=>i&&this.set("setting",i),{clearable:!1})}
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
              ${at(this.hass,"Temperature",t.temperature_entity,jt("temperature"),i=>this.set("temperature_entity",i))}
              ${at(this.hass,"Humidity",t.humidity_entity,jt("humidity"),i=>this.set("humidity_entity",i))}
              ${at(this.hass,"PM2.5",t.pm25_entity,jt("pm25"),i=>this.set("pm25_entity",i))}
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

      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        ${this.placeId?o`<button class="danger" ?disabled=${this._busy||e>0} title=${e?`${e} reviews were smoked here`:""} @click=${this.deletePlace}>Delete</button>`:c}
        <span class="grow"></span>
        <button @click=${()=>S(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?"Save":"Add place"}</button>
      </div>
    `}static{this.styles=[I,w`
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
    `]}};k("vitola-place-form",we);var Qi=["single","pack","box","sampler","gift"],Ut=["pack","box","sampler"],ts={pack:"Packs",box:"Boxes",sampler:"Samplers"},es=["online","brick_and_mortar","duty_free","private"],H="__new__",X="__auto__",D="__given__",is=1,L=a=>parseInt(a,10)||0,ke=class extends ${constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===H&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===H||t.store===X?null:t.store,i=[];for(let[r,n]of this._lines.entries()){let l=this.toLine(n,r,e);if(typeof l=="string")return void(this._error=l);i.push(l)}this._busy=!0;try{if(t.store===H){let l=await f.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});i.forEach(d=>d.purchase.store_id=l.id),this._order={...t,store:l.id}}let{purchases:r}=await f.addOrder(this.hass,i),n=new Set(r.map(l=>l.cigar_id));v(this,n.size===1?{view:"cigar",id:r[0].cigar_id}:{view:"humidors"},!0)}catch(r){this._error=y(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._order&&(this._order={store:X,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:gt(),into_humidor_on:gt()},this._lines=[this.newLine(this.cigarId??"")])}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}newLine(t=""){return{key:is++,product_url:"",cigar:t||(this.index.data.cigars.length?"":H),newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((i,r)=>{if(r!==t)return i;let n={...i,...e};if(("packs"in e||"pack_size"in e||"packaging"in e)&&!n.quantityTyped){let l=L(n.pack_size);Ut.includes(n.packaging)&&l&&(n.quantity=String((L(n.packs)||1)*l))}return n.quantity!==i.quantity&&n.places.length===1&&(n={...n,places:[{...n.places[0],quantity:n.quantity}]}),n})}setPlace(t,e,i){let r=this._lines[t];this.setLine(t,{places:r.places.map((n,l)=>l===e?{...n,...i}:n)})}addPlace(t,e){let i=this._lines[t],r=i.places.reduce((u,p)=>u+L(p.quantity),0),n=Math.max(0,L(i.quantity)-r),l=i.places;if(e&&!n&&l.length===1){let u=Ut.includes(i.packaging)?L(i.pack_size):0,p=u&&u<L(l[0].quantity)?u:1;L(l[0].quantity)>p&&(l=[{...l[0],quantity:String(L(l[0].quantity)-p)}],n=p)}let d=e?D:i.places.find(u=>u.humidor_id!==D)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...l,{humidor_id:d,shelf:"",compartment:"",quantity:n?String(n):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((i,r)=>r!==e)})}removeLine(t){this._lines=this._lines.filter((e,i)=>i!==t)}input(t,e,i,r="text",n={}){return o`<label class="field ${n.class??""}">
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
    </label>`}orderInput(t,e,i="text",r={}){return this.input(this._order[t],n=>this.setOrder(t,n),e,i,r)}lineInput(t,e,i,r="text",n={}){return this.input(this._lines[t][e],l=>this.setLine(t,{[e]:l}),i,r,n)}render(){let t=this._order;if(!this.index.data.humidors.filter(u=>!u.archived).length)return o`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let i=this._lines.map(u=>si(u.product_url)).find(Boolean),r=i?this.index.data.stores.find(u=>(u.website??"").replace(/^www\./,"")===i):void 0,n=this._lines.length>1,l=this._lines.reduce((u,p)=>u+(p.packaging==="gift"?0:parseFloat(p.price_total)||0),0),d=this._lines.reduce((u,p)=>u+L(p.quantity),0);return o`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${u=>this.setOrder("store",u.target.value)}>
              <option value=${X} ?selected=${t.store===X}>
                ${i?r?`${r.name} (from link)`:`New: ${i} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(u=>o`<option value=${u.id} ?selected=${t.store===u.id}>${u.name}</option>`)}
              <option value=${H} ?selected=${t.store===H}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===H?o`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${u=>this.setOrder("new_store_kind",u.target.value)}>
                    ${es.map(u=>o`<option value=${u} ?selected=${t.new_store_kind===u}>${x(u)}</option>`)}
                  </select>
                </label>`:c}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((u,p)=>this.renderLine(u,p,n))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${n?o`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${d} sticks</span>
            ${l?o`<strong>${M(this.hass,l,t.currency)}</strong>`:c}
          </div>`:c}
      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>S(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${n?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let i=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((r,n)=>n===t?{...r,link:{...i,...e}}:r)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let i=await f.readLink(this.hass,e),r=this._lines[t],n={store:this._order.store===X&&!!(i.store_id||i.store_name),cigar:!!(i.cigar_id||i.cigar.brand)&&(r.cigar===""||r.cigar===H),pack:!!i.packaging&&!r.quantityTyped,price:i.price!=null&&!r.price_total,image:!1};this.setLink(t,{busy:!1,found:i,ticks:n})}catch(i){this.setLink(t,{busy:!1,error:y(i)})}}async applyLink(t){let e=this._lines[t].link,i=e?.found;if(!e||!i)return;let r=e.ticks,n=this._lines[t],l={};if(r.cigar)if(i.cigar_id)l.cigar=i.cigar_id;else{let d={...n.newCigar};for(let[u,p]of Object.entries(i.cigar)){let m=u;p!=null&&p!==""&&(d[m]==null||d[m]==="")&&(d[m]=p)}l.cigar=H,l.newCigar=d}if(r.pack&&i.packaging&&(l.packaging=i.packaging,i.packaging==="single"?l.quantity="1":i.pack_size&&(l.pack_size=String(i.pack_size),l.packs=n.packs||"1")),r.price&&i.price!=null&&(l.price_total=String(i.price)),this.setLine(t,l),r.price&&i.currency&&i.currency!==this._order.currency&&(this._lines.some((u,p)=>p!==t&&u.price_total)||this.setOrder("currency",i.currency)),r.store&&this._order.store===X&&(i.store_id?this.setOrder("store",i.store_id):i.store_name&&(this._order={...this._order,store:H,new_store_name:i.store_name,new_store_kind:"online",new_store_website:i.facts.domain??""})),r.image&&i.image_url&&(l.cigar??n.cigar)===H){this.setLink(t,{busy:!0});try{let d=await f.linkImage(this.hass,i.image_url),u=this._lines[t];this.setLine(t,{newCigar:{...u.newCigar,photo_ids:[...u.newCigar.photo_ids??[],d.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(d){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${y(d)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let i=t.link,r=i?.found,n=o`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||i?.busy} @click=${()=>this.readLink(e)}>
        ${i?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!r)return o`${n}${i?.error?o`<div class="wide error-box">${i.error}</div>`:c}`;let l=(h,_,T=!1)=>o`<label class="tick">
      <input
        type="checkbox"
        .checked=${i.ticks[h]&&!T}
        ?disabled=${T}
        @change=${C=>this.setLink(e,{ticks:{...i.ticks,[h]:C.target.checked}})}
      />
      <span>${_}</span>
    </label>`,d=r.cigar_id?this.index.cigars.get(r.cigar_id):void 0,u=r.store_id?this.index.stores.get(r.store_id)?.name:r.store_name,p=r.cigar,m=d?o`Cigar: <strong>${b(d)}</strong> (already in Vitola)`:o`New cigar: <strong>${[p.brand,p.line].filter(Boolean).join(" ")}</strong>${p.shape?`, ${x(p.shape)}`:""}${p.length_mm&&p.ring_gauge?`, ${p.length_mm} mm \xD7 ${p.ring_gauge}`:""}`,g=!r.cigar_id&&(i.ticks.cigar||t.cigar===H);return o`<div class="wide found">
      <div class="muted small">Found on ${r.facts.domain}: “${r.name||r.facts.product_name}”. Tick what to use:</div>
      ${u?l("store",o`Store: <strong>${u}</strong>${r.store_id?"":" (new)"}`,this._order.store!==X):c}
      ${p.brand||d?l("cigar",m):c}
      ${r.packaging?l("pack",o`${x(r.packaging)}${r.pack_size&&r.packaging!=="single"?` of ${r.pack_size}`:""}`):c}
      ${r.price!=null?l("price",o`Price: <strong>${M(this.hass,r.price,r.currency??this._order.currency)}</strong>`):c}
      ${r.image_url?l("image",o`Use the store's picture as a cigar photo${g?"":" (only for a new cigar)"}`,!g):c}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${i.busy} @click=${()=>this.applyLink(e)}>${i.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,i){let r=[...this.index.data.cigars].sort((m,g)=>b(m).localeCompare(b(g))),n=L(t.quantity),l=t.places.reduce((m,g)=>m+L(g.quantity),0),d=parseFloat(t.price_total),u=Ut.includes(t.packaging),p=t.places.some(m=>m.humidor_id===D);return o`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${i?`Cigar ${e+1}`:"Cigar"}</h3>
          ${i?o`<button class="link danger" @click=${()=>this.removeLine(e)}>Remove</button>`:c}
        </div>
        <div class="fields">
          ${this.lineInput(e,"product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(t,e)}
          <label class="field wide">
            Cigar *
            <select @change=${m=>this.setLine(e,{cigar:m.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${r.map(m=>o`<option value=${m.id} ?selected=${t.cigar===m.id}>${b(m)}</option>`)}
              <option value=${H} ?selected=${t.cigar===H}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===H?o`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${m=>this.setLine(e,{newCigar:m.target.values})}
            ></vitola-cigar-fields>`:c}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${m=>this.setLine(e,{packaging:m.target.value})}>
              ${Qi.map(m=>o`<option value=${m} ?selected=${t.packaging===m}>${x(m)}</option>`)}
            </select>
          </label>
          ${u?o`${this.lineInput(e,"packs",ts[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:c}
          ${this.input(t.quantity,m=>this.setLine(e,{quantity:m,quantityTyped:m!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?o`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:c}
        </div>
        ${!isNaN(d)&&n?o`<div class="muted">${M(this.hass,d/n,this._order.currency)} per stick</div>`:c}

        <h4>Put them in</h4>
        ${t.places.map((m,g)=>this.renderPlace(e,g,m,t.places.length))}
        <div class="row">
          <span class="grow muted ${n&&l!==n?"bad":""}">
            ${n?`${l} of ${n} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${p?c:o`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}renderPlace(t,e,i,r){let n=this.index.data.humidors.filter(p=>!p.archived),l=this.index.humidors.get(i.humidor_id),d=i.humidor_id===D,u=this._lines[t].places.some((p,m)=>m!==e&&p.humidor_id===D);return o`<div class="placement">
      <label class="field">
        ${d?"Where":"Humidor"}
        <select @change=${p=>this.setPlace(t,e,{humidor_id:p.target.value,shelf:"",compartment:""})}>
          ${n.map(p=>o`<option value=${p.id} ?selected=${p.id===i.humidor_id}>${p.name}</option>`)}
          ${u?c:o`<option value=${D} ?selected=${d}>Given away</option>`}
        </select>
      </label>
      ${d?o`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${i.to}
              @input=${p=>this.setPlace(t,e,{to:p.target.value})}
            />
          </label>`:l?.shelves.length?Ot(l,i,p=>this.setPlace(t,e,p)):o`<span></span>`}
      <label class="field qty">
        Sticks
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${i.quantity}
          @input=${p=>this.setPlace(t,e,{quantity:p.target.value})}
        />
      </label>
      ${r>1?o`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:c}
    </div>`}toLine(t,e,i){let r=this._order,n=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${n}Pick a cigar or add a new one.`;if(t.cigar===H&&!t.newCigar.brand?.trim())return`${n}The new cigar needs a brand.`;let l=L(t.quantity);if(l<1)return`${n}How many sticks?`;let d=m=>m.trim()===""?null:Number(m),u=t.places.filter(m=>m.humidor_id!==D).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:L(m.quantity)})),p=t.places.find(m=>m.humidor_id===D);return{purchase:{cigar_id:t.cigar===H?"new":t.cigar,store_id:i,product_url:t.product_url.trim()||null,order_number:r.order_number,packaging:t.packaging,pack_size:Ut.includes(t.packaging)?d(t.pack_size):null,quantity:l,price_total:t.packaging==="gift"?null:d(t.price_total),currency:r.currency.trim()||null,ordered_on:r.ordered_on||null,received_on:r.received_on||null,into_humidor_on:r.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes},placements:u,...t.cigar===H?{new_cigar:t.newCigar}:{},...p?{given_away:{quantity:L(p.quantity),to:p.to.trim()}}:{}}}static{this.styles=[I,w`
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
    `]}};k("vitola-purchase-form",ke);var ss=["single","pack","box","sampler","gift"],$i=["pack","box","sampler"],rs=["online","brick_and_mortar","duty_free","private"],yi="",Vt="__new__",F=a=>a==null?"":String(a),Ie=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===Vt&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=r=>r.trim()===""?null:Number(r),i={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:$i.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes};this._busy=!0;try{let r=t.store||null;if(t.store===Vt){let n=await f.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});r=n.id,this._f={...t,store:n.id}}await f.update(this.hass,"purchase",this.purchaseId,{...i,store_id:r}),S(this)}catch(r){this._error=y(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??yi,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:F(t.product_url),packaging:t.packaging,pack_size:F(t.pack_size),price_total:F(t.price_total),currency:F(t.currency),ordered_on:F(t.ordered_on),received_on:F(t.received_on),into_humidor_on:F(t.into_humidor_on),box_code:t.box_code,box_date:F(t.box_date),gifted_by:t.gifted_by,notes:t.notes})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,i="text",r={}){return o`<label class="field ${r.class??""}">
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
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return o`<div class="card">This purchase was deleted.</div>`;let i=this.index.cigars.get(t.cigar_id),r=$i.includes(e.packaging),n=parseFloat(e.price_total),l=[[yi,"None"],...this.index.data.stores.map(d=>[d.id,d.name]),[Vt,"New store\u2026"]];return o`
      <div class="card">
        <h3>${b(i)}</h3>
        <p class="muted">
          ${t.quantity} sticks. To correct the count, fix it on the stick in its humidor.
          ${t.order_id?"Changes here apply to this cigar only, not the rest of its order.":c}
        </p>
      </div>

      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          ${this.select("store","Store",l)} ${this.input("order_number","Order number")}
          ${e.store===Vt?o`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",rs.map(d=>[d,x(d)]))}`:c}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
        </div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",ss.map(d=>[d,x(d)]))}
          ${r?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):c}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):o`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?o`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:c}
        </div>
        ${e.packaging!=="gift"&&!isNaN(n)?o`<div class="muted">${M(this.hass,n/t.quantity,e.currency||null)} per stick</div>`:c}
        <label class="field">
          Notes
          <textarea .value=${e.notes} @input=${d=>this.set("notes",d.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>S(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}static{this.styles=[I,w`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};k("vitola-purchase-edit-form",Ie);var ns=["indoor","outdoor","covered_outdoor"],as=["straight","v_cut","punch","none"],os=["torch","soft_flame","cedar","matches"],ls=["even","some_correction","canoe","tunnel"],ds=["flaky","medium","firm"],cs=["yes","maybe","no"],Ce=[1,2,3,4,5],us=["Tight","Firm","Right","Easy","Loose"],hs=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],ps=["Light","Light\u2013med","Medium","Med\u2013full","Full"],ms=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],W="new",Se=()=>({flavors:[],strength:null,body:null,notes:""}),xi=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:Se(),second:Se(),final:Se()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),Te=class extends ${constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==W)return void(this._error="Pick what you're smoking.");if(this._source===W&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:i,humidor_id:r,...n}=this._v,l={...n,started_at:ae(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:ri(this.index.settings,this._score)};this._busy=!0;try{let d;if(this.editing)d=await f.update(this.hass,"review",this.route.id,l);else{let u=this.holdingId;!u&&this._source!==W&&Object.assign(l,{cigar_id:this.cigarId,purchase_id:i,humidor_id:r}),d=await f.logReview(this.hass,l,{holding_id:u,new_cigar:this._source===W?this._newCigar:void 0,fill_conditions:!this._fetched})}v(this,{view:"review",id:d.id},!0)}catch(d){this._error=y(d)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await f.remove(this.hass,"review",this.route.id),v(this,{view:"journal"},!0)}catch(t){this._error=y(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:n,updated_at:l,created_by:d,smoked_by:u,started_at:p,...m}=t;this._v=structuredClone({...xi(),...m}),this._started=ne(p),this._score=Rt(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.keys(t.conditions)),this._fetched=!0;return}this._v=xi(),this._started=ne(null);let e=this.index.reviewsOf()[0],i=e?.place_id&&this.index.places.get(e.place_id)||this.index.data.places[0];if(i&&(this._v={...this._v,place_id:i.id,setting:i.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":W);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await f.conditions(this.hass,{place_id:this._v.place_id,started_at:ae(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting}),e={};for(let[i,r]of Object.entries(this._v.conditions))this._edited.has(i)&&(e[i]=r);for(let[i,r]of Object.entries(t))this._edited.has(i)||(e[i]=r);this.set("conditions",e),this._fetched=!0}catch(t){this._error=y(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let i of Object.keys(it))this._v.conditions[i]&&!e.includes(i)&&e.push(i);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let i={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete i[t];else{let r=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(r))return;i[t]={value:r,unit:i[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",i)}render(){let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,i=this.index.settings,r=Number(i.score_scale);return o`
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
              @change=${n=>{let l=n.target.value||null;if(l==="__new__")return v(this,{view:"place-form"});this._v={...this._v,place_id:l,setting:l?this.index.places.get(l).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(n=>o`<option value=${n.id} ?selected=${n.id===t.place_id}>${n.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${E(ns,t.setting,n=>{this.set("setting",n),this.fetchConditions()})}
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
              ${it[n]}${l?.unit&&n!=="condition"?o` (${l.unit})`:c}
              <input
                type=${n==="condition"?"text":"number"}
                inputmode=${n==="condition"?"text":"decimal"}
                step="any"
                .value=${l?.value==null?"":String(l.value)}
                @change=${d=>this.editCondition(n,d.target.value)}
              />
              ${l?.source&&l.source!=="manual"?o`<span class="source">${n==="humidor_humidity_7d"?vt(n,l)+" \xB7 ":""}${l.source==="open-meteo"?"Open-Meteo":this.hass.states[l.source]?.attributes.friendly_name??l.source}</span>`:c}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${pt.map(n=>o`<button role="tab" aria-selected=${this._third===n?"true":"false"} @click=${()=>this._third=n}>
              ${x(n)}${t.thirds[n].flavors.length?o` <span class="chip">${t.thirds[n].flavors.length}</span>`:c}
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
        ${E(cs,t.would_buy_again,n=>this.set("would_buy_again",n))}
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
            <datalist id="drinks">${ms.map(n=>o`<option value=${n}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${E(as,t.cut,n=>this.set("cut",n),{label:n=>n==="v_cut"?"V-cut":x(n)})}
        <div class="field-label">Light</div>
        ${E(os,t.light,n=>this.set("light",n))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${E(Ce,t.draw,n=>this.set("draw",n),{label:n=>us[n-1]})}
        <div class="field-label">Burn</div>
        ${E(ls,t.burn,n=>this.set("burn",n))}
        <div class="field-label">Ash</div>
        ${E(ds,t.ash_firmness,n=>this.set("ash_firmness",n))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?o`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        ${this.editing?o`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:c}
        <button @click=${()=>S(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this.holdingId?"Save and take from stock":"Save review"}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let i=this.index.cigars.get(this._v.cigar_id);return o`<div class="card">
        <h2>${b(i)}</h2>
        ${this.route.purchaseId?o`<span class="muted">Already taken out of stock.</span>`:c}
        ${this.route.cigarId?o`<span class="muted">Not from your humidors; stock is not changed.</span>`:c}
      </div>`}if(this.route.holdingId){let i=this.index.holdings.get(this.route.holdingId);return i?o`<div class="card">
        <h2>${b(this.index.cigarOf(i))}</h2>
        <span class="muted">${this.holdingText(i.id,!1)} · one stick comes out of stock when you save.</span>
      </div>`:o`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((i,r)=>b(this.index.cigarOf(i)).localeCompare(b(this.index.cigarOf(r)))),e=[...this.index.data.cigars].sort((i,r)=>b(i).localeCompare(b(r)));return o`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${i=>{this._source=i.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${t.length?o`<optgroup label="From my humidors">
                ${t.map(i=>o`<option value=${"h:"+i.id} ?selected=${this._source==="h:"+i.id}>${this.holdingText(i.id,!0)}</option>`)}
              </optgroup>`:c}
          <optgroup label="Not from my humidors">
            ${e.map(i=>o`<option value=${"c:"+i.id} ?selected=${this._source==="c:"+i.id}>${b(i)}</option>`)}
            <option value=${W} ?selected=${this._source===W}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?o`<span class="muted">One stick comes out of stock when you save.</span>`:c}
      ${this._source.startsWith("c:")?o`<span class="muted">Stock is not changed.</span>`:c}
      ${this._source===W?o`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${i=>this._newCigar=i.target.values}
          ></vitola-cigar-fields>`:c}
    </div>`}holdingText(t,e){let i=this.index.holdings.get(t),n=[this.index.humidors.get(i.humidor_id)?.name,Nt(i.shelf,i.compartment)].filter(Boolean).join(" \xB7 ");return e?`${b(this.index.cigarOf(i))} \u2014 ${n} (${i.quantity})`:n}conditionsNote(t){if(!t)return o`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let r=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(l=>l.source==="open-meteo")?o`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:r?this.index.settings.online_weather?t.latitude==null||t.longitude==null?o`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?o`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:c:o`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:o`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",i=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&i.push(o`Link sensors to ${t.name}${e?o`, or pick a weather entity in settings,`:c} to fill these in.`),this.index.data.recorder||i.push(o` The recorder is off, so only a smoke happening now can be filled.`),i.length?o`<p class="muted">${i}</p>`:c}renderThird(t){let e=this._v.thirds[t],i=new Map(e.flavors.map(n=>[n.tag,n.intensity])),r=n=>{let l=((i.get(n)??0)+1)%4,d=e.flavors.filter(u=>u.tag!==n);l&&d.push({tag:n,intensity:l}),this.setThird(t,{flavors:d})};return o`
      <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
      ${this.index.flavorGroups.map(([n,l])=>o`<div class="group">
          <span class="group-name">${n==="mine"?"Yours":x(n.split("_").join(" / "))}</span>
          <div class="flavors">
            ${l.map(d=>{let u=i.get(d)??0;return o`<button class="flavor level-${u}" aria-pressed=${u?"true":"false"} @click=${()=>r(d)}>
                ${d}${u?o`<span class="dots">${"\u2022".repeat(u)}</span>`:c}
              </button>`})}
          </div>
        </div>`)}
      <div class="field-label">Strength</div>
      ${E(Ce,e.strength,n=>this.setThird(t,{strength:n}),{label:n=>hs[n-1]})}
      <div class="field-label">Body</div>
      ${E(Ce,e.body,n=>this.setThird(t,{body:n}),{label:n=>ps[n-1]})}
      <label class="field spaced">
        Notes
        <textarea .value=${e.notes} @input=${n=>this.setThird(t,{notes:n.target.value})}></textarea>
      </label>
    `}text(t,e,i=""){return o`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${i} @input=${r=>this.set(t,r.target.value)} />
    </label>`}static{this.styles=[I,w`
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
    `]}};k("vitola-review-form",Te);var gs=["Tight","Firm","Just right","Easy","Loose"],vs=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],fs=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],Ee=class extends ${constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return o`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,n=this.index.settings,l=[et(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],d=[i?.name,t.setting&&i?.setting!==t.setting?x(t.setting).toLowerCase():""],u=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":x(t.cut)],["Light",x(t.light)],["From",r?r.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,g])=>g),p=[["Draw",t.draw?gs[t.draw-1]:""],["Burn",x(t.burn)],["Ash",[x(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,g])=>g),m=Object.entries(t.conditions).filter(([g,h])=>it[g]&&vt(g,h));return o`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${g=>this.go(g,t.cigar_id)}>${b(e)}</a></h2>
            <div class="muted">${l.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${d.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?o`<span class="score big">${J(n,t.score)}</span>`:c}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?o`<span class="chip">Buy again: ${t.would_buy_again}</span>`:c}
          ${t.tags.map(g=>o`<span class="chip">${g}</span>`)}
        </div>
        ${t.summary?o`<p class="summary">${t.summary}</p>`:c}
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:c}

      ${t.photo_ids.length?o`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:c}

      ${pt.some(g=>this.hasThird(t,g))?o`<div class="card">
            ${pt.filter(g=>this.hasThird(t,g)).map(g=>{let h=t.thirds[g],_=[h.strength?`strength ${vs[h.strength-1].toLowerCase()}`:"",h.body?`body ${fs[h.body-1].toLowerCase()}`:""];return o`<div class="third">
                <h3>${x(g)} third</h3>
                <div class="flavors">
                  ${[...h.flavors].sort((T,C)=>C.intensity-T.intensity).map(T=>o`<span class="flavor level-${T.intensity}">${T.tag}</span>`)}
                </div>
                ${_.some(Boolean)?o`<div class="muted">${_.filter(Boolean).join(" \xB7 ")}</div>`:c}
                ${h.notes?o`<p class="notes">${h.notes}</p>`:c}
              </div>`})}
          </div>`:c}

      ${u.length||p.length?o`<div class="card">
            ${u.length?o`<dl>${u.map(([g,h])=>o`<dt>${g}</dt><dd>${h}</dd>`)}</dl>`:c}
            ${p.length?o`<h3>Construction</h3>
                  <dl>${p.map(([g,h])=>o`<dt>${g}</dt><dd>${h}</dd>`)}</dl>`:c}
          </div>`:c}

      ${m.length?o`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${m.map(([g,h])=>o`<dt>${it[g]}</dt>
                  <dd>${vt(g,h)}${h.source==="manual"?o` <span class="muted">(typed)</span>`:c}</dd>`)}
            </dl>
          </div>`:c}

      <div class="actions">
        <button class="primary" @click=${()=>v(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,e){let i=t.thirds[e];return!!(i.flavors.length||i.strength||i.body||i.notes)}go(t,e){t.preventDefault(),v(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await f.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=y(e)}}static{this.styles=[I,w`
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
    `]}};k("vitola-review-view",Ee);var _s=["100","10","5"],bs={100:"100 points",10:"10 points",5:"5 stars"},He=class extends ${constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),i=this.index.settings.custom_flavors,r=Object.values(this.index.data.flavor_wheel).flat();if(!e||i.includes(e)||r.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...i,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await f.settings(this.hass,t)}catch(e){this._error=y(e)}}async download(t){this._error="";try{await f.download(this.hass,t)}catch(e){this._error=y(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await f.importUndo(this.hass,t)}catch(e){this._error=y(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,i)=>i.created_at.localeCompare(e.created_at));return o`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>v(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let i=e.counts;return o`<div class="line static">
          <span class="grow">
            ${et(this.hass,e.created_at)}
            <span class="muted">· ${i.cigars} cigars, ${i.sticks} sticks, ${i.reviews} reviews</span>
          </span>
          ${e.undone_at?o`<span class="muted">Undone</span>`:o`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:c}

      <div class="card">
        <h3>Score</h3>
        ${E(_s,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>bs[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${at(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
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
        ${this.index.data.places.map(e=>{let i=[e.temperature_entity,e.humidity_entity,e.pm25_entity].filter(Boolean).length;return o`<div class="line" @click=${()=>v(this,{view:"place-form",id:e.id})}>
            <span class="grow">${e.name}</span>
            <span class="muted">${x(e.setting)}${e.is_home?i?` \xB7 ${i} sensor${i>1?"s":""}`:" \xB7 home":" \xB7 away"}</span>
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
    `}static{this.styles=[I,w`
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
    `]}};k("vitola-settings-view",He);var Le=class extends ${constructor(){super(...arguments);this.narrow=!1;this._error=""}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=f.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=y(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new At(await f.data(this.hass)),this._error=""}catch(t){this._error=y(t)}}get current(){return ai(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return b(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"journal":return"Vitola";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?b(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke";case"count":return"Stock count";case"count-history":return"Past counts"}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal";return o`
      <header>
        ${e?o`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:o`<button class="icon" aria-label="Back" @click=${()=>S(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?o`<button class="icon" aria-label="Settings" @click=${()=>v(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:c}
      </header>
      ${e?o`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>v(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>v(this,{view:"journal"},!0)}>Journal</button>
          </nav>`:c}
      <main>
        ${this._error?o`<div class="error-box">${this._error}</div>`:c}
        ${this._index?this.renderView(t,this._index):this._error?c:o`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderFab(t){let e=this._index;if(!e)return c;let i=o`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?o`<button class="fab primary" @click=${()=>v(this,{view:"purchase"})}>${i} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?o`<button class="fab primary" @click=${()=>v(this,{view:"review-form"})}>${i} Log a smoke</button>`:c}renderView(t,e){switch(t.view){case"humidors":return o`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return o`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return o`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
        ></vitola-purchase-form>`;case"purchase-edit":return o`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return o`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return o`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"journal":return o`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"import":return o`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return o`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return o`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"count":return o`<vitola-count-view .hass=${this.hass} .index=${e} .countId=${t.id}></vitola-count-view>`;case"count-history":return o`<vitola-count-history .hass=${this.hass} .index=${e} .humidorId=${t.humidorId}></vitola-count-history>`;case"review":return o`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"review-form":return ei(this.route?.path??"",o`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[I,w`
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
    `]}};k("vitola-panel",Le);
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
