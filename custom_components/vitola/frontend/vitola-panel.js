function S(o,i){customElements.get(o)||customElements.define(o,i)}var vt=globalThis,ft=vt.ShadowRoot&&(vt.ShadyCSS===void 0||vt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ot=Symbol(),xe=new WeakMap,nt=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==Ot)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(ft&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=xe.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&xe.set(t,i))}return i}toString(){return this.cssText}},we=o=>new nt(typeof o=="string"?o:o+"",void 0,Ot),x=(o,...i)=>{let t=o.length===1?o[0]:i.reduce((e,s,r)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+o[r+1],o[0]);return new nt(t,o,Ot)},ke=(o,i)=>{if(ft)o.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),s=vt.litNonce;s!==void 0&&e.setAttribute("nonce",s),e.textContent=t.cssText,o.appendChild(e)}},Bt=ft?o=>o:o=>o instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return we(t)})(o):o;var{is:bs,defineProperty:$s,getOwnPropertyDescriptor:ys,getOwnPropertyNames:xs,getOwnPropertySymbols:ws,getPrototypeOf:ks}=Object,_t=globalThis,Se=_t.trustedTypes,Ss=Se?Se.emptyScript:"",Is=_t.reactiveElementPolyfillSupport,at=(o,i)=>o,zt={toAttribute(o,i){switch(i){case Boolean:o=o?Ss:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,i){let t=o;switch(i){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Ee=(o,i)=>!bs(o,i),Ie={attribute:!0,type:String,converter:zt,reflect:!1,useDefault:!1,hasChanged:Ee};Symbol.metadata??=Symbol("metadata"),_t.litPropertyMetadata??=new WeakMap;var z=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=Ie){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),s=this.getPropertyDescriptor(i,e,t);s!==void 0&&$s(this.prototype,i,s)}}static getPropertyDescriptor(i,t,e){let{get:s,set:r}=ys(this.prototype,i)??{get(){return this[t]},set(n){this[t]=n}};return{get:s,set(n){let l=s?.call(this);r?.call(this,n),this.requestUpdate(i,l,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Ie}static _$Ei(){if(this.hasOwnProperty(at("elementProperties")))return;let i=ks(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(at("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(at("properties"))){let t=this.properties,e=[...xs(t),...ws(t)];for(let s of e)this.createProperty(s,t[s])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,s]of t)this.elementProperties.set(e,s)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let s=this._$Eu(t,e);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let s of e)t.unshift(Bt(s))}else i!==void 0&&t.push(Bt(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ke(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,e);if(s!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:zt).toAttribute(t,e.type);this._$Em=i,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(i,t){let e=this.constructor,s=e._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let r=e.getPropertyOptions(s),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:zt;this._$Em=s;let l=n.fromAttribute(t,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(i,t,e,s=!1,r){if(i!==void 0){let n=this.constructor;if(s===!1&&(r=this[i]),e??=n.getPropertyOptions(i),!((e.hasChanged??Ee)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(i)&&!this.hasAttribute(n._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:s,wrapped:r},n){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,n??t??this[i]),r!==!0||n!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[s,r]of e){let{wrapped:n}=r,l=this[s];n!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};z.elementStyles=[],z.shadowRootOptions={mode:"open"},z[at("elementProperties")]=new Map,z[at("finalized")]=new Map,Is?.({ReactiveElement:z}),(_t.reactiveElementVersions??=[]).push("2.1.2");var jt=globalThis,Te=o=>o,bt=jt.trustedTypes,Ce=bt?bt.createPolicy("lit-html",{createHTML:o=>o}):void 0,qt="$lit$",D=`lit$${Math.random().toFixed(9).slice(2)}$`,Ft="?"+D,Es=`<${Ft}>`,G=document,lt=()=>G.createComment(""),ct=o=>o===null||typeof o!="object"&&typeof o!="function",Ut=Array.isArray,Re=o=>Ut(o)||typeof o?.[Symbol.iterator]=="function",Dt=`[ 	
\f\r]`,ot=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Le=/-->/g,Ae=/>/g,W=RegExp(`>|${Dt}(?:([^\\s"'>=/]+)(${Dt}*=${Dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),He=/'/g,Me=/"/g,Ne=/^(?:script|style|textarea|title)$/i,Wt=o=>(i,...t)=>({_$litType$:o,strings:i,values:t}),a=Wt(1),M=Wt(2),ki=Wt(3),K=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Pe=new WeakMap,V=G.createTreeWalker(G,129);function Oe(o,i){if(!Ut(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ce!==void 0?Ce.createHTML(i):i}var Be=(o,i)=>{let t=o.length-1,e=[],s,r=i===2?"<svg>":i===3?"<math>":"",n=ot;for(let l=0;l<t;l++){let c=o[l],h,u,m=-1,v=0;for(;v<c.length&&(n.lastIndex=v,u=n.exec(c),u!==null);)v=n.lastIndex,n===ot?u[1]==="!--"?n=Le:u[1]!==void 0?n=Ae:u[2]!==void 0?(Ne.test(u[2])&&(s=RegExp("</"+u[2],"g")),n=W):u[3]!==void 0&&(n=W):n===W?u[0]===">"?(n=s??ot,m=-1):u[1]===void 0?m=-2:(m=n.lastIndex-u[2].length,h=u[1],n=u[3]===void 0?W:u[3]==='"'?Me:He):n===Me||n===He?n=W:n===Le||n===Ae?n=ot:(n=W,s=void 0);let p=n===W&&o[l+1].startsWith("/>")?" ":"";r+=n===ot?c+Es:m>=0?(e.push(h),c.slice(0,m)+qt+c.slice(m)+D+p):c+D+(m===-2?l:p)}return[Oe(o,r+(o[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},dt=class o{constructor({strings:i,_$litType$:t},e){let s;this.parts=[];let r=0,n=0,l=i.length-1,c=this.parts,[h,u]=Be(i,t);if(this.el=o.createElement(h,e),V.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(s=V.nextNode())!==null&&c.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let m of s.getAttributeNames())if(m.endsWith(qt)){let v=u[n++],p=s.getAttribute(m).split(D),f=/([.?@])?(.*)/.exec(v);c.push({type:1,index:r,name:f[2],strings:p,ctor:f[1]==="."?yt:f[1]==="?"?xt:f[1]==="@"?wt:Z}),s.removeAttribute(m)}else m.startsWith(D)&&(c.push({type:6,index:r}),s.removeAttribute(m));if(Ne.test(s.tagName)){let m=s.textContent.split(D),v=m.length-1;if(v>0){s.textContent=bt?bt.emptyScript:"";for(let p=0;p<v;p++)s.append(m[p],lt()),V.nextNode(),c.push({type:2,index:++r});s.append(m[v],lt())}}}else if(s.nodeType===8)if(s.data===Ft)c.push({type:2,index:r});else{let m=-1;for(;(m=s.data.indexOf(D,m+1))!==-1;)c.push({type:7,index:r}),m+=D.length-1}r++}}static createElement(i,t){let e=G.createElement("template");return e.innerHTML=i,e}};function Y(o,i,t=o,e){if(i===K)return i;let s=e!==void 0?t._$Co?.[e]:t._$Cl,r=ct(i)?void 0:i._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(o),s._$AT(o,t,e)),e!==void 0?(t._$Co??=[])[e]=s:t._$Cl=s),s!==void 0&&(i=Y(o,s._$AS(o,i.values),s,e)),i}var $t=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,s=(i?.creationScope??G).importNode(t,!0);V.currentNode=s;let r=V.nextNode(),n=0,l=0,c=e[0];for(;c!==void 0;){if(n===c.index){let h;c.type===2?h=new et(r,r.nextSibling,this,i):c.type===1?h=new c.ctor(r,c.name,c.strings,this,i):c.type===6&&(h=new kt(r,this,i)),this._$AV.push(h),c=e[++l]}n!==c?.index&&(r=V.nextNode(),n++)}return V.currentNode=G,s}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},et=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=Y(this,i,t),ct(i)?i===d||i==null||i===""?(this._$AH!==d&&this._$AR(),this._$AH=d):i!==this._$AH&&i!==K&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Re(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==d&&ct(this._$AH)?this._$AA.nextSibling.data=i:this.T(G.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,s=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=dt.createElement(Oe(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new $t(s,this),n=r.u(this.options);r.p(t),this.T(n),this._$AH=r}}_$AC(i){let t=Pe.get(i.strings);return t===void 0&&Pe.set(i.strings,t=new dt(i)),t}k(i){Ut(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,s=0;for(let r of i)s===t.length?t.push(e=new o(this.O(lt()),this.O(lt()),this,this.options)):e=t[s],e._$AI(r),s++;s<t.length&&(this._$AR(e&&e._$AB.nextSibling,s),t.length=s)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=Te(i).nextSibling;Te(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},Z=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,s,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=i,this.name=t,this._$AM=s,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=d}_$AI(i,t=this,e,s){let r=this.strings,n=!1;if(r===void 0)i=Y(this,i,t,0),n=!ct(i)||i!==this._$AH&&i!==K,n&&(this._$AH=i);else{let l=i,c,h;for(i=r[0],c=0;c<r.length-1;c++)h=Y(this,l[e+c],t,c),h===K&&(h=this._$AH[c]),n||=!ct(h)||h!==this._$AH[c],h===d?i=d:i!==d&&(i+=(h??"")+r[c+1]),this._$AH[c]=h}n&&!s&&this.j(i)}j(i){i===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},yt=class extends Z{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===d?void 0:i}},xt=class extends Z{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==d)}},wt=class extends Z{constructor(i,t,e,s,r){super(i,t,e,s,r),this.type=5}_$AI(i,t=this){if((i=Y(this,i,t,0)??d)===K)return;let e=this._$AH,s=i===d&&e!==d||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,r=i!==d&&(e===d||s);s&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},kt=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){Y(this,i)}},ze={M:qt,P:D,A:Ft,C:1,L:Be,R:$t,D:Re,V:Y,I:et,H:Z,N:xt,U:wt,B:yt,F:kt},Ts=jt.litHtmlPolyfillSupport;Ts?.(dt,et),(jt.litHtmlVersions??=[]).push("3.3.3");var De=(o,i,t)=>{let e=t?.renderBefore??i,s=e._$litPart$;if(s===void 0){let r=t?.renderBefore??null;e._$litPart$=s=new et(i.insertBefore(lt(),r),r,void 0,t??{})}return s._$AI(o),s};var Vt=globalThis,$=class extends z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=De(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}};$._$litElement$=!0,$.finalized=!0,Vt.litElementHydrateSupport?.({LitElement:$});var Cs=Vt.litElementPolyfillSupport;Cs?.({LitElement:$});(Vt.litElementVersions??=[]).push("4.2.2");var je=o=>(...i)=>({_$litDirective$:o,values:i}),St=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,e){this._$Ct=i,this._$AM=t,this._$Ci=e}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};var{I:zi}=ze;var Ls={},qe=(o,i=Ls)=>o._$AH=i;var Fe=je(class extends St{constructor(){super(...arguments),this.key=d}render(o,i){return this.key=o,i}update(o,[i,t]){return i!==this.key&&(qe(o),this.key=i),t}});function Et(o){return o?.band_photo_id??o?.photo_ids?.[0]}var ht=["first","second","final"],Gt=8*1024*1024,g={data:o=>o.callWS({type:"vitola/data"}),subscribe:(o,i)=>o.connection.subscribeMessage(i,{type:"vitola/subscribe"}),create:(o,i,t)=>o.callWS({type:"vitola/create",record_type:i,values:t}),update:(o,i,t,e)=>o.callWS({type:"vitola/update",record_type:i,record_id:t,values:e}),remove:(o,i,t)=>o.callWS({type:"vitola/delete",record_type:i,record_id:t}),addPurchase:(o,i,t,e)=>o.callWS({type:"vitola/add_purchase",purchase:i,placements:t,...e?{new_cigar:e}:{}}),addOrder:(o,i)=>o.callWS({type:"vitola/add_order",lines:i}),move:(o,i,t,e,s,r)=>o.callWS({type:"vitola/move",holding_id:i,humidor_id:t,shelf:e,compartment:s,quantity:r}),takeOut:(o,i,t,e,s)=>o.callWS({type:"vitola/remove",holding_id:i,quantity:t,reason:e,...s?{to:s}:{}}),adjust:(o,i,t)=>o.callWS({type:"vitola/adjust",holding_id:i,quantity:t}),logReview:(o,i,t={})=>o.callWS({type:"vitola/log_review",review:i,...t}),conditions:(o,i)=>o.callWS({type:"vitola/conditions",...i}),settings:(o,i)=>o.callWS({type:"vitola/settings",values:i}),stats:(o,i)=>o.callWS({type:"vitola/stats",period:i}),readLink:(o,i)=>o.callWS({type:"vitola/read_link",url:i}),linkImage:(o,i)=>o.callWS({type:"vitola/link_image",url:i}),importStart:o=>o.callWS({type:"vitola/import/start"}),importPreview:(o,i)=>o.callWS({type:"vitola/import/preview",session:i}),importCommit:(o,i,t)=>o.callWS({type:"vitola/import/commit",session:i,...t}),importCancel:(o,i)=>o.callWS({type:"vitola/import/cancel",session:i}),importUndo:(o,i)=>o.callWS({type:"vitola/import/undo",import_id:i}),async importFile(o,i,t,e){for(let s=0;s<t.size||s===0;s+=Gt){let r=t.slice(s,s+Gt),n=`/api/vitola/import/${i}?name=${encodeURIComponent(t.name)}&offset=${s}`,l=await o.fetchWithAuth(n,{method:"POST",body:r});if(!l.ok){let c=await l.json().catch(()=>({}));throw new Error(c.message||l.statusText)}if(e(Math.min(s+Gt,t.size)),t.size===0)break}},async download(o,i){let{path:t}=await o.callWS({type:"auth/sign_path",path:`/api/vitola/export/${i}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(o,i,t,e="photo.jpg"){let s=new FormData;s.append("file",i,e),s.append("kind",t);let r=await o.fetchWithAuth("/api/vitola/photos",{method:"POST",body:s});if(!r.ok){let n=await r.json().catch(()=>({}));throw new Error(n.message||(r.status===413?"The photo is too large":r.statusText))}return r.json()}},It=class{constructor(i){this.data=i;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;i.humidors.forEach(t=>this.humidors.set(t.id,t)),i.stores.forEach(t=>this.stores.set(t.id,t)),i.cigars.forEach(t=>this.cigars.set(t.id,t)),i.purchases.forEach(t=>this.purchases.set(t.id,t)),i.places.forEach(t=>this.places.set(t.id,t)),i.reviews.forEach(t=>this.reviews.set(t.id,t)),i.photos.forEach(t=>this.photos.set(t.id,t)),i.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(i){return this.data.reviews.filter(t=>!i||t.cigar_id===i).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(i){let t=i.filter(e=>e.score!=null);return t.length?t.reduce((e,s)=>e+(s.score??0),0)/t.length:null}get flavorGroups(){let i=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...i,["mine",t]]:i}cigarOf(i){let t=this.purchases.get(i.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(i){return this.data.holdings.filter(t=>t.humidor_id===i)}holdingsOf(i){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===i)}stock(i){return this.holdingsOf(i).reduce((t,e)=>t+e.quantity,0)}};var w=o=>o?[o.brand,o.line,o.vitola_name].filter(Boolean).join(" "):"Unknown cigar",Kt=o=>o.config.unit_system.length==="mi";function Ct(o,i){return i==null?"":Kt(o)?`${P(i/25.4,2)}\u2033`:`${P(i,0)} mm`}function Ue(o,i){return[Ct(o,i.length_mm),i.ring_gauge?`${i.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var P=(o,i)=>{let t=10**i;return Math.round(o*t)/t},b=o=>o?o.replace(/_/g," ").replace(/^\w/,i=>i.toUpperCase()):"";function As(o){return o.into_humidor_on||o.received_on||o.created_at.slice(0,10)}function We(o){let i=new Date(As(o)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-i.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function B(o,i,t){if(i==null)return"";try{return new Intl.NumberFormat(o.locale?.language||o.language,{style:"currency",currency:t||o.config.currency||"USD"}).format(i)}catch{return`${i} ${t??""}`.trim()}}function j(o,i){return i?new Date(i+"T00:00:00").toLocaleDateString(o.locale?.language||o.language,{year:"numeric",month:"short",day:"numeric"}):""}var ut=()=>{let o=new Date,i=t=>String(t).padStart(2,"0");return`${o.getFullYear()}-${i(o.getMonth()+1)}-${i(o.getDate())}`},Ve=o=>{try{return new URL(o).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function k(o){return o&&typeof o=="object"&&"message"in o?String(o.message):String(o)}function J(o,i){if(i==null)return"";let t=Number(o.score_scale),e=P(i*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var Lt=(o,i)=>i==null?null:P(i*Number(o.score_scale)/100,1),Ge=(o,i)=>i==null?null:i*100/Number(o.score_scale),Tt=o=>String(o).padStart(2,"0");function Yt(o){let i=o?new Date(o):new Date;return`${i.getFullYear()}-${Tt(i.getMonth()+1)}-${Tt(i.getDate())}T${Tt(i.getHours())}:${Tt(i.getMinutes())}`}var Zt=o=>new Date(o).toISOString();function At(o,i){return i?new Date(i).toLocaleString(o.locale?.language||o.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var st={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function pt(o,i){if(i.value==null||i.value==="")return"";if(o==="condition")return b(String(i.value).replace(/-/g,"_"));let t=i.unit?i.unit==="%"||i.unit.startsWith("\xB0")?i.unit:` ${i.unit}`:"",e=`${i.value}${t}`;return i.min!=null&&i.max!=null&&i.min!==i.max&&(e+=` (${i.min}\u2013${i.max})`),e}var I=x`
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
`;var Hs=24*3600,Ms=12*3600*1e3,Jt=new Map;function Ke(o,i,t){let e=`/api/vitola/photos/${i}${t==="thumb"?"/thumb":""}`,s=Jt.get(e);if(s&&Date.now()-s.at<Ms)return s.url;let r=o.callWS({type:"auth/sign_path",path:e,expires:Hs}).then(n=>n.path);return r.catch(()=>Jt.delete(e)),Jt.set(e,{at:Date.now(),url:r}),r}var Ps=/image\/avif/i,Rs=15*1024*1024;async function Ns(o){if(!Ps.test(o.type)&&o.size<=Rs)return o;try{return await Os(o)}catch{return o}}async function Os(o){let i=await createImageBitmap(o),t=Math.min(1,3e3/Math.max(i.width,i.height)),e=document.createElement("canvas");return e.width=Math.round(i.width*t),e.height=Math.round(i.height*t),e.getContext("2d").drawImage(i,0,0,e.width,e.height),new Promise((s,r)=>e.toBlob(n=>n?s(n):r(new Error("Could not read the photo")),"image/jpeg",.9))}var Qt=class extends ${constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Ke(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await Ke(this.hass,this.photoId,"full")}render(){return a`
      ${this._src?a`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:a`<div class="blank"></div>`}
      ${this._full?a`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:d}
    `}static{this.styles=x`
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
  `}};S("vitola-photo",Qt);var Xt=class extends ${constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,s=[...e.files??[]];this.max&&(s=s.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let r of s){this._busy++;try{let n=await g.upload(this.hass,await Ns(r),this.kind,r.name);this.emit([...this.photoIds,n.id])}catch(n){this._error=k(n)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?d:a`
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
    `}static{this.styles=[I,x`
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
    `]}};S("vitola-photos",Xt);var ee=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],Bs=["triple_cap","pigtail","flag","sweet_tip"],zs=["mild","mild_medium","medium","medium_full","full"],te=class extends ${constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,e){this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}text(t,e,s="",r=!1){return a`<label class="field ${r?"wide":""}">
      ${e}
      <input
        .value=${this.values[t]??""}
        placeholder=${s}
        @input=${n=>this.set(t,n.target.value)}
      />
    </label>`}select(t,e,s,r="\u2014"){let n=this.values[t]??"";return a`<label class="field">
      ${e}
      <select @change=${l=>this.set(t,l.target.value||null)}>
        <option value="" ?selected=${!n}>${r}</option>
        ${s.map(l=>a`<option value=${l} ?selected=${l===n}>${b(l)}</option>`)}
      </select>
    </label>`}render(){let t=Kt(this.hass),e=this.values.length_mm,s=e==null?"":String(t?P(e/25.4,3):P(e,1));return a`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",ee)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${s}
          @input=${r=>{let n=r.target.value,l=parseFloat(n);this.set("length_mm",n===""||isNaN(l)?null:P(t?l*25.4:l,1))}}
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
      ${this.select("cap","Cap",Bs,"Plain")}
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
      ${this.select("strength","Strength",zs)}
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
    </div>`}static{this.styles=[I,x`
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
    `]}};S("vitola-cigar-fields",te);var Ds="/vitola";function js(o){switch(o.view){case"humidors":return"";case"cigar":return`/cigar/${o.id}`;case"purchase":return o.cigarId?`/purchase/cigar/${o.cigarId}`:o.humidorId?`/purchase/humidor/${o.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${o.id}/edit`;case"humidor-form":return o.id?`/humidor/${o.id}`:"/humidor/new";case"cigar-form":return`/cigar/${o.id}/edit`;case"journal":return"/journal";case"stats":return"/stats";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return o.id?`/place/${o.id}`:"/place/new";case"review":return`/review/${o.id}`;case"review-form":return o.id?`/review/${o.id}/edit`:o.holdingId?`/review/new/holding/${o.holdingId}`:o.purchaseId?`/review/new/purchase/${o.purchaseId}${o.humidorId?`/${o.humidorId}`:""}`:o.cigarId?`/review/new/cigar/${o.cigarId}`:"/review/new"}}function Ye(o){let i=o.split("/").filter(Boolean);return i[0]==="cigar"&&i[1]?i[2]==="edit"?{view:"cigar-form",id:i[1]}:{view:"cigar",id:i[1]}:i[0]==="purchase"?i[1]==="cigar"&&i[2]?{view:"purchase",cigarId:i[2]}:i[1]==="humidor"&&i[2]?{view:"purchase",humidorId:i[2]}:i[1]&&i[2]==="edit"?{view:"purchase-edit",id:i[1]}:{view:"purchase"}:i[0]==="journal"?{view:"journal"}:i[0]==="stats"?{view:"stats"}:i[0]==="settings"?i[1]==="import"?{view:"import"}:{view:"settings"}:i[0]==="place"&&i[1]?i[1]==="new"?{view:"place-form"}:{view:"place-form",id:i[1]}:i[0]==="review"&&i[1]==="new"?i[2]==="holding"&&i[3]?{view:"review-form",holdingId:i[3]}:i[2]==="purchase"&&i[3]?{view:"review-form",purchaseId:i[3],humidorId:i[4]}:i[2]==="cigar"&&i[3]?{view:"review-form",cigarId:i[3]}:{view:"review-form"}:i[0]==="review"&&i[1]?i[2]==="edit"?{view:"review-form",id:i[1]}:{view:"review",id:i[1]}:i[0]==="humidor"&&i[1]?i[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:i[1]}:{view:"humidors"}}function _(o,i,t=!1){let e=Ds+js(i);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function T(o){history.state?.vitola?history.back():_(o,{view:"humidors"},!0)}var se=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await g.update(this.hass,"cigar",this.cigarId,e),T(this)}catch(t){this._error=k(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:s,updated_at:r,...n}=t;this._values={...n}}}render(){return this._values?a`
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
    `:a`<div class="card">This cigar was deleted.</div>`}static{this.styles=[I]}};S("vitola-cigar-form",se);var Ze="",it=(o,i)=>`${o}${Ze}${i}`;function qs(o){let[i="",t=""]=o.split(Ze);return{shelf:i,compartment:t}}var mt=(o,i)=>i&&o?.compartments?.[i]||[],Ht=(o,i)=>[o,o?i:null].filter(Boolean).join(" \xB7 ");function Mt(o,i,t){if(!o?.shelves.length)return d;let e=it(i.shelf,i.shelf?i.compartment:"");return a`<label class="field">
    Shelf
    <select @change=${s=>t(qs(s.target.value))}>
      <option value=${it("","")} ?selected=${!i.shelf}>No shelf</option>
      ${o.shelves.map(s=>a`<option value=${it(s,"")} ?selected=${e===it(s,"")}>${s}</option>
          ${mt(o,s).map(r=>a`<option value=${it(s,r)} ?selected=${e===it(s,r)}>${s} › ${r}</option>`)}`)}
    </select>
  </label>`}var ie=class extends ${constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await g.remove(this.hass,"cigar",this.cigarId),T(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=k(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return a`<div class="card">This cigar was deleted.</div>`;let e=this.index.holdingsOf(t.id),s=e.reduce((l,c)=>l+c.quantity,0),r=this.index.data.purchases.filter(l=>l.cigar_id===t.id).sort((l,c)=>(c.received_on??c.created_at).localeCompare(l.received_on??l.created_at)),n=[["Shape",[b(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",b(t.cap)],["Size",Ue(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",b(t.strength)]].filter(([,l])=>l);return a`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?a`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:d}
          <div class="grow">
            <h2>${w(t)}</h2>
            <span class="muted">${s} in stock${t.low_stock_threshold!=null&&s<=t.low_stock_threshold?a` · <span class="bad">low</span>`:d}</span>
          </div>
          <button class="link" @click=${()=>_(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${n.length?a`<dl>${n.map(([l,c])=>a`<dt>${l}</dt><dd>${c}</dd>`)}</dl>`:d}
        ${t.notes?a`<p class="notes">${t.notes}</p>`:d}
        ${t.photo_ids.length?a`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:d}
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      ${this._smoked?a`<div class="card row smoked">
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
        ${e.length?e.map(l=>this.renderHolding(l)):a`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${r.map(l=>{let c=l.store_id?this.index.stores.get(l.store_id):void 0,h=l.price_total!=null?l.price_total/l.quantity:null;return a`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${l.quantity} × ${b(l.packaging)}${c?a` · ${c.name}`:d}
              </span>
              <span>${B(this.hass,l.price_total,l.currency)}</span>
            </div>
            <div class="muted">
              ${j(this.hass,l.received_on??l.ordered_on??l.created_at.slice(0,10))}
              ${h!=null?a` · ${B(this.hass,h,l.currency)} each`:d}
              ${l.smoked_count?a` · ${l.smoked_count} smoked`:d}
              ${l.given_away_count?a` · ${Fs(l)}`:d}
              ${l.order_id?a` · ${Us(this.index,l)}`:d}
              ${l.box_code?a` · box ${l.box_code}`:d}
              ${l.product_url?a` · <a href=${l.product_url} target="_blank" rel="noreferrer">link</a>`:d}
            </div>
            <div class="actions small">
              <button class="link" @click=${()=>_(this,{view:"purchase-edit",id:l.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(l.id,l.quantity)}>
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
          <div>${e?.name??"?"}${t.shelf?a` · ${Ht(t.shelf,t.compartment)}`:d}</div>
          <div class="muted">${We(s)}</div>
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
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await g.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),s=this.index.averageScore(e),r=this.index.settings;return a`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${s!=null?a` <span class="muted normal">· average ${J(r,s)}</span>`:d}
        </h3>
        <button class="link" @click=${()=>_(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(n=>a`<div class="review" @click=${()=>_(this,{view:"review",id:n.id})}>
              <div class="grow">
                <div>${n.favorite?a`<span class="star">★</span> `:d}${j(this.hass,n.started_at.slice(0,10))}${n.place_id?a` · ${this.index.places.get(n.place_id)?.name??""}`:d}</div>
                ${n.summary?a`<div class="muted clip">${n.summary}</div>`:d}
              </div>
              ${n.score!=null?a`<span class="score">${J(r,n.score)}</span>`:d}
            </div>`):a`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),s=(e?.shelves??[]).flatMap(c=>[{shelf:c,compartment:""},...mt(e,c).map(h=>({shelf:c,compartment:h}))]),r=c=>c.shelf===(t.shelf??"")&&c.compartment===(t.compartment??""),n=s.find(c=>c.shelf===t.shelf&&!r(c))??s.find(c=>!r(c));if(n)return{humidorId:t.humidor_id,...n};let l=this.index.data.humidors.find(c=>!c.archived&&c.id!==t.humidor_id);return l?{humidorId:l.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let s=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...s,quantity:e==="give"?1:t.quantity},this._giveTo=""}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return a`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${s=>this._moveTo={...this._moveTo,humidorId:s.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(s=>!s.archived).map(s=>a`<option value=${s.id} ?selected=${s.id===this._moveTo.humidorId}>${s.name}</option>`)}
        </select>
      </label>
      ${Mt(e,this._moveTo,s=>this._moveTo={...this._moveTo,...s})}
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
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>g.remove(this.hass,"purchase",t))}static{this.styles=[I,x`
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
    `]}};function Fs(o){let i=[...new Set((o.given_away??[]).map(t=>t.to).filter(Boolean))];return`${o.given_away_count} given away${i.length?` (to ${i.join(", ")})`:""}`}function Us(o,i){let t=o.data.purchases.filter(s=>s.order_id===i.order_id&&s.id!==i.id).length,e=i.order_number?`order ${i.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}S("vitola-cigar-view",ie);var Ws=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],Vs=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],Je=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,notes:"",archived:!1}),re=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((r,n)=>{let l=r.trim();if(!l)return;t.push(l);let c=(this._comps[n]??[]).map(h=>h.trim()).filter(Boolean);c.length&&(e[l]=c)});let s={...this._v,shelves:t,compartments:e};if(!s.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await g.update(this.hass,"humidor",this.humidorId,s):await g.create(this.hass,"humidor",s),T(this)}catch(r){this._error=k(r)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await g.remove(this.hass,"humidor",this.humidorId),T(this)}catch(t){this._error=k(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:s,updated_at:r,...n}=t;this._v={...Je(),...n,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(l=>[...t.compartments?.[l]??[]])}else this._v=Je()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,s)=>e.name.localeCompare(s.name))}entitySelect(t,e,s){let r=this._v[t],n=this.sensors(s);return r&&!n.some(l=>l.id===r)&&n.unshift({id:r,name:r}),a`<label class="field wide">
      ${e}
      <select @change=${l=>this.set(t,l.target.value||null)}>
        <option value="" ?selected=${!r}>None</option>
        ${n.map(l=>a`<option value=${l.id} ?selected=${l.id===r}>${l.name}</option>`)}
      </select>
    </label>`}number(t,e,s=""){let r=this._v[t];return a`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${s}
        .value=${r==null?"":String(r)}
        @input=${n=>{let l=n.target.value;this.set(t,l===""?t==="capacity"?null:0:Number(l))}}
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
              ${Ws.map(s=>a`<option value=${s} ?selected=${s===t.type}>${b(s)}</option>`)}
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
                @input=${n=>{let l=[...t.shelves];l[r]=n.target.value,this.set("shelves",l)}}
              />
              <button class="link" ?disabled=${r===0} aria-label="Move up" @click=${()=>this.moveShelf(r,-1)}>↑</button>
              <button class="link danger" aria-label="Remove shelf" @click=${()=>this.removeShelf(r)}>✕</button>
            </div>
            ${(this._comps[r]??[]).map((n,l)=>a`<div class="row compartment">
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
            <select @change=${s=>this.set("humidification",s.target.value)}>
              ${Vs.map(s=>a`<option value=${s} ?selected=${s===t.humidification}>${b(s).replace("Boveda ","Boveda ")}</option>`)}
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
                <button @click=${()=>this.set("humidification_changed_on",ut())}>Changed today</button>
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
    `}moveShelf(t,e){let s=[...this._v.shelves];[s[t+e],s[t]]=[s[t],s[t+e]];let r=[...this._comps];[r[t+e],r[t]]=[r[t]??[],r[t+e]??[]],this._comps=r,this.set("shelves",s)}removeShelf(t){this._comps=this._comps.filter((e,s)=>s!==t),this.set("shelves",this._v.shelves.filter((e,s)=>s!==t))}setComps(t,e){let s=[...this._comps];for(;s.length<=t;)s.push([]);s[t]=e,this._comps=s}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,s){this.setComps(t,(this._comps[t]??[]).map((r,n)=>n===e?s:r))}moveComp(t,e){let s=[...this._comps[t]??[]];[s[e-1],s[e]]=[s[e],s[e-1]],this.setComps(t,s)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((s,r)=>r!==e))}static{this.styles=[I,x`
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
    `]}};S("vitola-humidor-form",re);var Qe=o=>[...o.values()].sort((i,t)=>i.name.localeCompare(t.name));function Xe(o,i){let t=new Map;for(let e of[...i.shelves,""]){let s=new Map([["",new Map]]);for(let r of mt(i,e))s.set(r,new Map);t.set(e,s)}for(let e of o.holdingsIn(i.id)){let s=o.cigarOf(e);if(!s)continue;let r=t.get(e.shelf??"")??t.get(""),n=r.get(e.compartment??"")??r.get(""),l=n.get(s.id)??{cigarId:s.id,name:w(s),count:0};l.count+=e.quantity,n.set(s.id,l)}return[...t.entries()].filter(([e,s])=>e!==""||s.get("").size).map(([e,s])=>({name:e,loose:Qe(s.get("")),compartments:[...s.entries()].filter(([r])=>r!=="").map(([r,n])=>({name:r,lines:Qe(n)}))}))}var ts=(o,i)=>o.holdingsIn(i.id).reduce((t,e)=>t+e.quantity,0);function es(o,i){if(!i.humidity_entity)return null;let t=parseFloat(o[i.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<i.target_humidity_min||t>i.target_humidity_max)}}function ss(o,i){if(!i.temperature_entity)return null;let t=o[i.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var ne=class extends ${static{this.properties={hass:{attribute:!1},index:{attribute:!1}}}render(){let i=this.index.data.humidors.filter(e=>!e.archived);if(!i.length)return a`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>_(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let t=this.index.data.holdings.reduce((e,s)=>e+s.quantity,0);return a`
      <div class="row summary">
        <span class="muted grow">${t} sticks in ${i.length} ${i.length===1?"humidor":"humidors"}</span>
        <button class="link" @click=${()=>_(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${i.map(e=>this.renderHumidor(e))}
    `}renderHumidor(i){let t=ts(this.index,i);return a`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${i.name}</h2>
          ${b(i.type).toLowerCase()!==i.name.toLowerCase()?a`<span class="muted">${b(i.type)}</span>`:d}
        </div>
        <button class="link" @click=${()=>_(this,{view:"humidor-form",id:i.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(i)} ${this.renderTemperature(i)}
        <div class="stat">
          <span class="value">${t}${i.capacity?a`<small> / ${i.capacity}</small>`:d}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${Xe(this.index,i).map(e=>a`
          ${i.shelves.length?a`<h3>${e.name||"No shelf"}</h3>`:d}
          ${e.loose.length||!e.compartments.length?this.renderLines(e.loose):d}
          ${e.compartments.map(s=>a`<div class="compartment">
              <h4>${s.name}</h4>
              ${this.renderLines(s.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>_(this,{view:"purchase",humidorId:i.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(i){if(!i.length)return a`<div class="muted empty-shelf">Empty</div>`;let t=s=>Et(this.index.cigars.get(s.cigarId)),e=i.some(t);return i.map(s=>a`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>_(this,{view:"cigar",id:s.cigarId})}
          @keydown=${r=>r.key==="Enter"&&_(this,{view:"cigar",id:s.cigarId})}
        >
          ${e?t(s)?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t(s)}></vitola-photo>`:a`<span class="thumb"></span>`:d}
          <span class="grow">${s.name}</span><span class="count">${s.count}</span>
        </div>`)}renderHumidity(i){let t=es(this.hass.states,i);if(!t)return d;let{value:e,out:s}=t;return a`<div class="stat">
      <span class="value ${s?"bad":""}">${isNaN(e)?"\u2014":`${Math.round(e)}%`}</span>
      <span class="muted">humidity · ${i.target_humidity_min}–${i.target_humidity_max}%</span>
    </div>`}renderTemperature(i){let t=ss(this.hass.states,i);if(!t)return d;let{value:e,unit:s}=t;return a`<div class="stat">
      <span class="value">${isNaN(e)?"\u2014":`${Math.round(e*10)/10}${s}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[I,x`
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
    `]}};S("vitola-humidors-view",ne);function is(o,i){return new Intl.DateTimeFormat("en-CA",{timeZone:o.config.time_zone}).format(new Date(i))}var ae=class extends ${constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&g.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,s=[...e.files??[]];if(e.value="",!!s.length){this._error="",this._step="upload",this._total=s.reduce((r,n)=>r+n.size,0),this._sent=0;try{this._session&&await g.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await g.importStart(this.hass)).session;let r=0;for(let n of s)await g.importFile(this.hass,this._session,n,l=>this._sent=r+l),r+=n.size;this.start(await g.importPreview(this.hass,this._session))}catch(r){this._error=k(r),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${w(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let s=is(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(n=>n.started_at&&is(this.hass,n.started_at)===s)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,s=!1){return s?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(l=>this.ticked(l.key,this.stockReason(l),l.quantity<1)),s=t.smokes.filter(l=>this.ticked(l.key,this.smokeReason(l))),r=new Set([...e.map(l=>l.cigar),...s.map(l=>l.cigar)]),n=new Set(e.map(l=>l.box??""));return{stock:e,smokes:s,cigarKeys:r,boxKeys:n}}cigarFills(t,e){let s=this.index.cigars.get(e);if(!s)return[];let r=[];return!s.shape&&t.shape&&t.shape!=="other"&&r.push(`shape ${b(t.shape)}`),!s.vitola_name&&t.vitola_name&&r.push(`vitola name ${t.vitola_name}`),s.length_mm==null&&t.length_mm&&r.push(`length ${Ct(this.hass,t.length_mm)}`),s.ring_gauge==null&&t.ring_gauge&&r.push(`ring ${t.ring_gauge}`),!s.strength&&t.strength&&r.push(`strength ${b(t.strength)}`),!s.photo_ids.length&&!s.band_photo_id&&t.has_photo&&r.push("a photo"),r}async commit(){let{stock:t,smokes:e,cigarKeys:s,boxKeys:r}=this.chosen,n={currency:this._currency||null,boxes:Object.fromEntries([...r].map(l=>[l,{humidor_id:this._boxes[l]?.humidorId??null,shelf:this._boxes[l]?.shelf??null}])),cigars:Object.fromEntries([...s].map(l=>{let c=this._cigars[l];return[l,c.cigarId?{cigar_id:c.cigarId}:{brand:c.brand.trim(),line:c.line.trim(),vitola_name:c.vitolaName.trim(),shape:c.shape}]})),stock:t.map(l=>l.key),smokes:e.map(l=>l.key)};this._error="",this._step="saving";try{this._result=await g.importCommit(this.hass,this._session,n),this._step="done"}catch(l){this._error=k(l),this._step="preview"}}async undo(){if(this._result){this._error="";try{await g.importUndo(this.hass,this._result.id),_(this,{view:"settings"},!0)}catch(t){this._error=k(t)}}}render(){let t=this._error?a`<div class="error-box">${this._error}</div>`:d;switch(this._step){case"pick":return a`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return a`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return a`${t}${this.renderPreview()}`;case"done":return a`${t}${this.renderDone()}`}}renderPick(){return a`<div class="card">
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
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:s,cigarKeys:r,boxKeys:n}=this.chosen,l=[...r].filter(p=>!this._cigars[p].cigarId).length,c=e.reduce((p,f)=>p+f.quantity,0),h=[...r].some(p=>!this._cigars[p].cigarId&&!this._cigars[p].brand.trim()),u=this._step==="saving",m=this.index.data.humidors.filter(p=>!p.archived),v=[...this.index.cigars.values()].sort((p,f)=>w(p).localeCompare(w(f)));return a`
      ${n.size?a`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(p=>n.has(p.key)).map(p=>{let f=this._boxes[p.key],C=f.humidorId?this.index.humidors.get(f.humidorId):void 0;return a`<div class="item">
                  <div class="row"><strong class="grow">${p.name}</strong><span class="muted">${p.size?`${p.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${y=>this.setBox(p.key,{humidorId:y.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!f.humidorId}>New humidor “${p.name}”</option>
                        ${m.map(y=>a`<option value=${y.id} ?selected=${y.id===f.humidorId}>${y.name}</option>`)}
                      </select>
                    </label>
                    ${C?.shelves.length?a`<label class="field">
                          Shelf
                          <select @change=${y=>this.setBox(p.key,{...f,shelf:y.target.value||null})}>
                            <option value="" ?selected=${!f.shelf}>No shelf</option>
                            ${C.shelves.map(y=>a`<option value=${y} ?selected=${y===f.shelf}>${y}</option>`)}
                          </select>
                        </label>`:d}
                  </div>
                  ${C&&C.capacity==null&&p.size?a`<p class="muted fill">Fills in: capacity ${p.size}</p>`:d}
                </div>`})}
          </div>`:d}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(p=>r.has(p.key)).map(p=>{let f=this._cigars[p.key],C=f.cigarId?this.cigarFills(p,f.cigarId):[];return a`<div class="item">
              <div class="row"><strong class="grow">${p.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${y=>this.setCigar(p.key,{cigarId:y.target.value||null})}>
                    <option value="" ?selected=${!f.cigarId}>New cigar</option>
                    ${v.map(y=>a`<option value=${y.id} ?selected=${y.id===f.cigarId}>${w(y)}</option>`)}
                  </select>
                </label>
                ${f.cigarId?d:a`
                      ${this.text(p.key,"brand","Brand")} ${this.text(p.key,"line","Line")}
                      ${this.text(p.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${y=>this.setCigar(p.key,{shape:y.target.value||null})}>
                          <option value="" ?selected=${!f.shape}>—</option>
                          ${ee.map(y=>a`<option value=${y} ?selected=${y===f.shape}>${b(y)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${f.cigarId?a`<p class="muted fill">${C.length?`Fills in: ${C.join(", ")}`:"Nothing on it changes."}</p>`:p.length_mm||p.ring_gauge?a`<p class="muted fill">${[p.length_mm?Ct(this.hass,p.length_mm):"",p.ring_gauge?`ring ${p.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:d}
            </div>`})}
        ${r.size?d:a`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${p=>this._currency=p.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(p=>{let f=this.stockReason(p),C=t.boxes.find(y=>y.key===p.box);return this.tickRow(p.key,f,p.quantity<1,a`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.quantity} · ${C?.name??"\u2014"}${p.added_on?` \xB7 ${j(this.hass,p.added_on)}`:""}${p.price?` \xB7 ${B(this.hass,p.price,this._currency||null)}`:""}${p.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(p=>this.tickRow(p.key,this.smokeReason(p),!1,a`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.smoked_on?j(this.hass,p.smoked_on):""}${p.score!=null?` \xB7 ${p.score}`:""}${p.photos?" \xB7 photo":""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          Adds ${l} new cigar${l===1?"":"s"}, ${e.length} purchase${e.length===1?"":"s"}
          (${c} stick${c===1?"":"s"}) and ${s.length} review${s.length===1?"":"s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${()=>_(this,{view:"settings"},!0)}>Cancel</button>
          <button class="primary" ?disabled=${u||h||!(e.length+s.length)} @click=${this.commit}>
            ${u?"Importing\u2026":"Import"}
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
        <button class="primary" @click=${()=>_(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,s,r){let n=this.ticked(t,e,s);return a`<label class="tick ${s?"off":""}">
      <input type="checkbox" .checked=${n} ?disabled=${s} @change=${l=>this._ticks={...this._ticks,[t]:l.target.checked}} />
      <span class="grow">
        <span class="row wrap">${r}</span>
        ${e?a`<span class="reason">${e}</span>`:d}
      </span>
    </label>`}text(t,e,s){return a`<label class="field">
      ${s}
      <input .value=${this._cigars[t][e]} @input=${r=>this.setCigar(t,{[e]:r.target.value})} />
    </label>`}setCigar(t,e){this._cigars={...this._cigars,[t]:{...this._cigars[t],...e}}}setBox(t,e){this._boxes={...this._boxes,[t]:e}}static{this.styles=[I,x`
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
    `]}};S("vitola-import-view",ae);var oe=class extends ${constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),s=this.index.reviewsOf().filter(r=>{if(this._favorites&&!r.favorite||this._place&&r.place_id!==this._place||e!=null&&(Lt(this.index.settings,r.score)??-1)<e)return!1;if(t){let n=this.index.cigars.get(r.cigar_id);if(![w(n),n?.wrapper,r.summary,r.pairing_drink,...r.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&s.sort((r,n)=>(n.score??-1)-(r.score??-1)),s}render(){if(!this.index.data.reviews.length)return a`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>_(this,{view:"review-form"})}>Log a smoke</button>
      </div>`;let e=this.filtered(),s=this.index.averageScore(e),r=Number(this.index.settings.score_scale),n=r===100?[95,90,85,80]:r===10?[9,8,7]:[4.5,4,3];return a`
      <div class="filters">
        <input type="search" placeholder="Search cigars, notes, drinks" .value=${this._q} @input=${l=>this._q=l.target.value} />
        <div class="filter-grid">
          <select @change=${l=>this._place=l.target.value}>
            <option value="">All places</option>
            ${this.index.data.places.map(l=>a`<option value=${l.id} ?selected=${l.id===this._place}>${l.name}</option>`)}
          </select>
          <select @change=${l=>this._min=l.target.value}>
            <option value="">Any score</option>
            ${n.map(l=>a`<option value=${l} ?selected=${String(l)===this._min}>${l}+</option>`)}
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
        ${e.length} ${e.length===1?"smoke":"smokes"}${s!=null?a` · average ${r===100?Math.round(s*r/100):P(s*r/100,1)}`:d}
      </div>
      ${e.map(l=>this.renderRow(l))}
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,r=t.photo_ids[0]??Et(e);return a`<div class="card review" @click=${()=>_(this,{view:"review",id:t.id})}>
      ${r?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${n=>n.stopPropagation()}></vitola-photo>`:d}
      <div class="grow">
        <div class="name">${t.favorite?a`<span class="star">★</span> `:d}${w(e)}</div>
        <div class="muted">${[j(this.hass,t.started_at.slice(0,10)),s?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?a`<div class="muted clip">${t.summary}</div>`:d}
      </div>
      ${t.score!=null?a`<span class="score">${J(this.index.settings,t.score)}</span>`:d}
    </div>`}static{this.styles=[I,x`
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
    `]}};S("vitola-journal-view",oe);function rt(o,i,t,e,s){let r=Object.values(o.states).filter(n=>e(n.entity_id,n.attributes)).map(n=>({id:n.entity_id,name:n.attributes.friendly_name||n.entity_id})).sort((n,l)=>n.name.localeCompare(l.name));return t&&!r.some(n=>n.id===t)&&r.unshift({id:t,name:t}),a`<label class="field wide">
    ${i}
    <select @change=${n=>s(n.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${r.map(n=>a`<option value=${n.id} ?selected=${n.id===t}>${n.name}</option>`)}
    </select>
  </label>`}var Pt=(...o)=>(i,t)=>i.startsWith("sensor.")&&o.includes(t.device_class);function L(o,i,t,e={}){let s=e.label??(n=>b(String(n))),r=e.clearable??!0;return a`<div class="segmented" role="group">
    ${o.map(n=>a`<button
        type="button"
        aria-pressed=${n===i?"true":"false"}
        @click=${()=>t(n===i&&r?null:n)}
      >
        ${s(n)}
      </button>`)}
  </div>`}var Gs=["indoor","outdoor","covered_outdoor"],rs=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),le=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await g.update(this.hass,"place",this.placeId,this._v):await g.create(this.hass,"place",this._v),T(this)}catch(t){this._error=k(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await g.remove(this.hass,"place",this.placeId),T(this)}catch(t){this._error=k(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:s,updated_at:r,...n}=t;this._v={...rs(),...n}}else this._v=rs()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return a`<label class="field">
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
        ${L(Gs,t.setting,s=>s&&this.set("setting",s),{clearable:!1})}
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
              ${rt(this.hass,"Temperature",t.temperature_entity,Pt("temperature"),s=>this.set("temperature_entity",s))}
              ${rt(this.hass,"Humidity",t.humidity_entity,Pt("humidity"),s=>this.set("humidity_entity",s))}
              ${rt(this.hass,"PM2.5",t.pm25_entity,Pt("pm25"),s=>this.set("pm25_entity",s))}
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
    `}static{this.styles=[I,x`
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
    `]}};S("vitola-place-form",le);var Ks=["single","pack","box","sampler","gift"],Rt=["pack","box","sampler"],Ys={pack:"Packs",box:"Boxes",sampler:"Samplers"},Zs=["online","brick_and_mortar","duty_free","private"],A="__new__",Q="__auto__",q="__given__",Js=1,N=o=>parseInt(o,10)||0,ce=class extends ${constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===A&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===A||t.store===Q?null:t.store,s=[];for(let[r,n]of this._lines.entries()){let l=this.toLine(n,r,e);if(typeof l=="string")return void(this._error=l);s.push(l)}this._busy=!0;try{if(t.store===A){let l=await g.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});s.forEach(c=>c.purchase.store_id=l.id),this._order={...t,store:l.id}}let{purchases:r}=await g.addOrder(this.hass,s),n=new Set(r.map(l=>l.cigar_id));_(this,n.size===1?{view:"cigar",id:r[0].cigar_id}:{view:"humidors"},!0)}catch(r){this._error=k(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._order&&(this._order={store:Q,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:ut(),into_humidor_on:ut()},this._lines=[this.newLine(this.cigarId??"")])}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}newLine(t=""){return{key:Js++,product_url:"",cigar:t||(this.index.data.cigars.length?"":A),newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((s,r)=>{if(r!==t)return s;let n={...s,...e};if(("packs"in e||"pack_size"in e||"packaging"in e)&&!n.quantityTyped){let l=N(n.pack_size);Rt.includes(n.packaging)&&l&&(n.quantity=String((N(n.packs)||1)*l))}return n.quantity!==s.quantity&&n.places.length===1&&(n={...n,places:[{...n.places[0],quantity:n.quantity}]}),n})}setPlace(t,e,s){let r=this._lines[t];this.setLine(t,{places:r.places.map((n,l)=>l===e?{...n,...s}:n)})}addPlace(t,e){let s=this._lines[t],r=s.places.reduce((h,u)=>h+N(u.quantity),0),n=Math.max(0,N(s.quantity)-r),l=s.places;if(e&&!n&&l.length===1){let h=Rt.includes(s.packaging)?N(s.pack_size):0,u=h&&h<N(l[0].quantity)?h:1;N(l[0].quantity)>u&&(l=[{...l[0],quantity:String(N(l[0].quantity)-u)}],n=u)}let c=e?q:s.places.find(h=>h.humidor_id!==q)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...l,{humidor_id:c,shelf:"",compartment:"",quantity:n?String(n):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((s,r)=>r!==e)})}removeLine(t){this._lines=this._lines.filter((e,s)=>s!==t)}input(t,e,s,r="text",n={}){return a`<label class="field ${n.class??""}">
      ${s}
      <input
        type=${r}
        inputmode=${n.inputmode??(r==="number"?"decimal":"text")}
        placeholder=${n.placeholder??""}
        min=${n.min??""}
        step=${n.step??"any"}
        .value=${t}
        @input=${l=>e(l.target.value)}
      />
    </label>`}orderInput(t,e,s="text",r={}){return this.input(this._order[t],n=>this.setOrder(t,n),e,s,r)}lineInput(t,e,s,r="text",n={}){return this.input(this._lines[t][e],l=>this.setLine(t,{[e]:l}),s,r,n)}render(){let t=this._order;if(!this.index.data.humidors.filter(h=>!h.archived).length)return a`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>_(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let s=this._lines.map(h=>Ve(h.product_url)).find(Boolean),r=s?this.index.data.stores.find(h=>(h.website??"").replace(/^www\./,"")===s):void 0,n=this._lines.length>1,l=this._lines.reduce((h,u)=>h+(u.packaging==="gift"?0:parseFloat(u.price_total)||0),0),c=this._lines.reduce((h,u)=>h+N(u.quantity),0);return a`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${h=>this.setOrder("store",h.target.value)}>
              <option value=${Q} ?selected=${t.store===Q}>
                ${s?r?`${r.name} (from link)`:`New: ${s} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(h=>a`<option value=${h.id} ?selected=${t.store===h.id}>${h.name}</option>`)}
              <option value=${A} ?selected=${t.store===A}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===A?a`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${h=>this.setOrder("new_store_kind",h.target.value)}>
                    ${Zs.map(h=>a`<option value=${h} ?selected=${t.new_store_kind===h}>${b(h)}</option>`)}
                  </select>
                </label>`:d}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((h,u)=>this.renderLine(h,u,n))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${n?a`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${c} sticks</span>
            ${l?a`<strong>${B(this.hass,l,t.currency)}</strong>`:d}
          </div>`:d}
      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      <div class="actions">
        <button @click=${()=>T(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${n?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let s=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((r,n)=>n===t?{...r,link:{...s,...e}}:r)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let s=await g.readLink(this.hass,e),r=this._lines[t],n={store:this._order.store===Q&&!!(s.store_id||s.store_name),cigar:!!(s.cigar_id||s.cigar.brand)&&(r.cigar===""||r.cigar===A),pack:!!s.packaging&&!r.quantityTyped,price:s.price!=null&&!r.price_total,image:!1};this.setLink(t,{busy:!1,found:s,ticks:n})}catch(s){this.setLink(t,{busy:!1,error:k(s)})}}async applyLink(t){let e=this._lines[t].link,s=e?.found;if(!e||!s)return;let r=e.ticks,n=this._lines[t],l={};if(r.cigar)if(s.cigar_id)l.cigar=s.cigar_id;else{let c={...n.newCigar};for(let[h,u]of Object.entries(s.cigar)){let m=h;u!=null&&u!==""&&(c[m]==null||c[m]==="")&&(c[m]=u)}l.cigar=A,l.newCigar=c}if(r.pack&&s.packaging&&(l.packaging=s.packaging,s.packaging==="single"?l.quantity="1":s.pack_size&&(l.pack_size=String(s.pack_size),l.packs=n.packs||"1")),r.price&&s.price!=null&&(l.price_total=String(s.price)),this.setLine(t,l),r.price&&s.currency&&s.currency!==this._order.currency&&(this._lines.some((h,u)=>u!==t&&h.price_total)||this.setOrder("currency",s.currency)),r.store&&this._order.store===Q&&(s.store_id?this.setOrder("store",s.store_id):s.store_name&&(this._order={...this._order,store:A,new_store_name:s.store_name,new_store_kind:"online",new_store_website:s.facts.domain??""})),r.image&&s.image_url&&(l.cigar??n.cigar)===A){this.setLink(t,{busy:!0});try{let c=await g.linkImage(this.hass,s.image_url),h=this._lines[t];this.setLine(t,{newCigar:{...h.newCigar,photo_ids:[...h.newCigar.photo_ids??[],c.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(c){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${k(c)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let s=t.link,r=s?.found,n=a`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||s?.busy} @click=${()=>this.readLink(e)}>
        ${s?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!r)return a`${n}${s?.error?a`<div class="wide error-box">${s.error}</div>`:d}`;let l=(p,f,C=!1)=>a`<label class="tick">
      <input
        type="checkbox"
        .checked=${s.ticks[p]&&!C}
        ?disabled=${C}
        @change=${y=>this.setLink(e,{ticks:{...s.ticks,[p]:y.target.checked}})}
      />
      <span>${f}</span>
    </label>`,c=r.cigar_id?this.index.cigars.get(r.cigar_id):void 0,h=r.store_id?this.index.stores.get(r.store_id)?.name:r.store_name,u=r.cigar,m=c?a`Cigar: <strong>${w(c)}</strong> (already in Vitola)`:a`New cigar: <strong>${[u.brand,u.line].filter(Boolean).join(" ")}</strong>${u.shape?`, ${b(u.shape)}`:""}${u.length_mm&&u.ring_gauge?`, ${u.length_mm} mm \xD7 ${u.ring_gauge}`:""}`,v=!r.cigar_id&&(s.ticks.cigar||t.cigar===A);return a`<div class="wide found">
      <div class="muted small">Found on ${r.facts.domain}: “${r.name||r.facts.product_name}”. Tick what to use:</div>
      ${h?l("store",a`Store: <strong>${h}</strong>${r.store_id?"":" (new)"}`,this._order.store!==Q):d}
      ${u.brand||c?l("cigar",m):d}
      ${r.packaging?l("pack",a`${b(r.packaging)}${r.pack_size&&r.packaging!=="single"?` of ${r.pack_size}`:""}`):d}
      ${r.price!=null?l("price",a`Price: <strong>${B(this.hass,r.price,r.currency??this._order.currency)}</strong>`):d}
      ${r.image_url?l("image",a`Use the store's picture as a cigar photo${v?"":" (only for a new cigar)"}`,!v):d}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${s.busy} @click=${()=>this.applyLink(e)}>${s.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,s){let r=[...this.index.data.cigars].sort((m,v)=>w(m).localeCompare(w(v))),n=N(t.quantity),l=t.places.reduce((m,v)=>m+N(v.quantity),0),c=parseFloat(t.price_total),h=Rt.includes(t.packaging),u=t.places.some(m=>m.humidor_id===q);return a`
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
              ${r.map(m=>a`<option value=${m.id} ?selected=${t.cigar===m.id}>${w(m)}</option>`)}
              <option value=${A} ?selected=${t.cigar===A}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===A?a`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${m=>this.setLine(e,{newCigar:m.target.values})}
            ></vitola-cigar-fields>`:d}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${m=>this.setLine(e,{packaging:m.target.value})}>
              ${Ks.map(m=>a`<option value=${m} ?selected=${t.packaging===m}>${b(m)}</option>`)}
            </select>
          </label>
          ${h?a`${this.lineInput(e,"packs",Ys[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:d}
          ${this.input(t.quantity,m=>this.setLine(e,{quantity:m,quantityTyped:m!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?a`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:d}
        </div>
        ${!isNaN(c)&&n?a`<div class="muted">${B(this.hass,c/n,this._order.currency)} per stick</div>`:d}

        <h4>Put them in</h4>
        ${t.places.map((m,v)=>this.renderPlace(e,v,m,t.places.length))}
        <div class="row">
          <span class="grow muted ${n&&l!==n?"bad":""}">
            ${n?`${l} of ${n} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${u?d:a`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}renderPlace(t,e,s,r){let n=this.index.data.humidors.filter(u=>!u.archived),l=this.index.humidors.get(s.humidor_id),c=s.humidor_id===q,h=this._lines[t].places.some((u,m)=>m!==e&&u.humidor_id===q);return a`<div class="placement">
      <label class="field">
        ${c?"Where":"Humidor"}
        <select @change=${u=>this.setPlace(t,e,{humidor_id:u.target.value,shelf:"",compartment:""})}>
          ${n.map(u=>a`<option value=${u.id} ?selected=${u.id===s.humidor_id}>${u.name}</option>`)}
          ${h?d:a`<option value=${q} ?selected=${c}>Given away</option>`}
        </select>
      </label>
      ${c?a`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${s.to}
              @input=${u=>this.setPlace(t,e,{to:u.target.value})}
            />
          </label>`:l?.shelves.length?Mt(l,s,u=>this.setPlace(t,e,u)):a`<span></span>`}
      <label class="field qty">
        Sticks
        <input
          type="number"
          inputmode="numeric"
          min="1"
          .value=${s.quantity}
          @input=${u=>this.setPlace(t,e,{quantity:u.target.value})}
        />
      </label>
      ${r>1?a`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:d}
    </div>`}toLine(t,e,s){let r=this._order,n=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${n}Pick a cigar or add a new one.`;if(t.cigar===A&&!t.newCigar.brand?.trim())return`${n}The new cigar needs a brand.`;let l=N(t.quantity);if(l<1)return`${n}How many sticks?`;let c=m=>m.trim()===""?null:Number(m),h=t.places.filter(m=>m.humidor_id!==q).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:N(m.quantity)})),u=t.places.find(m=>m.humidor_id===q);return{purchase:{cigar_id:t.cigar===A?"new":t.cigar,store_id:s,product_url:t.product_url.trim()||null,order_number:r.order_number,packaging:t.packaging,pack_size:Rt.includes(t.packaging)?c(t.pack_size):null,quantity:l,price_total:t.packaging==="gift"?null:c(t.price_total),currency:r.currency.trim()||null,ordered_on:r.ordered_on||null,received_on:r.received_on||null,into_humidor_on:r.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes},placements:h,...t.cigar===A?{new_cigar:t.newCigar}:{},...u?{given_away:{quantity:N(u.quantity),to:u.to.trim()}}:{}}}static{this.styles=[I,x`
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
    `]}};S("vitola-purchase-form",ce);var Qs=["single","pack","box","sampler","gift"],ns=["pack","box","sampler"],Xs=["online","brick_and_mortar","duty_free","private"],as="",Nt="__new__",F=o=>o==null?"":String(o),de=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===Nt&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=r=>r.trim()===""?null:Number(r),s={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:ns.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes};this._busy=!0;try{let r=t.store||null;if(t.store===Nt){let n=await g.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});r=n.id,this._f={...t,store:n.id}}await g.update(this.hass,"purchase",this.purchaseId,{...s,store_id:r}),T(this)}catch(r){this._error=k(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??as,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:F(t.product_url),packaging:t.packaging,pack_size:F(t.pack_size),price_total:F(t.price_total),currency:F(t.currency),ordered_on:F(t.ordered_on),received_on:F(t.received_on),into_humidor_on:F(t.into_humidor_on),box_code:t.box_code,box_date:F(t.box_date),gifted_by:t.gifted_by,notes:t.notes})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,s="text",r={}){return a`<label class="field ${r.class??""}">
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
    </label>`}select(t,e,s){return a`<label class="field">
      ${e}
      <select @change=${r=>this.set(t,r.target.value)}>
        ${s.map(([r,n])=>a`<option value=${r} ?selected=${this._f[t]===r}>${n}</option>`)}
      </select>
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return a`<div class="card">This purchase was deleted.</div>`;let s=this.index.cigars.get(t.cigar_id),r=ns.includes(e.packaging),n=parseFloat(e.price_total),l=[[as,"None"],...this.index.data.stores.map(c=>[c.id,c.name]),[Nt,"New store\u2026"]];return a`
      <div class="card">
        <h3>${w(s)}</h3>
        <p class="muted">
          ${t.quantity} sticks. To correct the count, fix it on the stick in its humidor.
          ${t.order_id?"Changes here apply to this cigar only, not the rest of its order.":d}
        </p>
      </div>

      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          ${this.select("store","Store",l)} ${this.input("order_number","Order number")}
          ${e.store===Nt?a`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",Xs.map(c=>[c,b(c)]))}`:d}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
        </div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",Qs.map(c=>[c,b(c)]))}
          ${r?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):d}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):a`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?a`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:d}
        </div>
        ${e.packaging!=="gift"&&!isNaN(n)?a`<div class="muted">${B(this.hass,n/t.quantity,e.currency||null)} per stick</div>`:d}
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
    `}static{this.styles=[I,x`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};S("vitola-purchase-edit-form",de);var ti=["indoor","outdoor","covered_outdoor"],ei=["straight","v_cut","punch","none"],si=["torch","soft_flame","cedar","matches"],ii=["even","some_correction","canoe","tunnel"],ri=["flaky","medium","firm"],ni=["yes","maybe","no"],he=[1,2,3,4,5],ai=["Tight","Firm","Right","Easy","Loose"],oi=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],li=["Light","Light\u2013med","Medium","Med\u2013full","Full"],ci=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],U="new",ue=()=>({flavors:[],strength:null,body:null,notes:""}),os=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:ue(),second:ue(),final:ue()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),pe=class extends ${constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==U)return void(this._error="Pick what you're smoking.");if(this._source===U&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:s,humidor_id:r,...n}=this._v,l={...n,started_at:Zt(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:Ge(this.index.settings,this._score)};this._busy=!0;try{let c;if(this.editing)c=await g.update(this.hass,"review",this.route.id,l);else{let h=this.holdingId;!h&&this._source!==U&&Object.assign(l,{cigar_id:this.cigarId,purchase_id:s,humidor_id:r}),c=await g.logReview(this.hass,l,{holding_id:h,new_cigar:this._source===U?this._newCigar:void 0,fill_conditions:!this._fetched})}_(this,{view:"review",id:c.id},!0)}catch(c){this._error=k(c)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await g.remove(this.hass,"review",this.route.id),_(this,{view:"journal"},!0)}catch(t){this._error=k(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:n,updated_at:l,created_by:c,smoked_by:h,started_at:u,...m}=t;this._v=structuredClone({...os(),...m}),this._started=Yt(u),this._score=Lt(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.keys(t.conditions)),this._fetched=!0;return}this._v=os(),this._started=Yt(null);let e=this.index.reviewsOf()[0],s=e?.place_id&&this.index.places.get(e.place_id)||this.index.data.places[0];if(s&&(this._v={...this._v,place_id:s.id,setting:s.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":U);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await g.conditions(this.hass,{place_id:this._v.place_id,started_at:Zt(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting}),e={};for(let[s,r]of Object.entries(this._v.conditions))this._edited.has(s)&&(e[s]=r);for(let[s,r]of Object.entries(t))this._edited.has(s)||(e[s]=r);this.set("conditions",e),this._fetched=!0}catch(t){this._error=k(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let s of Object.keys(st))this._v.conditions[s]&&!e.includes(s)&&e.push(s);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let s={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete s[t];else{let r=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(r))return;s[t]={value:r,unit:s[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",s)}render(){let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,s=this.index.settings,r=Number(s.score_scale);return a`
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
              ${this.index.data.places.map(n=>a`<option value=${n.id} ?selected=${n.id===t.place_id}>${n.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${L(ti,t.setting,n=>{this.set("setting",n),this.fetchConditions()})}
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
          ${this._fetching?a`<span class="muted">Reading…</span>`:a`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>Fill from Home Assistant</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(n=>{let l=t.conditions[n];return a`<label class="field">
              ${st[n]}${l?.unit&&n!=="condition"?a` (${l.unit})`:d}
              <input
                type=${n==="condition"?"text":"number"}
                inputmode=${n==="condition"?"text":"decimal"}
                step="any"
                .value=${l?.value==null?"":String(l.value)}
                @change=${c=>this.editCondition(n,c.target.value)}
              />
              ${l?.source&&l.source!=="manual"?a`<span class="source">${n==="humidor_humidity_7d"?pt(n,l)+" \xB7 ":""}${l.source==="open-meteo"?"Open-Meteo":this.hass.states[l.source]?.attributes.friendly_name??l.source}</span>`:d}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${ht.map(n=>a`<button role="tab" aria-selected=${this._third===n?"true":"false"} @click=${()=>this._third=n}>
              ${b(n)}${t.thirds[n].flavors.length?a` <span class="chip">${t.thirds[n].flavors.length}</span>`:d}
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
        ${L(ni,t.would_buy_again,n=>this.set("would_buy_again",n))}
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
            <datalist id="drinks">${ci.map(n=>a`<option value=${n}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${L(ei,t.cut,n=>this.set("cut",n),{label:n=>n==="v_cut"?"V-cut":b(n)})}
        <div class="field-label">Light</div>
        ${L(si,t.light,n=>this.set("light",n))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${L(he,t.draw,n=>this.set("draw",n),{label:n=>ai[n-1]})}
        <div class="field-label">Burn</div>
        ${L(ii,t.burn,n=>this.set("burn",n))}
        <div class="field-label">Ash</div>
        ${L(ri,t.ash_firmness,n=>this.set("ash_firmness",n))}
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
        <h2>${w(s)}</h2>
        ${this.route.purchaseId?a`<span class="muted">Already taken out of stock.</span>`:d}
        ${this.route.cigarId?a`<span class="muted">Not from your humidors; stock is not changed.</span>`:d}
      </div>`}if(this.route.holdingId){let s=this.index.holdings.get(this.route.holdingId);return s?a`<div class="card">
        <h2>${w(this.index.cigarOf(s))}</h2>
        <span class="muted">${this.holdingText(s.id,!1)} · one stick comes out of stock when you save.</span>
      </div>`:a`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((s,r)=>w(this.index.cigarOf(s)).localeCompare(w(this.index.cigarOf(r)))),e=[...this.index.data.cigars].sort((s,r)=>w(s).localeCompare(w(r)));return a`<div class="card">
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
            ${e.map(s=>a`<option value=${"c:"+s.id} ?selected=${this._source==="c:"+s.id}>${w(s)}</option>`)}
            <option value=${U} ?selected=${this._source===U}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?a`<span class="muted">One stick comes out of stock when you save.</span>`:d}
      ${this._source.startsWith("c:")?a`<span class="muted">Stock is not changed.</span>`:d}
      ${this._source===U?a`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${s=>this._newCigar=s.target.values}
          ></vitola-cigar-fields>`:d}
    </div>`}holdingText(t,e){let s=this.index.holdings.get(t),n=[this.index.humidors.get(s.humidor_id)?.name,Ht(s.shelf,s.compartment)].filter(Boolean).join(" \xB7 ");return e?`${w(this.index.cigarOf(s))} \u2014 ${n} (${s.quantity})`:n}conditionsNote(t){if(!t)return a`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let r=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(l=>l.source==="open-meteo")?a`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:r?this.index.settings.online_weather?t.latitude==null||t.longitude==null?a`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?a`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:d:a`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:a`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",s=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&s.push(a`Link sensors to ${t.name}${e?a`, or pick a weather entity in settings,`:d} to fill these in.`),this.index.data.recorder||s.push(a` The recorder is off, so only a smoke happening now can be filled.`),s.length?a`<p class="muted">${s}</p>`:d}renderThird(t){let e=this._v.thirds[t],s=new Map(e.flavors.map(n=>[n.tag,n.intensity])),r=n=>{let l=((s.get(n)??0)+1)%4,c=e.flavors.filter(h=>h.tag!==n);l&&c.push({tag:n,intensity:l}),this.setThird(t,{flavors:c})};return a`
      <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
      ${this.index.flavorGroups.map(([n,l])=>a`<div class="group">
          <span class="group-name">${n==="mine"?"Yours":b(n.split("_").join(" / "))}</span>
          <div class="flavors">
            ${l.map(c=>{let h=s.get(c)??0;return a`<button class="flavor level-${h}" aria-pressed=${h?"true":"false"} @click=${()=>r(c)}>
                ${c}${h?a`<span class="dots">${"\u2022".repeat(h)}</span>`:d}
              </button>`})}
          </div>
        </div>`)}
      <div class="field-label">Strength</div>
      ${L(he,e.strength,n=>this.setThird(t,{strength:n}),{label:n=>oi[n-1]})}
      <div class="field-label">Body</div>
      ${L(he,e.body,n=>this.setThird(t,{body:n}),{label:n=>li[n-1]})}
      <label class="field spaced">
        Notes
        <textarea .value=${e.notes} @input=${n=>this.setThird(t,{notes:n.target.value})}></textarea>
      </label>
    `}text(t,e,s=""){return a`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${s} @input=${r=>this.set(t,r.target.value)} />
    </label>`}static{this.styles=[I,x`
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
    `]}};S("vitola-review-form",pe);var di=["Tight","Firm","Just right","Easy","Loose"],hi=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],ui=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],me=class extends ${constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return a`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),s=t.place_id?this.index.places.get(t.place_id):void 0,r=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,n=this.index.settings,l=[At(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],c=[s?.name,t.setting&&s?.setting!==t.setting?b(t.setting).toLowerCase():""],h=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":b(t.cut)],["Light",b(t.light)],["From",r?r.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,v])=>v),u=[["Draw",t.draw?di[t.draw-1]:""],["Burn",b(t.burn)],["Ash",[b(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,v])=>v),m=Object.entries(t.conditions).filter(([v,p])=>st[v]&&pt(v,p));return a`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${v=>this.go(v,t.cigar_id)}>${w(e)}</a></h2>
            <div class="muted">${l.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${c.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?a`<span class="score big">${J(n,t.score)}</span>`:d}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?a`<span class="chip">Buy again: ${t.would_buy_again}</span>`:d}
          ${t.tags.map(v=>a`<span class="chip">${v}</span>`)}
        </div>
        ${t.summary?a`<p class="summary">${t.summary}</p>`:d}
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:d}

      ${t.photo_ids.length?a`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:d}

      ${ht.some(v=>this.hasThird(t,v))?a`<div class="card">
            ${ht.filter(v=>this.hasThird(t,v)).map(v=>{let p=t.thirds[v],f=[p.strength?`strength ${hi[p.strength-1].toLowerCase()}`:"",p.body?`body ${ui[p.body-1].toLowerCase()}`:""];return a`<div class="third">
                <h3>${b(v)} third</h3>
                <div class="flavors">
                  ${[...p.flavors].sort((C,y)=>y.intensity-C.intensity).map(C=>a`<span class="flavor level-${C.intensity}">${C.tag}</span>`)}
                </div>
                ${f.some(Boolean)?a`<div class="muted">${f.filter(Boolean).join(" \xB7 ")}</div>`:d}
                ${p.notes?a`<p class="notes">${p.notes}</p>`:d}
              </div>`})}
          </div>`:d}

      ${h.length||u.length?a`<div class="card">
            ${h.length?a`<dl>${h.map(([v,p])=>a`<dt>${v}</dt><dd>${p}</dd>`)}</dl>`:d}
            ${u.length?a`<h3>Construction</h3>
                  <dl>${u.map(([v,p])=>a`<dt>${v}</dt><dd>${p}</dd>`)}</dl>`:d}
          </div>`:d}

      ${m.length?a`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${m.map(([v,p])=>a`<dt>${st[v]}</dt>
                  <dd>${pt(v,p)}${p.source==="manual"?a` <span class="muted">(typed)</span>`:d}</dd>`)}
            </dl>
          </div>`:d}

      <div class="actions">
        <button class="primary" @click=${()=>_(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,e){let s=t.thirds[e];return!!(s.flavors.length||s.strength||s.body||s.notes)}go(t,e){t.preventDefault(),_(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await g.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=k(e)}}static{this.styles=[I,x`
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
    `]}};S("vitola-review-view",me);var pi=["100","10","5"],mi={100:"100 points",10:"10 points",5:"5 stars"},ge=class extends ${constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),s=this.index.settings.custom_flavors,r=Object.values(this.index.data.flavor_wheel).flat();if(!e||s.includes(e)||r.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...s,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await g.settings(this.hass,t)}catch(e){this._error=k(e)}}async download(t){this._error="";try{await g.download(this.hass,t)}catch(e){this._error=k(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await g.importUndo(this.hass,t)}catch(e){this._error=k(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,s)=>s.created_at.localeCompare(e.created_at));return a`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>_(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let s=e.counts;return a`<div class="line static">
          <span class="grow">
            ${At(this.hass,e.created_at)}
            <span class="muted">· ${s.cigars} cigars, ${s.sticks} sticks, ${s.reviews} reviews</span>
          </span>
          ${e.undone_at?a`<span class="muted">Undone</span>`:a`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return a`
      ${this._error?a`<div class="error-box">${this._error}</div>`:d}

      <div class="card">
        <h3>Score</h3>
        ${L(pi,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>mi[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${rt(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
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
        ${this.index.data.places.map(e=>{let s=[e.temperature_entity,e.humidity_entity,e.pm25_entity].filter(Boolean).length;return a`<div class="line" @click=${()=>_(this,{view:"place-form",id:e.id})}>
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
    `}static{this.styles=[I,x`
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
    `]}};S("vitola-settings-view",ge);var R={top:10,right:10,bottom:22,left:36};function ls(o){if(o<=0)return 1;let i=10**Math.floor(Math.log10(o));for(let t of[1,2,2.5,5,10])if(o<=t*i)return t*i;return 10*i}var cs=o=>Math.abs(o)>=1e4?`${Math.round(o/1e3)}k`:Math.abs(o)>=1e3?`${Math.round(o/100)/10}k`:String(Math.round(o*10)/10),ve=class extends ${constructor(){super(...arguments);this.kind="columns";this.points=[];this.dots=[];this.yFormat=cs;this.xFormat=cs;this.hint="Tap a column to see it";this.height=160;this._width=0;this._sel=null}static{this.properties={kind:{},points:{attribute:!1},dots:{attribute:!1},yMin:{attribute:!1},yMax:{attribute:!1},xLabel:{attribute:!1},yFormat:{attribute:!1},xFormat:{attribute:!1},hint:{},height:{type:Number},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{let e=Math.floor(t[0].contentRect.width);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(t){(t.has("points")||t.has("dots"))&&(this._sel=null)}pick(t){this._sel=this._sel===t?null:t}render(){let t=this._sel!=null?(this.kind==="dots"?this.dots[this._sel]?.text:this.points[this._sel]?.text)??"":this.hint;return a`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${t}</div>
      ${this._width?this.chart():a`<div style="height:${this.height}px"></div>`}`}chart(){let t=this._width,e=this.height,s=Math.max(10,t-R.left-R.right),r=e-R.top-R.bottom,n=this.kind==="dots"?this.dots.map(f=>f.y):this.points.map(f=>f.value).filter(f=>f!=null),l=this.yMin??0,c=this.yMax??ls(Math.max(0,...n)),h=c-l||1,u=f=>R.top+r-(Math.min(c,Math.max(l,f))-l)/h*r,m=[l,l+h/2,c],v=M`${m.map(f=>M`<line class="grid" x1=${R.left} x2=${t-R.right} y1=${u(f)} y2=${u(f)}></line>
        <text class="tick" x=${R.left-6} y=${u(f)+4} text-anchor="end">${this.yFormat(f)}</text>`)}`,p;return this.kind==="dots"?p=this.dotMarks(s,u):p=this.seriesMarks(s,u,l),a`<svg width=${t} height=${e} viewBox="0 0 ${t} ${e}" role="img">
      ${v}${p}
    </svg>`}seriesMarks(t,e,s){let r=this.points.length||1,n=t/r,l=E=>R.left+n*E+n/2,c=e(s),h=Math.max(1,Math.ceil(38*r/t)),u=this.points.flatMap((E,H)=>E.major?[H]:[]),m=E=>u.length?this.points[E].major||u.every(H=>Math.abs(H-E)>=h)&&(E-u[0])%h===0:(r-1-E)%h===0,v=this.points.map((E,H)=>m(H)?M`<text class="tick" x=${l(H)} y=${this.height-6} text-anchor="middle">${E.label}</text>`:d),p=this._sel,f=this.points.map((E,H)=>M`<rect class="hit" x=${R.left+n*H} y=${R.top} width=${n} height=${c-R.top+4}
        @click=${()=>this.pick(H)}><title>${E.text}</title></rect>`);if(this.kind==="columns"){let E=Math.max(2,Math.min(28,n-2)),H=Math.min(4,E/2),vs=this.points.map(($e,ye)=>{if(!$e.value)return d;let X=e($e.value),tt=l(ye)-E/2,fs=Math.max(2,c-X),gt=Math.min(H,fs),_s=`M${tt},${c}V${X+gt}Q${tt},${X} ${tt+gt},${X}H${tt+E-gt}Q${tt+E},${X} ${tt+E},${X+gt}V${c}Z`;return M`<path class="mark ${p!=null&&p!==ye?"dim":""}" d=${_s}></path>`});return M`${vs}<line class="axis" x1=${R.left} x2=${R.left+t} y1=${c} y2=${c}></line>${v}${f}`}let C=[],y="";this.points.forEach((E,H)=>{if(E.value==null){y&&C.push(y),y="";return}y+=`${y?"L":"M"}${l(H)},${e(E.value)}`}),y&&C.push(y);let gs=this.points.map((E,H)=>E.value==null?d:M`<circle class="dot ${p===H?"on":""}" cx=${l(H)} cy=${e(E.value)} r=${p===H?6:4}></circle>`);return M`${C.map(E=>M`<path class="line" d=${E}></path>`)}${gs}${v}${f}`}dotMarks(t,e){let s=this.dots.map(h=>h.x),r=ls(Math.max(0,...s)),n=h=>R.left+h/r*t,l=[0,r/2,r],c=this._sel;return M`
      ${l.map((h,u)=>M`<text class="tick" x=${n(h)} y=${this.height-6} text-anchor=${u===0?"start":u===2?"end":"middle"}>${this.xFormat(h)}</text>`)}
      ${this.dots.map((h,u)=>M`<circle class="dot ${c===u?"on":c!=null?"dim":""}" cx=${n(h.x)} cy=${e(h.y)} r=${c===u?7:5}></circle>`)}
      ${this.dots.map((h,u)=>M`<circle class="hit" cx=${n(h.x)} cy=${e(h.y)} r="14" @click=${()=>this.pick(u)}><title>${h.text}</title></circle>`)}`}static{this.styles=x`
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
  `}};S("vitola-chart",ve);function ds(o,i){let t=i??Math.max(0,...o.map(e=>e.value));return a`<div class="bars">
    ${o.map(e=>a`<div class="bar-row ${e.click?"link":""}" @click=${e.click??d}>
        <div class="bar-label">${e.label}</div>
        <div class="bar-text">${e.text}</div>
        <svg class="bar" width="100%" height="8" aria-hidden="true">
          <rect class="bar-bg" x="0" y="0" width="100%" height="8" rx="4"></rect>
          ${e.value>0?M`<rect class="bar-fill" x="0" y="0" width="${Math.max(2,t?e.value/t*100:0)}%" height="8" rx="4"></rect>`:d}
        </svg>
      </div>`)}
  </div>`}var hs=x`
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
`;var gi=["12m","year","all"],vi={"12m":"Last 12 months",year:"This year",all:"All time"},fi=["brand","country","wrapper","strength","shape"],us={brand:"Brand",country:"Country",wrapper:"Wrapper",strength:"Strength",shape:"Shape"},_i=["brand","wrapper","strength"],ps=["<1m","1\u20133m","3\u20136m","6\u201312m","1\u20132y","2y+"],ms=8,O=(o,i,t=`${i}s`)=>`${o} ${o===1?i:t}`;function fe(o){return o>=730?`${P(o/365.25,1)} years`:o>=60?`${Math.floor(o/30.44)} months`:o>=14?`${Math.floor(o/7)} weeks`:O(o,"day")}var _e=class extends ${constructor(){super(...arguments);this._period="12m";this._error="";this._currency="";this._group="brand";this._metric="sticks";this._scoreGroup="brand";this._open=new Set;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_period:{state:!0},_stats:{state:!0},_error:{state:!0},_currency:{state:!0},_group:{state:!0},_metric:{state:!0},_scoreGroup:{state:!0},_open:{state:!0}}}updated(t){(t.has("index")||t.has("_period"))&&this.load()}async load(){let t=++this._asked;try{let e=await g.stats(this.hass,this._period);if(t!==this._asked)return;this._stats=e,this._error="",e.money.currencies.includes(this._currency)||(this._currency=e.money.currencies[0]??"")}catch(e){t===this._asked&&(this._error=k(e))}}score(t){if(t==null)return"\u2013";let e=this._stats?.score_scale??100,s=String(e===100?Math.round(t):P(t,1));return e===5?`${s} \u2605`:s}money(t,e){return B(this.hass,t,e)}get locale(){return this.hass.locale?.language||this.hass.language}bucketNames(t,e=!1){if(!t.includes("-"))return{short:t,long:t,major:!1};let[s,r]=t.split("-").map(Number),n=new Date(s,r-1,1);return{short:e&&r===1?String(s):n.toLocaleDateString(this.locale,{month:"short"}),long:n.toLocaleDateString(this.locale,{month:"long",year:"numeric"}),major:e&&r===1}}groupLabel(t,e){return e?t==="strength"||t==="shape"?b(e):e:"Not set"}toggle(t){let e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e}top(t,e,s){if(!e.length)return a`<p class="muted">Nothing yet.</p>`;let r=this._open.has(t);return a`${ds(r?e:e.slice(0,ms),s)}
    ${e.length>ms?a`<button class="link more" @click=${()=>this.toggle(t)}>
          ${r?"Show fewer":`Show all ${e.length}`}
        </button>`:d}`}render(){let t=this._stats;if(!t)return this._error?a`<div class="error-box">${this._error}</div>`:a`<p class="muted">Loading…</p>`;if(t.empty)return a`<div class="card">
        <h2>Nothing to count yet</h2>
        <p class="muted">Stats fill in as you add purchases and log smokes.</p>
        <button class="primary" @click=${()=>_(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>`;let e=t.money.currencies;return a`
      ${this._error?a`<div class="error-box">${this._error}</div>`:d}
      <div class="filters">
        ${L(gi,this._period,s=>s&&(this._period=s),{clearable:!1,label:s=>vi[s]})}
        ${e.length>1?a`<div class="row currency">
              <span class="muted">Currency</span>
              ${L(e,this._currency,s=>s&&(this._currency=s),{clearable:!1,label:s=>s})}
            </div>`:d}
      </div>
      ${this.renderCollection(t)} ${this.renderSmoking(t)} ${this.renderTaste(t)} ${this.renderMoney(t)}
      ${this.renderAging(t)}
    `}tiles(t){return a`<div class="tiles">
      ${t.map(([e,s])=>a`<div class="tile"><div class="tile-value">${s}</div><div class="muted">${e}</div></div>`)}
    </div>`}renderCollection(t){let e=t.collection,s=this._currency,r=e.value.find(c=>c.currency===s),n=this._metric==="value"&&!!s,l=e.by[this._group].map(c=>{let h=c.value[s]??0;return{label:this.groupLabel(this._group,c.key),value:n?h:c.sticks,text:[O(c.sticks,"stick"),h?this.money(h,s):""].filter(Boolean).join(" \xB7 ")}}).filter(c=>!n||c.value>0);return n&&l.sort((c,h)=>h.value-c.value),a`<section class="card">
      <h2>Collection</h2>
      <p class="muted sub">In your humidors now, at purchase price</p>
      ${this.tiles([["Sticks",e.sticks],["Cigars",e.cigars],...e.value.map(c=>[e.value.length>1?`Value, ${O(c.sticks,"stick")}`:"Value",this.money(c.amount,c.currency)])])}
      ${e.unpriced_sticks?a`<p class="muted">${O(e.unpriced_sticks,"stick")} without a price.</p>`:d}
      ${e.sticks?a`<div class="pickers">
              ${L(fi,this._group,c=>c&&(this._group=c),{clearable:!1,label:c=>us[c]})}
              ${r?L(["sticks","value"],this._metric,c=>c&&(this._metric=c),{clearable:!1,label:c=>c==="sticks"?"Sticks":`Value (${s})`}):d}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`,l)}`:a`<p class="muted">No sticks in your humidors.</p>`}
    </section>`}renderSmoking(t){let e=t.smoking,s=t.buckets.map(c=>this.bucketNames(c,t.buckets.length>12)),r=e.series.map((c,h)=>({label:s[h].short,major:s[h].major,value:c.smokes,text:`${s[h].long}: ${O(c.smokes,"smoke")}`})),n=e.series.map((c,h)=>({label:s[h].short,major:s[h].major,value:c.average_score,text:c.average_score==null?`${s[h].long}: no scores`:`${s[h].long}: average ${this.score(c.average_score)}`})),l=t.bucket==="year"?"year":"month";return a`<section class="card">
      <h2>Smoking</h2>
      ${this.tiles([["Smokes",e.smokes],["Average score",this.score(e.average_score)],["From your humidors",e.from_stock],["Elsewhere",e.elsewhere]])}
      ${e.smokes?a`
            <h3>Smokes per ${l}</h3>
            <vitola-chart kind="columns" .points=${r} .yFormat=${c=>String(Math.round(c))}></vitola-chart>
            ${e.scored?a`<h3>Average score per ${l}</h3>${this.scoreLine(n)}`:d}
            <h3>Places</h3>
            ${this.top("places",e.places.map(c=>({label:c.key?c.label||"Removed place":"No place",value:c.smokes,text:O(c.smokes,"smoke")})))}
            ${e.settings.some(c=>c.key)?a`<h3>Indoor or outdoor</h3>
                  ${this.top("settings",e.settings.map(c=>({label:c.key?b(c.key):"Not set",value:c.smokes,text:O(c.smokes,"smoke")})))}`:d}
            <h3>Pairings</h3>
            ${this.top("pairings",e.pairings.map(c=>({label:c.label,value:c.smokes,text:O(c.smokes,"smoke")})))}
          `:a`<p class="muted">No smokes in this period.</p>`}
    </section>`}scoreAxis(t){let e=this._stats.score_scale,s=e/10;return{yMin:t.length?Math.max(0,Math.floor((Math.min(...t)-s)/s)*s):0,yMax:e,yFormat:n=>String(P(n,e===100?0:1))}}scoreLine(t,e="Tap a point to see it"){let s=this.scoreAxis(t.map(r=>r.value).filter(r=>r!=null));return a`<vitola-chart
      kind="line"
      hint=${e}
      .points=${t}
      .yMin=${s.yMin}
      .yMax=${s.yMax}
      .yFormat=${s.yFormat}
    ></vitola-chart>`}scoreDots(t,e,s){let r=this.scoreAxis(t.map(n=>n.y));return a`<vitola-chart
      kind="dots"
      hint=${e}
      .dots=${t}
      .xFormat=${s??(n=>String(P(n,1)))}
      .yMin=${r.yMin}
      .yMax=${r.yMax}
      .yFormat=${r.yFormat}
    ></vitola-chart>`}renderTaste(t){let e=t.taste,s=t.score_scale,r=e.score_by[this._scoreGroup].filter(n=>n.average_score!=null).map(n=>({label:this.groupLabel(this._scoreGroup,n.key),value:n.average_score??0,text:`${this.score(n.average_score)} \xB7 ${O(n.smokes,"smoke")}`}));return a`<section class="card">
      <h2>Taste</h2>
      <h3>Flavors you noted most</h3>
      ${e.flavors.length?a`<p class="muted sub">In ${O(e.reviews_with_flavors,"smoke")} with flavors</p>
            ${this.top("flavors",e.flavors.map(n=>({label:n.label,value:n.reviews,text:O(n.reviews,"smoke")})))}`:a`<p class="muted">No flavors noted in this period.</p>`}
      <h3>Average score by</h3>
      <div class="pickers">
        ${L(_i,this._scoreGroup,n=>n&&(this._scoreGroup=n),{clearable:!1,label:n=>us[n]})}
      </div>
      ${r.length?this.top(`score-${this._scoreGroup}`,r,s):a`<p class="muted">No scored smokes in this period.</p>`}
    </section>`}renderMoney(t){let e=t.money,s=this._currency,r=e.per_currency.find(u=>u.currency===s),n=t.buckets.map(u=>this.bucketNames(u,t.buckets.length>12)),l=e.series[s],c=e.best_value.filter(u=>u.currency===s&&u.average_score!=null),h=t.bucket==="year"?"year":"month";return a`<section class="card">
      <h2>Money</h2>
      <p class="muted sub">At purchase price${e.currencies.length>1?a`, in ${s}`:d}</p>
      ${r?a`${this.tiles([["Spent",this.money(r.spent,s)],["Sticks bought",r.sticks],["Per stick",r.per_stick!=null?this.money(r.per_stick,s):"\u2013"]])}
            <h3>Spend per ${h}</h3>
            <vitola-chart
              kind="columns"
              .points=${l.map((u,m)=>({label:n[m].short,major:n[m].major,value:u,text:`${n[m].long}: ${this.money(u,s)}`}))}
            ></vitola-chart>`:a`<p class="muted">No priced purchases in this period.</p>`}
      ${e.unpriced_purchases?a`<p class="muted">${O(e.unpriced_purchases,"purchase")} without a price left out.</p>`:d}
      <h3>Best value</h3>
      ${c.length?a`<p class="muted sub">Average score against price per stick; the list is ranked by score for the money.</p>
            ${c.length>1?this.scoreDots(c.map(u=>({x:u.price_per_stick,y:u.average_score,text:`${w(this.index.cigars.get(u.cigar_id))}: ${this.score(u.average_score)} at ${this.money(u.price_per_stick,s)}`})),"Tap a dot to see it; further up and left is better value"):d}
            ${this.top("best",c.map(u=>({label:w(this.index.cigars.get(u.cigar_id)),value:u.value??0,text:`${this.score(u.average_score)} \xB7 ${this.money(u.price_per_stick,s)}`,click:()=>_(this,{view:"cigar",id:u.cigar_id})})))}`:a`<p class="muted">Score a smoke of a cigar you paid for to see it here.</p>`}
    </section>`}renderAging(t){let e=t.aging,s=e.stock.map((l,c)=>({label:ps[c],value:l.sticks,text:`${l.label}: ${O(l.sticks,"stick")}`})),r=e.score_by_rest.some(l=>l.average_score!=null),n=e.score_by_rest.map((l,c)=>({label:ps[c],value:l.average_score,text:l.average_score==null?`${l.label}: no scored smokes`:`${l.label}: average ${this.score(l.average_score)} from ${O(l.smokes,"smoke")}`}));return a`<section class="card">
      <h2>Aging</h2>
      <h3>How long your sticks have rested</h3>
      ${t.collection.sticks?a`${e.median_days!=null?a`<p class="muted sub">Half have rested ${fe(e.median_days)} or more; the oldest ${fe(e.oldest_days??0)}.</p>`:d}
            <vitola-chart kind="columns" .points=${s} .yFormat=${l=>String(Math.round(l))}></vitola-chart>`:a`<p class="muted">No sticks in your humidors.</p>`}
      <h3>Score by rest when smoked</h3>
      ${r?a`<p class="muted sub">Smokes from your humidors, by how long the stick had rested</p>
            ${this.scoreLine(n)}
            ${e.points.length>=3?a`<h3>Each smoke: score against days rested</h3>
                  ${this.scoreDots(e.points.map(l=>({x:l.days,y:l.score,text:`${w(this.index.cigars.get(l.cigar_id))}: ${this.score(l.score)} after ${fe(l.days)}`})),"Tap a dot to see it",l=>`${Math.round(l)} d`)}`:d}`:a`<p class="muted">No scored smokes from your humidors in this period.</p>`}
    </section>`}static{this.styles=[I,hs,x`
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
    `]}};S("vitola-stats-view",_e);var be=class extends ${constructor(){super(...arguments);this.narrow=!1;this._error=""}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=g.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=k(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new It(await g.data(this.hass)),this._error=""}catch(t){this._error=k(t)}}get current(){return Ye(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return w(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"journal":case"stats":return"Vitola";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?w(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke"}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal"||t.view==="stats";return a`
      <header>
        ${e?a`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:a`<button class="icon" aria-label="Back" @click=${()=>T(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?a`<button class="icon" aria-label="Settings" @click=${()=>_(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:d}
      </header>
      ${e?a`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>_(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>_(this,{view:"journal"},!0)}>Journal</button>
            <button role="tab" aria-selected=${t.view==="stats"?"true":"false"} @click=${()=>_(this,{view:"stats"},!0)}>Stats</button>
          </nav>`:d}
      <main>
        ${this._error?a`<div class="error-box">${this._error}</div>`:d}
        ${this._index?this.renderView(t,this._index):this._error?d:a`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderFab(t){let e=this._index;if(!e)return d;let s=a`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?a`<button class="fab primary" @click=${()=>_(this,{view:"purchase"})}>${s} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?a`<button class="fab primary" @click=${()=>_(this,{view:"review-form"})}>${s} Log a smoke</button>`:d}renderView(t,e){switch(t.view){case"humidors":return a`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return a`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return a`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
        ></vitola-purchase-form>`;case"purchase-edit":return a`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return a`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return a`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"journal":return a`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"stats":return a`<vitola-stats-view .hass=${this.hass} .index=${e}></vitola-stats-view>`;case"import":return a`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return a`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return a`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"review":return a`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"review-form":return Fe(this.route?.path??"",a`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[I,x`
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
    `]}};S("vitola-panel",be);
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
