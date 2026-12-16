function x(a,s){customElements.get(a)||customElements.define(a,s)}var wt=globalThis,kt=wt.ShadowRoot&&(wt.ShadyCSS===void 0||wt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,jt=Symbol(),Ae=new WeakMap,mt=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==jt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(kt&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Ae.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Ae.set(t,s))}return s}toString(){return this.cssText}},Pe=a=>new mt(typeof a=="string"?a:a+"",void 0,jt),y=(a,...s)=>{let t=a.length===1?a[0]:s.reduce((e,i,n)=>e+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[n+1],a[0]);return new mt(t,a,jt)},Me=(a,s)=>{if(kt)a.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=wt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,a.appendChild(e)}},qt=kt?a=>a:a=>a instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return Pe(t)})(a):a;var{is:$i,defineProperty:bi,getOwnPropertyDescriptor:yi,getOwnPropertyNames:xi,getOwnPropertySymbols:wi,getPrototypeOf:ki}=Object,It=globalThis,Re=It.trustedTypes,Ii=Re?Re.emptyScript:"",Ti=It.reactiveElementPolyfillSupport,gt=(a,s)=>a,Ft={toAttribute(a,s){switch(s){case Boolean:a=a?Ii:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,s){let t=a;switch(s){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Oe=(a,s)=>!$i(a,s),Ne={attribute:!0,type:String,converter:Ft,reflect:!1,useDefault:!1,hasChanged:Oe};Symbol.metadata??=Symbol("metadata"),It.litPropertyMetadata??=new WeakMap;var U=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=Ne){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&bi(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:n}=yi(this.prototype,s)??{get(){return this[t]},set(r){this[t]=r}};return{get:i,set(r){let l=i?.call(this);n?.call(this,r),this.requestUpdate(s,l,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Ne}static _$Ei(){if(this.hasOwnProperty(gt("elementProperties")))return;let s=ki(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(gt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(gt("properties"))){let t=this.properties,e=[...xi(t),...wi(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(qt(i))}else s!==void 0&&t.push(qt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Me(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let n=(e.converter?.toAttribute!==void 0?e.converter:Ft).toAttribute(t,e.type);this._$Em=s,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let n=e.getPropertyOptions(i),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Ft;this._$Em=i;let l=r.fromAttribute(t,n.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(s,t,e,i=!1,n){if(s!==void 0){let r=this.constructor;if(i===!1&&(n=this[s]),e??=r.getPropertyOptions(s),!((e.hasChanged??Oe)(n,t)||e.useDefault&&e.reflect&&n===this._$Ej?.get(s)&&!this.hasAttribute(r._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:n},r){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,r??t??this[s]),n!==!0||r!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,n]of e){let{wrapped:r}=n,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,n,l)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};U.elementStyles=[],U.shadowRootOptions={mode:"open"},U[gt("elementProperties")]=new Map,U[gt("finalized")]=new Map,Ti?.({ReactiveElement:U}),(It.reactiveElementVersions??=[]).push("2.1.2");var Vt=globalThis,Be=a=>a,Tt=Vt.trustedTypes,We=Tt?Tt.createPolicy("lit-html",{createHTML:a=>a}):void 0,Kt="$lit$",j=`lit$${Math.random().toFixed(9).slice(2)}$`,Yt="?"+j,Ei=`<${Yt}>`,X=document,ft=()=>X.createComment(""),_t=a=>a===null||typeof a!="object"&&typeof a!="function",Jt=Array.isArray,Fe=a=>Jt(a)||typeof a?.[Symbol.iterator]=="function",Gt=`[ 	
\f\r]`,vt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,De=/-->/g,ze=/>/g,J=RegExp(`>|${Gt}(?:([^\\s"'>=/]+)(${Gt}*=${Gt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ue=/'/g,je=/"/g,Ge=/^(?:script|style|textarea|title)$/i,Zt=a=>(s,...t)=>({_$litType$:a,strings:s,values:t}),o=Zt(1),ys=Zt(2),xs=Zt(3),Q=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),qe=new WeakMap,Z=X.createTreeWalker(X,129);function Ve(a,s){if(!Jt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return We!==void 0?We.createHTML(s):s}var Ke=(a,s)=>{let t=a.length-1,e=[],i,n=s===2?"<svg>":s===3?"<math>":"",r=vt;for(let l=0;l<t;l++){let c=a[l],u,h,p=-1,g=0;for(;g<c.length&&(r.lastIndex=g,h=r.exec(c),h!==null);)g=r.lastIndex,r===vt?h[1]==="!--"?r=De:h[1]!==void 0?r=ze:h[2]!==void 0?(Ge.test(h[2])&&(i=RegExp("</"+h[2],"g")),r=J):h[3]!==void 0&&(r=J):r===J?h[0]===">"?(r=i??vt,p=-1):h[1]===void 0?p=-2:(p=r.lastIndex-h[2].length,u=h[1],r=h[3]===void 0?J:h[3]==='"'?je:Ue):r===je||r===Ue?r=J:r===De||r===ze?r=vt:(r=J,i=void 0);let m=r===J&&a[l+1].startsWith("/>")?" ":"";n+=r===vt?c+Ei:p>=0?(e.push(u),c.slice(0,p)+Kt+c.slice(p)+j+m):c+j+(p===-2?l:m)}return[Ve(a,n+(a[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},$t=class a{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let n=0,r=0,l=s.length-1,c=this.parts,[u,h]=Ke(s,t);if(this.el=a.createElement(u,e),Z.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=Z.nextNode())!==null&&c.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(Kt)){let g=h[r++],m=i.getAttribute(p).split(j),I=/([.?@])?(.*)/.exec(g);c.push({type:1,index:n,name:I[2],strings:m,ctor:I[1]==="."?St:I[1]==="?"?Ct:I[1]==="@"?Ht:et}),i.removeAttribute(p)}else p.startsWith(j)&&(c.push({type:6,index:n}),i.removeAttribute(p));if(Ge.test(i.tagName)){let p=i.textContent.split(j),g=p.length-1;if(g>0){i.textContent=Tt?Tt.emptyScript:"";for(let m=0;m<g;m++)i.append(p[m],ft()),Z.nextNode(),c.push({type:2,index:++n});i.append(p[g],ft())}}}else if(i.nodeType===8)if(i.data===Yt)c.push({type:2,index:n});else{let p=-1;for(;(p=i.data.indexOf(j,p+1))!==-1;)c.push({type:7,index:n}),p+=j.length-1}n++}}static createElement(s,t){let e=X.createElement("template");return e.innerHTML=s,e}};function tt(a,s,t=a,e){if(s===Q)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,n=_t(s)?void 0:s._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(a),i._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=tt(a,i._$AS(a,s.values),i,e)),s}var Et=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??X).importNode(t,!0);Z.currentNode=i;let n=Z.nextNode(),r=0,l=0,c=e[0];for(;c!==void 0;){if(r===c.index){let u;c.type===2?u=new nt(n,n.nextSibling,this,s):c.type===1?u=new c.ctor(n,c.name,c.strings,this,s):c.type===6&&(u=new Lt(n,this,s)),this._$AV.push(u),c=e[++l]}r!==c?.index&&(n=Z.nextNode(),r++)}return Z.currentNode=X,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},nt=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=tt(this,s,t),_t(s)?s===d||s==null||s===""?(this._$AH!==d&&this._$AR(),this._$AH=d):s!==this._$AH&&s!==Q&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):Fe(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==d&&_t(this._$AH)?this._$AA.nextSibling.data=s:this.T(X.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=$t.createElement(Ve(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let n=new Et(i,this),r=n.u(this.options);n.p(t),this.T(r),this._$AH=n}}_$AC(s){let t=qe.get(s.strings);return t===void 0&&qe.set(s.strings,t=new $t(s)),t}k(s){Jt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let n of s)i===t.length?t.push(e=new a(this.O(ft()),this.O(ft()),this,this.options)):e=t[i],e._$AI(n),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=Be(s).nextSibling;Be(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},et=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=n,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=d}_$AI(s,t=this,e,i){let n=this.strings,r=!1;if(n===void 0)s=tt(this,s,t,0),r=!_t(s)||s!==this._$AH&&s!==Q,r&&(this._$AH=s);else{let l=s,c,u;for(s=n[0],c=0;c<n.length-1;c++)u=tt(this,l[e+c],t,c),u===Q&&(u=this._$AH[c]),r||=!_t(u)||u!==this._$AH[c],u===d?s=d:s!==d&&(s+=(u??"")+n[c+1]),this._$AH[c]=u}r&&!i&&this.j(s)}j(s){s===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},St=class extends et{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===d?void 0:s}},Ct=class extends et{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==d)}},Ht=class extends et{constructor(s,t,e,i,n){super(s,t,e,i,n),this.type=5}_$AI(s,t=this){if((s=tt(this,s,t,0)??d)===Q)return;let e=this._$AH,i=s===d&&e!==d||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,n=s!==d&&(e===d||i);i&&this.element.removeEventListener(this.name,this,e),n&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Lt=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){tt(this,s)}},Ye={M:Kt,P:j,A:Yt,C:1,L:Ke,R:Et,D:Fe,V:tt,I:nt,H:et,N:Ct,U:Ht,B:St,F:Lt},Si=Vt.litHtmlPolyfillSupport;Si?.($t,nt),(Vt.litHtmlVersions??=[]).push("3.3.3");var Je=(a,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let n=t?.renderBefore??null;e._$litPart$=i=new nt(s.insertBefore(ft(),n),n,void 0,t??{})}return i._$AI(a),i};var Xt=globalThis,_=class extends U{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Je(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Q}};_._$litElement$=!0,_.finalized=!0,Xt.litElementHydrateSupport?.({LitElement:_});var Ci=Xt.litElementPolyfillSupport;Ci?.({LitElement:_});(Xt.litElementVersions??=[]).push("4.2.2");var Ze=a=>(...s)=>({_$litDirective$:a,values:s}),At=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var{I:Os}=Ye;var Hi={},Xe=(a,s=Hi)=>a._$AH=s;var Qt=Ze(class extends At{constructor(){super(...arguments),this.key=d}render(a,s){return this.key=a,s}update(a,[s,t]){return s!==this.key&&(Xe(a),this.key=s),t}});function at(a){return a?.band_photo_id??a?.photo_ids?.[0]}var it=["first","second","final"],te=8*1024*1024,f={data:a=>a.callWS({type:"vitola/data"}),subscribe:(a,s)=>a.connection.subscribeMessage(s,{type:"vitola/subscribe"}),create:(a,s,t)=>a.callWS({type:"vitola/create",record_type:s,values:t}),update:(a,s,t,e)=>a.callWS({type:"vitola/update",record_type:s,record_id:t,values:e}),remove:(a,s,t)=>a.callWS({type:"vitola/delete",record_type:s,record_id:t}),addPurchase:(a,s,t,e)=>a.callWS({type:"vitola/add_purchase",purchase:s,placements:t,...e?{new_cigar:e}:{}}),addOrder:(a,s)=>a.callWS({type:"vitola/add_order",lines:s}),move:(a,s,t,e,i,n)=>a.callWS({type:"vitola/move",holding_id:s,humidor_id:t,shelf:e,compartment:i,quantity:n}),takeOut:(a,s,t,e,i)=>a.callWS({type:"vitola/remove",holding_id:s,quantity:t,reason:e,...i?{to:i}:{}}),adjust:(a,s,t)=>a.callWS({type:"vitola/adjust",holding_id:s,quantity:t}),logReview:(a,s,t={})=>a.callWS({type:"vitola/log_review",review:s,...t}),conditions:(a,s)=>a.callWS({type:"vitola/conditions",...s}),settings:(a,s)=>a.callWS({type:"vitola/settings",values:s}),readLink:(a,s)=>a.callWS({type:"vitola/read_link",url:s}),linkImage:(a,s)=>a.callWS({type:"vitola/link_image",url:s}),importStart:a=>a.callWS({type:"vitola/import/start"}),importPreview:(a,s)=>a.callWS({type:"vitola/import/preview",session:s}),importCommit:(a,s,t)=>a.callWS({type:"vitola/import/commit",session:s,...t}),importCancel:(a,s)=>a.callWS({type:"vitola/import/cancel",session:s}),importUndo:(a,s)=>a.callWS({type:"vitola/import/undo",import_id:s}),async importFile(a,s,t,e){for(let i=0;i<t.size||i===0;i+=te){let n=t.slice(i,i+te),r=`/api/vitola/import/${s}?name=${encodeURIComponent(t.name)}&offset=${i}`,l=await a.fetchWithAuth(r,{method:"POST",body:n});if(!l.ok){let c=await l.json().catch(()=>({}));throw new Error(c.message||l.statusText)}if(e(Math.min(i+te,t.size)),t.size===0)break}},async download(a,s){let{path:t}=await a.callWS({type:"auth/sign_path",path:`/api/vitola/export/${s}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(a,s,t,e="photo.jpg"){let i=new FormData;i.append("file",s,e),i.append("kind",t);let n=await a.fetchWithAuth("/api/vitola/photos",{method:"POST",body:i});if(!n.ok){let r=await n.json().catch(()=>({}));throw new Error(r.message||(n.status===413?"The photo is too large":n.statusText))}return n.json()}},Pt=class{constructor(s){this.data=s;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;s.humidors.forEach(t=>this.humidors.set(t.id,t)),s.stores.forEach(t=>this.stores.set(t.id,t)),s.cigars.forEach(t=>this.cigars.set(t.id,t)),s.purchases.forEach(t=>this.purchases.set(t.id,t)),s.places.forEach(t=>this.places.set(t.id,t)),s.reviews.forEach(t=>this.reviews.set(t.id,t)),s.photos.forEach(t=>this.photos.set(t.id,t)),s.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(s){return this.data.reviews.filter(t=>!s||t.cigar_id===s).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(s){let t=s.filter(e=>e.score!=null);return t.length?t.reduce((e,i)=>e+(i.score??0),0)/t.length:null}get flavorGroups(){let s=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...s,["mine",t]]:s}cigarOf(s){let t=this.purchases.get(s.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(s){return this.data.holdings.filter(t=>t.humidor_id===s)}holdingsOf(s){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===s)}stock(s){return this.holdingsOf(s).reduce((t,e)=>t+e.quantity,0)}};var $=a=>a?[a.brand,a.line,a.vitola_name].filter(Boolean).join(" "):"Unknown cigar",ee=a=>a.config.unit_system.length==="mi";function Rt(a,s){return s==null?"":ee(a)?`${W(s/25.4,2)}\u2033`:`${W(s,0)} mm`}function Qe(a,s){return[Rt(a,s.length_mm),s.ring_gauge?`${s.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var W=(a,s)=>{let t=10**s;return Math.round(a*t)/t},b=a=>a?a.replace(/_/g," ").replace(/^\w/,s=>s.toUpperCase()):"";function Li(a){return a.into_humidor_on||a.received_on||a.created_at.slice(0,10)}function ti(a){let s=new Date(Li(a)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-s.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function N(a,s,t){if(s==null)return"";try{return new Intl.NumberFormat(a.locale?.language||a.language,{style:"currency",currency:t||a.config.currency||"USD"}).format(s)}catch{return`${s} ${t??""}`.trim()}}function O(a,s){return s?new Date(s+"T00:00:00").toLocaleDateString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric"}):""}var bt=()=>{let a=new Date,s=t=>String(t).padStart(2,"0");return`${a.getFullYear()}-${s(a.getMonth()+1)}-${s(a.getDate())}`},ei=a=>{try{return new URL(a).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function w(a){return a&&typeof a=="object"&&"message"in a?String(a.message):String(a)}function P(a,s){if(s==null)return"";let t=Number(a.score_scale),e=W(s*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var ot=(a,s)=>s==null?null:W(s*Number(a.score_scale)/100,1),ii=(a,s)=>s==null?null:s*100/Number(a.score_scale),Mt=a=>String(a).padStart(2,"0");function lt(a){let s=a?new Date(a):new Date;return`${s.getFullYear()}-${Mt(s.getMonth()+1)}-${Mt(s.getDate())}T${Mt(s.getHours())}:${Mt(s.getMinutes())}`}var yt=a=>new Date(a).toISOString();function F(a,s){return s?new Date(s).toLocaleString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var q={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function G(a,s){if(s.value==null||s.value==="")return"";if(a==="condition")return b(String(s.value).replace(/-/g,"_"));let t=s.unit?s.unit==="%"||s.unit.startsWith("\xB0")?s.unit:` ${s.unit}`:"",e=`${s.value}${t}`;return s.min!=null&&s.max!=null&&s.min!==s.max&&(e+=` (${s.min}\u2013${s.max})`),e}var k=y`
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
`;var Ai=24*3600,Pi=12*3600*1e3,ie=new Map;function si(a,s,t){let e=`/api/vitola/photos/${s}${t==="thumb"?"/thumb":""}`,i=ie.get(e);if(i&&Date.now()-i.at<Pi)return i.url;let n=a.callWS({type:"auth/sign_path",path:e,expires:Ai}).then(r=>r.path);return n.catch(()=>ie.delete(e)),ie.set(e,{at:Date.now(),url:n}),n}var Mi=/image\/avif/i,Ri=15*1024*1024;async function Ni(a){if(!Mi.test(a.type)&&a.size<=Ri)return a;try{return await Oi(a)}catch{return a}}async function Oi(a){let s=await createImageBitmap(a),t=Math.min(1,3e3/Math.max(s.width,s.height)),e=document.createElement("canvas");return e.width=Math.round(s.width*t),e.height=Math.round(s.height*t),e.getContext("2d").drawImage(s,0,0,e.width,e.height),new Promise((i,n)=>e.toBlob(r=>r?i(r):n(new Error("Could not read the photo")),"image/jpeg",.9))}var se=class extends _{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",si(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await si(this.hass,this.photoId,"full")}render(){return o`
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
  `}};x("vitola-photo",se);var re=class extends _{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,i=[...e.files??[]];this.max&&(i=i.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let n of i){this._busy++;try{let r=await f.upload(this.hass,await Ni(n),this.kind,n.name);this.emit([...this.photoIds,r.id])}catch(r){this._error=w(r)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?d:o`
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
    `]}};x("vitola-photos",re);var ae=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],Bi=["triple_cap","pigtail","flag","sweet_tip"],Wi=["mild","mild_medium","medium","medium_full","full"],ne=class extends _{constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,e){this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}text(t,e,i="",n=!1){return o`<label class="field ${n?"wide":""}">
      ${e}
      <input
        .value=${this.values[t]??""}
        placeholder=${i}
        @input=${r=>this.set(t,r.target.value)}
      />
    </label>`}select(t,e,i,n="\u2014"){let r=this.values[t]??"";return o`<label class="field">
      ${e}
      <select @change=${l=>this.set(t,l.target.value||null)}>
        <option value="" ?selected=${!r}>${n}</option>
        ${i.map(l=>o`<option value=${l} ?selected=${l===r}>${b(l)}</option>`)}
      </select>
    </label>`}render(){let t=ee(this.hass),e=this.values.length_mm,i=e==null?"":String(t?W(e/25.4,3):W(e,1));return o`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",ae)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${i}
          @input=${n=>{let r=n.target.value,l=parseFloat(r);this.set("length_mm",r===""||isNaN(l)?null:W(t?l*25.4:l,1))}}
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
      ${this.select("cap","Cap",Bi,"Plain")}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.values.box_pressed??!1}
          @change=${n=>this.set("box_pressed",n.target.checked)}
        />
        Box-pressed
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
      ${this.select("strength","Strength",Wi)}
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
    `]}};x("vitola-cigar-fields",ne);var Di="/vitola";function zi(a){switch(a.view){case"humidors":return"";case"cigar":return`/cigar/${a.id}`;case"purchase":return a.cigarId?`/purchase/cigar/${a.cigarId}`:a.humidorId?`/purchase/humidor/${a.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${a.id}/edit`;case"humidor-form":return a.id?`/humidor/${a.id}`:"/humidor/new";case"cigar-form":return`/cigar/${a.id}/edit`;case"journal":return"/journal";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return a.id?`/place/${a.id}`:"/place/new";case"review":return`/review/${a.id}`;case"gathering":return`/gathering/${a.id}`;case"gathering-form":return`/gathering/${a.id}/edit`;case"review-form":return a.id?`/review/${a.id}/edit`:a.gatheringId?`/review/new/gathering/${a.gatheringId}`:a.holdingId?`/review/new/holding/${a.holdingId}`:a.purchaseId?`/review/new/purchase/${a.purchaseId}${a.humidorId?`/${a.humidorId}`:""}`:a.cigarId?`/review/new/cigar/${a.cigarId}`:"/review/new"}}function ri(a){let s=a.split("/").filter(Boolean);return s[0]==="cigar"&&s[1]?s[2]==="edit"?{view:"cigar-form",id:s[1]}:{view:"cigar",id:s[1]}:s[0]==="purchase"?s[1]==="cigar"&&s[2]?{view:"purchase",cigarId:s[2]}:s[1]==="humidor"&&s[2]?{view:"purchase",humidorId:s[2]}:s[1]&&s[2]==="edit"?{view:"purchase-edit",id:s[1]}:{view:"purchase"}:s[0]==="journal"?{view:"journal"}:s[0]==="settings"?s[1]==="import"?{view:"import"}:{view:"settings"}:s[0]==="place"&&s[1]?s[1]==="new"?{view:"place-form"}:{view:"place-form",id:s[1]}:s[0]==="review"&&s[1]==="new"?s[2]==="holding"&&s[3]?{view:"review-form",holdingId:s[3]}:s[2]==="purchase"&&s[3]?{view:"review-form",purchaseId:s[3],humidorId:s[4]}:s[2]==="cigar"&&s[3]?{view:"review-form",cigarId:s[3]}:s[2]==="gathering"&&s[3]?{view:"review-form",gatheringId:s[3]}:{view:"review-form"}:s[0]==="review"&&s[1]?s[2]==="edit"?{view:"review-form",id:s[1]}:{view:"review",id:s[1]}:s[0]==="gathering"&&s[1]?s[2]==="edit"?{view:"gathering-form",id:s[1]}:{view:"gathering",id:s[1]}:s[0]==="humidor"&&s[1]?s[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:s[1]}:{view:"humidors"}}function v(a,s,t=!1){let e=Di+zi(s);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function E(a){history.state?.vitola?history.back():v(a,{view:"humidors"},!0)}var oe=class extends _{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await f.update(this.hass,"cigar",this.cigarId,e),E(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:i,updated_at:n,...r}=t;this._values={...r}}}render(){return this._values?o`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:o`<div class="card">This cigar was deleted.</div>`}static{this.styles=[k]}};x("vitola-cigar-form",oe);var ni="",dt=(a,s)=>`${a}${ni}${s}`;function Ui(a){let[s="",t=""]=a.split(ni);return{shelf:s,compartment:t}}var xt=(a,s)=>s&&a?.compartments?.[s]||[],ct=(a,s)=>[a,a?s:null].filter(Boolean).join(" \xB7 ");function Nt(a,s,t){if(!a?.shelves.length)return d;let e=dt(s.shelf,s.shelf?s.compartment:"");return o`<label class="field">
    Shelf
    <select @change=${i=>t(Ui(i.target.value))}>
      <option value=${dt("","")} ?selected=${!s.shelf}>No shelf</option>
      ${a.shelves.map(i=>o`<option value=${dt(i,"")} ?selected=${e===dt(i,"")}>${i}</option>
          ${xt(a,i).map(n=>o`<option value=${dt(i,n)} ?selected=${e===dt(i,n)}>${i} › ${n}</option>`)}`)}
    </select>
  </label>`}var le,S={users(a){return le??=a.callWS({type:"vitola/users"}).then(s=>s.users).catch(s=>{throw le=void 0,s}),le},log:(a,s,t,e,i)=>a.callWS({type:"vitola/gathering/log",gathering:s,...t?{own:t}:{},people:e,fill_conditions:i}),fromReview:(a,s)=>a.callWS({type:"vitola/gathering/from_review",review_id:s}),update:(a,s,t)=>a.callWS({type:"vitola/gathering/update",gathering_id:s,values:t}),remove:(a,s)=>a.callWS({type:"vitola/gathering/delete",gathering_id:s}),addPeople:(a,s,t)=>a.callWS({type:"vitola/gathering/add_people",gathering_id:s,people:t}),updatePerson:(a,s,t,e)=>a.callWS({type:"vitola/gathering/update_person",gathering_id:s,line_id:t,values:e}),removePerson:(a,s,t)=>a.callWS({type:"vitola/gathering/remove_person",gathering_id:s,line_id:t}),renameGuest:(a,s,t)=>a.callWS({type:"vitola/guest/rename",guest_id:s,name:t}),mergeGuest:(a,s,t)=>a.callWS({type:"vitola/guest/merge",guest_id:s,into_id:t}),forgetGuest:(a,s)=>a.callWS({type:"vitola/guest/delete",guest_id:s})},D=a=>a.data.gatherings??[],ht=a=>[...a.data.guests??[]].sort((s,t)=>s.name.localeCompare(t.name)),L=(a,s)=>s?D(a).find(t=>t.id===s):void 0;function Ot(a,s){let t=s.people.map(e=>e.user_id);return a.data.reviews.filter(e=>e.gathering_id===s.id).sort((e,i)=>t.indexOf(e.smoked_by)-t.indexOf(i.smoked_by)||e.created_at.localeCompare(i.created_at))}function R(a,s,t){if(!s)return"";let e=a.find(i=>i.id===s)?.name||"Someone";return s===t?`${e} (you)`:e}function V(a,s){return s&&a.data.guests?.find(t=>t.id===s)?.name||"Guest"}function st(a){return a.length<=1?a.join(""):`${a.slice(0,-1).join(", ")} and ${a[a.length-1]}`}function ut(a,s,t,e){let i=new Set,n=[];for(let r of t.people){let l=r.user_id?"u:"+r.user_id:"g:"+(r.guest_id??r.id);i.has(l)||(i.add(l),n.push(r.user_id?R(s,r.user_id,e):V(a,r.guest_id)))}return n}function ai(a,s,t,e){let i=L(a,t.gathering_id);if(!i)return[];let n={...i,people:i.people.filter(r=>r.user_id!==t.smoked_by)};return ut(a,s,n,e)}function Bt(a,s){return s.cigar_id?$(a.cigars.get(s.cigar_id)):s.cigar_text||""}function B(a,s,t){if(t.title)return t.title;let e=t.place_id?s.places.get(t.place_id)?.name:void 0;return e?`At ${e}`:`Smoking with others, ${F(a,t.started_at)}`}function oi(a,s){if(!s)return[];let t=Date.now(),e=new Set(a.data.reviews.filter(i=>i.smoked_by===s&&i.gathering_id).map(i=>i.gathering_id));return D(a).filter(i=>{let n=new Date(i.started_at).getTime();return!e.has(i.id)&&n<=t&&t-n<=24*3600*1e3})}function de(a,s){return a.people.some(t=>(t.user_id?"u:"+t.user_id:"g:"+t.guest_id)===s)}function ce(a){let{humidor_humidity_7d:s,...t}=a;return t}var he=class extends _{constructor(){super(...arguments);this.userId=null;this._users=[]}static{this.properties={hass:{attribute:!1},userId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),S.users(this.hass).then(t=>this._users=t).catch(()=>{})}render(){return this.userId?R(this._users,this.userId):d}static{this.styles=y`
    :host {
      display: inline;
    }
  `}};x("vitola-user-name",he);var ue=class extends _{constructor(){super(...arguments);this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),S.users(this.hass).then(t=>this._users=t).catch(()=>{})}render(){let t=this.index.settings,e=this.hass.user?.id,i=new Map;for(let l of this.index.reviewsOf(this.cigarId))l.score==null||!l.smoked_by||i.set(l.smoked_by,[...i.get(l.smoked_by)??[],l.score]);let n=D(this.index).flatMap(l=>l.people.filter(c=>!c.user_id&&c.cigar_id===this.cigarId).map(c=>({g:l,p:c})));if(i.size<2&&!n.length)return d;let r=[...i.entries()].map(([l,c])=>({id:l,avg:c.reduce((u,h)=>u+h,0)/c.length,n:c.length})).sort((l,c)=>c.avg-l.avg);return o`<div class="card">
      ${r.length>1?o`<h3>By person</h3>
            ${r.map(l=>o`<div class="line">
                <span class="grow">${R(this._users,l.id,e)} <span class="muted">· ${l.n} ${l.n===1?"review":"reviews"}</span></span>
                <span class="score">${P(t,l.avg)}</span>
              </div>`)}`:d}
      ${n.length?o`<h3>Guests' verdicts</h3>
            <p class="muted hint">Jotted at gatherings; not in any average.</p>
            ${n.map(({g:l,p:c})=>o`<div class="line link" @click=${()=>v(this,{view:"gathering",id:l.id})}>
                <span class="grow">${V(this.index,c.guest_id)} <span class="muted">· ${O(this.hass,l.started_at.slice(0,10))}</span>
                  ${c.note?o`<div class="muted clip">“${c.note}”</div>`:d}</span>
                ${c.score!=null?o`<span class="score guest">${P(t,c.score)}</span>`:d}
              </div>`)}`:d}
    </div>`}static{this.styles=[k,y`
      .card > h3:first-child {
        margin-top: 0;
      }
      .hint {
        margin-top: 0;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 0;
      }
      .line.link {
        cursor: pointer;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .score.guest {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
      }
    `]}};x("vitola-cigar-people",ue);var pe=class extends _{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await f.remove(this.hass,"cigar",this.cigarId),E(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=w(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return o`<div class="card">This cigar was deleted.</div>`;let e=this.index.holdingsOf(t.id),i=e.reduce((l,c)=>l+c.quantity,0),n=this.index.data.purchases.filter(l=>l.cigar_id===t.id).sort((l,c)=>(c.received_on??c.created_at).localeCompare(l.received_on??l.created_at)),r=[["Shape",[b(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",b(t.cap)],["Size",Qe(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",b(t.strength)]].filter(([,l])=>l);return o`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?o`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:d}
          <div class="grow">
            <h2>${$(t)}</h2>
            <span class="muted">${i} in stock${t.low_stock_threshold!=null&&i<=t.low_stock_threshold?o` · <span class="bad">low</span>`:d}</span>
          </div>
          <button class="link" @click=${()=>v(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${r.length?o`<dl>${r.map(([l,c])=>o`<dt>${l}</dt><dd>${c}</dd>`)}</dl>`:d}
        ${t.notes?o`<p class="notes">${t.notes}</p>`:d}
        ${t.photo_ids.length?o`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:d}
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      ${this._smoked?o`<div class="card row smoked">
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
        ${e.length?e.map(l=>this.renderHolding(l)):o`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}
      <vitola-cigar-people .hass=${this.hass} .index=${this.index} .cigarId=${t.id}></vitola-cigar-people>

      <div class="card">
        <h3>Purchases</h3>
        ${n.map(l=>{let c=l.store_id?this.index.stores.get(l.store_id):void 0,u=l.price_total!=null?l.price_total/l.quantity:null;return o`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${l.quantity} × ${b(l.packaging)}${c?o` · ${c.name}`:d}
              </span>
              <span>${N(this.hass,l.price_total,l.currency)}</span>
            </div>
            <div class="muted">
              ${O(this.hass,l.received_on??l.ordered_on??l.created_at.slice(0,10))}
              ${u!=null?o` · ${N(this.hass,u,l.currency)} each`:d}
              ${l.smoked_count?o` · ${l.smoked_count} smoked`:d}
              ${l.given_away_count?o` · ${ji(l)}`:d}
              ${l.order_id?o` · ${qi(this.index,l)}`:d}
              ${l.box_code?o` · box ${l.box_code}`:d}
              ${l.product_url?o` · <a href=${l.product_url} target="_blank" rel="noreferrer">link</a>`:d}
            </div>
            <div class="actions small">
              <button class="link" @click=${()=>v(this,{view:"purchase-edit",id:l.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(l.id,l.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!n.length&&!this.index.reviewsOf(t.id).length?o`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:d}
    `}renderHolding(t){let e=this.index.humidors.get(t.humidor_id),i=this.index.purchases.get(t.purchase_id),n=this._open?.holdingId===t.id?this._open.action:null;return o`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${e?.name??"?"}${t.shelf?o` · ${ct(t.shelf,t.compartment)}`:d}</div>
          <div class="muted">${ti(i)}</div>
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
      ${n==="move"?this.renderMove(t):d}
      ${n==="give"?this.renderGive(t):d}
      ${n==="count"?this.renderCount(t):d}
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await f.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),i=this.index.averageScore(e),n=this.index.settings;return o`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${i!=null?o` <span class="muted normal">· average ${P(n,i)}</span>`:d}
        </h3>
        <button class="link" @click=${()=>v(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(r=>o`<div class="review" @click=${()=>v(this,{view:"review",id:r.id})}>
              <div class="grow">
                <div>${r.favorite?o`<span class="star">★</span> `:d}${O(this.hass,r.started_at.slice(0,10))}${r.place_id?o` · ${this.index.places.get(r.place_id)?.name??""}`:d}${r.smoked_by?o` · <vitola-user-name .hass=${this.hass} .userId=${r.smoked_by}></vitola-user-name>`:d}</div>
                ${r.summary?o`<div class="muted clip">${r.summary}</div>`:d}
              </div>
              ${r.score!=null?o`<span class="score">${P(n,r.score)}</span>`:d}
            </div>`):o`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),i=(e?.shelves??[]).flatMap(c=>[{shelf:c,compartment:""},...xt(e,c).map(u=>({shelf:c,compartment:u}))]),n=c=>c.shelf===(t.shelf??"")&&c.compartment===(t.compartment??""),r=i.find(c=>c.shelf===t.shelf&&!n(c))??i.find(c=>!n(c));if(r)return{humidorId:t.humidor_id,...r};let l=this.index.data.humidors.find(c=>!c.archived&&c.id!==t.humidor_id);return l?{humidorId:l.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let i=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...i,quantity:e==="give"?1:t.quantity},this._giveTo=""}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return o`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${i=>this._moveTo={...this._moveTo,humidorId:i.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(i=>!i.archived).map(i=>o`<option value=${i.id} ?selected=${i.id===this._moveTo.humidorId}>${i.name}</option>`)}
        </select>
      </label>
      ${Nt(e,this._moveTo,i=>this._moveTo={...this._moveTo,...i})}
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
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>f.remove(this.hass,"purchase",t))}static{this.styles=[k,y`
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
    `]}};function ji(a){let s=[...new Set((a.given_away??[]).map(t=>t.to).filter(Boolean))];return`${a.given_away_count} given away${s.length?` (to ${s.join(", ")})`:""}`}function qi(a,s){let t=a.data.purchases.filter(i=>i.order_id===s.order_id&&i.id!==s.id).length,e=s.order_number?`order ${s.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}x("vitola-cigar-view",pe);var ge=()=>({who:"",name:"",what:"",text:"",score:"",note:""});function Wt(a,s){let t=[];for(let[e,i]of a.entries()){let n=a.length>1?`Person ${e+1}: `:"";if(!i.who)return{people:t,error:`${n}say who it is.`};if(i.who==="new"&&!i.name.trim())return{people:t,error:`${n}type the guest's name.`};let r={};if(i.who.startsWith("u:")?r.user_id=i.who.slice(2):i.who.startsWith("g:")?r.guest_id=i.who.slice(2):r.guest_name=i.name.trim(),i.what.startsWith("h:")&&(r.holding_id=i.what.slice(2)),i.what.startsWith("c:")&&(r.cigar_id=i.what.slice(2)),!r.user_id){if((i.what==="own"||!i.what)&&i.text.trim()&&(r.cigar_text=i.text.trim()),i.score.trim()!==""){let l=Number(i.score);if(Number.isNaN(l)||l<0||l>s)return{people:t,error:`${n}the score goes from 0 to ${s}.`};r.score=l}i.note.trim()&&(r.note=i.note.trim())}t.push(r)}return{people:t,error:null}}var me=class extends _{constructor(){super(...arguments);this.users=[];this.lines=[];this.taken=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},users:{attribute:!1},lines:{attribute:!1},me:{attribute:!1},taken:{attribute:!1}}}emit(t){this.lines=t,this.dispatchEvent(new CustomEvent("lines-changed",{detail:t}))}change(t,e){this.emit(this.lines.map((i,n)=>n===t?{...i,...e}:i))}render(){return o`
      ${this.lines.map((t,e)=>this.renderLine(t,e))}
      <button class="add" @click=${()=>this.emit([...this.lines,ge()])}>+ Add a person</button>
    `}left(t,e){let i=this.index.holdings.get(t);if(!i)return 0;let n=this.taken.filter(r=>r===t).length+this.lines.filter((r,l)=>l!==e&&r.what==="h:"+t).length;return i.quantity-n}renderLine(t,e){let i=t.who.startsWith("u:"),n=t.who&&!i,r=this.users.filter(h=>h.id!==this.me),l=[...this.index.data.holdings].filter(h=>this.left(h.id,e)>0||t.what==="h:"+h.id).sort((h,p)=>$(this.index.cigarOf(h)).localeCompare($(this.index.cigarOf(p)))),c=[...this.index.data.cigars].sort((h,p)=>$(h).localeCompare($(p))),u=Number(this.index.settings.score_scale);return o`<div class="person">
      <div class="row">
        <select
          class="grow"
          aria-label="Who"
          @change=${h=>{let p=h.target.value,g=p.startsWith("u:")&&t.what==="own"?"":t.what;this.change(e,{who:p,what:g})}}
        >
          <option value="" ?selected=${!t.who} disabled>Who?</option>
          ${r.length?o`<optgroup label="Household">
                ${r.map(h=>o`<option value=${"u:"+h.id} ?selected=${t.who==="u:"+h.id}>${h.name}</option>`)}
              </optgroup>`:d}
          <optgroup label="Guests">
            ${ht(this.index).map(h=>o`<option value=${"g:"+h.id} ?selected=${t.who==="g:"+h.id}>${h.name}</option>`)}
            <option value="new" ?selected=${t.who==="new"}>New guest…</option>
          </optgroup>
        </select>
        <button class="link danger" aria-label="Remove this person" @click=${()=>this.emit(this.lines.filter((h,p)=>p!==e))}>✕</button>
      </div>
      ${t.who==="new"?o`<input class="spaced" placeholder="Guest's name" autocomplete="off" .value=${t.name} @input=${h=>this.change(e,{name:h.target.value})} />`:d}
      ${t.who?o`<select class="spaced" aria-label="What they smoked" @change=${h=>this.change(e,{what:h.target.value})}>
            ${i?o`<option value="" ?selected=${!t.what}>They'll add their smoke themselves</option>`:o`<option value="own" ?selected=${t.what==="own"||!t.what}>Brought their own</option>`}
            ${l.length?o`<optgroup label=${n?"From my humidors (given to them)":"From my humidors"}>
                  ${l.map(h=>{let g=[this.index.humidors.get(h.humidor_id)?.name,ct(h.shelf,h.compartment)].filter(Boolean).join(" \xB7 ");return o`<option value=${"h:"+h.id} ?selected=${t.what==="h:"+h.id}>
                      ${$(this.index.cigarOf(h))} — ${g} (${this.left(h.id,e)})
                    </option>`})}
                </optgroup>`:d}
            <optgroup label="Not from my humidors">
              ${c.map(h=>o`<option value=${"c:"+h.id} ?selected=${t.what==="c:"+h.id}>${$(h)}</option>`)}
            </optgroup>
          </select>`:d}
      ${n&&(t.what==="own"||!t.what)?o`<input class="spaced" placeholder="What they smoked (optional)" .value=${t.text} @input=${h=>this.change(e,{text:h.target.value})} />`:d}
      ${t.what.startsWith("h:")?o`<div class="muted small">${n?"One stick leaves stock as given to them.":"One stick leaves stock; they add their scores and notes."}</div>`:d}
      ${n?o`<div class="row verdict">
            <input
              class="score-in"
              type="number"
              inputmode="decimal"
              min="0"
              max=${u}
              step=${u===100?1:.5}
              placeholder="Score"
              aria-label="Their score"
              .value=${t.score}
              @input=${h=>this.change(e,{score:h.target.value})}
            />
            <input class="grow" placeholder="Their verdict, in a line (optional)" .value=${t.note} @input=${h=>this.change(e,{note:h.target.value})} />
          </div>`:d}
    </div>`}static{this.styles=[k,y`
      .person {
        border-top: 1px solid var(--divider-color);
        padding: 12px 0;
      }
      .person:first-child {
        border-top: none;
        padding-top: 0;
      }
      .spaced {
        margin-top: 8px;
      }
      .verdict {
        margin-top: 8px;
      }
      input.score-in {
        width: 84px;
        flex: none;
      }
      .small {
        font-size: 13px;
        margin-top: 4px;
      }
      .add {
        margin-top: 4px;
      }
    `]}};x("vitola-gathering-people",me);function A(a,s,t,e={}){let i=e.label??(r=>b(String(r))),n=e.clearable??!0;return o`<div class="segmented" role="group">
    ${a.map(r=>o`<button
        type="button"
        aria-pressed=${r===s?"true":"false"}
        @click=${()=>t(r===s&&n?null:r)}
      >
        ${i(r)}
      </button>`)}
  </div>`}var Fi=["indoor","outdoor","covered_outdoor"],ve=class extends _{constructor(){super(...arguments);this._title="";this._notes="";this._place=null;this._setting=null;this._started="";this._photos=[];this._people=[];this._users=[];this._error="";this._busy=!1;this.save=()=>this.run(async()=>{if(!this._started)throw new Error("When was it?");let{people:t,error:e}=Wt(this._people.filter(i=>i.who||i.name),Number(this.index.settings.score_scale));if(e)throw new Error(e.charAt(0).toUpperCase()+e.slice(1));await S.update(this.hass,this.gatheringId,{title:this._title,notes:this._notes,place_id:this._place,setting:this._setting,started_at:yt(this._started),photo_ids:this._photos}),t.length&&await S.addPeople(this.hass,this.gatheringId,t),this._people=[],v(this,{view:"gathering",id:this.gatheringId},!0)});this.deleteGathering=()=>{if(confirm("Delete this gathering and its photos? Everyone's reviews stay in the journal, and given-away sticks stay given away."))return this.run(async()=>{await S.remove(this.hass,this.gatheringId),v(this,{view:"journal"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},gatheringId:{attribute:!1},_title:{state:!0},_notes:{state:!0},_place:{state:!0},_setting:{state:!0},_started:{state:!0},_photos:{state:!0},_people:{state:!0},_users:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),S.users(this.hass).then(e=>this._users=e).catch(()=>{});let t=L(this.index,this.gatheringId);t&&(this._title=t.title,this._notes=t.notes,this._place=t.place_id,this._setting=t.setting,this._started=lt(t.started_at),this._photos=[...t.photo_ids])}render(){let t=L(this.index,this.gatheringId);return t?o`
      <div class="card">
        <div class="fields">
          <label class="field wide">
            Title
            <input .value=${this._title} placeholder="Friday on the veranda" @input=${e=>this._title=e.target.value} />
          </label>
          <label class="field started">
            Started
            <input type="datetime-local" .value=${this._started} @change=${e=>this._started=e.target.value} />
          </label>
          <label class="field">
            Place
            <select @change=${e=>{let i=e.target.value||null;this._place=i,i&&(this._setting=this.index.places.get(i).setting)}}>
              <option value="" ?selected=${!this._place}>Not set</option>
              ${this.index.data.places.map(e=>o`<option value=${e.id} ?selected=${e.id===this._place}>${e.name}</option>`)}
            </select>
          </label>
        </div>
        ${A(Fi,this._setting,e=>this._setting=e)}
        <label class="field spaced">
          Notes
          <textarea .value=${this._notes} @input=${e=>this._notes=e.target.value}></textarea>
        </label>
        <p class="muted hint">Each smoke here that still has the old place or time follows a change; ones changed on their own keep theirs.</p>
      </div>

      <div class="card">
        <h3>Photos</h3>
        <vitola-photos .hass=${this.hass} .photoIds=${this._photos} kind="smoke" editable @photos-changed=${e=>this._photos=e.detail}></vitola-photos>
      </div>

      <div class="card">
        <h3>Who was there</h3>
        ${t.people.map(e=>this.renderPerson(e))}
        <h3>Add people</h3>
        <vitola-gathering-people
          .hass=${this.hass}
          .index=${this.index}
          .users=${this._users.filter(e=>!t.people.some(i=>i.user_id===e.id))}
          .lines=${this._people}
          @lines-changed=${e=>this._people=e.detail}
        ></vitola-gathering-people>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button class="danger" ?disabled=${this._busy} @click=${this.deleteGathering}>Delete</button>
        <span class="grow"></span>
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:o`<div class="card">This gathering was deleted.</div>`}renderPerson(t){let e=L(this.index,this.gatheringId);if(t.user_id){let r=Ot(this.index,e).filter(l=>l.smoked_by===t.user_id).length;return o`<div class="line">
        <span class="grow">${R(this._users,t.user_id,this.hass.user?.id)} <span class="muted">· ${r?`${r} smoke${r>1?"s":""}`:"no smoke yet"}</span></span>
        <button class="link danger" ?disabled=${this._busy} @click=${()=>this.removePerson(t,r?"Their review stays in the journal, no longer part of this gathering.":"")}>Remove</button>
      </div>`}let i=Number(this.index.settings.score_scale),n=ot(this.index.settings,t.score??null);return o`<div class="line guest">
      <div class="row">
        <span class="grow">${V(this.index,t.guest_id)} <span class="muted">· ${Bt(this.index,t)||"cigar not noted"}${t.purchase_id?", from my humidor":""}</span></span>
        <button class="link danger" ?disabled=${this._busy} @click=${()=>this.removePerson(t,t.purchase_id?"The stick stays given away to them.":"")}>Remove</button>
      </div>
      <div class="row">
        <input
          class="score-in"
          type="number"
          inputmode="decimal"
          min="0"
          max=${i}
          placeholder="Score"
          aria-label="Their score"
          .value=${n==null?"":String(n)}
          @change=${r=>{let l=r.target.value;this.updatePerson(t,{score:l===""?null:Number(l)})}}
        />
        ${t.cigar_id?d:o`<input placeholder="What they smoked" .value=${t.cigar_text??""} @change=${r=>this.updatePerson(t,{cigar_text:r.target.value})} />`}
      </div>
      <input class="note" placeholder="Their verdict, in a line" .value=${t.note??""} @change=${r=>this.updatePerson(t,{note:r.target.value})} />
    </div>`}async run(t){this._error="",this._busy=!0;try{await t()}catch(e){this._error=w(e)}finally{this._busy=!1}}updatePerson(t,e){return this.run(()=>S.updatePerson(this.hass,this.gatheringId,t.id,e))}removePerson(t,e){let i=t.user_id?R(this._users,t.user_id):V(this.index,t.guest_id);if(confirm(`Take ${i} off this gathering?${e?" "+e:""}`))return this.run(()=>S.removePerson(this.hass,this.gatheringId,t.id))}static{this.styles=[k,y`
      .card > h3:first-child {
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
      .hint {
        margin: 0;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .line.guest {
        display: flex;
        flex-direction: column;
        align-items: stretch;
      }
      input.score-in {
        width: 84px;
        flex: none;
      }
      .actions .grow {
        flex: 1;
      }
    `]}};x("vitola-gathering-form",ve);var fe=class extends _{constructor(){super(...arguments);this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},gatheringId:{attribute:!1},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),S.users(this.hass).then(t=>this._users=t).catch(()=>{})}render(){let t=L(this.index,this.gatheringId);if(!t)return o`<div class="card">This gathering was deleted.</div>`;let e=this.hass.user?.id,i=t.place_id?this.index.places.get(t.place_id):void 0,n=Ot(this.index,t),r=n.some(h=>h.smoked_by===e),l=t.people.filter(h=>h.user_id&&!n.some(p=>p.smoked_by===h.user_id)),c=t.people.filter(h=>!h.user_id),u=Object.entries(t.conditions).filter(([h,p])=>q[h]&&G(h,p));return o`
      <div class="card">
        <h2>${B(this.hass,this.index,t)}</h2>
        <div class="muted">${[F(this.hass,t.started_at),i?.name,t.setting&&i?.setting!==t.setting?b(t.setting).toLowerCase():""].filter(Boolean).join(" \xB7 ")}</div>
        <div class="muted">With ${st(ut(this.index,this._users,t,e))}</div>
        ${t.notes?o`<p class="notes">${t.notes}</p>`:d}
        ${u.length?o`<div class="conditions">${u.map(([h,p])=>o`<span class="chip">${q[h]} ${G(h,p)}</span>`)}</div>`:d}
      </div>

      ${r?d:o`<button class="primary wide" @click=${()=>v(this,{view:"review-form",gatheringId:t.id})}>Add my smoke</button>`}

      <div class="card">
        <h3>Sticks</h3>
        ${n.map(h=>this.renderReview(h))}
        ${l.map(h=>o`<div class="stick waiting">
            <div class="who">${R(this._users,h.user_id,e)}</div>
            <div class="muted">Hasn't added a smoke yet.</div>
          </div>`)}
        ${!n.length&&!l.length?o`<p class="muted">No household smokes yet.</p>`:d}
      </div>

      ${c.length?o`<div class="card">
            <h3>Guests</h3>
            <p class="muted hint">Their verdicts as jotted down; not reviews, and not in any average.</p>
            ${c.map(h=>o`<div class="stick">
                <div class="grow">
                  <div class="who">${V(this.index,h.guest_id)}</div>
                  <div class="muted">${Bt(this.index,h)||"Cigar not noted"}${h.purchase_id?" \xB7 from my humidor":h.cigar_id||h.cigar_text?" \xB7 brought their own":""}</div>
                  ${h.note?o`<div class="muted clip">“${h.note}”</div>`:d}
                </div>
                ${h.score!=null?o`<span class="score guest">${P(this.index.settings,h.score)}</span>`:d}
              </div>`)}
          </div>`:d}

      ${this.renderCompare(n)}

      ${t.photo_ids.length?o`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:d}

      <div class="actions">
        <button class="primary" @click=${()=>v(this,{view:"gathering-form",id:t.id})}>Edit</button>
      </div>
    `}renderReview(t){let e=this.index.cigars.get(t.cigar_id),i=t.photo_ids[0]??at(e);return o`<div class="stick" @click=${()=>v(this,{view:"review",id:t.id})}>
      ${i?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${i} @click=${n=>n.stopPropagation()}></vitola-photo>`:d}
      <div class="grow">
        <div class="who">${R(this._users,t.smoked_by,this.hass.user?.id)}</div>
        <div class="muted">${$(e)}</div>
        ${t.summary?o`<div class="muted clip">${t.summary}</div>`:d}
      </div>
      ${t.score!=null?o`<span class="score">${P(this.index.settings,t.score)}</span>`:o`<span class="muted">–</span>`}
    </div>`}renderCompare(t){let e=new Map;for(let r of t)e.set(r.cigar_id,[...e.get(r.cigar_id)??[],r]);let i=[...e.entries()].filter(([,r])=>r.length>1);if(!i.length)return d;let n=this.hass.user?.id;return i.map(([r,l])=>{let c=it.map(u=>{let h=[...new Set(l.flatMap(p=>p.thirds[u].flavors.map(g=>g.tag)))].sort();return{t:u,tags:h}}).filter(u=>u.tags.length);return o`<div class="card">
        <h3>${$(this.index.cigars.get(r))}, compared</h3>
        ${c.length?o`<div class="table-wrap"><table>
              <thead>
                <tr><th></th>${l.map(u=>o`<th>${R(this._users,u.smoked_by,n).replace(" (you)","")}</th>`)}</tr>
              </thead>
              <tbody>
                ${c.map(({t:u,tags:h})=>o`<tr class="third"><td colspan=${l.length+1}>${b(u)} third</td></tr>
                    ${h.map(p=>o`<tr>
                        <td>${p}</td>
                        ${l.map(g=>{let m=g.thirds[u].flavors.find(I=>I.tag===p)?.intensity??0;return o`<td class="dots" aria-label=${m?`${m} of 3`:"not noted"}>${m?"\u25CF".repeat(m):"\xB7"}</td>`})}
                      </tr>`)}`)}
              </tbody>
            </table></div>`:o`<p class="muted">No flavors noted yet.</p>`}
      </div>`})}static{this.styles=[k,y`
      .notes {
        white-space: pre-wrap;
      }
      .conditions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 8px;
      }
      .card > h3:first-child {
        margin-top: 0;
      }
      .hint {
        margin-top: 0;
      }
      button.wide {
        width: 100%;
        margin-bottom: 12px;
        min-height: 44px;
      }
      .stick {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 0;
        border-top: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .stick:first-of-type {
        border-top: none;
      }
      .stick.waiting {
        display: block;
        cursor: default;
      }
      .thumb {
        width: 48px;
        height: 48px;
        flex: none;
      }
      .who {
        font-weight: 500;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .score.guest {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
      }
      .table-wrap {
        overflow-x: auto;
      }
      table {
        border-collapse: collapse;
        width: 100%;
        font-size: 14px;
      }
      th {
        text-align: center;
        font-weight: 500;
        padding: 4px 6px;
        white-space: nowrap;
      }
      td {
        padding: 3px 6px;
      }
      td.dots {
        text-align: center;
        color: var(--primary-color);
        letter-spacing: -1px;
      }
      tr.third td {
        color: var(--secondary-text-color);
        font-size: 12px;
        text-transform: uppercase;
        padding-top: 10px;
      }
    `]}};x("vitola-gathering-view",fe);var Gi=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],Vi=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],li=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,notes:"",archived:!1}),_e=class extends _{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((n,r)=>{let l=n.trim();if(!l)return;t.push(l);let c=(this._comps[r]??[]).map(u=>u.trim()).filter(Boolean);c.length&&(e[l]=c)});let i={...this._v,shelves:t,compartments:e};if(!i.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await f.update(this.hass,"humidor",this.humidorId,i):await f.create(this.hass,"humidor",i),E(this)}catch(n){this._error=w(n)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await f.remove(this.hass,"humidor",this.humidorId),E(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:i,updated_at:n,...r}=t;this._v={...li(),...r,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(l=>[...t.compartments?.[l]??[]])}else this._v=li()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,i)=>e.name.localeCompare(i.name))}entitySelect(t,e,i){let n=this._v[t],r=this.sensors(i);return n&&!r.some(l=>l.id===n)&&r.unshift({id:n,name:n}),o`<label class="field wide">
      ${e}
      <select @change=${l=>this.set(t,l.target.value||null)}>
        <option value="" ?selected=${!n}>None</option>
        ${r.map(l=>o`<option value=${l.id} ?selected=${l.id===n}>${l.name}</option>`)}
      </select>
    </label>`}number(t,e,i=""){let n=this._v[t];return o`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${i}
        .value=${n==null?"":String(n)}
        @input=${r=>{let l=r.target.value;this.set(t,l===""?t==="capacity"?null:0:Number(l))}}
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
              ${Gi.map(i=>o`<option value=${i} ?selected=${i===t.type}>${b(i)}</option>`)}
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
        ${t.shelves.map((i,n)=>o`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${i}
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
            <select @change=${i=>this.set("humidification",i.target.value)}>
              ${Vi.map(i=>o`<option value=${i} ?selected=${i===t.humidification}>${b(i).replace("Boveda ","Boveda ")}</option>`)}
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
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${e?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,e){let i=[...this._v.shelves];[i[t+e],i[t]]=[i[t],i[t+e]];let n=[...this._comps];[n[t+e],n[t]]=[n[t]??[],n[t+e]??[]],this._comps=n,this.set("shelves",i)}removeShelf(t){this._comps=this._comps.filter((e,i)=>i!==t),this.set("shelves",this._v.shelves.filter((e,i)=>i!==t))}setComps(t,e){let i=[...this._comps];for(;i.length<=t;)i.push([]);i[t]=e,this._comps=i}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,i){this.setComps(t,(this._comps[t]??[]).map((n,r)=>r===e?i:n))}moveComp(t,e){let i=[...this._comps[t]??[]];[i[e-1],i[e]]=[i[e],i[e-1]],this.setComps(t,i)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((i,n)=>n!==e))}static{this.styles=[k,y`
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
    `]}};x("vitola-humidor-form",_e);var di=a=>[...a.values()].sort((s,t)=>s.name.localeCompare(t.name));function ci(a,s){let t=new Map;for(let e of[...s.shelves,""]){let i=new Map([["",new Map]]);for(let n of xt(s,e))i.set(n,new Map);t.set(e,i)}for(let e of a.holdingsIn(s.id)){let i=a.cigarOf(e);if(!i)continue;let n=t.get(e.shelf??"")??t.get(""),r=n.get(e.compartment??"")??n.get(""),l=r.get(i.id)??{cigarId:i.id,name:$(i),count:0};l.count+=e.quantity,r.set(i.id,l)}return[...t.entries()].filter(([e,i])=>e!==""||i.get("").size).map(([e,i])=>({name:e,loose:di(i.get("")),compartments:[...i.entries()].filter(([n])=>n!=="").map(([n,r])=>({name:n,lines:di(r)}))}))}var hi=(a,s)=>a.holdingsIn(s.id).reduce((t,e)=>t+e.quantity,0);function ui(a,s){if(!s.humidity_entity)return null;let t=parseFloat(a[s.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<s.target_humidity_min||t>s.target_humidity_max)}}function pi(a,s){if(!s.temperature_entity)return null;let t=a[s.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var $e=class extends _{static{this.properties={hass:{attribute:!1},index:{attribute:!1}}}render(){let s=this.index.data.humidors.filter(e=>!e.archived);if(!s.length)return o`<div class="card empty">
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
    `}renderHumidor(s){let t=hi(this.index,s);return o`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${s.name}</h2>
          ${b(s.type).toLowerCase()!==s.name.toLowerCase()?o`<span class="muted">${b(s.type)}</span>`:d}
        </div>
        <button class="link" @click=${()=>v(this,{view:"humidor-form",id:s.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(s)} ${this.renderTemperature(s)}
        <div class="stat">
          <span class="value">${t}${s.capacity?o`<small> / ${s.capacity}</small>`:d}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${ci(this.index,s).map(e=>o`
          ${s.shelves.length?o`<h3>${e.name||"No shelf"}</h3>`:d}
          ${e.loose.length||!e.compartments.length?this.renderLines(e.loose):d}
          ${e.compartments.map(i=>o`<div class="compartment">
              <h4>${i.name}</h4>
              ${this.renderLines(i.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>v(this,{view:"purchase",humidorId:s.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(s){if(!s.length)return o`<div class="muted empty-shelf">Empty</div>`;let t=i=>at(this.index.cigars.get(i.cigarId)),e=s.some(t);return s.map(i=>o`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>v(this,{view:"cigar",id:i.cigarId})}
          @keydown=${n=>n.key==="Enter"&&v(this,{view:"cigar",id:i.cigarId})}
        >
          ${e?t(i)?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(i)}></vitola-photo>`:o`<span class="thumb"></span>`:d}
          <span class="grow">${i.name}</span><span class="count">${i.count}</span>
        </div>`)}renderHumidity(s){let t=ui(this.hass.states,s);if(!t)return d;let{value:e,out:i}=t;return o`<div class="stat">
      <span class="value ${i?"bad":""}">${isNaN(e)?"\u2014":`${Math.round(e)}%`}</span>
      <span class="muted">humidity · ${s.target_humidity_min}–${s.target_humidity_max}%</span>
    </div>`}renderTemperature(s){let t=pi(this.hass.states,s);if(!t)return d;let{value:e,unit:i}=t;return o`<div class="stat">
      <span class="value">${isNaN(e)?"\u2014":`${Math.round(e*10)/10}${i}`}</span>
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
    `]}};x("vitola-humidors-view",$e);function mi(a,s){return new Intl.DateTimeFormat("en-CA",{timeZone:a.config.time_zone}).format(new Date(s))}var be=class extends _{constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&f.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,i=[...e.files??[]];if(e.value="",!!i.length){this._error="",this._step="upload",this._total=i.reduce((n,r)=>n+r.size,0),this._sent=0;try{this._session&&await f.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await f.importStart(this.hass)).session;let n=0;for(let r of i)await f.importFile(this.hass,this._session,r,l=>this._sent=n+l),n+=r.size;this.start(await f.importPreview(this.hass,this._session))}catch(n){this._error=w(n),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${$(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let i=mi(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(r=>r.started_at&&mi(this.hass,r.started_at)===i)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,i=!1){return i?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(l=>this.ticked(l.key,this.stockReason(l),l.quantity<1)),i=t.smokes.filter(l=>this.ticked(l.key,this.smokeReason(l))),n=new Set([...e.map(l=>l.cigar),...i.map(l=>l.cigar)]),r=new Set(e.map(l=>l.box??""));return{stock:e,smokes:i,cigarKeys:n,boxKeys:r}}cigarFills(t,e){let i=this.index.cigars.get(e);if(!i)return[];let n=[];return!i.shape&&t.shape&&t.shape!=="other"&&n.push(`shape ${b(t.shape)}`),!i.vitola_name&&t.vitola_name&&n.push(`vitola name ${t.vitola_name}`),i.length_mm==null&&t.length_mm&&n.push(`length ${Rt(this.hass,t.length_mm)}`),i.ring_gauge==null&&t.ring_gauge&&n.push(`ring ${t.ring_gauge}`),!i.strength&&t.strength&&n.push(`strength ${b(t.strength)}`),!i.photo_ids.length&&!i.band_photo_id&&t.has_photo&&n.push("a photo"),n}async commit(){let{stock:t,smokes:e,cigarKeys:i,boxKeys:n}=this.chosen,r={currency:this._currency||null,boxes:Object.fromEntries([...n].map(l=>[l,{humidor_id:this._boxes[l]?.humidorId??null,shelf:this._boxes[l]?.shelf??null}])),cigars:Object.fromEntries([...i].map(l=>{let c=this._cigars[l];return[l,c.cigarId?{cigar_id:c.cigarId}:{brand:c.brand.trim(),line:c.line.trim(),vitola_name:c.vitolaName.trim(),shape:c.shape}]})),stock:t.map(l=>l.key),smokes:e.map(l=>l.key)};this._error="",this._step="saving";try{this._result=await f.importCommit(this.hass,this._session,r),this._step="done"}catch(l){this._error=w(l),this._step="preview"}}async undo(){if(this._result){this._error="";try{await f.importUndo(this.hass,this._result.id),v(this,{view:"settings"},!0)}catch(t){this._error=w(t)}}}render(){let t=this._error?o`<div class="error-box">${this._error}</div>`:d;switch(this._step){case"pick":return o`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return o`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return o`${t}${this.renderPreview()}`;case"done":return o`${t}${this.renderDone()}`}}renderPick(){return o`<div class="card">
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
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:i,cigarKeys:n,boxKeys:r}=this.chosen,l=[...n].filter(m=>!this._cigars[m].cigarId).length,c=e.reduce((m,I)=>m+I.quantity,0),u=[...n].some(m=>!this._cigars[m].cigarId&&!this._cigars[m].brand.trim()),h=this._step==="saving",p=this.index.data.humidors.filter(m=>!m.archived),g=[...this.index.cigars.values()].sort((m,I)=>$(m).localeCompare($(I)));return o`
      ${r.size?o`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(m=>r.has(m.key)).map(m=>{let I=this._boxes[m.key],H=I.humidorId?this.index.humidors.get(I.humidorId):void 0;return o`<div class="item">
                  <div class="row"><strong class="grow">${m.name}</strong><span class="muted">${m.size?`${m.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${T=>this.setBox(m.key,{humidorId:T.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!I.humidorId}>New humidor “${m.name}”</option>
                        ${p.map(T=>o`<option value=${T.id} ?selected=${T.id===I.humidorId}>${T.name}</option>`)}
                      </select>
                    </label>
                    ${H?.shelves.length?o`<label class="field">
                          Shelf
                          <select @change=${T=>this.setBox(m.key,{...I,shelf:T.target.value||null})}>
                            <option value="" ?selected=${!I.shelf}>No shelf</option>
                            ${H.shelves.map(T=>o`<option value=${T} ?selected=${T===I.shelf}>${T}</option>`)}
                          </select>
                        </label>`:d}
                  </div>
                  ${H&&H.capacity==null&&m.size?o`<p class="muted fill">Fills in: capacity ${m.size}</p>`:d}
                </div>`})}
          </div>`:d}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(m=>n.has(m.key)).map(m=>{let I=this._cigars[m.key],H=I.cigarId?this.cigarFills(m,I.cigarId):[];return o`<div class="item">
              <div class="row"><strong class="grow">${m.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${T=>this.setCigar(m.key,{cigarId:T.target.value||null})}>
                    <option value="" ?selected=${!I.cigarId}>New cigar</option>
                    ${g.map(T=>o`<option value=${T.id} ?selected=${T.id===I.cigarId}>${$(T)}</option>`)}
                  </select>
                </label>
                ${I.cigarId?d:o`
                      ${this.text(m.key,"brand","Brand")} ${this.text(m.key,"line","Line")}
                      ${this.text(m.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${T=>this.setCigar(m.key,{shape:T.target.value||null})}>
                          <option value="" ?selected=${!I.shape}>—</option>
                          ${ae.map(T=>o`<option value=${T} ?selected=${T===I.shape}>${b(T)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${I.cigarId?o`<p class="muted fill">${H.length?`Fills in: ${H.join(", ")}`:"Nothing on it changes."}</p>`:m.length_mm||m.ring_gauge?o`<p class="muted fill">${[m.length_mm?Rt(this.hass,m.length_mm):"",m.ring_gauge?`ring ${m.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:d}
            </div>`})}
        ${n.size?d:o`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${m=>this._currency=m.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(m=>{let I=this.stockReason(m),H=t.boxes.find(T=>T.key===m.box);return this.tickRow(m.key,I,m.quantity<1,o`
            <span class="grow">${m.name}</span>
            <span class="muted">${m.quantity} · ${H?.name??"\u2014"}${m.added_on?` \xB7 ${O(this.hass,m.added_on)}`:""}${m.price?` \xB7 ${N(this.hass,m.price,this._currency||null)}`:""}${m.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(m=>this.tickRow(m.key,this.smokeReason(m),!1,o`
            <span class="grow">${m.name}</span>
            <span class="muted">${m.smoked_on?O(this.hass,m.smoked_on):""}${m.score!=null?` \xB7 ${m.score}`:""}${m.photos?" \xB7 photo":""}</span>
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
          <button class="primary" ?disabled=${h||u||!(e.length+i.length)} @click=${this.commit}>
            ${h?"Importing\u2026":"Import"}
          </button>
        </div>
        ${u?o`<p class="bad">Every new cigar needs a brand.</p>`:d}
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
        <button class="primary" @click=${()=>v(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,i,n){let r=this.ticked(t,e,i);return o`<label class="tick ${i?"off":""}">
      <input type="checkbox" .checked=${r} ?disabled=${i} @change=${l=>this._ticks={...this._ticks,[t]:l.target.checked}} />
      <span class="grow">
        <span class="row wrap">${n}</span>
        ${e?o`<span class="reason">${e}</span>`:d}
      </span>
    </label>`}text(t,e,i){return o`<label class="field">
      ${i}
      <input .value=${this._cigars[t][e]} @input=${n=>this.setCigar(t,{[e]:n.target.value})} />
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
    `]}};x("vitola-import-view",be);var ye=class extends _{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest";this._with="";this._users=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0},_with:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),S.users(this.hass).then(t=>this._users=t).catch(()=>{})}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),i=this.index.reviewsOf().filter(n=>{if(this._favorites&&!n.favorite||this._place&&n.place_id!==this._place)return!1;if(this._with){let r=L(this.index,n.gathering_id);if(!r||!de(r,this._with))return!1}if(e!=null&&(ot(this.index.settings,n.score)??-1)<e)return!1;if(t){let r=this.index.cigars.get(n.cigar_id);if(![$(r),r?.wrapper,n.summary,n.pairing_drink,...n.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&i.sort((n,r)=>(r.score??-1)-(n.score??-1)),i}render(){if(!this.index.data.reviews.length&&!D(this.index).length)return o`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>v(this,{view:"review-form"})}>Log a smoke</button>
      </div>`;let e=this.filtered(),i=this.index.averageScore(e),n=Number(this.index.settings.score_scale),r=n===100?[95,90,85,80]:n===10?[9,8,7]:[4.5,4,3],l=oi(this.index,this.hass.user?.id);return o`
      ${l.map(c=>o`<div class="card open">
          <div class="grow">
            <div class="name">${B(this.hass,this.index,c)}</div>
            <div class="muted">With ${st(ut(this.index,this._users,c))}</div>
          </div>
          <button class="primary" @click=${()=>v(this,{view:"review-form",gatheringId:c.id})}>Add my smoke</button>
        </div>`)}
      <div class="filters">
        <input type="search" placeholder="Search cigars, notes, drinks" .value=${this._q} @input=${c=>this._q=c.target.value} />
        <div class="filter-grid">
          <select @change=${c=>this._place=c.target.value}>
            <option value="">All places</option>
            ${this.index.data.places.map(c=>o`<option value=${c.id} ?selected=${c.id===this._place}>${c.name}</option>`)}
          </select>
          <select @change=${c=>this._min=c.target.value}>
            <option value="">Any score</option>
            ${r.map(c=>o`<option value=${c} ?selected=${String(c)===this._min}>${c}+</option>`)}
          </select>
          <select @change=${c=>this._sort=c.target.value}>
            <option value="newest" ?selected=${this._sort==="newest"}>Newest</option>
            <option value="score" ?selected=${this._sort==="score"}>Best</option>
          </select>
          ${this.withFilter()}
          <button class="fav" aria-pressed=${this._favorites?"true":"false"} @click=${()=>this._favorites=!this._favorites}>
            ${this._favorites?"\u2605":"\u2606"} Favorites
          </button>
        </div>
      </div>
      <div class="muted summary">
        ${e.length} ${e.length===1?"smoke":"smokes"}${i!=null?o` · average ${n===100?Math.round(i*n/100):W(i*n/100,1)}`:d}
      </div>
      ${this.entries(e).map(c=>"people"in c?this.renderGathering(c):this.renderRow(c))}
    `}withFilter(){let t=this._users,e=ht(this.index);return D(this.index).length?o`<select aria-label="With" @change=${i=>this._with=i.target.value}>
      <option value="">With anyone</option>
      ${t.map(i=>o`<option value=${"u:"+i.id} ?selected=${this._with==="u:"+i.id}>With ${i.name}</option>`)}
      ${e.map(i=>o`<option value=${"g:"+i.id} ?selected=${this._with==="g:"+i.id}>With ${i.name}</option>`)}
    </select>`:d}entries(t){let e=[],i=new Set;for(let n of t){let r=L(this.index,n.gathering_id);r?i.has(r.id)||(i.add(r.id),e.push(r)):e.push(n)}if(!this._q.trim()&&this._min===""&&!this._favorites)for(let n of D(this.index)){if(i.has(n.id)||this._place&&n.place_id!==this._place||this._with&&!de(n,this._with)||this.index.data.reviews.some(l=>l.gathering_id===n.id))continue;let r=e.findIndex(l=>("people"in l,l.started_at<n.started_at));e.splice(r<0?e.length:r,0,n)}return e}renderGathering(t){let e=t.place_id?this.index.places.get(t.place_id):void 0,i=this.index.data.reviews.filter(l=>l.gathering_id===t.id),n=t.people.filter(l=>!l.user_id).length,r=i.length+n;return o`<div class="card review gathering" @click=${()=>v(this,{view:"gathering",id:t.id})}>
      <div class="people-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M16 17V19H2V17S2 13 9 13 16 17 16 17M12.5 7.5A3.5 3.5 0 1 0 9 11A3.5 3.5 0 0 0 12.5 7.5M15.94 13A5.32 5.32 0 0 1 18 17V19H22V17S22 13.37 15.94 13M15 4A3.39 3.39 0 0 0 13.07 4.59A5 5 0 0 1 13.07 10.41A3.39 3.39 0 0 0 15 11A3.5 3.5 0 0 0 15 4Z" /></svg>
      </div>
      <div class="grow">
        <div class="name">${B(this.hass,this.index,t)}</div>
        <div class="muted">${[O(this.hass,t.started_at.slice(0,10)),e?.name,`${r} ${r===1?"stick":"sticks"}`].filter(Boolean).join(" \xB7 ")}</div>
        <div class="muted clip">With ${st(ut(this.index,this._users,t))}</div>
      </div>
      <div class="scores">
        ${i.filter(l=>l.score!=null).slice(0,3).map(l=>o`<span class="score small">${P(this.index.settings,l.score)}</span>`)}
      </div>
    </div>`}renderRow(t){let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,n=t.photo_ids[0]??at(e);return o`<div class="card review" @click=${()=>v(this,{view:"review",id:t.id})}>
      ${n?o`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${n} @click=${r=>r.stopPropagation()}></vitola-photo>`:d}
      <div class="grow">
        <div class="name">${t.favorite?o`<span class="star">★</span> `:d}${$(e)}</div>
        <div class="muted">${[O(this.hass,t.started_at.slice(0,10)),i?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?o`<div class="muted clip">${t.summary}</div>`:d}
      </div>
      ${t.score!=null?o`<span class="score">${P(this.index.settings,t.score)}</span>`:d}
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
      .thumb,
      .people-icon {
        width: 56px;
        height: 56px;
        flex: none;
      }
      .people-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        background: var(--secondary-background-color);
        color: var(--primary-color);
      }
      .people-icon svg {
        width: 30px;
        height: 30px;
        fill: currentColor;
      }
      .scores {
        display: flex;
        flex-direction: column;
        gap: 4px;
        align-items: flex-end;
      }
      .score.small {
        font-size: 13px;
      }
      .open {
        display: flex;
        align-items: center;
        gap: 12px;
        border-color: var(--primary-color);
      }
      .name {
        font-weight: 500;
      }
      .clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `]}};x("vitola-journal-view",ye);function pt(a,s,t,e,i){let n=Object.values(a.states).filter(r=>e(r.entity_id,r.attributes)).map(r=>({id:r.entity_id,name:r.attributes.friendly_name||r.entity_id})).sort((r,l)=>r.name.localeCompare(l.name));return t&&!n.some(r=>r.id===t)&&n.unshift({id:t,name:t}),o`<label class="field wide">
    ${s}
    <select @change=${r=>i(r.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${n.map(r=>o`<option value=${r.id} ?selected=${r.id===t}>${r.name}</option>`)}
    </select>
  </label>`}var Dt=(...a)=>(s,t)=>s.startsWith("sensor.")&&a.includes(t.device_class);var Ki=["indoor","outdoor","covered_outdoor"],gi=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),xe=class extends _{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await f.update(this.hass,"place",this.placeId,this._v):await f.create(this.hass,"place",this._v),E(this)}catch(t){this._error=w(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await f.remove(this.hass,"place",this.placeId),E(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:i,updated_at:n,...r}=t;this._v={...gi(),...r}}else this._v=gi()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return o`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[t]==null?"":String(this._v[t])}
        @input=${i=>{let n=i.target.value;this.set(t,n===""?null:Number(n))}}
      />
    </label>`}render(){let t=this._v,e=this.placeId?this.index.data.reviews.filter(i=>i.place_id===this.placeId).length:0;return o`
      <div class="card">
        <label class="field">
          Name *
          <input .value=${t.name} placeholder="Veranda" @input=${i=>this.set("name",i.target.value)} />
        </label>
        ${A(Ki,t.setting,i=>i&&this.set("setting",i),{clearable:!1})}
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
              ${pt(this.hass,"Temperature",t.temperature_entity,Dt("temperature"),i=>this.set("temperature_entity",i))}
              ${pt(this.hass,"Humidity",t.humidity_entity,Dt("humidity"),i=>this.set("humidity_entity",i))}
              ${pt(this.hass,"PM2.5",t.pm25_entity,Dt("pm25"),i=>this.set("pm25_entity",i))}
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
        <button @click=${()=>E(this)}>Cancel</button>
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
    `]}};x("vitola-place-form",xe);var Yi=["single","pack","box","sampler","gift"],zt=["pack","box","sampler"],Ji={pack:"Packs",box:"Boxes",sampler:"Samplers"},Zi=["online","brick_and_mortar","duty_free","private"],C="__new__",rt="__auto__",K="__given__",Xi=1,M=a=>parseInt(a,10)||0,we=class extends _{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===C&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===C||t.store===rt?null:t.store,i=[];for(let[n,r]of this._lines.entries()){let l=this.toLine(r,n,e);if(typeof l=="string")return void(this._error=l);i.push(l)}this._busy=!0;try{if(t.store===C){let l=await f.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});i.forEach(c=>c.purchase.store_id=l.id),this._order={...t,store:l.id}}let{purchases:n}=await f.addOrder(this.hass,i),r=new Set(n.map(l=>l.cigar_id));v(this,r.size===1?{view:"cigar",id:n[0].cigar_id}:{view:"humidors"},!0)}catch(n){this._error=w(n)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._order&&(this._order={store:rt,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:bt(),into_humidor_on:bt()},this._lines=[this.newLine(this.cigarId??"")])}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}newLine(t=""){return{key:Xi++,product_url:"",cigar:t||(this.index.data.cigars.length?"":C),newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((i,n)=>{if(n!==t)return i;let r={...i,...e};if(("packs"in e||"pack_size"in e||"packaging"in e)&&!r.quantityTyped){let l=M(r.pack_size);zt.includes(r.packaging)&&l&&(r.quantity=String((M(r.packs)||1)*l))}return r.quantity!==i.quantity&&r.places.length===1&&(r={...r,places:[{...r.places[0],quantity:r.quantity}]}),r})}setPlace(t,e,i){let n=this._lines[t];this.setLine(t,{places:n.places.map((r,l)=>l===e?{...r,...i}:r)})}addPlace(t,e){let i=this._lines[t],n=i.places.reduce((u,h)=>u+M(h.quantity),0),r=Math.max(0,M(i.quantity)-n),l=i.places;if(e&&!r&&l.length===1){let u=zt.includes(i.packaging)?M(i.pack_size):0,h=u&&u<M(l[0].quantity)?u:1;M(l[0].quantity)>h&&(l=[{...l[0],quantity:String(M(l[0].quantity)-h)}],r=h)}let c=e?K:i.places.find(u=>u.humidor_id!==K)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...l,{humidor_id:c,shelf:"",compartment:"",quantity:r?String(r):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((i,n)=>n!==e)})}removeLine(t){this._lines=this._lines.filter((e,i)=>i!==t)}input(t,e,i,n="text",r={}){return o`<label class="field ${r.class??""}">
      ${i}
      <input
        type=${n}
        inputmode=${r.inputmode??(n==="number"?"decimal":"text")}
        placeholder=${r.placeholder??""}
        min=${r.min??""}
        step=${r.step??"any"}
        .value=${t}
        @input=${l=>e(l.target.value)}
      />
    </label>`}orderInput(t,e,i="text",n={}){return this.input(this._order[t],r=>this.setOrder(t,r),e,i,n)}lineInput(t,e,i,n="text",r={}){return this.input(this._lines[t][e],l=>this.setLine(t,{[e]:l}),i,n,r)}render(){let t=this._order;if(!this.index.data.humidors.filter(u=>!u.archived).length)return o`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>v(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let i=this._lines.map(u=>ei(u.product_url)).find(Boolean),n=i?this.index.data.stores.find(u=>(u.website??"").replace(/^www\./,"")===i):void 0,r=this._lines.length>1,l=this._lines.reduce((u,h)=>u+(h.packaging==="gift"?0:parseFloat(h.price_total)||0),0),c=this._lines.reduce((u,h)=>u+M(h.quantity),0);return o`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${u=>this.setOrder("store",u.target.value)}>
              <option value=${rt} ?selected=${t.store===rt}>
                ${i?n?`${n.name} (from link)`:`New: ${i} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(u=>o`<option value=${u.id} ?selected=${t.store===u.id}>${u.name}</option>`)}
              <option value=${C} ?selected=${t.store===C}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===C?o`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${u=>this.setOrder("new_store_kind",u.target.value)}>
                    ${Zi.map(u=>o`<option value=${u} ?selected=${t.new_store_kind===u}>${b(u)}</option>`)}
                  </select>
                </label>`:d}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((u,h)=>this.renderLine(u,h,r))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${r?o`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${c} sticks</span>
            ${l?o`<strong>${N(this.hass,l,t.currency)}</strong>`:d}
          </div>`:d}
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${r?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let i=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((n,r)=>r===t?{...n,link:{...i,...e}}:n)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let i=await f.readLink(this.hass,e),n=this._lines[t],r={store:this._order.store===rt&&!!(i.store_id||i.store_name),cigar:!!(i.cigar_id||i.cigar.brand)&&(n.cigar===""||n.cigar===C),pack:!!i.packaging&&!n.quantityTyped,price:i.price!=null&&!n.price_total,image:!1};this.setLink(t,{busy:!1,found:i,ticks:r})}catch(i){this.setLink(t,{busy:!1,error:w(i)})}}async applyLink(t){let e=this._lines[t].link,i=e?.found;if(!e||!i)return;let n=e.ticks,r=this._lines[t],l={};if(n.cigar)if(i.cigar_id)l.cigar=i.cigar_id;else{let c={...r.newCigar};for(let[u,h]of Object.entries(i.cigar)){let p=u;h!=null&&h!==""&&(c[p]==null||c[p]==="")&&(c[p]=h)}l.cigar=C,l.newCigar=c}if(n.pack&&i.packaging&&(l.packaging=i.packaging,i.packaging==="single"?l.quantity="1":i.pack_size&&(l.pack_size=String(i.pack_size),l.packs=r.packs||"1")),n.price&&i.price!=null&&(l.price_total=String(i.price)),this.setLine(t,l),n.price&&i.currency&&i.currency!==this._order.currency&&(this._lines.some((u,h)=>h!==t&&u.price_total)||this.setOrder("currency",i.currency)),n.store&&this._order.store===rt&&(i.store_id?this.setOrder("store",i.store_id):i.store_name&&(this._order={...this._order,store:C,new_store_name:i.store_name,new_store_kind:"online",new_store_website:i.facts.domain??""})),n.image&&i.image_url&&(l.cigar??r.cigar)===C){this.setLink(t,{busy:!0});try{let c=await f.linkImage(this.hass,i.image_url),u=this._lines[t];this.setLine(t,{newCigar:{...u.newCigar,photo_ids:[...u.newCigar.photo_ids??[],c.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(c){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${w(c)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let i=t.link,n=i?.found,r=o`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||i?.busy} @click=${()=>this.readLink(e)}>
        ${i?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!n)return o`${r}${i?.error?o`<div class="wide error-box">${i.error}</div>`:d}`;let l=(m,I,H=!1)=>o`<label class="tick">
      <input
        type="checkbox"
        .checked=${i.ticks[m]&&!H}
        ?disabled=${H}
        @change=${T=>this.setLink(e,{ticks:{...i.ticks,[m]:T.target.checked}})}
      />
      <span>${I}</span>
    </label>`,c=n.cigar_id?this.index.cigars.get(n.cigar_id):void 0,u=n.store_id?this.index.stores.get(n.store_id)?.name:n.store_name,h=n.cigar,p=c?o`Cigar: <strong>${$(c)}</strong> (already in Vitola)`:o`New cigar: <strong>${[h.brand,h.line].filter(Boolean).join(" ")}</strong>${h.shape?`, ${b(h.shape)}`:""}${h.length_mm&&h.ring_gauge?`, ${h.length_mm} mm \xD7 ${h.ring_gauge}`:""}`,g=!n.cigar_id&&(i.ticks.cigar||t.cigar===C);return o`<div class="wide found">
      <div class="muted small">Found on ${n.facts.domain}: “${n.name||n.facts.product_name}”. Tick what to use:</div>
      ${u?l("store",o`Store: <strong>${u}</strong>${n.store_id?"":" (new)"}`,this._order.store!==rt):d}
      ${h.brand||c?l("cigar",p):d}
      ${n.packaging?l("pack",o`${b(n.packaging)}${n.pack_size&&n.packaging!=="single"?` of ${n.pack_size}`:""}`):d}
      ${n.price!=null?l("price",o`Price: <strong>${N(this.hass,n.price,n.currency??this._order.currency)}</strong>`):d}
      ${n.image_url?l("image",o`Use the store's picture as a cigar photo${g?"":" (only for a new cigar)"}`,!g):d}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${i.busy} @click=${()=>this.applyLink(e)}>${i.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,i){let n=[...this.index.data.cigars].sort((p,g)=>$(p).localeCompare($(g))),r=M(t.quantity),l=t.places.reduce((p,g)=>p+M(g.quantity),0),c=parseFloat(t.price_total),u=zt.includes(t.packaging),h=t.places.some(p=>p.humidor_id===K);return o`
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
            <select @change=${p=>this.setLine(e,{cigar:p.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${n.map(p=>o`<option value=${p.id} ?selected=${t.cigar===p.id}>${$(p)}</option>`)}
              <option value=${C} ?selected=${t.cigar===C}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===C?o`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${p=>this.setLine(e,{newCigar:p.target.values})}
            ></vitola-cigar-fields>`:d}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${p=>this.setLine(e,{packaging:p.target.value})}>
              ${Yi.map(p=>o`<option value=${p} ?selected=${t.packaging===p}>${b(p)}</option>`)}
            </select>
          </label>
          ${u?o`${this.lineInput(e,"packs",Ji[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:d}
          ${this.input(t.quantity,p=>this.setLine(e,{quantity:p,quantityTyped:p!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?o`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:d}
        </div>
        ${!isNaN(c)&&r?o`<div class="muted">${N(this.hass,c/r,this._order.currency)} per stick</div>`:d}

        <h4>Put them in</h4>
        ${t.places.map((p,g)=>this.renderPlace(e,g,p,t.places.length))}
        <div class="row">
          <span class="grow muted ${r&&l!==r?"bad":""}">
            ${r?`${l} of ${r} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${h?d:o`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}renderPlace(t,e,i,n){let r=this.index.data.humidors.filter(h=>!h.archived),l=this.index.humidors.get(i.humidor_id),c=i.humidor_id===K,u=this._lines[t].places.some((h,p)=>p!==e&&h.humidor_id===K);return o`<div class="placement">
      <label class="field">
        ${c?"Where":"Humidor"}
        <select @change=${h=>this.setPlace(t,e,{humidor_id:h.target.value,shelf:"",compartment:""})}>
          ${r.map(h=>o`<option value=${h.id} ?selected=${h.id===i.humidor_id}>${h.name}</option>`)}
          ${u?d:o`<option value=${K} ?selected=${c}>Given away</option>`}
        </select>
      </label>
      ${c?o`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${i.to}
              @input=${h=>this.setPlace(t,e,{to:h.target.value})}
            />
          </label>`:l?.shelves.length?Nt(l,i,h=>this.setPlace(t,e,h)):o`<span></span>`}
      <label class="field qty">
        Sticks
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${i.quantity}
          @input=${h=>this.setPlace(t,e,{quantity:h.target.value})}
        />
      </label>
      ${n>1?o`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:d}
    </div>`}toLine(t,e,i){let n=this._order,r=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${r}Pick a cigar or add a new one.`;if(t.cigar===C&&!t.newCigar.brand?.trim())return`${r}The new cigar needs a brand.`;let l=M(t.quantity);if(l<1)return`${r}How many sticks?`;let c=p=>p.trim()===""?null:Number(p),u=t.places.filter(p=>p.humidor_id!==K).map(p=>({humidor_id:p.humidor_id,shelf:p.shelf||null,compartment:p.shelf&&p.compartment||null,quantity:M(p.quantity)})),h=t.places.find(p=>p.humidor_id===K);return{purchase:{cigar_id:t.cigar===C?"new":t.cigar,store_id:i,product_url:t.product_url.trim()||null,order_number:n.order_number,packaging:t.packaging,pack_size:zt.includes(t.packaging)?c(t.pack_size):null,quantity:l,price_total:t.packaging==="gift"?null:c(t.price_total),currency:n.currency.trim()||null,ordered_on:n.ordered_on||null,received_on:n.received_on||null,into_humidor_on:n.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes},placements:u,...t.cigar===C?{new_cigar:t.newCigar}:{},...h?{given_away:{quantity:M(h.quantity),to:h.to.trim()}}:{}}}static{this.styles=[k,y`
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
    `]}};x("vitola-purchase-form",we);var Qi=["single","pack","box","sampler","gift"],vi=["pack","box","sampler"],ts=["online","brick_and_mortar","duty_free","private"],fi="",Ut="__new__",Y=a=>a==null?"":String(a),ke=class extends _{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===Ut&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=n=>n.trim()===""?null:Number(n),i={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:vi.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes};this._busy=!0;try{let n=t.store||null;if(t.store===Ut){let r=await f.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});n=r.id,this._f={...t,store:r.id}}await f.update(this.hass,"purchase",this.purchaseId,{...i,store_id:n}),E(this)}catch(n){this._error=w(n)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??fi,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:Y(t.product_url),packaging:t.packaging,pack_size:Y(t.pack_size),price_total:Y(t.price_total),currency:Y(t.currency),ordered_on:Y(t.ordered_on),received_on:Y(t.received_on),into_humidor_on:Y(t.into_humidor_on),box_code:t.box_code,box_date:Y(t.box_date),gifted_by:t.gifted_by,notes:t.notes})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,i="text",n={}){return o`<label class="field ${n.class??""}">
      ${e}
      <input
        type=${i}
        inputmode=${n.inputmode??(i==="number"?"decimal":"text")}
        placeholder=${n.placeholder??""}
        min=${n.min??""}
        step=${n.step??"any"}
        .value=${this._f[t]}
        @input=${r=>this.set(t,r.target.value)}
      />
    </label>`}select(t,e,i){return o`<label class="field">
      ${e}
      <select @change=${n=>this.set(t,n.target.value)}>
        ${i.map(([n,r])=>o`<option value=${n} ?selected=${this._f[t]===n}>${r}</option>`)}
      </select>
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return o`<div class="card">This purchase was deleted.</div>`;let i=this.index.cigars.get(t.cigar_id),n=vi.includes(e.packaging),r=parseFloat(e.price_total),l=[[fi,"None"],...this.index.data.stores.map(c=>[c.id,c.name]),[Ut,"New store\u2026"]];return o`
      <div class="card">
        <h3>${$(i)}</h3>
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
              ${this.select("new_store_kind","Kind",ts.map(c=>[c,b(c)]))}`:d}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
        </div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",Qi.map(c=>[c,b(c)]))}
          ${n?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):d}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):o`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?o`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:d}
        </div>
        ${e.packaging!=="gift"&&!isNaN(r)?o`<div class="muted">${N(this.hass,r/t.quantity,e.currency||null)} per stick</div>`:d}
        <label class="field">
          Notes
          <textarea .value=${e.notes} @input=${c=>this.set("notes",c.target.value)}></textarea>
        </label>
      </div>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}static{this.styles=[k,y`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};x("vitola-purchase-edit-form",ke);var es=["indoor","outdoor","covered_outdoor"],is=["straight","v_cut","punch","none"],ss=["torch","soft_flame","cedar","matches"],rs=["even","some_correction","canoe","tunnel"],ns=["flaky","medium","firm"],as=["yes","maybe","no"],Ie=[1,2,3,4,5],os=["Tight","Firm","Right","Easy","Loose"],ls=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],ds=["Light","Light\u2013med","Medium","Med\u2013full","Full"],cs=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],z="new",Te=()=>({flavors:[],strength:null,body:null,notes:""}),_i=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:Te(),second:Te(),final:Te()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[],gathering_id:null}),Ee=class extends _{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._with=!1;this._people=[];this._users=[];this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==z)return void(this._error="Pick what you're smoking.");if(this._source===z&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:i,humidor_id:n,...r}=this._v,l={...r,started_at:yt(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:ii(this.index.settings,this._score)};this._busy=!0;try{let c;if(this.editing)c=await f.update(this.hass,"review",this.route.id,l);else{let u=this.holdingId;if(!u&&this._source!==z&&Object.assign(l,{cigar_id:this.cigarId,purchase_id:i,humidor_id:n}),this._with)return void await this.saveGathering(l);this.route.gatheringId&&!this._edited.size&&!this._fetched&&(l.conditions={}),c=await f.logReview(this.hass,l,{holding_id:u,new_cigar:this._source===z?this._newCigar:void 0,fill_conditions:!this._fetched})}v(this,{view:"review",id:c.id},!0)}catch(c){this._error=w(c)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await f.remove(this.hass,"review",this.route.id),v(this,{view:"journal"},!0)}catch(t){this._error=w(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0},_with:{state:!0},_people:{state:!0},_users:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:l,updated_at:c,created_by:u,smoked_by:h,started_at:p,...g}=t;this._v=structuredClone({..._i(),...g}),this._started=lt(p),this._score=ot(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.keys(t.conditions)),this._fetched=!0;return}this._v=_i(),this._started=lt(null),S.users(this.hass).then(r=>this._users=r).catch(()=>{});let e=L(this.index,this.route.gatheringId);if(e){this._v={...this._v,gathering_id:e.id,place_id:e.place_id,setting:e.setting,conditions:ce(e.conditions)},this._started=lt(e.started_at),this.index.data.holdings.length||(this._source=this.index.data.cigars.length?"":z);return}let i=this.index.reviewsOf()[0],n=i?.place_id&&this.index.places.get(i.place_id)||this.index.data.places[0];if(n&&(this._v={...this._v,place_id:n.id,setting:n.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":z);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await f.conditions(this.hass,{place_id:this._v.place_id,started_at:yt(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting}),e={};for(let[i,n]of Object.entries(this._v.conditions))this._edited.has(i)&&(e[i]=n);for(let[i,n]of Object.entries(t))this._edited.has(i)||(e[i]=n);this.set("conditions",e),this._fetched=!0}catch(t){this._error=w(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let i of Object.keys(q))this._v.conditions[i]&&!e.includes(i)&&e.push(i);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let i={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete i[t];else{let n=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(n))return;i[t]={value:n,unit:i[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",i)}render(){let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,i=this.index.settings,n=Number(i.score_scale);return o`
      ${this.renderStick()}
      ${this.renderWith()}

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
              @change=${r=>{let l=r.target.value||null;if(l==="__new__")return v(this,{view:"place-form"});this._v={...this._v,place_id:l,setting:l?this.index.places.get(l).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(r=>o`<option value=${r.id} ?selected=${r.id===t.place_id}>${r.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${A(es,t.setting,r=>{this.set("setting",r),this.fetchConditions()})}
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
              ${q[r]}${l?.unit&&r!=="condition"?o` (${l.unit})`:d}
              <input
                type=${r==="condition"?"text":"number"}
                inputmode=${r==="condition"?"text":"decimal"}
                step="any"
                .value=${l?.value==null?"":String(l.value)}
                @change=${c=>this.editCondition(r,c.target.value)}
              />
              ${l?.source&&l.source!=="manual"?o`<span class="source">${r==="humidor_humidity_7d"?G(r,l)+" \xB7 ":""}${l.source==="open-meteo"?"Open-Meteo":this.hass.states[l.source]?.attributes.friendly_name??l.source}</span>`:d}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${it.map(r=>o`<button role="tab" aria-selected=${this._third===r?"true":"false"} @click=${()=>this._third=r}>
              ${b(r)}${t.thirds[r].flavors.length?o` <span class="chip">${t.thirds[r].flavors.length}</span>`:d}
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
        ${A(as,t.would_buy_again,r=>this.set("would_buy_again",r))}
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
            <datalist id="drinks">${cs.map(r=>o`<option value=${r}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${A(is,t.cut,r=>this.set("cut",r),{label:r=>r==="v_cut"?"V-cut":b(r)})}
        <div class="field-label">Light</div>
        ${A(ss,t.light,r=>this.set("light",r))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${A(Ie,t.draw,r=>this.set("draw",r),{label:r=>os[r-1]})}
        <div class="field-label">Burn</div>
        ${A(rs,t.burn,r=>this.set("burn",r))}
        <div class="field-label">Ash</div>
        ${A(ns,t.ash_firmness,r=>this.set("ash_firmness",r))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${this.editing?o`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:d}
        <button @click=${()=>E(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this._with?"Save for everyone":this.holdingId?"Save and take from stock":"Save review"}renderWith(){let t=L(this.index,this.route.gatheringId);return t?o`<div class="card"><span class="muted">Part of ${B(this.hass,this.index,t)}: place, time and conditions are filled from it.</span></div>`:this.editing?d:this._with?o`<div class="card">
      <div class="row">
        <h3 class="grow">With</h3>
        <button class="link" @click=${()=>this._with=!1}>Just me</button>
      </div>
      <p class="muted hint">Place, time and conditions below are entered once for everyone. Household members add their own scores; for a guest you can jot theirs.</p>
      <vitola-gathering-people
        .hass=${this.hass}
        .index=${this.index}
        .users=${this._users}
        .me=${this.hass.user?.id}
        .lines=${this._people}
        .taken=${this.holdingId?[this.holdingId]:[]}
        @lines-changed=${e=>this._people=e.detail}
      ></vitola-gathering-people>
    </div>`:o`<button class="with" @click=${()=>{this._with=!0,this._people.length||(this._people=[ge()])}}>Smoking with others…</button>`}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let i=this.index.cigars.get(this._v.cigar_id);return o`<div class="card">
        <h2>${$(i)}</h2>
        ${this.route.purchaseId?o`<span class="muted">Already taken out of stock.</span>`:d}
        ${this.route.cigarId?o`<span class="muted">Not from your humidors; stock is not changed.</span>`:d}
      </div>`}if(this.route.holdingId){let i=this.index.holdings.get(this.route.holdingId);return i?o`<div class="card">
        <h2>${$(this.index.cigarOf(i))}</h2>
        <span class="muted">${this.holdingText(i.id,!1)} · one stick comes out of stock when you save.</span>
      </div>`:o`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((i,n)=>$(this.index.cigarOf(i)).localeCompare($(this.index.cigarOf(n)))),e=[...this.index.data.cigars].sort((i,n)=>$(i).localeCompare($(n)));return o`<div class="card">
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
            ${e.map(i=>o`<option value=${"c:"+i.id} ?selected=${this._source==="c:"+i.id}>${$(i)}</option>`)}
            <option value=${z} ?selected=${this._source===z}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?o`<span class="muted">One stick comes out of stock when you save.</span>`:d}
      ${this._source.startsWith("c:")?o`<span class="muted">Stock is not changed.</span>`:d}
      ${this._source===z?o`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${i=>this._newCigar=i.target.values}
          ></vitola-cigar-fields>`:d}
    </div>`}holdingText(t,e){let i=this.index.holdings.get(t),r=[this.index.humidors.get(i.humidor_id)?.name,ct(i.shelf,i.compartment)].filter(Boolean).join(" \xB7 ");return e?`${$(this.index.cigarOf(i))} \u2014 ${r} (${i.quantity})`:r}conditionsNote(t){if(!t)return o`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let n=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(l=>l.source==="open-meteo")?o`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:n?this.index.settings.online_weather?t.latitude==null||t.longitude==null?o`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?o`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:d:o`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:o`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",i=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&i.push(o`Link sensors to ${t.name}${e?o`, or pick a weather entity in settings,`:d} to fill these in.`),this.index.data.recorder||i.push(o` The recorder is off, so only a smoke happening now can be filled.`),i.length?o`<p class="muted">${i}</p>`:d}renderThird(t){let e=this._v.thirds[t],i=new Map(e.flavors.map(r=>[r.tag,r.intensity])),n=r=>{let l=((i.get(r)??0)+1)%4,c=e.flavors.filter(u=>u.tag!==r);l&&c.push({tag:r,intensity:l}),this.setThird(t,{flavors:c})};return o`
      <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
      ${this.index.flavorGroups.map(([r,l])=>o`<div class="group">
          <span class="group-name">${r==="mine"?"Yours":b(r.split("_").join(" / "))}</span>
          <div class="flavors">
            ${l.map(c=>{let u=i.get(c)??0;return o`<button class="flavor level-${u}" aria-pressed=${u?"true":"false"} @click=${()=>n(c)}>
                ${c}${u?o`<span class="dots">${"\u2022".repeat(u)}</span>`:d}
              </button>`})}
          </div>
        </div>`)}
      <div class="field-label">Strength</div>
      ${A(Ie,e.strength,r=>this.setThird(t,{strength:r}),{label:r=>ls[r-1]})}
      <div class="field-label">Body</div>
      ${A(Ie,e.body,r=>this.setThird(t,{body:r}),{label:r=>ds[r-1]})}
      <label class="field spaced">
        Notes
        <textarea .value=${e.notes} @input=${r=>this.setThird(t,{notes:r.target.value})}></textarea>
      </label>
    `}text(t,e,i=""){return o`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${i} @input=${n=>this.set(t,n.target.value)} />
    </label>`}async saveGathering(t){let{people:e,error:i}=Wt(this._people,Number(this.index.settings.score_scale));if(i)throw new Error(i.charAt(0).toUpperCase()+i.slice(1));let{started_at:n,place_id:r,setting:l,conditions:c,occasion:u,...h}=t,p=this._fetched?ce(c):{},g=await S.log(this.hass,{started_at:n,place_id:r,setting:l,title:u,conditions:p},{review:{...h,occasion:u,...this._fetched?{conditions:c}:{}},holding_id:this.holdingId,new_cigar:this._source===z?this._newCigar:void 0},e,!this._fetched);v(this,{view:"gathering",id:g.id},!0)}static{this.styles=[k,y`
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
      button.with {
        width: 100%;
        margin-bottom: 12px;
      }
    `]}};x("vitola-review-form",Ee);var hs=["Tight","Firm","Just right","Easy","Loose"],us=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],ps=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],Se=class extends _{constructor(){super(...arguments);this._error="";this._users=[];this.startGathering=async t=>{try{let e=await S.fromReview(this.hass,t.id);v(this,{view:"gathering-form",id:e.id})}catch(e){this._error=w(e)}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0},_users:{state:!0}}}connectedCallback(){super.connectedCallback(),S.users(this.hass).then(t=>this._users=t).catch(()=>{})}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return o`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,n=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,r=this.index.settings,l=[F(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],c=[i?.name,t.setting&&i?.setting!==t.setting?b(t.setting).toLowerCase():""],u=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":b(t.cut)],["Light",b(t.light)],["From",n?n.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,g])=>g),h=[["Draw",t.draw?hs[t.draw-1]:""],["Burn",b(t.burn)],["Ash",[b(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,g])=>g),p=Object.entries(t.conditions).filter(([g,m])=>q[g]&&G(g,m));return o`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${g=>this.go(g,t.cigar_id)}>${$(e)}</a></h2>
            <div class="muted">${l.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${c.filter(Boolean).join(", ")}</div>
            ${t.smoked_by?o`<div class="muted">Smoked by ${R(this._users,t.smoked_by,this.hass.user?.id)}</div>`:d}
            ${this.renderWith(t)}
          </div>
          ${t.score!=null?o`<span class="score big">${P(r,t.score)}</span>`:d}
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

      ${it.some(g=>this.hasThird(t,g))?o`<div class="card">
            ${it.filter(g=>this.hasThird(t,g)).map(g=>{let m=t.thirds[g],I=[m.strength?`strength ${us[m.strength-1].toLowerCase()}`:"",m.body?`body ${ps[m.body-1].toLowerCase()}`:""];return o`<div class="third">
                <h3>${b(g)} third</h3>
                <div class="flavors">
                  ${[...m.flavors].sort((H,T)=>T.intensity-H.intensity).map(H=>o`<span class="flavor level-${H.intensity}">${H.tag}</span>`)}
                </div>
                ${I.some(Boolean)?o`<div class="muted">${I.filter(Boolean).join(" \xB7 ")}</div>`:d}
                ${m.notes?o`<p class="notes">${m.notes}</p>`:d}
              </div>`})}
          </div>`:d}

      ${u.length||h.length?o`<div class="card">
            ${u.length?o`<dl>${u.map(([g,m])=>o`<dt>${g}</dt><dd>${m}</dd>`)}</dl>`:d}
            ${h.length?o`<h3>Construction</h3>
                  <dl>${h.map(([g,m])=>o`<dt>${g}</dt><dd>${m}</dd>`)}</dl>`:d}
          </div>`:d}

      ${p.length?o`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${p.map(([g,m])=>o`<dt>${q[g]}</dt>
                  <dd>${G(g,m)}${m.source==="manual"?o` <span class="muted">(typed)</span>`:d}</dd>`)}
            </dl>
          </div>`:d}

      <div class="actions">
        ${t.gathering_id?d:o`<button @click=${()=>this.startGathering(t)}>Smoking with others…</button>`}
        <button class="primary" @click=${()=>v(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}renderWith(t){let e=L(this.index,t.gathering_id);if(!e)return d;let i=ai(this.index,this._users,t,this.hass.user?.id);return o`<div class="muted">
      <a href="#" @click=${n=>{n.preventDefault(),v(this,{view:"gathering",id:e.id})}}>${B(this.hass,this.index,e)}</a>${i.length?o`, with ${st(i)}`:d}
    </div>`}hasThird(t,e){let i=t.thirds[e];return!!(i.flavors.length||i.strength||i.body||i.notes)}go(t,e){t.preventDefault(),v(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await f.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=w(e)}}static{this.styles=[k,y`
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
    `]}};x("vitola-review-view",Se);var Ce=class extends _{constructor(){super(...arguments);this._open="";this._name="";this._into="";this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_open:{state:!0},_name:{state:!0},_into:{state:!0},_error:{state:!0},_busy:{state:!0}}}render(){let t=ht(this.index);return o`<div class="card">
      <h3>Guests</h3>
      <p class="muted">Names of people you smoked with, so you can pick them again. Names only: they stay on this Home Assistant and are never sent anywhere.</p>
      ${t.length?t.map(e=>this.renderGuest(e,t)):o`<p class="muted">None yet. Add one with "Smoking with others" when you log a smoke.</p>`}
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}
    </div>`}renderGuest(t,e){let i=D(this.index).filter(r=>r.people.some(l=>l.guest_id===t.id)).length;if(this._open!==t.id)return o`<div class="line" @click=${()=>{this._open=t.id,this._name=t.name,this._into="",this._error=""}}>
        <span class="grow">${t.name}</span>
        <span class="muted">${i} ${i===1?"time":"times"}</span>
      </div>`;let n=e.filter(r=>r.id!==t.id);return o`<div class="edit">
      <div class="row">
        <input class="grow" aria-label="Name" .value=${this._name} @input=${r=>this._name=r.target.value} />
        <button ?disabled=${this._busy||!this._name.trim()||this._name.trim()===t.name} @click=${()=>this.run(()=>S.renameGuest(this.hass,t.id,this._name))}>Rename</button>
      </div>
      ${n.length?o`<div class="row">
            <select class="grow" aria-label="Same person as" @change=${r=>this._into=r.target.value}>
              <option value="" ?selected=${!this._into}>Same person as…</option>
              ${n.map(r=>o`<option value=${r.id} ?selected=${this._into===r.id}>${r.name}</option>`)}
            </select>
            <button ?disabled=${this._busy||!this._into} @click=${()=>this.run(()=>S.mergeGuest(this.hass,t.id,this._into))}>Merge</button>
          </div>`:d}
      <div class="row">
        <button class="danger" ?disabled=${this._busy} @click=${()=>{confirm(`Forget ${t.name}? The name goes from every gathering and give-away; the sticks stay recorded as an unnamed guest.`)&&this.run(()=>S.forgetGuest(this.hass,t.id))}}>Forget name</button>
        <span class="grow"></span>
        <button class="link" @click=${()=>this._open=""}>Done</button>
      </div>
    </div>`}async run(t){this._busy=!0,this._error="";try{await t(),this._open=""}catch(e){this._error=w(e)}finally{this._busy=!1}}static{this.styles=[k,y`
      .card > h3:first-child {
        margin-top: 0;
      }
      .line {
        display: flex;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .edit {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 0;
        border-top: 1px solid var(--divider-color);
      }
    `]}};x("vitola-guest-list",Ce);var ms=["100","10","5"],gs={100:"100 points",10:"10 points",5:"5 stars"},He=class extends _{constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),i=this.index.settings.custom_flavors,n=Object.values(this.index.data.flavor_wheel).flat();if(!e||i.includes(e)||n.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...i,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await f.settings(this.hass,t)}catch(e){this._error=w(e)}}async download(t){this._error="";try{await f.download(this.hass,t)}catch(e){this._error=w(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await f.importUndo(this.hass,t)}catch(e){this._error=w(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,i)=>i.created_at.localeCompare(e.created_at));return o`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>v(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let i=e.counts;return o`<div class="line static">
          <span class="grow">
            ${F(this.hass,e.created_at)}
            <span class="muted">· ${i.cigars} cigars, ${i.sticks} sticks, ${i.reviews} reviews</span>
          </span>
          ${e.undone_at?o`<span class="muted">Undone</span>`:o`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return o`
      ${this._error?o`<div class="error-box">${this._error}</div>`:d}

      <div class="card">
        <h3>Score</h3>
        ${A(ms,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>gs[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${pt(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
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
            <span class="muted">${b(e.setting)}${e.is_home?i?` \xB7 ${i} sensor${i>1?"s":""}`:" \xB7 home":" \xB7 away"}</span>
          </div>`})}
      </div>

      <vitola-guest-list .hass=${this.hass} .index=${this.index}></vitola-guest-list>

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
    `]}};x("vitola-settings-view",He);var Le=class extends _{constructor(){super(...arguments);this.narrow=!1;this._error=""}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=f.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=w(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new Pt(await f.data(this.hass)),this._error=""}catch(t){this._error=w(t)}}get current(){return ri(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return $(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"journal":return"Vitola";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?$(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke";case"gathering":{let e=this._index&&L(this._index,t.id);return e?B(this.hass,this._index,e):"Smoking with others"}case"gathering-form":return"Edit gathering"}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal";return o`
      <header>
        ${e?o`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:o`<button class="icon" aria-label="Back" @click=${()=>E(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?o`<button class="icon" aria-label="Settings" @click=${()=>v(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:d}
      </header>
      ${e?o`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>v(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>v(this,{view:"journal"},!0)}>Journal</button>
          </nav>`:d}
      <main>
        ${this._error?o`<div class="error-box">${this._error}</div>`:d}
        ${this._index?this.renderView(t,this._index):this._error?d:o`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderFab(t){let e=this._index;if(!e)return d;let i=o`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?o`<button class="fab primary" @click=${()=>v(this,{view:"purchase"})}>${i} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?o`<button class="fab primary" @click=${()=>v(this,{view:"review-form"})}>${i} Log a smoke</button>`:d}renderView(t,e){switch(t.view){case"humidors":return o`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return o`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return o`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
        ></vitola-purchase-form>`;case"purchase-edit":return o`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return o`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return o`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"journal":return o`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"import":return o`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return o`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return o`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"review":return o`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"gathering":return o`<vitola-gathering-view .hass=${this.hass} .index=${e} .gatheringId=${t.id}></vitola-gathering-view>`;case"gathering-form":return Qt(this.route?.path??"",o`<vitola-gathering-form .hass=${this.hass} .index=${e} .gatheringId=${t.id}></vitola-gathering-form>`);case"review-form":return Qt(this.route?.path??"",o`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[k,y`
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
    `]}};x("vitola-panel",Le);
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
