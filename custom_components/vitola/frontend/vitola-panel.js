function H(a,i){customElements.get(a)||customElements.define(a,i)}var At=globalThis,Pt=At.ShadowRoot&&(At.ShadyCSS===void 0||At.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Qt=Symbol(),De=new WeakMap,wt=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==Qt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(Pt&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=De.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&De.set(t,i))}return i}toString(){return this.cssText}},qe=a=>new wt(typeof a=="string"?a:a+"",void 0,Qt),L=(a,...i)=>{let t=a.length===1?a[0]:i.reduce((e,s,r)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+a[r+1],a[0]);return new wt(t,a,Qt)},Fe=(a,i)=>{if(Pt)a.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),s=At.litNonce;s!==void 0&&e.setAttribute("nonce",s),e.textContent=t.cssText,a.appendChild(e)}},te=Pt?a=>a:a=>a instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return qe(t)})(a):a;var{is:Ui,defineProperty:Di,getOwnPropertyDescriptor:qi,getOwnPropertyNames:Fi,getOwnPropertySymbols:Wi,getPrototypeOf:Vi}=Object,Mt=globalThis,We=Mt.trustedTypes,Gi=We?We.emptyScript:"",Ki=Mt.reactiveElementPolyfillSupport,xt=(a,i)=>a,ee={toAttribute(a,i){switch(i){case Boolean:a=a?Gi:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,i){let t=a;switch(i){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Ge=(a,i)=>!Ui(a,i),Ve={attribute:!0,type:String,converter:ee,reflect:!1,useDefault:!1,hasChanged:Ge};Symbol.metadata??=Symbol("metadata"),Mt.litPropertyMetadata??=new WeakMap;var X=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=Ve){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),s=this.getPropertyDescriptor(i,e,t);s!==void 0&&Di(this.prototype,i,s)}}static getPropertyDescriptor(i,t,e){let{get:s,set:r}=qi(this.prototype,i)??{get(){return this[t]},set(n){this[t]=n}};return{get:s,set(n){let o=s?.call(this);r?.call(this,n),this.requestUpdate(i,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Ve}static _$Ei(){if(this.hasOwnProperty(xt("elementProperties")))return;let i=Vi(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(xt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(xt("properties"))){let t=this.properties,e=[...Fi(t),...Wi(t)];for(let s of e)this.createProperty(s,t[s])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,s]of t)this.elementProperties.set(e,s)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let s=this._$Eu(t,e);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let s of e)t.unshift(te(s))}else i!==void 0&&t.push(te(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Fe(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,e);if(s!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:ee).toAttribute(t,e.type);this._$Em=i,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(i,t){let e=this.constructor,s=e._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let r=e.getPropertyOptions(s),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:ee;this._$Em=s;let o=n.fromAttribute(t,r.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(i,t,e,s=!1,r){if(i!==void 0){let n=this.constructor;if(s===!1&&(r=this[i]),e??=n.getPropertyOptions(i),!((e.hasChanged??Ge)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(i)&&!this.hasAttribute(n._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:s,wrapped:r},n){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,n??t??this[i]),r!==!0||n!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[s,r]of e){let{wrapped:n}=r,o=this[s];n!==!0||this._$AL.has(s)||o===void 0||this.C(s,void 0,r,o)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};X.elementStyles=[],X.shadowRootOptions={mode:"open"},X[xt("elementProperties")]=new Map,X[xt("finalized")]=new Map,Ki?.({ReactiveElement:X}),(Mt.reactiveElementVersions??=[]).push("2.1.2");var se=globalThis,Ke=a=>a,Rt=se.trustedTypes,Ye=Rt?Rt.createPolicy("lit-html",{createHTML:a=>a}):void 0,re="$lit$",Q=`lit$${Math.random().toFixed(9).slice(2)}$`,ne="?"+Q,Yi=`<${ne}>`,lt=document,It=()=>lt.createComment(""),St=a=>a===null||typeof a!="object"&&typeof a!="function",ae=Array.isArray,ei=a=>ae(a)||typeof a?.[Symbol.iterator]=="function",ie=`[ 	
\f\r]`,kt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Je=/-->/g,Ze=/>/g,at=RegExp(`>|${ie}(?:([^\\s"'>=/]+)(${ie}*=${ie}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Xe=/'/g,Qe=/"/g,ii=/^(?:script|style|textarea|title)$/i,oe=a=>(i,...t)=>({_$litType$:a,strings:i,values:t}),l=oe(1),nr=oe(2),ar=oe(3),ct=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),ti=new WeakMap,ot=lt.createTreeWalker(lt,129);function si(a,i){if(!ae(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ye!==void 0?Ye.createHTML(i):i}var ri=(a,i)=>{let t=a.length-1,e=[],s,r=i===2?"<svg>":i===3?"<math>":"",n=kt;for(let o=0;o<t;o++){let c=a[o],u,h,m=-1,g=0;for(;g<c.length&&(n.lastIndex=g,h=n.exec(c),h!==null);)g=n.lastIndex,n===kt?h[1]==="!--"?n=Je:h[1]!==void 0?n=Ze:h[2]!==void 0?(ii.test(h[2])&&(s=RegExp("</"+h[2],"g")),n=at):h[3]!==void 0&&(n=at):n===at?h[0]===">"?(n=s??kt,m=-1):h[1]===void 0?m=-2:(m=n.lastIndex-h[2].length,u=h[1],n=h[3]===void 0?at:h[3]==='"'?Qe:Xe):n===Qe||n===Xe?n=at:n===Je||n===Ze?n=kt:(n=at,s=void 0);let p=n===at&&a[o+1].startsWith("/>")?" ":"";r+=n===kt?c+Yi:m>=0?(e.push(u),c.slice(0,m)+re+c.slice(m)+Q+p):c+Q+(m===-2?o:p)}return[si(a,r+(a[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},Tt=class a{constructor({strings:i,_$litType$:t},e){let s;this.parts=[];let r=0,n=0,o=i.length-1,c=this.parts,[u,h]=ri(i,t);if(this.el=a.createElement(u,e),ot.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(s=ot.nextNode())!==null&&c.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(let m of s.getAttributeNames())if(m.endsWith(re)){let g=h[n++],p=s.getAttribute(m).split(Q),v=/([.?@])?(.*)/.exec(g);c.push({type:1,index:r,name:v[2],strings:p,ctor:v[1]==="."?Ot:v[1]==="?"?zt:v[1]==="@"?Bt:ht}),s.removeAttribute(m)}else m.startsWith(Q)&&(c.push({type:6,index:r}),s.removeAttribute(m));if(ii.test(s.tagName)){let m=s.textContent.split(Q),g=m.length-1;if(g>0){s.textContent=Rt?Rt.emptyScript:"";for(let p=0;p<g;p++)s.append(m[p],It()),ot.nextNode(),c.push({type:2,index:++r});s.append(m[g],It())}}}else if(s.nodeType===8)if(s.data===ne)c.push({type:2,index:r});else{let m=-1;for(;(m=s.data.indexOf(Q,m+1))!==-1;)c.push({type:7,index:r}),m+=Q.length-1}r++}}static createElement(i,t){let e=lt.createElement("template");return e.innerHTML=i,e}};function dt(a,i,t=a,e){if(i===ct)return i;let s=e!==void 0?t._$Co?.[e]:t._$Cl,r=St(i)?void 0:i._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(a),s._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=s:t._$Cl=s),s!==void 0&&(i=dt(a,s._$AS(a,i.values),s,e)),i}var Nt=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,s=(i?.creationScope??lt).importNode(t,!0);ot.currentNode=s;let r=ot.nextNode(),n=0,o=0,c=e[0];for(;c!==void 0;){if(n===c.index){let u;c.type===2?u=new gt(r,r.nextSibling,this,i):c.type===1?u=new c.ctor(r,c.name,c.strings,this,i):c.type===6&&(u=new jt(r,this,i)),this._$AV.push(u),c=e[++o]}n!==c?.index&&(r=ot.nextNode(),n++)}return ot.currentNode=lt,s}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},gt=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=dt(this,i,t),St(i)?i===d||i==null||i===""?(this._$AH!==d&&this._$AR(),this._$AH=d):i!==this._$AH&&i!==ct&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):ei(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==d&&St(this._$AH)?this._$AA.nextSibling.data=i:this.T(lt.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,s=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=Tt.createElement(si(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new Nt(s,this),n=r.u(this.options);r.p(t),this.T(n),this._$AH=r}}_$AC(i){let t=ti.get(i.strings);return t===void 0&&ti.set(i.strings,t=new Tt(i)),t}k(i){ae(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,s=0;for(let r of i)s===t.length?t.push(e=new a(this.O(It()),this.O(It()),this,this.options)):e=t[s],e._$AI(r),s++;s<t.length&&(this._$AR(e&&e._$AB.nextSibling,s),t.length=s)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=Ke(i).nextSibling;Ke(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},ht=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,s,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=i,this.name=t,this._$AM=s,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=d}_$AI(i,t=this,e,s){let r=this.strings,n=!1;if(r===void 0)i=dt(this,i,t,0),n=!St(i)||i!==this._$AH&&i!==ct,n&&(this._$AH=i);else{let o=i,c,u;for(i=r[0],c=0;c<r.length-1;c++)u=dt(this,o[e+c],t,c),u===ct&&(u=this._$AH[c]),n||=!St(u)||u!==this._$AH[c],u===d?i=d:i!==d&&(i+=(u??"")+r[c+1]),this._$AH[c]=u}n&&!s&&this.j(i)}j(i){i===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},Ot=class extends ht{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===d?void 0:i}},zt=class extends ht{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==d)}},Bt=class extends ht{constructor(i,t,e,s,r){super(i,t,e,s,r),this.type=5}_$AI(i,t=this){if((i=dt(this,i,t,0)??d)===ct)return;let e=this._$AH,s=i===d&&e!==d||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,r=i!==d&&(e===d||s);s&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},jt=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){dt(this,i)}},ni={M:re,P:Q,A:ne,C:1,L:ri,R:Nt,D:ei,V:dt,I:gt,H:ht,N:zt,U:Bt,B:Ot,F:jt},Ji=se.litHtmlPolyfillSupport;Ji?.(Tt,gt),(se.litHtmlVersions??=[]).push("3.3.3");var ai=(a,i,t)=>{let e=t?.renderBefore??i,s=e._$litPart$;if(s===void 0){let r=t?.renderBefore??null;e._$litPart$=s=new gt(i.insertBefore(It(),r),r,void 0,t??{})}return s._$AI(a),s};var le=globalThis,x=class extends X{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=ai(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ct}};x._$litElement$=!0,x.finalized=!0,le.litElementHydrateSupport?.({LitElement:x});var Zi=le.litElementPolyfillSupport;Zi?.({LitElement:x});(le.litElementVersions??=[]).push("4.2.2");var oi=a=>(...i)=>({_$litDirective$:a,values:i}),Ut=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,e){this._$Ct=i,this._$AM=t,this._$Ci=e}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};var{I:yr}=ni;var Xi={},li=(a,i=Xi)=>a._$AH=i;var ci=oi(class extends Ut{constructor(){super(...arguments),this.key=d}render(a,i){return this.key=a,i}update(a,[i,t]){return i!==this.key&&(li(a),this.key=i),t}});function qt(a){return a?.band_photo_id??a?.photo_ids?.[0]}var ut=["first","second","final"],ce=8*1024*1024,_={data:a=>a.callWS({type:"vitola/data"}),subscribe:(a,i)=>a.connection.subscribeMessage(i,{type:"vitola/subscribe"}),create:(a,i,t)=>a.callWS({type:"vitola/create",record_type:i,values:t}),update:(a,i,t,e)=>a.callWS({type:"vitola/update",record_type:i,record_id:t,values:e}),remove:(a,i,t)=>a.callWS({type:"vitola/delete",record_type:i,record_id:t}),addPurchase:(a,i,t,e)=>a.callWS({type:"vitola/add_purchase",purchase:i,placements:t,...e?{new_cigar:e}:{}}),addOrder:(a,i)=>a.callWS({type:"vitola/add_order",lines:i}),move:(a,i,t,e,s,r)=>a.callWS({type:"vitola/move",holding_id:i,humidor_id:t,shelf:e,compartment:s,quantity:r}),takeOut:(a,i,t,e,s)=>a.callWS({type:"vitola/remove",holding_id:i,quantity:t,reason:e,...s?{to:s}:{}}),adjust:(a,i,t)=>a.callWS({type:"vitola/adjust",holding_id:i,quantity:t}),logReview:(a,i,t={})=>a.callWS({type:"vitola/log_review",review:i,...t}),conditions:(a,i)=>a.callWS({type:"vitola/conditions",...i}),settings:(a,i)=>a.callWS({type:"vitola/settings",values:i}),readLink:(a,i)=>a.callWS({type:"vitola/read_link",url:i}),linkImage:(a,i)=>a.callWS({type:"vitola/link_image",url:i}),importStart:a=>a.callWS({type:"vitola/import/start"}),importPreview:(a,i)=>a.callWS({type:"vitola/import/preview",session:i}),importCommit:(a,i,t)=>a.callWS({type:"vitola/import/commit",session:i,...t}),importCancel:(a,i)=>a.callWS({type:"vitola/import/cancel",session:i}),importUndo:(a,i)=>a.callWS({type:"vitola/import/undo",import_id:i}),async importFile(a,i,t,e){for(let s=0;s<t.size||s===0;s+=ce){let r=t.slice(s,s+ce),n=`/api/vitola/import/${i}?name=${encodeURIComponent(t.name)}&offset=${s}`,o=await a.fetchWithAuth(n,{method:"POST",body:r});if(!o.ok){let c=await o.json().catch(()=>({}));throw new Error(c.message||o.statusText)}if(e(Math.min(s+ce,t.size)),t.size===0)break}},async download(a,i){let{path:t}=await a.callWS({type:"auth/sign_path",path:`/api/vitola/export/${i}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(a,i,t,e="photo.jpg"){let s=new FormData;s.append("file",i,e),s.append("kind",t);let r=await a.fetchWithAuth("/api/vitola/photos",{method:"POST",body:s});if(!r.ok){let n=await r.json().catch(()=>({}));throw new Error(n.message||(r.status===413?"The photo is too large":r.statusText))}return r.json()}},Dt=class{constructor(i){this.data=i;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;i.humidors.forEach(t=>this.humidors.set(t.id,t)),i.stores.forEach(t=>this.stores.set(t.id,t)),i.cigars.forEach(t=>this.cigars.set(t.id,t)),i.purchases.forEach(t=>this.purchases.set(t.id,t)),i.places.forEach(t=>this.places.set(t.id,t)),i.reviews.forEach(t=>this.reviews.set(t.id,t)),i.photos.forEach(t=>this.photos.set(t.id,t)),i.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(i){return this.data.reviews.filter(t=>!i||t.cigar_id===i).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(i){let t=i.filter(e=>e.score!=null);return t.length?t.reduce((e,s)=>e+(s.score??0),0)/t.length:null}get flavorGroups(){let i=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...i,["mine",t]]:i}cigarOf(i){let t=this.purchases.get(i.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(i){return this.data.holdings.filter(t=>t.humidor_id===i)}holdingsOf(i){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===i)}stock(i){return this.holdingsOf(i).reduce((t,e)=>t+e.quantity,0)}};var S=a=>a?[a.brand,a.line,a.vitola_name].filter(Boolean).join(" "):"Unknown cigar",de=a=>a.config.unit_system.length==="mi";function Wt(a,i){return i==null?"":de(a)?`${K(i/25.4,2)}\u2033`:`${K(i,0)} mm`}function ft(a,i){return[Wt(a,i.length_mm),i.ring_gauge?`${i.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var K=(a,i)=>{let t=10**i;return Math.round(a*t)/t},b=a=>a?a.replace(/_/g," ").replace(/^\w/,i=>i.toUpperCase()):"";function he(a){return a.into_humidor_on||a.received_on||a.created_at.slice(0,10)}function di(a){let i=new Date(he(a)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-i.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function W(a,i,t){if(i==null)return"";try{return new Intl.NumberFormat(a.locale?.language||a.language,{style:"currency",currency:t||a.config.currency||"USD"}).format(i)}catch{return`${i} ${t??""}`.trim()}}function G(a,i){return i?new Date(i+"T00:00:00").toLocaleDateString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric"}):""}var Et=()=>{let a=new Date,i=t=>String(t).padStart(2,"0");return`${a.getFullYear()}-${i(a.getMonth()+1)}-${i(a.getDate())}`},hi=a=>{try{return new URL(a).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function w(a){return a&&typeof a=="object"&&"message"in a?String(a.message):String(a)}function tt(a,i){if(i==null)return"";let t=Number(a.score_scale),e=K(i*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var Vt=(a,i)=>i==null?null:K(i*Number(a.score_scale)/100,1),ui=(a,i)=>i==null?null:i*100/Number(a.score_scale),Ft=a=>String(a).padStart(2,"0");function ue(a){let i=a?new Date(a):new Date;return`${i.getFullYear()}-${Ft(i.getMonth()+1)}-${Ft(i.getDate())}T${Ft(i.getHours())}:${Ft(i.getMinutes())}`}var pe=a=>new Date(a).toISOString();function Gt(a,i){return i?new Date(i).toLocaleString(a.locale?.language||a.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var vt={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function it(a,i){if(i.value==null||i.value==="")return"";if(a==="condition")return b(String(i.value).replace(/-/g,"_"));let t=i.unit?i.unit==="%"||i.unit.startsWith("\xB0")?i.unit:` ${i.unit}`:"",e=`${i.value}${t}`;return i.min!=null&&i.max!=null&&i.min!==i.max&&(e+=` (${i.min}\u2013${i.max})`),e}var A=L`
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
`;var Qi=24*3600,ts=12*3600*1e3,me=new Map;function _t(a,i,t){let e=`/api/vitola/photos/${i}${t==="thumb"?"/thumb":""}`,s=me.get(e);if(s&&Date.now()-s.at<ts)return s.url;let r=a.callWS({type:"auth/sign_path",path:e,expires:Qi}).then(n=>n.path);return r.catch(()=>me.delete(e)),me.set(e,{at:Date.now(),url:r}),r}var es=/image\/avif/i,is=15*1024*1024;async function ss(a){if(!es.test(a.type)&&a.size<=is)return a;try{return await rs(a)}catch{return a}}async function rs(a){let i=await createImageBitmap(a),t=Math.min(1,3e3/Math.max(i.width,i.height)),e=document.createElement("canvas");return e.width=Math.round(i.width*t),e.height=Math.round(i.height*t),e.getContext("2d").drawImage(i,0,0,e.width,e.height),new Promise((s,r)=>e.toBlob(n=>n?s(n):r(new Error("Could not read the photo")),"image/jpeg",.9))}var ge=class extends x{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",_t(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await _t(this.hass,this.photoId,"full")}render(){return l`
      ${this._src?l`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:l`<div class="blank"></div>`}
      ${this._full?l`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:d}
    `}static{this.styles=L`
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
  `}};H("vitola-photo",ge);var fe=class extends x{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,s=[...e.files??[]];this.max&&(s=s.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let r of s){this._busy++;try{let n=await _.upload(this.hass,await ss(r),this.kind,r.name);this.emit([...this.photoIds,n.id])}catch(n){this._error=w(n)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?d:l`
      <div class="grid">
        ${this.photoIds.map(t=>l`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?l`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(e=>e!==t))}>✕</button>`:d}
          </div>`)}
        ${this._busy?l`<div class="cell busy muted">Uploading…</div>`:d}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?l`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:d}
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
    `}static{this.styles=[A,L`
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
    `]}};H("vitola-photos",fe);var _e=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],ns=["triple_cap","pigtail","flag","sweet_tip"],as=["mild","mild_medium","medium","medium_full","full"],ve=class extends x{constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,e){this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}text(t,e,s="",r=!1){return l`<label class="field ${r?"wide":""}">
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
    </label>`}render(){let t=de(this.hass),e=this.values.length_mm,s=e==null?"":String(t?K(e/25.4,3):K(e,1));return l`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",_e)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${s}
          @input=${r=>{let n=r.target.value,o=parseFloat(n);this.set("length_mm",n===""||isNaN(o)?null:K(t?o*25.4:o,1))}}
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
      ${this.select("cap","Cap",ns,"Plain")}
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
      ${this.select("strength","Strength",as)}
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
    </div>`}static{this.styles=[A,L`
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
    `]}};H("vitola-cigar-fields",ve);var os="/vitola";function ls(a){switch(a.view){case"humidors":return"";case"cigar":return`/cigar/${a.id}`;case"purchase":return a.cigarId?`/purchase/cigar/${a.cigarId}`:a.humidorId?`/purchase/humidor/${a.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${a.id}/edit`;case"humidor-form":return a.id?`/humidor/${a.id}`:"/humidor/new";case"cigar-form":return`/cigar/${a.id}/edit`;case"journal":return"/journal";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return a.id?`/place/${a.id}`:"/place/new";case"review":return`/review/${a.id}`;case"print":return"/print";case"share":return a.reviewId?`/review/${a.reviewId}/share`:`/cigar/${a.cigarId}/share`;case"review-form":return a.id?`/review/${a.id}/edit`:a.holdingId?`/review/new/holding/${a.holdingId}`:a.purchaseId?`/review/new/purchase/${a.purchaseId}${a.humidorId?`/${a.humidorId}`:""}`:a.cigarId?`/review/new/cigar/${a.cigarId}`:"/review/new"}}function pi(a){let i=a.split("/").filter(Boolean);return i[0]==="cigar"&&i[1]?i[2]==="share"?{view:"share",cigarId:i[1]}:i[2]==="edit"?{view:"cigar-form",id:i[1]}:{view:"cigar",id:i[1]}:i[0]==="purchase"?i[1]==="cigar"&&i[2]?{view:"purchase",cigarId:i[2]}:i[1]==="humidor"&&i[2]?{view:"purchase",humidorId:i[2]}:i[1]&&i[2]==="edit"?{view:"purchase-edit",id:i[1]}:{view:"purchase"}:i[0]==="journal"?{view:"journal"}:i[0]==="print"?{view:"print"}:i[0]==="settings"?i[1]==="import"?{view:"import"}:{view:"settings"}:i[0]==="place"&&i[1]?i[1]==="new"?{view:"place-form"}:{view:"place-form",id:i[1]}:i[0]==="review"&&i[1]==="new"?i[2]==="holding"&&i[3]?{view:"review-form",holdingId:i[3]}:i[2]==="purchase"&&i[3]?{view:"review-form",purchaseId:i[3],humidorId:i[4]}:i[2]==="cigar"&&i[3]?{view:"review-form",cigarId:i[3]}:{view:"review-form"}:i[0]==="review"&&i[1]?i[2]==="share"?{view:"share",reviewId:i[1]}:i[2]==="edit"?{view:"review-form",id:i[1]}:{view:"review",id:i[1]}:i[0]==="humidor"&&i[1]?i[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:i[1]}:{view:"humidors"}}function $(a,i,t=!1){let e=os+ls(i);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function N(a){history.state?.vitola?history.back():$(a,{view:"humidors"},!0)}var be=class extends x{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await _.update(this.hass,"cigar",this.cigarId,e),N(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:s,updated_at:r,...n}=t;this._values={...n}}}render(){return this._values?l`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>N(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:l`<div class="card">This cigar was deleted.</div>`}static{this.styles=[A]}};H("vitola-cigar-form",be);var mi="",bt=(a,i)=>`${a}${mi}${i}`;function cs(a){let[i="",t=""]=a.split(mi);return{shelf:i,compartment:t}}var Ct=(a,i)=>i&&a?.compartments?.[i]||[],pt=(a,i)=>[a,a?i:null].filter(Boolean).join(" \xB7 ");function Kt(a,i,t){if(!a?.shelves.length)return d;let e=bt(i.shelf,i.shelf?i.compartment:"");return l`<label class="field">
    Shelf
    <select @change=${s=>t(cs(s.target.value))}>
      <option value=${bt("","")} ?selected=${!i.shelf}>No shelf</option>
      ${a.shelves.map(s=>l`<option value=${bt(s,"")} ?selected=${e===bt(s,"")}>${s}</option>
          ${Ct(a,s).map(r=>l`<option value=${bt(s,r)} ?selected=${e===bt(s,r)}>${s} › ${r}</option>`)}`)}
    </select>
  </label>`}var $e=class extends x{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await _.remove(this.hass,"cigar",this.cigarId),N(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=w(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return l`<div class="card">This cigar was deleted.</div>`;let e=this.index.holdingsOf(t.id),s=e.reduce((o,c)=>o+c.quantity,0),r=this.index.data.purchases.filter(o=>o.cigar_id===t.id).sort((o,c)=>(c.received_on??c.created_at).localeCompare(o.received_on??o.created_at)),n=[["Shape",[b(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",b(t.cap)],["Size",ft(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",b(t.strength)]].filter(([,o])=>o);return l`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?l`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:d}
          <div class="grow">
            <h2>${S(t)}</h2>
            <span class="muted">${s} in stock${t.low_stock_threshold!=null&&s<=t.low_stock_threshold?l` · <span class="bad">low</span>`:d}</span>
          </div>
          <button class="link" @click=${()=>$(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${n.length?l`<dl>${n.map(([o,c])=>l`<dt>${o}</dt><dd>${c}</dd>`)}</dl>`:d}
        ${t.notes?l`<p class="notes">${t.notes}</p>`:d}
        ${t.photo_ids.length?l`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:d}
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
      ${this._smoked?l`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${()=>$(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              Review it
            </button>
          </div>`:d}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${()=>$(this,{view:"purchase",cigarId:t.id})}>Add more</button>
        </div>
        ${e.length?e.map(o=>this.renderHolding(o)):l`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${r.map(o=>{let c=o.store_id?this.index.stores.get(o.store_id):void 0,u=o.price_total!=null?o.price_total/o.quantity:null;return l`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${o.quantity} × ${b(o.packaging)}${c?l` · ${c.name}`:d}
              </span>
              <span>${W(this.hass,o.price_total,o.currency)}</span>
            </div>
            <div class="muted">
              ${G(this.hass,o.received_on??o.ordered_on??o.created_at.slice(0,10))}
              ${u!=null?l` · ${W(this.hass,u,o.currency)} each`:d}
              ${o.smoked_count?l` · ${o.smoked_count} smoked`:d}
              ${o.given_away_count?l` · ${ds(o)}`:d}
              ${o.order_id?l` · ${hs(this.index,o)}`:d}
              ${o.box_code?l` · box ${o.box_code}`:d}
              ${o.product_url?l` · <a href=${o.product_url} target="_blank" rel="noreferrer">link</a>`:d}
            </div>
            <div class="actions small">
              <button class="link" @click=${()=>$(this,{view:"purchase-edit",id:o.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(o.id,o.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!r.length&&!this.index.reviewsOf(t.id).length?l`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:d}
    `}renderHolding(t){let e=this.index.humidors.get(t.humidor_id),s=this.index.purchases.get(t.purchase_id),r=this._open?.holdingId===t.id?this._open.action:null;return l`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${e?.name??"?"}${t.shelf?l` · ${pt(t.shelf,t.compartment)}`:d}</div>
          <div class="muted">${di(s)}</div>
        </div>
        <span class="count">${t.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>$(this,{view:"review-form",holdingId:t.id})}>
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
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await _.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),s=this.index.averageScore(e),r=this.index.settings;return l`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${s!=null?l` <span class="muted normal">· average ${tt(r,s)}</span>`:d}
        </h3>
        ${e.length?l`<button class="link" @click=${()=>$(this,{view:"share",cigarId:t})}>Share</button>`:d}
        <button class="link" @click=${()=>$(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(n=>l`<div class="review" @click=${()=>$(this,{view:"review",id:n.id})}>
              <div class="grow">
                <div>${n.favorite?l`<span class="star">★</span> `:d}${G(this.hass,n.started_at.slice(0,10))}${n.place_id?l` · ${this.index.places.get(n.place_id)?.name??""}`:d}</div>
                ${n.summary?l`<div class="muted clip">${n.summary}</div>`:d}
              </div>
              ${n.score!=null?l`<span class="score">${tt(r,n.score)}</span>`:d}
            </div>`):l`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),s=(e?.shelves??[]).flatMap(c=>[{shelf:c,compartment:""},...Ct(e,c).map(u=>({shelf:c,compartment:u}))]),r=c=>c.shelf===(t.shelf??"")&&c.compartment===(t.compartment??""),n=s.find(c=>c.shelf===t.shelf&&!r(c))??s.find(c=>!r(c));if(n)return{humidorId:t.humidor_id,...n};let o=this.index.data.humidors.find(c=>!c.archived&&c.id!==t.humidor_id);return o?{humidorId:o.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let s=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...s,quantity:e==="give"?1:t.quantity},this._giveTo=""}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return l`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${s=>this._moveTo={...this._moveTo,humidorId:s.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(s=>!s.archived).map(s=>l`<option value=${s.id} ?selected=${s.id===this._moveTo.humidorId}>${s.name}</option>`)}
        </select>
      </label>
      ${Kt(e,this._moveTo,s=>this._moveTo={...this._moveTo,...s})}
      ${this.quantityField(t.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>_.move(this.hass,t.id,this._moveTo.humidorId,this._moveTo.shelf||null,this._moveTo.shelf&&this._moveTo.compartment||null,this._moveTo.quantity))}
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
          @click=${()=>this.run(()=>_.takeOut(this.hass,t.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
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
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>_.adjust(this.hass,t.id,this._moveTo.quantity))}>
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
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>_.remove(this.hass,"purchase",t))}static{this.styles=[A,L`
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
    `]}};function ds(a){let i=[...new Set((a.given_away??[]).map(t=>t.to).filter(Boolean))];return`${a.given_away_count} given away${i.length?` (to ${i.join(", ")})`:""}`}function hs(a,i){let t=a.data.purchases.filter(s=>s.order_id===i.order_id&&s.id!==i.id).length,e=i.order_number?`order ${i.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}H("vitola-cigar-view",$e);var us=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],ps=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],gi=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,notes:"",archived:!1}),ye=class extends x{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((r,n)=>{let o=r.trim();if(!o)return;t.push(o);let c=(this._comps[n]??[]).map(u=>u.trim()).filter(Boolean);c.length&&(e[o]=c)});let s={...this._v,shelves:t,compartments:e};if(!s.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await _.update(this.hass,"humidor",this.humidorId,s):await _.create(this.hass,"humidor",s),N(this)}catch(r){this._error=w(r)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await _.remove(this.hass,"humidor",this.humidorId),N(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:s,updated_at:r,...n}=t;this._v={...gi(),...n,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(o=>[...t.compartments?.[o]??[]])}else this._v=gi()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,s)=>e.name.localeCompare(s.name))}entitySelect(t,e,s){let r=this._v[t],n=this.sensors(s);return r&&!n.some(o=>o.id===r)&&n.unshift({id:r,name:r}),l`<label class="field wide">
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
              ${us.map(s=>l`<option value=${s} ?selected=${s===t.type}>${b(s)}</option>`)}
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
              ${ps.map(s=>l`<option value=${s} ?selected=${s===t.humidification}>${b(s).replace("Boveda ","Boveda ")}</option>`)}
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
                <button @click=${()=>this.set("humidification_changed_on",Et())}>Changed today</button>
              </div>`:d}
        </div>
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${s=>this.set("notes",s.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${e?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>Delete</button>`:d}
        <span class="grow"></span>
        <button @click=${()=>N(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${e?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,e){let s=[...this._v.shelves];[s[t+e],s[t]]=[s[t],s[t+e]];let r=[...this._comps];[r[t+e],r[t]]=[r[t]??[],r[t+e]??[]],this._comps=r,this.set("shelves",s)}removeShelf(t){this._comps=this._comps.filter((e,s)=>s!==t),this.set("shelves",this._v.shelves.filter((e,s)=>s!==t))}setComps(t,e){let s=[...this._comps];for(;s.length<=t;)s.push([]);s[t]=e,this._comps=s}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,s){this.setComps(t,(this._comps[t]??[]).map((r,n)=>n===e?s:r))}moveComp(t,e){let s=[...this._comps[t]??[]];[s[e-1],s[e]]=[s[e],s[e-1]],this.setComps(t,s)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((s,r)=>r!==e))}static{this.styles=[A,L`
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
    `]}};H("vitola-humidor-form",ye);var fi=a=>[...a.values()].sort((i,t)=>i.name.localeCompare(t.name));function vi(a,i){let t=new Map;for(let e of[...i.shelves,""]){let s=new Map([["",new Map]]);for(let r of Ct(i,e))s.set(r,new Map);t.set(e,s)}for(let e of a.holdingsIn(i.id)){let s=a.cigarOf(e);if(!s)continue;let r=t.get(e.shelf??"")??t.get(""),n=r.get(e.compartment??"")??r.get(""),o=n.get(s.id)??{cigarId:s.id,name:S(s),count:0};o.count+=e.quantity,n.set(s.id,o)}return[...t.entries()].filter(([e,s])=>e!==""||s.get("").size).map(([e,s])=>({name:e,loose:fi(s.get("")),compartments:[...s.entries()].filter(([r])=>r!=="").map(([r,n])=>({name:r,lines:fi(n)}))}))}var _i=(a,i)=>a.holdingsIn(i.id).reduce((t,e)=>t+e.quantity,0);function bi(a,i){if(!i.humidity_entity)return null;let t=parseFloat(a[i.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<i.target_humidity_min||t>i.target_humidity_max)}}function $i(a,i){if(!i.temperature_entity)return null;let t=a[i.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var we=class extends x{static{this.properties={hass:{attribute:!1},index:{attribute:!1}}}render(){let i=this.index.data.humidors.filter(e=>!e.archived);if(!i.length)return l`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>$(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let t=this.index.data.holdings.reduce((e,s)=>e+s.quantity,0);return l`
      <div class="row summary">
        <span class="muted grow">${t} sticks in ${i.length} ${i.length===1?"humidor":"humidors"}</span>
        ${t?l`<button class="link" @click=${()=>$(this,{view:"print"})}>Print list</button>`:d}
        <button class="link" @click=${()=>$(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${i.map(e=>this.renderHumidor(e))}
    `}renderHumidor(i){let t=_i(this.index,i);return l`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${i.name}</h2>
          ${b(i.type).toLowerCase()!==i.name.toLowerCase()?l`<span class="muted">${b(i.type)}</span>`:d}
        </div>
        <button class="link" @click=${()=>$(this,{view:"humidor-form",id:i.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(i)} ${this.renderTemperature(i)}
        <div class="stat">
          <span class="value">${t}${i.capacity?l`<small> / ${i.capacity}</small>`:d}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${vi(this.index,i).map(e=>l`
          ${i.shelves.length?l`<h3>${e.name||"No shelf"}</h3>`:d}
          ${e.loose.length||!e.compartments.length?this.renderLines(e.loose):d}
          ${e.compartments.map(s=>l`<div class="compartment">
              <h4>${s.name}</h4>
              ${this.renderLines(s.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>$(this,{view:"purchase",humidorId:i.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(i){if(!i.length)return l`<div class="muted empty-shelf">Empty</div>`;let t=s=>qt(this.index.cigars.get(s.cigarId)),e=i.some(t);return i.map(s=>l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>$(this,{view:"cigar",id:s.cigarId})}
          @keydown=${r=>r.key==="Enter"&&$(this,{view:"cigar",id:s.cigarId})}
        >
          ${e?t(s)?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(s)}></vitola-photo>`:l`<span class="thumb"></span>`:d}
          <span class="grow">${s.name}</span><span class="count">${s.count}</span>
        </div>`)}renderHumidity(i){let t=bi(this.hass.states,i);if(!t)return d;let{value:e,out:s}=t;return l`<div class="stat">
      <span class="value ${s?"bad":""}">${isNaN(e)?"\u2014":`${Math.round(e)}%`}</span>
      <span class="muted">humidity · ${i.target_humidity_min}–${i.target_humidity_max}%</span>
    </div>`}renderTemperature(i){let t=$i(this.hass.states,i);if(!t)return d;let{value:e,unit:s}=t;return l`<div class="stat">
      <span class="value">${isNaN(e)?"\u2014":`${Math.round(e*10)/10}${s}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[A,L`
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
    `]}};H("vitola-humidors-view",we);function yi(a,i){return new Intl.DateTimeFormat("en-CA",{timeZone:a.config.time_zone}).format(new Date(i))}var xe=class extends x{constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&_.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,s=[...e.files??[]];if(e.value="",!!s.length){this._error="",this._step="upload",this._total=s.reduce((r,n)=>r+n.size,0),this._sent=0;try{this._session&&await _.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await _.importStart(this.hass)).session;let r=0;for(let n of s)await _.importFile(this.hass,this._session,n,o=>this._sent=r+o),r+=n.size;this.start(await _.importPreview(this.hass,this._session))}catch(r){this._error=w(r),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${S(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let s=yi(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(n=>n.started_at&&yi(this.hass,n.started_at)===s)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,s=!1){return s?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(o=>this.ticked(o.key,this.stockReason(o),o.quantity<1)),s=t.smokes.filter(o=>this.ticked(o.key,this.smokeReason(o))),r=new Set([...e.map(o=>o.cigar),...s.map(o=>o.cigar)]),n=new Set(e.map(o=>o.box??""));return{stock:e,smokes:s,cigarKeys:r,boxKeys:n}}cigarFills(t,e){let s=this.index.cigars.get(e);if(!s)return[];let r=[];return!s.shape&&t.shape&&t.shape!=="other"&&r.push(`shape ${b(t.shape)}`),!s.vitola_name&&t.vitola_name&&r.push(`vitola name ${t.vitola_name}`),s.length_mm==null&&t.length_mm&&r.push(`length ${Wt(this.hass,t.length_mm)}`),s.ring_gauge==null&&t.ring_gauge&&r.push(`ring ${t.ring_gauge}`),!s.strength&&t.strength&&r.push(`strength ${b(t.strength)}`),!s.photo_ids.length&&!s.band_photo_id&&t.has_photo&&r.push("a photo"),r}async commit(){let{stock:t,smokes:e,cigarKeys:s,boxKeys:r}=this.chosen,n={currency:this._currency||null,boxes:Object.fromEntries([...r].map(o=>[o,{humidor_id:this._boxes[o]?.humidorId??null,shelf:this._boxes[o]?.shelf??null}])),cigars:Object.fromEntries([...s].map(o=>{let c=this._cigars[o];return[o,c.cigarId?{cigar_id:c.cigarId}:{brand:c.brand.trim(),line:c.line.trim(),vitola_name:c.vitolaName.trim(),shape:c.shape}]})),stock:t.map(o=>o.key),smokes:e.map(o=>o.key)};this._error="",this._step="saving";try{this._result=await _.importCommit(this.hass,this._session,n),this._step="done"}catch(o){this._error=w(o),this._step="preview"}}async undo(){if(this._result){this._error="";try{await _.importUndo(this.hass,this._result.id),$(this,{view:"settings"},!0)}catch(t){this._error=w(t)}}}render(){let t=this._error?l`<div class="error-box">${this._error}</div>`:d;switch(this._step){case"pick":return l`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return l`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return l`${t}${this.renderPreview()}`;case"done":return l`${t}${this.renderDone()}`}}renderPick(){return l`<div class="card">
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
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:s,cigarKeys:r,boxKeys:n}=this.chosen,o=[...r].filter(p=>!this._cigars[p].cigarId).length,c=e.reduce((p,v)=>p+v.quantity,0),u=[...r].some(p=>!this._cigars[p].cigarId&&!this._cigars[p].brand.trim()),h=this._step==="saving",m=this.index.data.humidors.filter(p=>!p.archived),g=[...this.index.cigars.values()].sort((p,v)=>S(p).localeCompare(S(v)));return l`
      ${n.size?l`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(p=>n.has(p.key)).map(p=>{let v=this._boxes[p.key],C=v.humidorId?this.index.humidors.get(v.humidorId):void 0;return l`<div class="item">
                  <div class="row"><strong class="grow">${p.name}</strong><span class="muted">${p.size?`${p.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${I=>this.setBox(p.key,{humidorId:I.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!v.humidorId}>New humidor “${p.name}”</option>
                        ${m.map(I=>l`<option value=${I.id} ?selected=${I.id===v.humidorId}>${I.name}</option>`)}
                      </select>
                    </label>
                    ${C?.shelves.length?l`<label class="field">
                          Shelf
                          <select @change=${I=>this.setBox(p.key,{...v,shelf:I.target.value||null})}>
                            <option value="" ?selected=${!v.shelf}>No shelf</option>
                            ${C.shelves.map(I=>l`<option value=${I} ?selected=${I===v.shelf}>${I}</option>`)}
                          </select>
                        </label>`:d}
                  </div>
                  ${C&&C.capacity==null&&p.size?l`<p class="muted fill">Fills in: capacity ${p.size}</p>`:d}
                </div>`})}
          </div>`:d}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(p=>r.has(p.key)).map(p=>{let v=this._cigars[p.key],C=v.cigarId?this.cigarFills(p,v.cigarId):[];return l`<div class="item">
              <div class="row"><strong class="grow">${p.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${I=>this.setCigar(p.key,{cigarId:I.target.value||null})}>
                    <option value="" ?selected=${!v.cigarId}>New cigar</option>
                    ${g.map(I=>l`<option value=${I.id} ?selected=${I.id===v.cigarId}>${S(I)}</option>`)}
                  </select>
                </label>
                ${v.cigarId?d:l`
                      ${this.text(p.key,"brand","Brand")} ${this.text(p.key,"line","Line")}
                      ${this.text(p.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${I=>this.setCigar(p.key,{shape:I.target.value||null})}>
                          <option value="" ?selected=${!v.shape}>—</option>
                          ${_e.map(I=>l`<option value=${I} ?selected=${I===v.shape}>${b(I)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${v.cigarId?l`<p class="muted fill">${C.length?`Fills in: ${C.join(", ")}`:"Nothing on it changes."}</p>`:p.length_mm||p.ring_gauge?l`<p class="muted fill">${[p.length_mm?Wt(this.hass,p.length_mm):"",p.ring_gauge?`ring ${p.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:d}
            </div>`})}
        ${r.size?d:l`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${p=>this._currency=p.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(p=>{let v=this.stockReason(p),C=t.boxes.find(I=>I.key===p.box);return this.tickRow(p.key,v,p.quantity<1,l`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.quantity} · ${C?.name??"\u2014"}${p.added_on?` \xB7 ${G(this.hass,p.added_on)}`:""}${p.price?` \xB7 ${W(this.hass,p.price,this._currency||null)}`:""}${p.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(p=>this.tickRow(p.key,this.smokeReason(p),!1,l`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.smoked_on?G(this.hass,p.smoked_on):""}${p.score!=null?` \xB7 ${p.score}`:""}${p.photos?" \xB7 photo":""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          Adds ${o} new cigar${o===1?"":"s"}, ${e.length} purchase${e.length===1?"":"s"}
          (${c} stick${c===1?"":"s"}) and ${s.length} review${s.length===1?"":"s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${()=>$(this,{view:"settings"},!0)}>Cancel</button>
          <button class="primary" ?disabled=${h||u||!(e.length+s.length)} @click=${this.commit}>
            ${h?"Importing\u2026":"Import"}
          </button>
        </div>
        ${u?l`<p class="bad">Every new cigar needs a brand.</p>`:d}
      </div>
    `}renderDone(){let t=this._result.counts;return l`<div class="card">
      <h3>Imported</h3>
      <p>
        ${t.humidors?`${t.humidors} humidor${t.humidors===1?"":"s"}, `:""}${t.cigars} cigar${t.cigars===1?"":"s"},
        ${t.purchases} purchase${t.purchases===1?"":"s"} (${t.sticks} sticks), ${t.reviews} review${t.reviews===1?"":"s"}
        and ${t.photos} photo${t.photos===1?"":"s"}${t.fields_filled?`; ${t.fields_filled} empty field${t.fields_filled===1?"":"s"} filled`:""}.
      </p>
      ${t.photos_skipped?l`<p class="muted">${t.photos_skipped} photo${t.photos_skipped===1?"":"s"} could not be read and ${t.photos_skipped===1?"was":"were"} left out.</p>`:d}
      <div class="actions">
        <button class="danger" @click=${this.undo}>Undo import</button>
        <button class="primary" @click=${()=>$(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,s,r){let n=this.ticked(t,e,s);return l`<label class="tick ${s?"off":""}">
      <input type="checkbox" .checked=${n} ?disabled=${s} @change=${o=>this._ticks={...this._ticks,[t]:o.target.checked}} />
      <span class="grow">
        <span class="row wrap">${r}</span>
        ${e?l`<span class="reason">${e}</span>`:d}
      </span>
    </label>`}text(t,e,s){return l`<label class="field">
      ${s}
      <input .value=${this._cigars[t][e]} @input=${r=>this.setCigar(t,{[e]:r.target.value})} />
    </label>`}setCigar(t,e){this._cigars={...this._cigars,[t]:{...this._cigars[t],...e}}}setBox(t,e){this._boxes={...this._boxes,[t]:e}}static{this.styles=[A,L`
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
    `]}};H("vitola-import-view",xe);var ke=class extends x{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),s=this.index.reviewsOf().filter(r=>{if(this._favorites&&!r.favorite||this._place&&r.place_id!==this._place||e!=null&&(Vt(this.index.settings,r.score)??-1)<e)return!1;if(t){let n=this.index.cigars.get(r.cigar_id);if(![S(n),n?.wrapper,r.summary,r.pairing_drink,...r.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&s.sort((r,n)=>(n.score??-1)-(r.score??-1)),s}render(){if(!this.index.data.reviews.length)return l`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>$(this,{view:"review-form"})}>Log a smoke</button>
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
        ${e.length} ${e.length===1?"smoke":"smokes"}${s!=null?l` · average ${r===100?Math.round(s*r/100):K(s*r/100,1)}`:d}
      </div>
      ${e.map(o=>this.renderRow(o))}
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,r=t.photo_ids[0]??qt(e);return l`<div class="card review" @click=${()=>$(this,{view:"review",id:t.id})}>
      ${r?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${n=>n.stopPropagation()}></vitola-photo>`:d}
      <div class="grow">
        <div class="name">${t.favorite?l`<span class="star">★</span> `:d}${S(e)}</div>
        <div class="muted">${[G(this.hass,t.started_at.slice(0,10)),s?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?l`<div class="muted clip">${t.summary}</div>`:d}
      </div>
      ${t.score!=null?l`<span class="score">${tt(this.index.settings,t.score)}</span>`:d}
    </div>`}static{this.styles=[A,L`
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
    `]}};H("vitola-journal-view",ke);function $t(a,i,t,e,s){let r=Object.values(a.states).filter(n=>e(n.entity_id,n.attributes)).map(n=>({id:n.entity_id,name:n.attributes.friendly_name||n.entity_id})).sort((n,o)=>n.name.localeCompare(o.name));return t&&!r.some(n=>n.id===t)&&r.unshift({id:t,name:t}),l`<label class="field wide">
    ${i}
    <select @change=${n=>s(n.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${r.map(n=>l`<option value=${n.id} ?selected=${n.id===t}>${n.name}</option>`)}
    </select>
  </label>`}var Yt=(...a)=>(i,t)=>i.startsWith("sensor.")&&a.includes(t.device_class);function j(a,i,t,e={}){let s=e.label??(n=>b(String(n))),r=e.clearable??!0;return l`<div class="segmented" role="group">
    ${a.map(n=>l`<button
        type="button"
        aria-pressed=${n===i?"true":"false"}
        @click=${()=>t(n===i&&r?null:n)}
      >
        ${s(n)}
      </button>`)}
  </div>`}var ms=["indoor","outdoor","covered_outdoor"],wi=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),Ie=class extends x{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await _.update(this.hass,"place",this.placeId,this._v):await _.create(this.hass,"place",this._v),N(this)}catch(t){this._error=w(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await _.remove(this.hass,"place",this.placeId),N(this)}catch(t){this._error=w(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:s,updated_at:r,...n}=t;this._v={...wi(),...n}}else this._v=wi()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return l`<label class="field">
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
        ${j(ms,t.setting,s=>s&&this.set("setting",s),{clearable:!1})}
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
              ${$t(this.hass,"Temperature",t.temperature_entity,Yt("temperature"),s=>this.set("temperature_entity",s))}
              ${$t(this.hass,"Humidity",t.humidity_entity,Yt("humidity"),s=>this.set("humidity_entity",s))}
              ${$t(this.hass,"PM2.5",t.pm25_entity,Yt("pm25"),s=>this.set("pm25_entity",s))}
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

      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${this.placeId?l`<button class="danger" ?disabled=${this._busy||e>0} title=${e?`${e} reviews were smoked here`:""} @click=${this.deletePlace}>Delete</button>`:d}
        <span class="grow"></span>
        <button @click=${()=>N(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?"Save":"Add place"}</button>
      </div>
    `}static{this.styles=[A,L`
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
    `]}};H("vitola-place-form",Ie);var Jt=["size","wrapper","strength","count","location","date_in","rested","price","score"],Te=["size","wrapper","strength","score"],Ee={size:"Size",wrapper:"Wrapper",strength:"Strength",count:"Count",location:"Location",date_in:"In since",rested:"Rested",price:"Per stick",score:"My score"},Lt={humidors:null,grouping:"location",columns:["size","strength","count","rested"],prices:!1,photos:!1,title:"",dateLine:!0},Ce={location:"What's in the humidor",brand:"Collection",menu:"Cigar menu"};function gs(a){return(a.grouping==="menu"?Te:Jt).filter(t=>!a.columns.includes(t)&&t!=="price"?!1:t==="price"?a.prices&&a.grouping!=="menu":t==="location"?a.grouping==="brand":!0)}var Se=new Intl.Collator(void 0,{sensitivity:"base",numeric:!0}),xi=(a,i)=>Se.compare(a.name,i.name),J=(a,i,t=`${i}s`)=>`${a} ${a===1?i:t}`;function fs(a,i=Date.now()){let t=Math.max(0,Math.floor((i-new Date(a+"T00:00:00").getTime())/864e5));return t>=365*2?J(Math.floor(t/365),"year"):t>=60?J(Math.floor(t/30.44),"month"):t>=14?J(Math.floor(t/7),"week"):J(t,"day")}function ki(a,i){return!a||a.price_total==null||!a.quantity?null:{currency:a.currency||i,amount:a.price_total/a.quantity}}function Ii(a,i,t,e=Date.now()){let s=gs(t),r=i.data.currency||a.config.currency||"USD",n=i.data.humidors.filter(f=>!f.archived&&(t.humidors==null||t.humidors.includes(f.id))).sort(xi),o=new Set(n.map(f=>f.id)),c=i.data.holdings.filter(f=>o.has(f.humidor_id)&&f.quantity>0),u=n.length>1,h=new Map,m=f=>(h.has(f)||h.set(f,tt(i.settings,i.averageScore(i.reviewsOf(f)))),h.get(f)),g=f=>{let T=i.humidors.get(f.humidor_id);return[u?T?.name:"",pt(f.shelf,f.compartment)].filter(Boolean).join(" \xB7 ")||T?.name||""},p=(f,T,O)=>{let z=T.reduce((E,R)=>E+R.quantity,0),M=T.map(E=>i.purchases.get(E.purchase_id)).filter(E=>!!E).map(he).sort()[0]??"",y=new Map;for(let E of T){let R=ki(i.purchases.get(E.purchase_id),r);if(!R)continue;let Z=y.get(R.currency)??{amount:0,sticks:0};Z.amount+=R.amount*E.quantity,Z.sticks+=E.quantity,y.set(R.currency,Z)}let P=new Map;for(let E of T)P.set(g(E),(P.get(g(E))??0)+E.quantity);let B=[f.line,f.vitola_name].filter(Boolean).join(" ");return{cigarId:f.id,name:O?S(f):B||f.brand,size:[ft(a,f),b(f.shape),f.box_pressed?"box-pressed":""].filter(Boolean).join(", "),wrapper:f.wrapper,strength:b(f.strength),count:z,location:[...P.entries()].map(([E,R])=>P.size>1?`${E} (${R})`:E).join("; "),dateIn:M?G(a,M):"",rested:M?fs(M,e):"",price:[...y.entries()].sort(([E],[R])=>E.localeCompare(R)).map(([E,R])=>W(a,R.amount/R.sticks,E)).join(" / "),score:m(f.id),photoId:f.band_photo_id??f.photo_ids?.[0]??null}},v=(f,T)=>{let O=new Map;for(let z of f){let F=i.cigarOf(z);F&&O.set(F.id,[...O.get(F.id)??[],z])}return[...O.entries()].map(([z,F])=>p(i.cigars.get(z),F,T)).sort(xi)},C=[],I=f=>f.reduce((T,O)=>T+O.quantity,0);if(t.grouping==="location")for(let f of n){let T=c.filter(M=>M.humidor_id===f.id);if(!T.length)continue;C.push({level:1,title:f.name,note:J(I(T),"stick"),rows:[]});let O=[];for(let M of f.shelves){O.push({shelf:M,compartment:""});for(let y of f.compartments?.[M]??[])O.push({shelf:M,compartment:y})}let z=new Set(O.map(M=>`${M.shelf}${M.compartment}`)),F=M=>{let y=`${M.shelf??""}${M.shelf?M.compartment??"":""}`;return z.has(y)?y:`${M.shelf&&z.has(`${M.shelf}`)?M.shelf:""}`};for(let M of[...O,{shelf:"",compartment:""}]){let y=`${M.shelf}${M.compartment}`,P=T.filter(E=>F(E)===y);if(!P.length)continue;let B=M.shelf?pt(M.shelf,M.compartment):f.shelves.length?"No shelf":"";B?C.push({level:2,title:B,note:J(I(P),"stick"),rows:v(P,!0)}):C[C.length-1].rows.push(...v(P,!0))}}else{let f=new Map;for(let T of c){let O=i.cigarOf(T)?.brand.trim()||"Other",z=[...f.keys()].find(F=>Se.compare(F,O)===0)??O;f.set(z,[...f.get(z)??[],T])}for(let[T,O]of[...f.entries()].sort(([z],[F])=>Se.compare(z,F))){let z=v(O,!1);C.push({level:1,title:T,note:t.grouping==="menu"?"":`${J(z.length,"cigar")}, ${J(I(O),"stick")}`,rows:z})}}let k=new Map,D=0;for(let f of c){let T=ki(i.purchases.get(f.purchase_id),r);T?k.set(T.currency,(k.get(T.currency)??0)+T.amount*f.quantity):D+=f.quantity}return{title:t.title.trim()||Ce[t.grouping],dateLine:t.dateLine?G(a,vs(e)):"",grouping:t.grouping,columns:s,groups:C,totals:{sticks:I(c),cigars:new Set(c.map(f=>i.cigarOf(f)?.id).filter(Boolean)).size,value:[...k.entries()].sort(([f],[T])=>f.localeCompare(T)).map(([f,T])=>({currency:f,amount:T})),unpriced:D}}}function vs(a){let i=new Date(a),t=e=>String(e).padStart(2,"0");return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}`}var _s={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},q=a=>a.replace(/[&<>"']/g,i=>_s[i]);function Le(a,i,t,e="en"){let s=i.grouping==="menu",r=i.columns,n=!!t,o=1+(n?1:0)+(s?1:r.length),c=k=>{let D=k.photoId?t?.get(k.photoId):void 0;return`<td class="pic">${D?`<img src="${q(D)}" alt="">`:""}</td>`},u=(k,D)=>{let f=D==="count"?String(k.count):k[{date_in:"dateIn"}[D]??D];return`<td class="c-${D}">${q(String(f??""))}</td>`},h=k=>{if(s){let D=r.filter(T=>T!=="score").map(T=>k[T]).filter(Boolean),f=r.includes("score")&&k.score?k.score:"";return`<tr class="row">${n?c(k):""}<td class="name"><span class="item">${q(k.name)}</span>${D.length?`<span class="sub">${q(D.join(" \xB7 "))}</span>`:""}</td><td class="c-score">${q(f)}</td></tr>`}return`<tr class="row">${n?c(k):""}<td class="name">${q(k.name)}</td>${r.map(D=>u(k,D)).join("")}</tr>`},m=k=>`<tr class="h${k.level}"><td colspan="${o}"><span>${q(k.title)}</span>${k.note?`<span class="note">${q(k.note)}</span>`:""}</td></tr>`,g=[],p=[];for(let k of i.groups)p.push(m(k)),k.rows.length&&(g.push(`<tbody class="keep">${p.join("")}${h(k.rows[0])}</tbody>`),p=[],k.rows.length>1&&g.push(`<tbody>${k.rows.slice(1).map(h).join("")}</tbody>`));let v=i.totals,C=s?"":`<section class="totals"><span>${q(J(v.sticks,"stick"))}</span><span>${q(J(v.cigars,"cigar"))}</span>${r.includes("price")?v.value.map(k=>`<span>${q(W(a,k.amount,k.currency))}</span>`).join("")+(v.value.length?"":"<span>No prices</span>")+(v.unpriced&&v.value.length?`<span class="note">${q(J(v.unpriced,"stick"))} without a price</span>`:""):""}</section>`,I=s?"":`<tr class="cols">${n?"<th></th>":""}<th>Cigar</th>${r.map(k=>`<th class="c-${k}">${q(Ee[k])}</th>`).join("")}</tr>`;return`<!DOCTYPE html>
<html lang="${q(e)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${q(i.title)}</title>
<style>${bs}</style></head>
<body class="${s?"menu":"list"}${n?" photos":""}">
<table>
<thead><tr class="title"><th colspan="${o}"><span class="t">${q(i.title)}</span>${i.dateLine?`<span class="d">${q(i.dateLine)}</span>`:""}</th></tr>${I}</thead>
${g.join(`
`)||`<tbody><tr><td class="empty" colspan="${o}">Nothing in stock.</td></tr></tbody>`}
</table>
${C}
</body></html>`}var bs=`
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
`;var Si=["location","brand","menu"],$s={location:"Where it is",brand:"By brand",menu:"Menu"},ys={location:"By humidor, shelf and compartment: a list for the humidor door.",brand:"Every cigar by brand, wherever it sits: a collector's master list.",menu:"Brand, cigar, size, strength and your score, to hand to a guest. No prices, counts or places."},Ti=720;function ws(){let a=window;return a.externalApp?"android":a.webkit?.messageHandlers?.getExternalAuth?"ios":null}var He=class extends x{constructor(){super(...arguments);this._o={...Lt};this._doc="";this._busy=!1;this._error="";this._scale=1;this._height=400;this._built="";this._token=0;this.fit=()=>{let t=this.renderRoot.querySelector(".paper"),e=this.frame?.contentDocument;!t||!e?.documentElement||(this._scale=Math.min(1,t.clientWidth/Ti),this._height=e.documentElement.scrollHeight)}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_o:{state:!0},_doc:{state:!0},_busy:{state:!0},_error:{state:!0},_scale:{state:!0},_height:{state:!0}}}get prefsKey(){return`vitola.print.${this.hass?.user?.id??"anyone"}`}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(localStorage.getItem(this.prefsKey)??"null");t&&typeof t=="object"&&(this._o={...Lt,...t,grouping:Si.includes(t.grouping)?t.grouping:Lt.grouping,columns:Array.isArray(t.columns)?t.columns.filter(e=>Jt.includes(e)):Lt.columns,prices:t.prices===!0})}catch{}this._resize=new ResizeObserver(()=>this.fit())}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect()}firstUpdated(){let t=this.renderRoot.querySelector(".paper");t&&this._resize?.observe(t)}set(t){this._o={...this._o,...t},localStorage.setItem(this.prefsKey,JSON.stringify(this._o))}list(){return Ii(this.hass,this.index,this._o)}updated(){let t=JSON.stringify([this._o,this.index.data.holdings.length,this.index.data.purchases.map(e=>e.updated_at).join()]);t!==this._built&&(this._built=t,this.rebuild())}async signedThumbs(t){let e=[...new Set(t.groups.flatMap(r=>r.rows.map(n=>n.photoId)).filter(r=>!!r))],s=new Map;return await Promise.all(e.map(async r=>{try{let n=new URL(await _t(this.hass,r,"thumb"),location.origin).href,o=new Image;o.src=n,await o.decode(),s.set(r,n)}catch{}})),s}async rebuild(){let t=++this._token;this._busy=!0;try{let e=this.list(),s=this._o.photos?await this.signedThumbs(e):null;if(t!==this._token)return;this._doc=Le(this.hass,e,s,this.hass.language),this._error=""}catch(e){this._error=w(e)}finally{t===this._token&&(this._busy=!1)}}get frame(){return this.renderRoot.querySelector("iframe")}async imagesReady(t){let e=[...t.images].filter(s=>!s.complete);e.length&&await Promise.race([Promise.all(e.map(s=>new Promise(r=>(s.onload=r,s.onerror=r)))),new Promise(s=>setTimeout(s,8e3))])}async print(){let t=this.frame?.contentWindow;t&&(await this.imagesReady(t.document),t.focus(),t.print())}async file(){let t=this.list(),e=null;if(this._o.photos){e=new Map;for(let[n,o]of await this.signedThumbs(t))try{e.set(n,await xs(o))}catch{}}let s=Le(this.hass,t,e,this.hass.language),r=`${t.title.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")||"vitola"}.html`;return new File([s],r,{type:"text/html"})}async save(){this._error="";try{let t=await this.file(),e=URL.createObjectURL(t),s=document.createElement("a");s.href=e,s.download=t.name,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(e),6e4)}catch(t){this._error=w(t)}}async share(){this._error="";try{let t=await this.file();await navigator.share({files:[t]})}catch(t){t?.name!=="AbortError"&&(this._error=w(t))}}get canShareFiles(){try{return typeof navigator.share=="function"&&!!navigator.canShare?.({files:[new File([""],"x.html",{type:"text/html"})]})}catch{return!1}}render(){let t=this._o,e=this.index.data.humidors.filter(h=>!h.archived),s=h=>t.humidors==null||t.humidors.includes(h),r=(h,m)=>{let g=e.map(p=>p.id).filter(p=>p===h?m:s(p));this.set({humidors:g.length===e.length?null:g})},n=t.grouping==="menu"?Te:Jt.filter(h=>h!=="price"&&!(h==="location"&&t.grouping==="location")),o=(h,m)=>this.set({columns:m?[...t.columns.filter(g=>g!==h),h]:t.columns.filter(g=>g!==h)}),c=ws(),u=(h,m,g,p=!1)=>l`<label class="check"><input type="checkbox" .checked=${h} ?disabled=${p} @change=${v=>m(v.target.checked)} />${g}</label>`;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
      <div class="card">
        <h3>Style</h3>
        ${j(Si,t.grouping,h=>h&&this.set({grouping:h}),{clearable:!1,label:h=>$s[h]})}
        <p class="muted">${ys[t.grouping]}</p>

        ${e.length>1?l`<h3>Humidors</h3>
              <div class="checks">${e.map(h=>u(s(h.id),m=>r(h.id,m),h.name,s(h.id)&&t.humidors?.length===1))}</div>`:d}

        <h3>Columns</h3>
        <div class="checks">${n.map(h=>u(t.columns.includes(h),m=>o(h,m),Ee[h]))}</div>
        <div class="checks">
          ${u(t.photos,h=>this.set({photos:h}),"Thumbnails")}
          ${t.grouping==="menu"?d:u(t.prices,h=>this.set({prices:h}),"Prices (per stick, and the value in the totals)")}
        </div>

        <h3>Heading</h3>
        <div class="fields">
          <label class="field wide">Title
            <input .value=${t.title} placeholder=${Ce[t.grouping]} @change=${h=>this.set({title:h.target.value})} />
          </label>
        </div>
        ${u(t.dateLine,h=>this.set({dateLine:h}),"Today's date under the title")}
      </div>

      <div class="card">
        <div class="actions first">
          ${c?d:l`<button class="primary" ?disabled=${this._busy||!this._doc} @click=${this.print}>Print</button>`}
          ${this.canShareFiles?l`<button class=${c?"primary":""} ?disabled=${this._busy} @click=${this.share}>Share file…</button>`:d}
          <button class=${c&&!this.canShareFiles?"primary":""} ?disabled=${this._busy} @click=${this.save}>Save as file</button>
        </div>
        <p class="muted">
          ${c?l`The Home Assistant app can't print. ${c==="ios"?"Share or save":"Save"} the file and open it in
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
          style=${`width:${Ti}px;height:${this._height}px;transform:scale(${this._scale})`}
          @load=${this.fit}
        ></iframe>
      </div>
    `}static{this.styles=[A,L`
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
    `]}};H("vitola-print-view",He);async function xs(a){let i=await fetch(a,{credentials:"same-origin"});if(!i.ok)throw new Error(i.statusText);let t=await createImageBitmap(await i.blob()),e=96,s=document.createElement("canvas");s.width=s.height=e;let r=Math.min(t.width,t.height);return s.getContext("2d").drawImage(t,(t.width-r)/2,(t.height-r)/2,r,r,0,0,e,e),s.toDataURL("image/jpeg",.8)}var ks=["single","pack","box","sampler","gift"],Zt=["pack","box","sampler"],Is={pack:"Packs",box:"Boxes",sampler:"Samplers"},Ss=["online","brick_and_mortar","duty_free","private"],U="__new__",mt="__auto__",st="__given__",Ts=1,V=a=>parseInt(a,10)||0,Ae=class extends x{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===U&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===U||t.store===mt?null:t.store,s=[];for(let[r,n]of this._lines.entries()){let o=this.toLine(n,r,e);if(typeof o=="string")return void(this._error=o);s.push(o)}this._busy=!0;try{if(t.store===U){let o=await _.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});s.forEach(c=>c.purchase.store_id=o.id),this._order={...t,store:o.id}}let{purchases:r}=await _.addOrder(this.hass,s),n=new Set(r.map(o=>o.cigar_id));$(this,n.size===1?{view:"cigar",id:r[0].cigar_id}:{view:"humidors"},!0)}catch(r){this._error=w(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._order&&(this._order={store:mt,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:Et(),into_humidor_on:Et()},this._lines=[this.newLine(this.cigarId??"")])}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}newLine(t=""){return{key:Ts++,product_url:"",cigar:t||(this.index.data.cigars.length?"":U),newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((s,r)=>{if(r!==t)return s;let n={...s,...e};if(("packs"in e||"pack_size"in e||"packaging"in e)&&!n.quantityTyped){let o=V(n.pack_size);Zt.includes(n.packaging)&&o&&(n.quantity=String((V(n.packs)||1)*o))}return n.quantity!==s.quantity&&n.places.length===1&&(n={...n,places:[{...n.places[0],quantity:n.quantity}]}),n})}setPlace(t,e,s){let r=this._lines[t];this.setLine(t,{places:r.places.map((n,o)=>o===e?{...n,...s}:n)})}addPlace(t,e){let s=this._lines[t],r=s.places.reduce((u,h)=>u+V(h.quantity),0),n=Math.max(0,V(s.quantity)-r),o=s.places;if(e&&!n&&o.length===1){let u=Zt.includes(s.packaging)?V(s.pack_size):0,h=u&&u<V(o[0].quantity)?u:1;V(o[0].quantity)>h&&(o=[{...o[0],quantity:String(V(o[0].quantity)-h)}],n=h)}let c=e?st:s.places.find(u=>u.humidor_id!==st)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...o,{humidor_id:c,shelf:"",compartment:"",quantity:n?String(n):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((s,r)=>r!==e)})}removeLine(t){this._lines=this._lines.filter((e,s)=>s!==t)}input(t,e,s,r="text",n={}){return l`<label class="field ${n.class??""}">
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
    </label>`}orderInput(t,e,s="text",r={}){return this.input(this._order[t],n=>this.setOrder(t,n),e,s,r)}lineInput(t,e,s,r="text",n={}){return this.input(this._lines[t][e],o=>this.setLine(t,{[e]:o}),s,r,n)}render(){let t=this._order;if(!this.index.data.humidors.filter(u=>!u.archived).length)return l`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>$(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let s=this._lines.map(u=>hi(u.product_url)).find(Boolean),r=s?this.index.data.stores.find(u=>(u.website??"").replace(/^www\./,"")===s):void 0,n=this._lines.length>1,o=this._lines.reduce((u,h)=>u+(h.packaging==="gift"?0:parseFloat(h.price_total)||0),0),c=this._lines.reduce((u,h)=>u+V(h.quantity),0);return l`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${u=>this.setOrder("store",u.target.value)}>
              <option value=${mt} ?selected=${t.store===mt}>
                ${s?r?`${r.name} (from link)`:`New: ${s} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(u=>l`<option value=${u.id} ?selected=${t.store===u.id}>${u.name}</option>`)}
              <option value=${U} ?selected=${t.store===U}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===U?l`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${u=>this.setOrder("new_store_kind",u.target.value)}>
                    ${Ss.map(u=>l`<option value=${u} ?selected=${t.new_store_kind===u}>${b(u)}</option>`)}
                  </select>
                </label>`:d}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((u,h)=>this.renderLine(u,h,n))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${n?l`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${c} sticks</span>
            ${o?l`<strong>${W(this.hass,o,t.currency)}</strong>`:d}
          </div>`:d}
      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>N(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${n?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let s=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((r,n)=>n===t?{...r,link:{...s,...e}}:r)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let s=await _.readLink(this.hass,e),r=this._lines[t],n={store:this._order.store===mt&&!!(s.store_id||s.store_name),cigar:!!(s.cigar_id||s.cigar.brand)&&(r.cigar===""||r.cigar===U),pack:!!s.packaging&&!r.quantityTyped,price:s.price!=null&&!r.price_total,image:!1};this.setLink(t,{busy:!1,found:s,ticks:n})}catch(s){this.setLink(t,{busy:!1,error:w(s)})}}async applyLink(t){let e=this._lines[t].link,s=e?.found;if(!e||!s)return;let r=e.ticks,n=this._lines[t],o={};if(r.cigar)if(s.cigar_id)o.cigar=s.cigar_id;else{let c={...n.newCigar};for(let[u,h]of Object.entries(s.cigar)){let m=u;h!=null&&h!==""&&(c[m]==null||c[m]==="")&&(c[m]=h)}o.cigar=U,o.newCigar=c}if(r.pack&&s.packaging&&(o.packaging=s.packaging,s.packaging==="single"?o.quantity="1":s.pack_size&&(o.pack_size=String(s.pack_size),o.packs=n.packs||"1")),r.price&&s.price!=null&&(o.price_total=String(s.price)),this.setLine(t,o),r.price&&s.currency&&s.currency!==this._order.currency&&(this._lines.some((u,h)=>h!==t&&u.price_total)||this.setOrder("currency",s.currency)),r.store&&this._order.store===mt&&(s.store_id?this.setOrder("store",s.store_id):s.store_name&&(this._order={...this._order,store:U,new_store_name:s.store_name,new_store_kind:"online",new_store_website:s.facts.domain??""})),r.image&&s.image_url&&(o.cigar??n.cigar)===U){this.setLink(t,{busy:!0});try{let c=await _.linkImage(this.hass,s.image_url),u=this._lines[t];this.setLine(t,{newCigar:{...u.newCigar,photo_ids:[...u.newCigar.photo_ids??[],c.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(c){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${w(c)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let s=t.link,r=s?.found,n=l`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||s?.busy} @click=${()=>this.readLink(e)}>
        ${s?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!r)return l`${n}${s?.error?l`<div class="wide error-box">${s.error}</div>`:d}`;let o=(p,v,C=!1)=>l`<label class="tick">
      <input
        type="checkbox"
        .checked=${s.ticks[p]&&!C}
        ?disabled=${C}
        @change=${I=>this.setLink(e,{ticks:{...s.ticks,[p]:I.target.checked}})}
      />
      <span>${v}</span>
    </label>`,c=r.cigar_id?this.index.cigars.get(r.cigar_id):void 0,u=r.store_id?this.index.stores.get(r.store_id)?.name:r.store_name,h=r.cigar,m=c?l`Cigar: <strong>${S(c)}</strong> (already in Vitola)`:l`New cigar: <strong>${[h.brand,h.line].filter(Boolean).join(" ")}</strong>${h.shape?`, ${b(h.shape)}`:""}${h.length_mm&&h.ring_gauge?`, ${h.length_mm} mm \xD7 ${h.ring_gauge}`:""}`,g=!r.cigar_id&&(s.ticks.cigar||t.cigar===U);return l`<div class="wide found">
      <div class="muted small">Found on ${r.facts.domain}: “${r.name||r.facts.product_name}”. Tick what to use:</div>
      ${u?o("store",l`Store: <strong>${u}</strong>${r.store_id?"":" (new)"}`,this._order.store!==mt):d}
      ${h.brand||c?o("cigar",m):d}
      ${r.packaging?o("pack",l`${b(r.packaging)}${r.pack_size&&r.packaging!=="single"?` of ${r.pack_size}`:""}`):d}
      ${r.price!=null?o("price",l`Price: <strong>${W(this.hass,r.price,r.currency??this._order.currency)}</strong>`):d}
      ${r.image_url?o("image",l`Use the store's picture as a cigar photo${g?"":" (only for a new cigar)"}`,!g):d}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${s.busy} @click=${()=>this.applyLink(e)}>${s.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,s){let r=[...this.index.data.cigars].sort((m,g)=>S(m).localeCompare(S(g))),n=V(t.quantity),o=t.places.reduce((m,g)=>m+V(g.quantity),0),c=parseFloat(t.price_total),u=Zt.includes(t.packaging),h=t.places.some(m=>m.humidor_id===st);return l`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${s?`Cigar ${e+1}`:"Cigar"}</h3>
          ${s?l`<button class="link danger" @click=${()=>this.removeLine(e)}>Remove</button>`:d}
        </div>
        <div class="fields">
          ${this.lineInput(e,"product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(t,e)}
          <label class="field wide">
            Cigar *
            <select @change=${m=>this.setLine(e,{cigar:m.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${r.map(m=>l`<option value=${m.id} ?selected=${t.cigar===m.id}>${S(m)}</option>`)}
              <option value=${U} ?selected=${t.cigar===U}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===U?l`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${m=>this.setLine(e,{newCigar:m.target.values})}
            ></vitola-cigar-fields>`:d}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${m=>this.setLine(e,{packaging:m.target.value})}>
              ${ks.map(m=>l`<option value=${m} ?selected=${t.packaging===m}>${b(m)}</option>`)}
            </select>
          </label>
          ${u?l`${this.lineInput(e,"packs",Is[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:d}
          ${this.input(t.quantity,m=>this.setLine(e,{quantity:m,quantityTyped:m!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?l`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:d}
        </div>
        ${!isNaN(c)&&n?l`<div class="muted">${W(this.hass,c/n,this._order.currency)} per stick</div>`:d}

        <h4>Put them in</h4>
        ${t.places.map((m,g)=>this.renderPlace(e,g,m,t.places.length))}
        <div class="row">
          <span class="grow muted ${n&&o!==n?"bad":""}">
            ${n?`${o} of ${n} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${h?d:l`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}renderPlace(t,e,s,r){let n=this.index.data.humidors.filter(h=>!h.archived),o=this.index.humidors.get(s.humidor_id),c=s.humidor_id===st,u=this._lines[t].places.some((h,m)=>m!==e&&h.humidor_id===st);return l`<div class="placement">
      <label class="field">
        ${c?"Where":"Humidor"}
        <select @change=${h=>this.setPlace(t,e,{humidor_id:h.target.value,shelf:"",compartment:""})}>
          ${n.map(h=>l`<option value=${h.id} ?selected=${h.id===s.humidor_id}>${h.name}</option>`)}
          ${u?d:l`<option value=${st} ?selected=${c}>Given away</option>`}
        </select>
      </label>
      ${c?l`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${s.to}
              @input=${h=>this.setPlace(t,e,{to:h.target.value})}
            />
          </label>`:o?.shelves.length?Kt(o,s,h=>this.setPlace(t,e,h)):l`<span></span>`}
      <label class="field qty">
        Sticks
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${s.quantity}
          @input=${h=>this.setPlace(t,e,{quantity:h.target.value})}
        />
      </label>
      ${r>1?l`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:d}
    </div>`}toLine(t,e,s){let r=this._order,n=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${n}Pick a cigar or add a new one.`;if(t.cigar===U&&!t.newCigar.brand?.trim())return`${n}The new cigar needs a brand.`;let o=V(t.quantity);if(o<1)return`${n}How many sticks?`;let c=m=>m.trim()===""?null:Number(m),u=t.places.filter(m=>m.humidor_id!==st).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:V(m.quantity)})),h=t.places.find(m=>m.humidor_id===st);return{purchase:{cigar_id:t.cigar===U?"new":t.cigar,store_id:s,product_url:t.product_url.trim()||null,order_number:r.order_number,packaging:t.packaging,pack_size:Zt.includes(t.packaging)?c(t.pack_size):null,quantity:o,price_total:t.packaging==="gift"?null:c(t.price_total),currency:r.currency.trim()||null,ordered_on:r.ordered_on||null,received_on:r.received_on||null,into_humidor_on:r.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes},placements:u,...t.cigar===U?{new_cigar:t.newCigar}:{},...h?{given_away:{quantity:V(h.quantity),to:h.to.trim()}}:{}}}static{this.styles=[A,L`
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
    `]}};H("vitola-purchase-form",Ae);var Es=["single","pack","box","sampler","gift"],Ei=["pack","box","sampler"],Cs=["online","brick_and_mortar","duty_free","private"],Ci="",Xt="__new__",rt=a=>a==null?"":String(a),Pe=class extends x{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===Xt&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=r=>r.trim()===""?null:Number(r),s={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:Ei.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes};this._busy=!0;try{let r=t.store||null;if(t.store===Xt){let n=await _.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});r=n.id,this._f={...t,store:n.id}}await _.update(this.hass,"purchase",this.purchaseId,{...s,store_id:r}),N(this)}catch(r){this._error=w(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??Ci,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:rt(t.product_url),packaging:t.packaging,pack_size:rt(t.pack_size),price_total:rt(t.price_total),currency:rt(t.currency),ordered_on:rt(t.ordered_on),received_on:rt(t.received_on),into_humidor_on:rt(t.into_humidor_on),box_code:t.box_code,box_date:rt(t.box_date),gifted_by:t.gifted_by,notes:t.notes})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,s="text",r={}){return l`<label class="field ${r.class??""}">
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
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return l`<div class="card">This purchase was deleted.</div>`;let s=this.index.cigars.get(t.cigar_id),r=Ei.includes(e.packaging),n=parseFloat(e.price_total),o=[[Ci,"None"],...this.index.data.stores.map(c=>[c.id,c.name]),[Xt,"New store\u2026"]];return l`
      <div class="card">
        <h3>${S(s)}</h3>
        <p class="muted">
          ${t.quantity} sticks. To correct the count, fix it on the stick in its humidor.
          ${t.order_id?"Changes here apply to this cigar only, not the rest of its order.":d}
        </p>
      </div>

      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          ${this.select("store","Store",o)} ${this.input("order_number","Order number")}
          ${e.store===Xt?l`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",Cs.map(c=>[c,b(c)]))}`:d}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
        </div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",Es.map(c=>[c,b(c)]))}
          ${r?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):d}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):l`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?l`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:d}
        </div>
        ${e.packaging!=="gift"&&!isNaN(n)?l`<div class="muted">${W(this.hass,n/t.quantity,e.currency||null)} per stick</div>`:d}
        <label class="field">
          Notes
          <textarea .value=${e.notes} @input=${c=>this.set("notes",c.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>N(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}static{this.styles=[A,L`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};H("vitola-purchase-edit-form",Pe);var Ls=["indoor","outdoor","covered_outdoor"],Hs=["straight","v_cut","punch","none"],As=["torch","soft_flame","cedar","matches"],Ps=["even","some_correction","canoe","tunnel"],Ms=["flaky","medium","firm"],Rs=["yes","maybe","no"],Me=[1,2,3,4,5],Ns=["Tight","Firm","Right","Easy","Loose"],Os=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],zs=["Light","Light\u2013med","Medium","Med\u2013full","Full"],Bs=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],nt="new",Re=()=>({flavors:[],strength:null,body:null,notes:""}),Li=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:Re(),second:Re(),final:Re()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),Ne=class extends x{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==nt)return void(this._error="Pick what you're smoking.");if(this._source===nt&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:s,humidor_id:r,...n}=this._v,o={...n,started_at:pe(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:ui(this.index.settings,this._score)};this._busy=!0;try{let c;if(this.editing)c=await _.update(this.hass,"review",this.route.id,o);else{let u=this.holdingId;!u&&this._source!==nt&&Object.assign(o,{cigar_id:this.cigarId,purchase_id:s,humidor_id:r}),c=await _.logReview(this.hass,o,{holding_id:u,new_cigar:this._source===nt?this._newCigar:void 0,fill_conditions:!this._fetched})}$(this,{view:"review",id:c.id},!0)}catch(c){this._error=w(c)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await _.remove(this.hass,"review",this.route.id),$(this,{view:"journal"},!0)}catch(t){this._error=w(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:n,updated_at:o,created_by:c,smoked_by:u,started_at:h,...m}=t;this._v=structuredClone({...Li(),...m}),this._started=ue(h),this._score=Vt(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.keys(t.conditions)),this._fetched=!0;return}this._v=Li(),this._started=ue(null);let e=this.index.reviewsOf()[0],s=e?.place_id&&this.index.places.get(e.place_id)||this.index.data.places[0];if(s&&(this._v={...this._v,place_id:s.id,setting:s.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":nt);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await _.conditions(this.hass,{place_id:this._v.place_id,started_at:pe(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting}),e={};for(let[s,r]of Object.entries(this._v.conditions))this._edited.has(s)&&(e[s]=r);for(let[s,r]of Object.entries(t))this._edited.has(s)||(e[s]=r);this.set("conditions",e),this._fetched=!0}catch(t){this._error=w(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let s of Object.keys(vt))this._v.conditions[s]&&!e.includes(s)&&e.push(s);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let s={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete s[t];else{let r=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(r))return;s[t]={value:r,unit:s[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",s)}render(){let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,s=this.index.settings,r=Number(s.score_scale);return l`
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
              @change=${n=>{let o=n.target.value||null;if(o==="__new__")return $(this,{view:"place-form"});this._v={...this._v,place_id:o,setting:o?this.index.places.get(o).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(n=>l`<option value=${n.id} ?selected=${n.id===t.place_id}>${n.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${j(Ls,t.setting,n=>{this.set("setting",n),this.fetchConditions()})}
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
              ${vt[n]}${o?.unit&&n!=="condition"?l` (${o.unit})`:d}
              <input
                type=${n==="condition"?"text":"number"}
                inputmode=${n==="condition"?"text":"decimal"}
                step="any"
                .value=${o?.value==null?"":String(o.value)}
                @change=${c=>this.editCondition(n,c.target.value)}
              />
              ${o?.source&&o.source!=="manual"?l`<span class="source">${n==="humidor_humidity_7d"?it(n,o)+" \xB7 ":""}${o.source==="open-meteo"?"Open-Meteo":this.hass.states[o.source]?.attributes.friendly_name??o.source}</span>`:d}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${ut.map(n=>l`<button role="tab" aria-selected=${this._third===n?"true":"false"} @click=${()=>this._third=n}>
              ${b(n)}${t.thirds[n].flavors.length?l` <span class="chip">${t.thirds[n].flavors.length}</span>`:d}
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
        ${j(Rs,t.would_buy_again,n=>this.set("would_buy_again",n))}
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
            <datalist id="drinks">${Bs.map(n=>l`<option value=${n}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${j(Hs,t.cut,n=>this.set("cut",n),{label:n=>n==="v_cut"?"V-cut":b(n)})}
        <div class="field-label">Light</div>
        ${j(As,t.light,n=>this.set("light",n))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${j(Me,t.draw,n=>this.set("draw",n),{label:n=>Ns[n-1]})}
        <div class="field-label">Burn</div>
        ${j(Ps,t.burn,n=>this.set("burn",n))}
        <div class="field-label">Ash</div>
        ${j(Ms,t.ash_firmness,n=>this.set("ash_firmness",n))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        ${this.editing?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:d}
        <button @click=${()=>N(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this.holdingId?"Save and take from stock":"Save review"}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let s=this.index.cigars.get(this._v.cigar_id);return l`<div class="card">
        <h2>${S(s)}</h2>
        ${this.route.purchaseId?l`<span class="muted">Already taken out of stock.</span>`:d}
        ${this.route.cigarId?l`<span class="muted">Not from your humidors; stock is not changed.</span>`:d}
      </div>`}if(this.route.holdingId){let s=this.index.holdings.get(this.route.holdingId);return s?l`<div class="card">
        <h2>${S(this.index.cigarOf(s))}</h2>
        <span class="muted">${this.holdingText(s.id,!1)} · one stick comes out of stock when you save.</span>
      </div>`:l`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((s,r)=>S(this.index.cigarOf(s)).localeCompare(S(this.index.cigarOf(r)))),e=[...this.index.data.cigars].sort((s,r)=>S(s).localeCompare(S(r)));return l`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${s=>{this._source=s.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${t.length?l`<optgroup label="From my humidors">
                ${t.map(s=>l`<option value=${"h:"+s.id} ?selected=${this._source==="h:"+s.id}>${this.holdingText(s.id,!0)}</option>`)}
              </optgroup>`:d}
          <optgroup label="Not from my humidors">
            ${e.map(s=>l`<option value=${"c:"+s.id} ?selected=${this._source==="c:"+s.id}>${S(s)}</option>`)}
            <option value=${nt} ?selected=${this._source===nt}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?l`<span class="muted">One stick comes out of stock when you save.</span>`:d}
      ${this._source.startsWith("c:")?l`<span class="muted">Stock is not changed.</span>`:d}
      ${this._source===nt?l`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${s=>this._newCigar=s.target.values}
          ></vitola-cigar-fields>`:d}
    </div>`}holdingText(t,e){let s=this.index.holdings.get(t),n=[this.index.humidors.get(s.humidor_id)?.name,pt(s.shelf,s.compartment)].filter(Boolean).join(" \xB7 ");return e?`${S(this.index.cigarOf(s))} \u2014 ${n} (${s.quantity})`:n}conditionsNote(t){if(!t)return l`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let r=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(o=>o.source==="open-meteo")?l`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:r?this.index.settings.online_weather?t.latitude==null||t.longitude==null?l`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?l`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:d:l`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:l`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",s=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&s.push(l`Link sensors to ${t.name}${e?l`, or pick a weather entity in settings,`:d} to fill these in.`),this.index.data.recorder||s.push(l` The recorder is off, so only a smoke happening now can be filled.`),s.length?l`<p class="muted">${s}</p>`:d}renderThird(t){let e=this._v.thirds[t],s=new Map(e.flavors.map(n=>[n.tag,n.intensity])),r=n=>{let o=((s.get(n)??0)+1)%4,c=e.flavors.filter(u=>u.tag!==n);o&&c.push({tag:n,intensity:o}),this.setThird(t,{flavors:c})};return l`
      <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
      ${this.index.flavorGroups.map(([n,o])=>l`<div class="group">
          <span class="group-name">${n==="mine"?"Yours":b(n.split("_").join(" / "))}</span>
          <div class="flavors">
            ${o.map(c=>{let u=s.get(c)??0;return l`<button class="flavor level-${u}" aria-pressed=${u?"true":"false"} @click=${()=>r(c)}>
                ${c}${u?l`<span class="dots">${"\u2022".repeat(u)}</span>`:d}
              </button>`})}
          </div>
        </div>`)}
      <div class="field-label">Strength</div>
      ${j(Me,e.strength,n=>this.setThird(t,{strength:n}),{label:n=>Os[n-1]})}
      <div class="field-label">Body</div>
      ${j(Me,e.body,n=>this.setThird(t,{body:n}),{label:n=>zs[n-1]})}
      <label class="field spaced">
        Notes
        <textarea .value=${e.notes} @input=${n=>this.setThird(t,{notes:n.target.value})}></textarea>
      </label>
    `}text(t,e,s=""){return l`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${s} @input=${r=>this.set(t,r.target.value)} />
    </label>`}static{this.styles=[A,L`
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
    `]}};H("vitola-review-form",Ne);var js=["Tight","Firm","Just right","Easy","Loose"],Us=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],Ds=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],Oe=class extends x{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return l`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,r=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,n=this.index.settings,o=[Gt(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],c=[s?.name,t.setting&&s?.setting!==t.setting?b(t.setting).toLowerCase():""],u=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":b(t.cut)],["Light",b(t.light)],["From",r?r.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,g])=>g),h=[["Draw",t.draw?js[t.draw-1]:""],["Burn",b(t.burn)],["Ash",[b(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,g])=>g),m=Object.entries(t.conditions).filter(([g,p])=>vt[g]&&it(g,p));return l`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${g=>this.go(g,t.cigar_id)}>${S(e)}</a></h2>
            <div class="muted">${o.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${c.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?l`<span class="score big">${tt(n,t.score)}</span>`:d}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?l`<span class="chip">Buy again: ${t.would_buy_again}</span>`:d}
          ${t.tags.map(g=>l`<span class="chip">${g}</span>`)}
        </div>
        ${t.summary?l`<p class="summary">${t.summary}</p>`:d}
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:d}

      ${t.photo_ids.length?l`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:d}

      ${ut.some(g=>this.hasThird(t,g))?l`<div class="card">
            ${ut.filter(g=>this.hasThird(t,g)).map(g=>{let p=t.thirds[g],v=[p.strength?`strength ${Us[p.strength-1].toLowerCase()}`:"",p.body?`body ${Ds[p.body-1].toLowerCase()}`:""];return l`<div class="third">
                <h3>${b(g)} third</h3>
                <div class="flavors">
                  ${[...p.flavors].sort((C,I)=>I.intensity-C.intensity).map(C=>l`<span class="flavor level-${C.intensity}">${C.tag}</span>`)}
                </div>
                ${v.some(Boolean)?l`<div class="muted">${v.filter(Boolean).join(" \xB7 ")}</div>`:d}
                ${p.notes?l`<p class="notes">${p.notes}</p>`:d}
              </div>`})}
          </div>`:d}

      ${u.length||h.length?l`<div class="card">
            ${u.length?l`<dl>${u.map(([g,p])=>l`<dt>${g}</dt><dd>${p}</dd>`)}</dl>`:d}
            ${h.length?l`<h3>Construction</h3>
                  <dl>${h.map(([g,p])=>l`<dt>${g}</dt><dd>${p}</dd>`)}</dl>`:d}
          </div>`:d}

      ${m.length?l`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${m.map(([g,p])=>l`<dt>${vt[g]}</dt>
                  <dd>${it(g,p)}${p.source==="manual"?l` <span class="muted">(typed)</span>`:d}</dd>`)}
            </dl>
          </div>`:d}

      <div class="actions">
        <button @click=${()=>$(this,{view:"share",reviewId:t.id})}>Share as image</button>
        <button class="primary" @click=${()=>$(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,e){let s=t.thirds[e];return!!(s.flavors.length||s.strength||s.body||s.notes)}go(t,e){t.preventDefault(),$(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await _.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=w(e)}}static{this.styles=[A,L`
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
    `]}};H("vitola-review-view",Oe);var qs=["100","10","5"],Fs={100:"100 points",10:"10 points",5:"5 stars"},ze=class extends x{constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),s=this.index.settings.custom_flavors,r=Object.values(this.index.data.flavor_wheel).flat();if(!e||s.includes(e)||r.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...s,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await _.settings(this.hass,t)}catch(e){this._error=w(e)}}async download(t){this._error="";try{await _.download(this.hass,t)}catch(e){this._error=w(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await _.importUndo(this.hass,t)}catch(e){this._error=w(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,s)=>s.created_at.localeCompare(e.created_at));return l`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>$(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let s=e.counts;return l`<div class="line static">
          <span class="grow">
            ${Gt(this.hass,e.created_at)}
            <span class="muted">· ${s.cigars} cigars, ${s.sticks} sticks, ${s.reviews} reviews</span>
          </span>
          ${e.undone_at?l`<span class="muted">Undone</span>`:l`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:d}

      <div class="card">
        <h3>Score</h3>
        ${j(qs,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>Fs[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${$t(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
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
          <button class="link" @click=${()=>$(this,{view:"place-form"})}>Add place</button>
        </div>
        ${this.index.data.places.map(e=>{let s=[e.temperature_entity,e.humidity_entity,e.pm25_entity].filter(Boolean).length;return l`<div class="line" @click=${()=>$(this,{view:"place-form",id:e.id})}>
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
          <button @click=${()=>$(this,{view:"print"})}>Print list</button>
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
    `}static{this.styles=[A,L`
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
    `]}};H("vitola-settings-view",ze);var Ws={square:{w:1080,h:1080},story:{w:1080,h:1920}},Vs={light:{bg:"#f6f0e6",ink:"#2a1d14",soft:"#6d5848",accent:"#8a5226",accentInk:"#fff8ee",chip:"#e8dccb"},dark:{bg:"#17110e",ink:"#f4ead9",soft:"#c2ad95",accent:"#d39a5c",accentInk:"#1b130e",chip:"#2e231c"}},Gs='system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',yt='Georgia, "Times New Roman", "Noto Serif", serif',Y=(a,i=400,t=Gs)=>`${i} ${a}px ${t}`;function Hi(a,i,t){let e=[];for(let s of i.split(/\n+/)){let r=s.split(/\s+/).filter(Boolean),n="";for(let o of r){let c=n?`${n} ${o}`:o;n&&a(c)>t?(e.push(n),n=o):n=c}n&&e.push(n)}return e}function Ks(a,i,t,e){if(i.length<=t)return i;let s=i.slice(0,t),r=s[t-1].split(" ");for(;r.length>1&&a(`${r.join(" ")}\u2026`)>e;)r.pop();return s[t-1]=`${r.join(" ").replace(/[\s,;:.–—-]+$/,"")}\u2026`,s}function Ht(a,i,t,e,s){let r=o=>a.measureText(o).width;for(let o=s.max;o>=s.min;o-=2){a.font=Y(o,s.weight,s.family);let c=Hi(r,i,t);if(c.length<=e&&c.every(u=>r(u)<=t))return{size:o,lines:c}}a.font=Y(s.min,s.weight,s.family);let n=Ks(r,Hi(r,i,t),e,t);return n=n.map(o=>{if(r(o)<=t)return o;let c=o;for(;c.length>1&&r(`${c}\u2026`)>t;)c=c.slice(0,-1);return`${c}\u2026`}),{size:s.min,lines:n}}function Ys(a,i,t,e,s,r){let n=Math.max(s/i.width,r/i.height),o=s/n,c=r/n;a.drawImage(i,(i.width-o)/2,(i.height-c)/2,o,c,t,e,s,r)}function Ai(a,i,t,e,s,r){a.beginPath(),a.moveTo(i+r,t),a.arcTo(i+e,t,i+e,t+s,r),a.arcTo(i+e,t+s,i,t+s,r),a.arcTo(i,t+s,i,t,r),a.arcTo(i,t,i+e,t,r),a.closePath()}function Pi(a,i,t,e){let{w:s,h:r}=Ws[t];a.width=s,a.height=r;let n=a.getContext("2d"),o=Vs[e],c=t==="story",u=c?84:64,h=s-u*2,m=!c&&!!i.photo;n.fillStyle=o.bg,n.fillRect(0,0,s,r),n.textBaseline="alphabetic";let g=u;if(i.photo){let y=c?820:360;Ys(n,i.photo,0,0,s,y);let P=n.createLinearGradient(0,y-160,0,y);P.addColorStop(0,Js(o.bg,0)),P.addColorStop(1,o.bg),n.fillStyle=P,n.fillRect(0,y-160,s,160),g=y+(c?20:4)}else c&&(g=220);let p=c?120:84,v=r-p,C=i.score?c?210:176:0,I=h-(C?C+28:0),k=Ht(n,i.name,I,c?4:m?2:3,{max:c?88:i.photo?64:76,min:c?48:38,weight:600,family:yt}),D=g;n.fillStyle=o.ink,n.font=Y(k.size,600,yt);let f=Math.round(k.size*1.14);for(let y of k.lines)g+=f,n.fillText(y,u,g-Math.round(k.size*.22));g+=6;let T=0;if(C){let y=s-u-C,P=D+4,B=c?190:160;n.fillStyle=o.accent,Ai(n,y,P,C,B,28),n.fill(),n.fillStyle=o.accentInk,n.textAlign="center";let E=Ht(n,i.score,C-24,1,{max:c?104:88,min:40,weight:700});n.font=Y(E.size,700),n.fillText(i.score,y+C/2,P+B*.6),n.font=Y(c?30:26,500),n.fillText(i.scale,y+C/2,P+B*.6+(c?50:42)),n.textAlign="left",i.scoreNote&&(n.fillStyle=o.soft,n.textAlign="center",n.font=Y(c?26:22,400),n.fillText(i.scoreNote,y+C/2,P+B+(c?38:32)),n.textAlign="left"),T=P+B+(i.scoreNote?c?50:42:0)}let O=c?34:28,z=(y,P,B,E=400,R=1)=>{if(!y)return;let Z=g+P<T?I:h,et=Ht(n,y,Z,R,{max:P,min:Math.round(P*.8),weight:E});n.fillStyle=B,n.font=Y(et.size,E);for(let ji of et.lines)g+=Math.round(et.size*1.3),n.fillText(ji,u,g)};z(i.specs,O,o.soft,400,2);for(let y of i.meta)z(y,O,o.soft,400,1);if(g=Math.max(g,T),g+=c?28:18,i.flavors.length){let y=c?32:26,P=Math.round(y*1.7),B=12;n.font=Y(y,500);let E=u,R=0;for(let Z of i.flavors){let et=Math.min(n.measureText(Z).width+y*1.2,h);if(E>u&&E+et>u+h&&(R++,E=u,R>=(m?1:2)))break;n.fillStyle=o.chip,Ai(n,E,g+R*(P+B),et,P,P/2),n.fill(),n.fillStyle=o.ink,n.fillText(Z,E+y*.6,g+R*(P+B)+P*.68,et-y*1.2),E+=et+B}g+=(Math.min(R,m?0:1)+1)*(P+B)+(c?20:10)}let F=c?32:26,M=i.pairing?Math.round(F*1.4)+12:0;if(i.summary){let y=c?42:32,P=1.38,B=v-M-g-10;n.font=Y(y,400,yt);let E=Math.max(0,Math.floor(B/(y*P)));if(E>0){let R=Ht(n,i.summary,h,E,{max:y,min:y,family:yt});n.fillStyle=o.ink,n.font=Y(R.size,400,yt);for(let Z of R.lines)g+=Math.round(R.size*P),n.fillText(Z,u,g)}}if(i.pairing){g=v-12;let y=Ht(n,`With ${i.pairing}`,h,1,{max:F,min:Math.round(F*.8),weight:500});n.fillStyle=o.soft,n.font=Y(y.size,500),n.fillText(y.lines[0],u,g)}n.fillStyle=o.accent,n.fillRect(u,r-p+(c?34:24),56,4),n.font=Y(c?34:28,600,yt),n.fillStyle=o.soft,n.textAlign="right",n.fillText("Vitola",s-u,r-(c?52:34)),n.textAlign="left"}function Js(a,i){let t=parseInt(a.slice(1),16);return`rgba(${t>>16&255},${t>>8&255},${t&255},${i})`}var Mi=a=>new Promise((i,t)=>a.toBlob(e=>e?i(e):t(new Error("Could not make the image")),"image/jpeg",.92));function Ri(a,i){return`vitola-${[a.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,61).replace(/-[^-]*$|-$/,(e,s,r)=>r.length>60?"":e),i].filter(Boolean).join("-")}.jpg`}var Ni=["square","story"],Oi=["light","dark"],Zs={square:"Square",story:"Tall (story)"},zi="vitola.share",Xs={partlycloudy:"Partly cloudy","clear-night":"Clear night","lightning-rainy":"Thunderstorm","snowy-rainy":"Sleet",windy:"Windy","windy-variant":"Windy, cloudy"},Be=new Map;function Qs(a,i){let t=Be.get(i);return t||(t=_t(a,i,"full").then(async e=>{let s=await fetch(e,{credentials:"same-origin"});if(!s.ok)throw new Error(s.statusText);let r=await s.blob();if("createImageBitmap"in window)return createImageBitmap(r);let n=new Image;return n.src=URL.createObjectURL(r),await n.decode(),n}),t.catch(()=>Be.delete(i)),Be.set(i,t)),t}function Bi(a,i=6){let t=new Map;for(let e of a)for(let s of ut)for(let r of e.thirds[s]?.flavors??[])t.set(r.tag,(t.get(r.tag)??0)+r.intensity);return[...t.entries()].sort((e,s)=>s[1]-e[1]||e[0].localeCompare(s[0])).slice(0,i).map(([e])=>e)}var je=class extends x{constructor(){super(...arguments);this._shape="square";this._style="light";this._place=!1;this._conditions=!1;this._smoker=!1;this._url="";this._busy=!1;this._note="";this._error="";this._token=0;this._canvas=document.createElement("canvas");this._drawn="";this._for=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},cigarId:{attribute:!1},_shape:{state:!0},_style:{state:!0},_photo:{state:!0},_place:{state:!0},_conditions:{state:!0},_smoker:{state:!0},_url:{state:!0},_file:{state:!0},_busy:{state:!0},_note:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(localStorage.getItem(zi)??"{}");Ni.includes(t.shape)&&(this._shape=t.shape),Oi.includes(t.style)&&(this._style=t.style)}catch{}}disconnectedCallback(){super.disconnectedCallback(),this._url&&URL.revokeObjectURL(this._url),this._url="",this._drawn=""}get review(){return this.reviewId?this.index.reviews.get(this.reviewId):void 0}get cigar(){let t=this.review?.cigar_id??this.cigarId;return t?this.index.cigars.get(t):void 0}photoChoices(){let t=this.cigar,e=[...this.review?.photo_ids??[],...t?.photo_ids??[],t?.band_photo_id];return[...new Set(e.filter(s=>!!s&&this.index.photos.has(s)))]}smokerName(t){let e=t.smoked_by??t.created_by;if(!e)return null;let s=Object.values(this.hass.states).find(r=>r.entity_id.startsWith("person.")&&r.attributes.user_id===e);return s?.attributes.friendly_name?String(s.attributes.friendly_name):this.hass.user?.id===e?this.hass.user.name:null}conditionsText(t){let e=t.conditions??{};return[e.condition&&(Xs[String(e.condition.value)]??it("condition",e.condition)),e.temperature&&it("temperature",e.temperature)].filter(Boolean).join(", ")}scale(){let t=Number(this.index.settings.score_scale);return{scale:t===5?"\u2605 / 5":`/ ${t}`,score:e=>e==null?"":String(K(e*t/100,t===100?0:1))}}content(t){let e=this.cigar,{scale:s,score:r}=this.scale(),n=e?[ft(this.hass,e),[b(e.shape),e.box_pressed?"box-pressed":""].filter(Boolean).join(", ")].filter(Boolean).join(" \xB7 "):"",o=this.review;if(o){let m=this._place&&o.place_id?this.index.places.get(o.place_id)?.name??"":"",g=this._smoker?this.smokerName(o):null;return{name:S(e),specs:n,score:r(o.score),scale:s,scoreNote:"",meta:[[G(this.hass,o.started_at.slice(0,10)),m].filter(Boolean).join(" \xB7 "),[this._conditions?this.conditionsText(o):"",g?`Smoked by ${g}`:""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Bi([o]),summary:o.summary.trim(),pairing:o.pairing_drink.trim(),photo:t}}if(!e)return null;let c=this.index.reviewsOf(e.id),u=this.index.averageScore(c),h=c.filter(m=>m.score!=null).length;return{name:S(e),specs:n,score:r(u),scale:s,scoreNote:h?`average of ${h}`:"",meta:[[e.wrapper,e.country_of_origin,e.strength?`${b(e.strength)} strength`:""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Bi(c),summary:"",pairing:"",photo:t}}willUpdate(){let t=`${this.reviewId??""}|${this.cigarId??""}`;t!==this._for&&(this._for=t,this._place=this._conditions=this._smoker=!1,this._photo=void 0,this._note=""),this._photo===void 0&&this.index&&(this._photo=this.photoChoices()[0]??"")}updated(){let t=JSON.stringify([this.reviewId,this.cigarId,this._shape,this._style,this._photo,this._place,this._conditions,this._smoker,this.review?.updated_at,this.cigar?.updated_at,this.index.settings.score_scale]);t!==this._drawn&&(this._drawn=t,this.redraw())}async redraw(){let t=++this._token;this._busy=!0,this._note="";let e=null;if(this._photo)try{e=await Qs(this.hass,this._photo)}catch{this._note="The photo couldn't be loaded, so the card is laid out without it."}if(t!==this._token)return;let s=this.content(e);if(s)try{Pi(this._canvas,s,this._shape,this._style);let r=await Mi(this._canvas);if(t!==this._token)return;let n=this.review?.started_at.slice(0,10)??"";this._url&&URL.revokeObjectURL(this._url),this._file=new File([r],Ri(s.name,n),{type:r.type}),this._url=URL.createObjectURL(r),this._error=""}catch(r){this._error=w(r)}finally{t===this._token&&(this._busy=!1)}}remember(t){t.shape&&(this._shape=t.shape),t.style&&(this._style=t.style),localStorage.setItem(zi,JSON.stringify({shape:this._shape,style:this._style}))}get canShare(){try{return!!this._file&&typeof navigator.share=="function"&&!!navigator.canShare?.({files:[this._file]})}catch{return!1}}async share(){if(this._file)try{await navigator.share({files:[this._file]})}catch(t){t?.name!=="AbortError"&&(this._error=`Sharing didn't work here (${w(t)}). Save the image instead.`)}}render(){let t=this.review;if(!this.cigar)return l`<div class="card">This ${this.reviewId?"review":"cigar"} was deleted.</div>`;let e=this.photoChoices(),s=t?.place_id?this.index.places.get(t.place_id):void 0,r=t?this.conditionsText(t):"",n=t?this.smokerName(t):null,o=(c,u,h,m)=>l`<label class="check"><input type="checkbox" .checked=${c} @change=${g=>u(g.target.checked)} />
        <span>${h} <span class="muted">${m}</span></span></label>`;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:d}
      <div class="preview ${this._shape}">
        ${this._url?l`<img src=${this._url} alt="The image that will be shared" />`:l`<div class="blank muted">Making the image…</div>`}
      </div>
      ${this._note?l`<p class="muted center">${this._note}</p>`:d}

      <div class="card">
        <div class="actions first">
          ${this.canShare?l`<button class="primary" ?disabled=${this._busy} @click=${this.share}>Share…</button>`:d}
          ${this._url&&this._file?l`<a class="button ${this.canShare?"":"primary"}" href=${this._url} download=${this._file.name}>Save image</a>`:d}
        </div>
        <p class="muted">
          Made on this device; Vitola sends it nowhere. ${/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?"You can also press and hold the picture above to save it to Photos.":""}
        </p>
      </div>

      <div class="card">
        <h3>Shape</h3>
        ${j(Ni,this._shape,c=>c&&this.remember({shape:c}),{clearable:!1,label:c=>Zs[c]})}
        <h3>Style</h3>
        ${j(Oi,this._style,c=>c&&this.remember({style:c}),{clearable:!1})}
        ${e.length?l`<h3>Photo</h3>
              <div class="photos">
                ${e.map(c=>l`<button class="pick" aria-pressed=${this._photo===c?"true":"false"} aria-label="Use this photo" @click=${()=>this._photo=c}>
                    <vitola-photo .hass=${this.hass} .photoId=${c}></vitola-photo>
                  </button>`)}
                <button class="pick none" aria-pressed=${this._photo===""?"true":"false"} @click=${()=>this._photo=""}>No photo</button>
              </div>`:d}
      </div>

      ${t?l`<div class="card">
            <h3>Also show</h3>
            <p class="muted">Off unless you tick them: this picture leaves your home.</p>
            ${s?o(this._place,c=>this._place=c,"Where",`(${s.name})`):d}
            ${r?o(this._conditions,c=>this._conditions=c,"Weather",`(${r})`):d}
            ${n?o(this._smoker,c=>this._smoker=c,"Who smoked it",`(${n})`):d}
            ${!s&&!r&&!n?l`<p class="muted">Nothing else to add for this smoke.</p>`:d}
            <p class="muted">
              Never on the card: coordinates, humidor names, prices, stores, and notes other than the summary.
            </p>
          </div>`:d}
    `}static{this.styles=[A,L`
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
    `]}};H("vitola-share-view",je);var Ue=class extends x{constructor(){super(...arguments);this.narrow=!1;this._error=""}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=_.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=w(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new Dt(await _.data(this.hass)),this._error=""}catch(t){this._error=w(t)}}get current(){return pi(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return S(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"journal":return"Vitola";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?S(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke";case"print":return"Print list";case"share":return"Share as image"}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal";return l`
      <header>
        ${e?l`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:l`<button class="icon" aria-label="Back" @click=${()=>N(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?l`<button class="icon" aria-label="Settings" @click=${()=>$(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:d}
      </header>
      ${e?l`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>$(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>$(this,{view:"journal"},!0)}>Journal</button>
          </nav>`:d}
      <main>
        ${this._error?l`<div class="error-box">${this._error}</div>`:d}
        ${this._index?this.renderView(t,this._index):this._error?d:l`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderFab(t){let e=this._index;if(!e)return d;let s=l`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?l`<button class="fab primary" @click=${()=>$(this,{view:"purchase"})}>${s} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?l`<button class="fab primary" @click=${()=>$(this,{view:"review-form"})}>${s} Log a smoke</button>`:d}renderView(t,e){switch(t.view){case"humidors":return l`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return l`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return l`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
        ></vitola-purchase-form>`;case"purchase-edit":return l`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return l`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return l`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"journal":return l`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"import":return l`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return l`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return l`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"print":return l`<vitola-print-view .hass=${this.hass} .index=${e}></vitola-print-view>`;case"share":return l`<vitola-share-view .hass=${this.hass} .index=${e} .reviewId=${t.reviewId} .cigarId=${t.cigarId}></vitola-share-view>`;case"review":return l`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"review-form":return ci(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[A,L`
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
    `]}};H("vitola-panel",Ue);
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
