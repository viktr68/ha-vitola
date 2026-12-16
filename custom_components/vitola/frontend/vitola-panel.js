function k(n,s){customElements.get(n)||customElements.define(n,s)}var qt=globalThis,Wt=qt.ShadowRoot&&(qt.ShadyCSS===void 0||qt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,me=Symbol(),ci=new WeakMap,Et=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(Wt&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=ci.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&ci.set(t,s))}return s}toString(){return this.cssText}},hi=n=>new Et(typeof n=="string"?n:n+"",void 0,me),x=(n,...s)=>{let t=n.length===1?n[0]:s.reduce((e,i,r)=>e+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new Et(t,n,me)},ui=(n,s)=>{if(Wt)n.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=qt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,n.appendChild(e)}},ge=Wt?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return hi(t)})(n):n;var{is:_s,defineProperty:fs,getOwnPropertyDescriptor:bs,getOwnPropertyNames:$s,getOwnPropertySymbols:ys,getPrototypeOf:xs}=Object,jt=globalThis,pi=jt.trustedTypes,ws=pi?pi.emptyScript:"",ks=jt.reactiveElementPolyfillSupport,Ct=(n,s)=>n,ve={toAttribute(n,s){switch(s){case Boolean:n=n?ws:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let t=n;switch(s){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},gi=(n,s)=>!_s(n,s),mi={attribute:!0,type:String,converter:ve,reflect:!1,useDefault:!1,hasChanged:gi};Symbol.metadata??=Symbol("metadata"),jt.litPropertyMetadata??=new WeakMap;var tt=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=mi){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&fs(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:r}=bs(this.prototype,s)??{get(){return this[t]},set(l){this[t]=l}};return{get:i,set(l){let o=i?.call(this);r?.call(this,l),this.requestUpdate(s,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??mi}static _$Ei(){if(this.hasOwnProperty(Ct("elementProperties")))return;let s=xs(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(Ct("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ct("properties"))){let t=this.properties,e=[...$s(t),...ys(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(ge(i))}else s!==void 0&&t.push(ge(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ui(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:ve).toAttribute(t,e.type);this._$Em=s,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let r=e.getPropertyOptions(i),l=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:ve;this._$Em=i;let o=l.fromAttribute(t,r.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(s,t,e,i=!1,r){if(s!==void 0){let l=this.constructor;if(i===!1&&(r=this[s]),e??=l.getPropertyOptions(s),!((e.hasChanged??gi)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(l._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:r},l){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,l??t??this[s]),r!==!0||l!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,r]of e){let{wrapped:l}=r,o=this[i];l!==!0||this._$AL.has(i)||o===void 0||this.C(i,void 0,r,o)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};tt.elementStyles=[],tt.shadowRootOptions={mode:"open"},tt[Ct("elementProperties")]=new Map,tt[Ct("finalized")]=new Map,ks?.({ReactiveElement:tt}),(jt.reactiveElementVersions??=[]).push("2.1.2");var fe=globalThis,vi=n=>n,Ut=fe.trustedTypes,_i=Ut?Ut.createPolicy("lit-html",{createHTML:n=>n}):void 0,be="$lit$",et=`lit$${Math.random().toFixed(9).slice(2)}$`,$e="?"+et,Ss=`<${$e}>`,ht=document,Lt=()=>ht.createComment(""),At=n=>n===null||typeof n!="object"&&typeof n!="function",ye=Array.isArray,wi=n=>ye(n)||typeof n?.[Symbol.iterator]=="function",_e=`[ 	
\f\r]`,Ht=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,fi=/-->/g,bi=/>/g,dt=RegExp(`>|${_e}(?:([^\\s"'>=/]+)(${_e}*=${_e}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$i=/'/g,yi=/"/g,ki=/^(?:script|style|textarea|title)$/i,xe=n=>(s,...t)=>({_$litType$:n,strings:s,values:t}),a=xe(1),A=xe(2),Fr=xe(3),ut=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),xi=new WeakMap,ct=ht.createTreeWalker(ht,129);function Si(n,s){if(!ye(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return _i!==void 0?_i.createHTML(s):s}var Ii=(n,s)=>{let t=n.length-1,e=[],i,r=s===2?"<svg>":s===3?"<math>":"",l=Ht;for(let o=0;o<t;o++){let d=n[o],h,u,m=-1,v=0;for(;v<d.length&&(l.lastIndex=v,u=l.exec(d),u!==null);)v=l.lastIndex,l===Ht?u[1]==="!--"?l=fi:u[1]!==void 0?l=bi:u[2]!==void 0?(ki.test(u[2])&&(i=RegExp("</"+u[2],"g")),l=dt):u[3]!==void 0&&(l=dt):l===dt?u[0]===">"?(l=i??Ht,m=-1):u[1]===void 0?m=-2:(m=l.lastIndex-u[2].length,h=u[1],l=u[3]===void 0?dt:u[3]==='"'?yi:$i):l===yi||l===$i?l=dt:l===fi||l===bi?l=Ht:(l=dt,i=void 0);let p=l===dt&&n[o+1].startsWith("/>")?" ":"";r+=l===Ht?d+Ss:m>=0?(e.push(h),d.slice(0,m)+be+d.slice(m)+et+p):d+et+(m===-2?o:p)}return[Si(n,r+(n[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},Pt=class n{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let r=0,l=0,o=s.length-1,d=this.parts,[h,u]=Ii(s,t);if(this.el=n.createElement(h,e),ct.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=ct.nextNode())!==null&&d.length<o;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(be)){let v=u[l++],p=i.getAttribute(m).split(et),w=/([.?@])?(.*)/.exec(v);d.push({type:1,index:r,name:w[2],strings:p,ctor:w[1]==="."?Gt:w[1]==="?"?Kt:w[1]==="@"?Yt:mt}),i.removeAttribute(m)}else m.startsWith(et)&&(d.push({type:6,index:r}),i.removeAttribute(m));if(ki.test(i.tagName)){let m=i.textContent.split(et),v=m.length-1;if(v>0){i.textContent=Ut?Ut.emptyScript:"";for(let p=0;p<v;p++)i.append(m[p],Lt()),ct.nextNode(),d.push({type:2,index:++r});i.append(m[v],Lt())}}}else if(i.nodeType===8)if(i.data===$e)d.push({type:2,index:r});else{let m=-1;for(;(m=i.data.indexOf(et,m+1))!==-1;)d.push({type:7,index:r}),m+=et.length-1}r++}}static createElement(s,t){let e=ht.createElement("template");return e.innerHTML=s,e}};function pt(n,s,t=n,e){if(s===ut)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,r=At(s)?void 0:s._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=pt(n,i._$AS(n,s.values),i,e)),s}var Vt=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??ht).importNode(t,!0);ct.currentNode=i;let r=ct.nextNode(),l=0,o=0,d=e[0];for(;d!==void 0;){if(l===d.index){let h;d.type===2?h=new bt(r,r.nextSibling,this,s):d.type===1?h=new d.ctor(r,d.name,d.strings,this,s):d.type===6&&(h=new Jt(r,this,s)),this._$AV.push(h),d=e[++o]}l!==d?.index&&(r=ct.nextNode(),l++)}return ct.currentNode=ht,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},bt=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=pt(this,s,t),At(s)?s===c||s==null||s===""?(this._$AH!==c&&this._$AR(),this._$AH=c):s!==this._$AH&&s!==ut&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):wi(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==c&&At(this._$AH)?this._$AA.nextSibling.data=s:this.T(ht.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=Pt.createElement(Si(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new Vt(i,this),l=r.u(this.options);r.p(t),this.T(l),this._$AH=r}}_$AC(s){let t=xi.get(s.strings);return t===void 0&&xi.set(s.strings,t=new Pt(s)),t}k(s){ye(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let r of s)i===t.length?t.push(e=new n(this.O(Lt()),this.O(Lt()),this,this.options)):e=t[i],e._$AI(r),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=vi(s).nextSibling;vi(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},mt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,r){this.type=1,this._$AH=c,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=c}_$AI(s,t=this,e,i){let r=this.strings,l=!1;if(r===void 0)s=pt(this,s,t,0),l=!At(s)||s!==this._$AH&&s!==ut,l&&(this._$AH=s);else{let o=s,d,h;for(s=r[0],d=0;d<r.length-1;d++)h=pt(this,o[e+d],t,d),h===ut&&(h=this._$AH[d]),l||=!At(h)||h!==this._$AH[d],h===c?s=c:s!==c&&(s+=(h??"")+r[d+1]),this._$AH[d]=h}l&&!i&&this.j(s)}j(s){s===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Gt=class extends mt{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===c?void 0:s}},Kt=class extends mt{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==c)}},Yt=class extends mt{constructor(s,t,e,i,r){super(s,t,e,i,r),this.type=5}_$AI(s,t=this){if((s=pt(this,s,t,0)??c)===ut)return;let e=this._$AH,i=s===c&&e!==c||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,r=s!==c&&(e===c||i);i&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Jt=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){pt(this,s)}},Ti={M:be,P:et,A:$e,C:1,L:Ii,R:Vt,D:wi,V:pt,I:bt,H:mt,N:Kt,U:Yt,B:Gt,F:Jt},Is=fe.litHtmlPolyfillSupport;Is?.(Pt,bt),(fe.litHtmlVersions??=[]).push("3.3.3");var Ei=(n,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let r=t?.renderBefore??null;e._$litPart$=i=new bt(s.insertBefore(Lt(),r),r,void 0,t??{})}return i._$AI(n),i};var we=globalThis,b=class extends tt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Ei(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ut}};b._$litElement$=!0,b.finalized=!0,we.litElementHydrateSupport?.({LitElement:b});var Ts=we.litElementPolyfillSupport;Ts?.({LitElement:b});(we.litElementVersions??=[]).push("4.2.2");var Ci=n=>(...s)=>({_$litDirective$:n,values:s}),Zt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var{I:ia}=Ti;var Es={},Hi=(n,s=Es)=>n._$AH=s;var ke=Ci(class extends Zt{constructor(){super(...arguments),this.key=c}render(n,s){return this.key=n,s}update(n,[s,t]){return s!==this.key&&(Hi(n),this.key=s),t}});function rt(n){return n?.band_photo_id??n?.photo_ids?.[0]}var gt=["first","second","final"],Se=8*1024*1024,_={data:n=>n.callWS({type:"vitola/data"}),subscribe:(n,s)=>n.connection.subscribeMessage(s,{type:"vitola/subscribe"}),create:(n,s,t)=>n.callWS({type:"vitola/create",record_type:s,values:t}),update:(n,s,t,e)=>n.callWS({type:"vitola/update",record_type:s,record_id:t,values:e}),remove:(n,s,t)=>n.callWS({type:"vitola/delete",record_type:s,record_id:t}),addPurchase:(n,s,t,e)=>n.callWS({type:"vitola/add_purchase",purchase:s,placements:t,...e?{new_cigar:e}:{}}),addOrder:(n,s)=>n.callWS({type:"vitola/add_order",lines:s}),move:(n,s,t,e,i,r)=>n.callWS({type:"vitola/move",holding_id:s,humidor_id:t,shelf:e,compartment:i,quantity:r}),takeOut:(n,s,t,e,i)=>n.callWS({type:"vitola/remove",holding_id:s,quantity:t,reason:e,...i?{to:i}:{}}),adjust:(n,s,t)=>n.callWS({type:"vitola/adjust",holding_id:s,quantity:t}),logReview:(n,s,t={})=>n.callWS({type:"vitola/log_review",review:s,...t}),conditions:(n,s)=>n.callWS({type:"vitola/conditions",...s}),smokeStart:(n,s)=>n.callWS({type:"vitola/smoke/start",...s}),smokeUpdate:(n,s,t)=>n.callWS({type:"vitola/smoke/update",session_id:s,values:t}),smokeMark:(n,s,t)=>n.callWS({type:"vitola/smoke/mark",session_id:s,third:t}),smokeFinish:(n,s,t)=>n.callWS({type:"vitola/smoke/finish",session_id:s,...t!=null?{duration_min:t}:{}}),smokeCancel:(n,s)=>n.callWS({type:"vitola/smoke/cancel",session_id:s}),settings:(n,s)=>n.callWS({type:"vitola/settings",values:s}),stats:(n,s)=>n.callWS({type:"vitola/stats",period:s}),readLink:(n,s)=>n.callWS({type:"vitola/read_link",url:s}),linkImage:(n,s)=>n.callWS({type:"vitola/link_image",url:s}),importStart:n=>n.callWS({type:"vitola/import/start"}),importPreview:(n,s)=>n.callWS({type:"vitola/import/preview",session:s}),importCommit:(n,s,t)=>n.callWS({type:"vitola/import/commit",session:s,...t}),importCancel:(n,s)=>n.callWS({type:"vitola/import/cancel",session:s}),importUndo:(n,s)=>n.callWS({type:"vitola/import/undo",import_id:s}),async importFile(n,s,t,e){for(let i=0;i<t.size||i===0;i+=Se){let r=t.slice(i,i+Se),l=`/api/vitola/import/${s}?name=${encodeURIComponent(t.name)}&offset=${i}`,o=await n.fetchWithAuth(l,{method:"POST",body:r});if(!o.ok){let d=await o.json().catch(()=>({}));throw new Error(d.message||o.statusText)}if(e(Math.min(i+Se,t.size)),t.size===0)break}},async download(n,s){let{path:t}=await n.callWS({type:"auth/sign_path",path:`/api/vitola/export/${s}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(n,s,t,e="photo.jpg"){let i=new FormData;i.append("file",s,e),i.append("kind",t);let r=await n.fetchWithAuth("/api/vitola/photos",{method:"POST",body:i});if(!r.ok){let l=await r.json().catch(()=>({}));throw new Error(l.message||(r.status===413?"The photo is too large":r.statusText))}return r.json()}},Qt=class{constructor(s){this.data=s;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;s.humidors.forEach(t=>this.humidors.set(t.id,t)),s.stores.forEach(t=>this.stores.set(t.id,t)),s.cigars.forEach(t=>this.cigars.set(t.id,t)),s.purchases.forEach(t=>this.purchases.set(t.id,t)),s.places.forEach(t=>this.places.set(t.id,t)),s.reviews.forEach(t=>this.reviews.set(t.id,t)),s.photos.forEach(t=>this.photos.set(t.id,t)),s.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(s){return this.data.reviews.filter(t=>!s||t.cigar_id===s).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(s){let t=s.filter(e=>e.score!=null);return t.length?t.reduce((e,i)=>e+(i.score??0),0)/t.length:null}get flavorGroups(){let s=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...s,["mine",t]]:s}cigarOf(s){let t=this.purchases.get(s.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(s){return this.data.holdings.filter(t=>t.humidor_id===s)}holdingsOf(s){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===s)}stock(s){return this.holdingsOf(s).reduce((t,e)=>t+e.quantity,0)}sessionsFor(s){return(this.data.sessions??[]).filter(t=>t.smoked_by==null||t.smoked_by===s)}defaultPlace(s){let t=this.data.places.filter(o=>o.is_home),e=o=>t.find(d=>d.id===o.place_id),i=this.reviewsOf(),r=i.find(o=>o.smoked_by===s&&e(o)),l=i.find(o=>e(o));return r&&e(r)||l&&e(l)||t.find(o=>o.setting==="indoor")||t[0]}};var $=n=>n?[n.brand,n.line,n.vitola_name].filter(Boolean).join(" "):"Unknown cigar",Ie=n=>n.config.unit_system.length==="mi";function $t(n,s){return s==null?"":Ie(n)?`${z(s/25.4,2)}\u2033`:`${z(s,0)} mm`}function te(n,s){return[$t(n,s.length_mm),s.ring_gauge?`${s.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var z=(n,s)=>{let t=10**s;return Math.round(n*t)/t},f=n=>n?n.replace(/_/g," ").replace(/^\w/,s=>s.toUpperCase()):"";function Cs(n){return n.into_humidor_on||n.received_on||n.ordered_on||n.created_at.slice(0,10)}function Li(n){let s=new Date(Cs(n)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-s.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function j(n,s,t){if(s==null)return"";try{return new Intl.NumberFormat(n.locale?.language||n.language,{style:"currency",currency:t||n.config.currency||"USD"}).format(s)}catch{return`${s} ${t??""}`.trim()}}function P(n,s){return s?new Date(s+"T00:00:00").toLocaleDateString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric"}):""}var yt=()=>{let n=new Date,s=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${s(n.getMonth()+1)}-${s(n.getDate())}`},Ai=n=>{try{return new URL(n).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function y(n){return n&&typeof n=="object"&&"message"in n?String(n.message):String(n)}function G(n,s){if(s==null)return"";let t=Number(n.score_scale),e=z(s*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var ee=(n,s)=>s==null?null:z(s*Number(n.score_scale)/100,1),Pi=(n,s)=>s==null?null:s*100/Number(n.score_scale),Xt=n=>String(n).padStart(2,"0");function Mt(n){let s=n?new Date(n):new Date;return`${s.getFullYear()}-${Xt(s.getMonth()+1)}-${Xt(s.getDate())}T${Xt(s.getHours())}:${Xt(s.getMinutes())}`}var Rt=n=>new Date(n).toISOString();function at(n,s){return s?new Date(s).toLocaleString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var xt={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function Nt(n,s){if(s.value==null||s.value==="")return"";if(n==="condition")return f(String(s.value).replace(/-/g,"_"));let t=s.unit?s.unit==="%"||s.unit.startsWith("\xB0")?s.unit:` ${s.unit}`:"",e=`${s.value}${t}`;return s.min!=null&&s.max!=null&&s.min!==s.max&&(e+=` (${s.min}\u2013${s.max})`),e}var Mi=["days","weeks","months"],Hs=14,Ls=864e5,vt=n=>new Date(n+"T00:00:00"),Ri=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ie=(n,s)=>Math.round((s.getTime()-n.getTime())/Ls),Ni=()=>vt(Ri(new Date));function Ee(n,s,t){if(t==="days"||t==="weeks"){let o=new Date(n);return o.setDate(o.getDate()+s*(t==="weeks"?7:1)),o}let e=n.getMonth()+s,i=n.getFullYear()+Math.floor(e/12),r=e%12,l=new Date(i,r+1,0).getDate();return new Date(i,r,Math.min(n.getDate(),l))}var Ce=n=>n.into_humidor_on||n.received_on||n.ordered_on||n.created_at.slice(0,10);function wt(n){return n.aging_goal?Ri(Ee(vt(Ce(n)),n.aging_goal,n.aging_goal_unit||"months")):null}function J(n){let s=wt(n);if(!s)return null;let t=Ni();return t>=vt(s)?"ready":ie(vt(Ce(n)),t)<Hs?"fresh":"resting"}function U(n,s){let t=s.replace(/s$/,"");return`${n} ${n===1?t:s}`}function Te(n){if(n>=365){let s=Math.floor(n/365),t=Math.floor((n-s*365)/30.44);return[U(s,"years"),t?U(t,"months"):""].filter(Boolean).join(" ")}return n>=60?U(Math.floor(n/30.44),"months"):n>=14?U(Math.floor(n/7),"weeks"):U(n,"days")}function Oi(n,s){return n?.aging_goal?{aging_goal:n.aging_goal,aging_goal_unit:n.aging_goal_unit??"months"}:s.default_aging_goal?{aging_goal:s.default_aging_goal,aging_goal_unit:s.default_aging_goal_unit??"weeks"}:{aging_goal:null,aging_goal_unit:"months"}}function se(n,s){let t=Ni(),e=Math.max(0,ie(vt(Ce(s)),t)),i=e===0?"into the humidor today":`rested ${Te(e)}`,r=s.box_date?` \xB7 box ${Te(Math.max(0,ie(vt(s.box_date),t)))} old`:"",l=wt(s);if(!l)return`${Li(s)}${r}`;let o=U(s.aging_goal,s.aging_goal_unit),d=ie(t,vt(l));return d<=0?`since ${P(n,l)} \xB7 ${i} (goal ${o})${r}`:`ready on ${P(n,l)}, ${Te(d)} left \xB7 ${i} of ${o}${r}`}var As={fresh:"Fresh",resting:"Resting",ready:"Ready"};function Z(n){return n?a`<span class="aging ${n}">${As[n]}</span>`:c}function re(n){for(let s of["ready","resting","fresh"])if(n.includes(s))return s;return null}function nt(n,s,t,e="None"){return a`<label class="field goal">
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
        ${Mi.map(i=>a`<option value=${i} ?selected=${s.unit===i}>${i}</option>`)}
      </select>
    </span>
  </label>`}function Q(n,s){let t=parseInt(n,10);return{aging_goal:t>0?t:null,aging_goal_unit:Mi.includes(s)?s:"months"}}var S=x`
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
`;var Ps=24*3600,Ms=12*3600*1e3,He=new Map;function Di(n,s,t){let e=`/api/vitola/photos/${s}${t==="thumb"?"/thumb":""}`,i=He.get(e);if(i&&Date.now()-i.at<Ms)return i.url;let r=n.callWS({type:"auth/sign_path",path:e,expires:Ps}).then(l=>l.path);return r.catch(()=>He.delete(e)),He.set(e,{at:Date.now(),url:r}),r}var Rs=/image\/avif/i,Ns=15*1024*1024;async function Os(n){if(!Rs.test(n.type)&&n.size<=Ns)return n;try{return await Ds(n)}catch{return n}}async function Ds(n){let s=await createImageBitmap(n),t=Math.min(1,3e3/Math.max(s.width,s.height)),e=document.createElement("canvas");return e.width=Math.round(s.width*t),e.height=Math.round(s.height*t),e.getContext("2d").drawImage(s,0,0,e.width,e.height),new Promise((i,r)=>e.toBlob(l=>l?i(l):r(new Error("Could not read the photo")),"image/jpeg",.9))}var Le=class extends b{constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Di(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await Di(this.hass,this.photoId,"full")}render(){return a`
      ${this._src?a`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:a`<div class="blank"></div>`}
      ${this._full?a`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:c}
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
  `}};k("vitola-photo",Le);var Ae=class extends b{constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,i=[...e.files??[]];this.max&&(i=i.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let r of i){this._busy++;try{let l=await _.upload(this.hass,await Os(r),this.kind,r.name);this.emit([...this.photoIds,l.id])}catch(l){this._error=y(l)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?c:a`
      <div class="grid">
        ${this.photoIds.map(t=>a`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?a`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(e=>e!==t))}>✕</button>`:c}
          </div>`)}
        ${this._busy?a`<div class="cell busy muted">Uploading…</div>`:c}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?a`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:c}
      </div>
      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
    `}static{this.styles=[S,x`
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
    `]}};k("vitola-photos",Ae);var Me=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],Bs=["triple_cap","pigtail","flag","sweet_tip"],zs=["mild","mild_medium","medium","medium_full","full"],Pe=class extends b{constructor(){super(...arguments);this.values={}}static{this.properties={hass:{attribute:!1},values:{attribute:!1}}}set(t,e){this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}text(t,e,i="",r=!1){return a`<label class="field ${r?"wide":""}">
      ${e}
      <input
        .value=${this.values[t]??""}
        placeholder=${i}
        @input=${l=>this.set(t,l.target.value)}
      />
    </label>`}select(t,e,i,r="\u2014"){let l=this.values[t]??"";return a`<label class="field">
      ${e}
      <select @change=${o=>this.set(t,o.target.value||null)}>
        <option value="" ?selected=${!l}>${r}</option>
        ${i.map(o=>a`<option value=${o} ?selected=${o===l}>${f(o)}</option>`)}
      </select>
    </label>`}render(){let t=Ie(this.hass),e=this.values.length_mm,i=e==null?"":String(t?z(e/25.4,3):z(e,1));return a`<div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",Me)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${i}
          @input=${r=>{let l=r.target.value,o=parseFloat(l);this.set("length_mm",l===""||isNaN(o)?null:z(t?o*25.4:o,1))}}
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
          @change=${r=>this.set("filler",r.target.value.split(",").map(l=>l.trim()).filter(Boolean))}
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
          @input=${r=>{let l=parseInt(r.target.value,10);this.set("low_stock_threshold",isNaN(l)?null:l)}}
        />
      </label>
      ${nt("Rest goal for new purchases",{amount:this.values.aging_goal==null?"":String(this.values.aging_goal),unit:this.values.aging_goal_unit??"months"},(r,l)=>{let o=Q(r,l);this.values={...this.values,...o},this.dispatchEvent(new Event("change"))},"Settings' default")}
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
    </div>`}static{this.styles=[S,x`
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
    `]}};k("vitola-cigar-fields",Pe);var Fs="/vitola";function qs(n){switch(n.view){case"humidors":return"";case"cigar":return`/cigar/${n.id}`;case"purchase":return n.wishlistId?`/purchase/wishlist/${n.wishlistId}`:n.cigarId?`/purchase/cigar/${n.cigarId}`:n.humidorId?`/purchase/humidor/${n.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${n.id}/edit`;case"humidor-form":return n.id?`/humidor/${n.id}`:"/humidor/new";case"climate":return`/humidor/${n.id}/climate`;case"cigar-form":return`/cigar/${n.id}/edit`;case"journal":return"/journal";case"stats":return"/stats";case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return n.id?`/place/${n.id}`:"/place/new";case"review":return`/review/${n.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${n.id}`;case"review-form":return n.id?`/review/${n.id}/edit`:n.holdingId?`/review/new/holding/${n.holdingId}`:n.purchaseId?`/review/new/purchase/${n.purchaseId}${n.humidorId?`/${n.humidorId}`:""}`:n.cigarId?`/review/new/cigar/${n.cigarId}`:"/review/new"}}function Bi(n){let s=n.split("/").filter(Boolean);return s[0]==="cigar"&&s[1]?s[2]==="edit"?{view:"cigar-form",id:s[1]}:{view:"cigar",id:s[1]}:s[0]==="purchase"?s[1]==="cigar"&&s[2]?{view:"purchase",cigarId:s[2]}:s[1]==="wishlist"&&s[2]?{view:"purchase",wishlistId:s[2]}:s[1]==="humidor"&&s[2]?{view:"purchase",humidorId:s[2]}:s[1]&&s[2]==="edit"?{view:"purchase-edit",id:s[1]}:{view:"purchase"}:s[0]==="journal"?{view:"journal"}:s[0]==="stats"?{view:"stats"}:s[0]==="pick"?{view:"pick"}:s[0]==="smoke"&&s[1]?{view:"smoke",id:s[1]}:s[0]==="wishlist"?s[1]==="add"?{view:"wishlist-add"}:{view:"wishlist"}:s[0]==="settings"?s[1]==="import"?{view:"import"}:{view:"settings"}:s[0]==="place"&&s[1]?s[1]==="new"?{view:"place-form"}:{view:"place-form",id:s[1]}:s[0]==="review"&&s[1]==="new"?s[2]==="holding"&&s[3]?{view:"review-form",holdingId:s[3]}:s[2]==="purchase"&&s[3]?{view:"review-form",purchaseId:s[3],humidorId:s[4]}:s[2]==="cigar"&&s[3]?{view:"review-form",cigarId:s[3]}:{view:"review-form"}:s[0]==="review"&&s[1]?s[2]==="edit"?{view:"review-form",id:s[1]}:{view:"review",id:s[1]}:s[0]==="humidor"&&s[1]&&s[2]==="climate"?{view:"climate",id:s[1]}:s[0]==="humidor"&&s[1]?s[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:s[1]}:{view:"humidors"}}function g(n,s,t=!1){let e=Fs+qs(s);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function L(n){history.state?.vitola?history.back():g(n,{view:"humidors"},!0)}var Re=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await _.update(this.hass,"cigar",this.cigarId,e),L(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:i,updated_at:r,...l}=t;this._values={...l}}}render(){return this._values?a`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>L(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:a`<div class="card">This cigar was deleted.</div>`}static{this.styles=[S]}};k("vitola-cigar-form",Re);var zi=["24h","7d","30d","1y"],kt={history:(n,s,t,e=!0)=>n.callWS({type:"vitola/climate/history",humidor_id:s,period:t,series:e}),purchases:(n,s)=>n.callWS({type:"vitola/climate/purchases",cigar_id:s})},Fi={"24h":"24 h","7d":"7 days","30d":"30 days","1y":"1 year"},Ws={"24h":"the last 24 hours","7d":"the last 7 days","30d":"the last 30 days","1y":"the last year"};function D(n,s,t=1){if(n==null||isNaN(n))return"\u2014";let e=10**t,i=Math.round(n*e)/e;return s?s==="%"||s.startsWith("\xB0")?`${i}${s}`:`${i} ${s}`:String(i)}var qi=n=>n.locale?.language||n.language;function Ot(n,s){return new Date(s).toLocaleDateString(qi(n),{month:"short",day:"numeric"})}function js(n,s){return new Date(s).toLocaleTimeString(qi(n),{hour:"numeric",minute:"2-digit"})}function Ne(n,s,t=2){return n?new Date(n).getTime()-new Date(s).getTime()>t*36e5:!1}function Wi(n,s,t,e){let i=t.figures;if(!i)return"";let r=t.unit,l=Ne(i.data_from,s.start),o=l?`the time since ${Ot(n,i.data_from)}, when its history starts`:Ws[s.period],d=[];if(e==="humidity"&&i.in_range!=null){let{min:h,max:u}=s.target;d.push(`In range ${Math.round(i.in_range)}% of ${o} (target ${h}\u2013${u}%).`),d.push(`Average ${D(i.average,r)}, lowest ${D(i.min,r)}, highest ${D(i.max,r)}.`)}else d.push(`${l?`Since ${Ot(n,i.data_from)}, when its history starts`:`Over ${o}`}: average ${D(i.average,r)}, lowest ${D(i.min,r)}, highest ${D(i.max,r)}.`);if(i.swing&&i.swing.value>0){let h=s.period==="24h"?`at ${js(n,i.swing.at)}`:`on ${Ot(n,i.swing.at)}`;d.push(`Largest swing within a day: ${D(i.swing.value,r)}, ${h}.`)}return d.join(" ")}function ji(n){let s=n.humidity?.figures;if(!s)return"";let t=n.humidity.unit,e=`${D(s.min,t,0)}\u2013${D(s.max,t,0)}`;return s.in_range!=null?`7 days: ${Math.round(s.in_range)}% in range \xB7 ${e}`:`7 days: ${e}`}function Ui(n,s){switch(n.status){case"no_statistics":return s==="24h"||s==="7d"?`No history for ${n.entity_id} in this period.`:`${n.entity_id} keeps no long-term statistics (it has no state class), so only recent history can be shown: pick 24 hours or 7 days.`;case"no_data":return`No history for ${n.entity_id} in this period yet.`;default:return""}}var Vi="",St=(n,s)=>`${n}${Vi}${s}`;function Us(n){let[s="",t=""]=n.split(Vi);return{shelf:s,compartment:t}}var Dt=(n,s)=>s&&n?.compartments?.[s]||[],ae=(n,s)=>[n,n?s:null].filter(Boolean).join(" \xB7 ");function ne(n,s,t){if(!n?.shelves.length)return c;let e=St(s.shelf,s.shelf?s.compartment:"");return a`<label class="field">
    Shelf
    <select @change=${i=>t(Us(i.target.value))}>
      <option value=${St("","")} ?selected=${!s.shelf}>No shelf</option>
      ${n.shelves.map(i=>a`<option value=${St(i,"")} ?selected=${e===St(i,"")}>${i}</option>
          ${Dt(n,i).map(r=>a`<option value=${St(i,r)} ?selected=${e===St(i,r)}>${i} › ${r}</option>`)}`)}
    </select>
  </label>`}var oe=["high","normal","low"],X={add:(n,s,t={})=>n.callWS({type:"vitola/wishlist/add",...s,values:t}),update:(n,s,t)=>n.callWS({type:"vitola/wishlist/update",entry_id:s,values:t}),remove:(n,s)=>n.callWS({type:"vitola/wishlist/remove",entry_id:s}),restore:(n,s)=>n.callWS({type:"vitola/wishlist/restore",entry_id:s})},Oe=n=>n.data.wishlist??[],Bt=(n,s)=>Oe(n).find(t=>t.cigar_id===s&&!t.bought_on);var De=class extends b{constructor(){super(...arguments);this.offer=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},offer:{type:Boolean},_busy:{state:!0},_error:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t()}catch(e){this._error=y(e)}finally{this._busy=!1}}render(){let t=Bt(this.index,this.cigarId),e=()=>g(this,{view:"wishlist"}),i=t?a`<span class="grow">
            <span class="heart on" aria-hidden="true">♥</span>
            <a href="#" class="plain" @click=${r=>(r.preventDefault(),e())}>On the wishlist</a>
          </span>
          ${this.offer?c:a`<button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>X.remove(this.hass,t.id))}>
                Remove
              </button>`}`:a`<span class="grow muted">${this.offer?"You'd buy it again.":"Want more of these?"}</span>
          <button ?disabled=${this._busy} @click=${()=>this.run(()=>X.add(this.hass,{cigar_id:this.cigarId}))}>
            <span class="heart" aria-hidden="true">♡</span> Add to wishlist
          </button>`;return a`<div class="row">${i}</div>
      ${this._error?a`<div class="error-box">${this._error}</div>`:c}`}static{this.styles=[S,x`
      .heart {
        color: var(--error-color, #db4437);
      }
      .heart.on {
        margin-right: 4px;
      }
      a.plain {
        text-decoration: none;
      }
    `]}};k("vitola-wishlist-toggle",De);var Be=class extends b{constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this._startPlace="";this._rested=[];this._restedKey="";this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await _.remove(this.hass,"cigar",this.cigarId),L(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0},_rested:{state:!0},_startPlace:{state:!0}}}willUpdate(t){if(!t.has("index")&&!t.has("cigarId"))return;let e=this.index.data.purchases.filter(o=>o.cigar_id===this.cigarId),i=new Set(e.map(o=>o.id)),r=JSON.stringify([this.cigarId,e.map(o=>[o.id,o.into_humidor_on,o.received_on]),this.index.data.holdings.filter(o=>i.has(o.purchase_id)).map(o=>o.humidor_id),this.index.data.humidors.map(o=>[o.id,o.humidity_entity,o.temperature_entity])]);if(r===this._restedKey)return;this._restedKey=r;let l=this.cigarId;kt.purchases(this.hass,l).then(o=>{l===this.cigarId&&(this._rested=o.purchases)}).catch(()=>this._rested=[])}renderRested(t){return this._rested.filter(e=>e.purchase_id===t).map(e=>{let i=[e.humidity,e.temperature].filter(o=>o&&o.status==="ok"&&o.average!=null);if(!i.length)return c;let r=this.index.humidors.get(e.humidor_id),l=i.map(o=>o.data_from).sort().pop();return a`<div class="muted rested">
          Rested in ${r?.name??"a humidor"} at ${i.map(o=>D(o.average,o.unit)).join(" and ")} on
          average${Ne(l,e.since,24)?` since ${Ot(this.hass,l)}, when its history starts`:""}
        </div>`})}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=y(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return a`<div class="card">This cigar was deleted.</div>`;let e=this.index.holdingsOf(t.id),i=e.reduce((h,u)=>h+u.quantity,0),r=new Set(e.map(h=>h.purchase_id)),l=re([...r].map(h=>J(this.index.purchases.get(h)))),o=this.index.data.purchases.filter(h=>h.cigar_id===t.id).sort((h,u)=>(u.received_on??u.created_at).localeCompare(h.received_on??h.created_at)),d=[["Shape",[f(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",f(t.cap)],["Size",te(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",f(t.strength)]].filter(([,h])=>h);return a`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?a`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:c}
          <div class="grow">
            <h2>${$(t)}</h2>
            <span class="muted">${i} in stock${t.low_stock_threshold!=null&&i<=t.low_stock_threshold?a` · <span class="bad">low</span>`:c}</span>
            ${Z(l)}
          </div>
          <button class="link" @click=${()=>g(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${d.length?a`<dl>${d.map(([h,u])=>a`<dt>${h}</dt><dd>${u}</dd>`)}</dl>`:c}
        ${t.notes?a`<p class="notes">${t.notes}</p>`:c}
        ${t.photo_ids.length?a`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:c}
        <vitola-wishlist-toggle class="wish" .hass=${this.hass} .index=${this.index} .cigarId=${t.id}></vitola-wishlist-toggle>
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      ${this._smoked?a`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${()=>g(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              Review it
            </button>
          </div>`:c}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${()=>g(this,{view:"purchase",cigarId:t.id})}>Add more</button>
        </div>
        ${e.length?e.map(h=>this.renderHolding(h)):a`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${o.map(h=>{let u=h.store_id?this.index.stores.get(h.store_id):void 0,m=h.price_total!=null?h.price_total/h.quantity:null;return a`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${h.quantity} × ${f(h.packaging)}${u?a` · ${u.name}`:c}
                ${r.has(h.id)?Z(J(h)):c}
              </span>
              <span>${j(this.hass,h.price_total,h.currency)}</span>
            </div>
            <div class="muted">
              ${P(this.hass,h.received_on??h.ordered_on??h.created_at.slice(0,10))}
              ${m!=null?a` · ${j(this.hass,m,h.currency)} each`:c}
              ${h.smoked_count?a` · ${h.smoked_count} smoked`:c}
              ${h.given_away_count?a` · ${Vs(h)}`:c}
              ${h.order_id?a` · ${Gs(this.index,h)}`:c}
              ${h.box_code?a` · box ${h.box_code}`:c}
              ${h.aging_goal?a` · rest goal ${U(h.aging_goal,h.aging_goal_unit)}`:c}
              ${h.product_url?a` · <a href=${h.product_url} target="_blank" rel="noreferrer">link</a>`:c}
            </div>
            ${this.renderRested(h.id)}
            <div class="actions small">
              <button class="link" @click=${()=>g(this,{view:"purchase-edit",id:h.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(h.id,h.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!o.length&&!this.index.reviewsOf(t.id).length?a`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:c}
    `}renderHolding(t){let e=this.index.humidors.get(t.humidor_id),i=this.index.purchases.get(t.purchase_id),r=this._open?.holdingId===t.id?this._open.action:null;return a`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${e?.name??"?"}${t.shelf?a` · ${ae(t.shelf,t.compartment)}`:c}</div>
          <div class="muted">${Z(J(i))} ${se(this.hass,i)}</div>
        </div>
        <span class="count">${t.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.toggle(t,"start")}>Start smoke</button>
        <button ?disabled=${this._busy} @click=${()=>g(this,{view:"review-form",holdingId:t.id})}>
          Smoke and review
        </button>
        <button class="smoke-one" ?disabled=${this._busy} @click=${()=>this.smoke(t)}>
          ${this._confirmSmoke===t.id?"Confirm":"Smoke one"}
        </button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"move")}>Move</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"give")}>Give away</button>
        <button ?disabled=${this._busy} @click=${()=>this.toggle(t,"count")}>Fix count</button>
      </div>
      ${r==="start"?this.renderStart(t):c}
      ${r==="move"?this.renderMove(t):c}
      ${r==="give"?this.renderGive(t):c}
      ${r==="count"?this.renderCount(t):c}
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await _.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),i=this.index.averageScore(e),r=this.index.settings;return a`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${i!=null?a` <span class="muted normal">· average ${G(r,i)}</span>`:c}
        </h3>
        <button class="link" @click=${()=>g(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(l=>a`<div class="review" @click=${()=>g(this,{view:"review",id:l.id})}>
              <div class="grow">
                <div>${l.favorite?a`<span class="star">★</span> `:c}${P(this.hass,l.started_at.slice(0,10))}${l.place_id?a` · ${this.index.places.get(l.place_id)?.name??""}`:c}</div>
                ${l.summary?a`<div class="muted clip">${l.summary}</div>`:c}
              </div>
              ${l.score!=null?a`<span class="score">${G(r,l.score)}</span>`:c}
            </div>`):a`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),i=(e?.shelves??[]).flatMap(d=>[{shelf:d,compartment:""},...Dt(e,d).map(h=>({shelf:d,compartment:h}))]),r=d=>d.shelf===(t.shelf??"")&&d.compartment===(t.compartment??""),l=i.find(d=>d.shelf===t.shelf&&!r(d))??i.find(d=>!r(d));if(l)return{humidorId:t.humidor_id,...l};let o=this.index.data.humidors.find(d=>!d.archived&&d.id!==t.humidor_id);return o?{humidorId:o.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let i=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...i,quantity:e==="give"?1:t.quantity},this._giveTo="",this._startPlace=this.index.defaultPlace(this.hass.user?.id)?.id??""}renderStart(t){let e=this.index.sessionsFor(this.hass.user?.id).find(i=>i.smoked_by===this.hass.user?.id);return e?a`<div class="drawer row">
        <span class="grow">You have a smoke going: ${$(this.index.cigars.get(e.cigar_id))}.</span>
        <button class="primary" @click=${()=>g(this,{view:"smoke",id:e.id})}>Open it</button>
      </div>`:a`<div class="drawer fields">
      <label class="field">
        Where
        <select @change=${i=>this._startPlace=i.target.value}>
          <option value="" ?selected=${!this._startPlace}>Not set</option>
          ${this.index.data.places.map(i=>a`<option value=${i.id} ?selected=${i.id===this._startPlace}>${i.name}</option>`)}
        </select>
      </label>
      <p class="muted wide">The timer starts now and one stick comes out of stock. Cancel puts it back.</p>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(async()=>{let i=await _.smokeStart(this.hass,{holding_id:t.id,place_id:this._startPlace||null});g(this,{view:"smoke",id:i.id})})}
        >
          Start
        </button>
      </div>
    </div>`}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return a`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${i=>this._moveTo={...this._moveTo,humidorId:i.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(i=>!i.archived).map(i=>a`<option value=${i.id} ?selected=${i.id===this._moveTo.humidorId}>${i.name}</option>`)}
        </select>
      </label>
      ${ne(e,this._moveTo,i=>this._moveTo={...this._moveTo,...i})}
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
          @click=${()=>this.run(()=>_.takeOut(this.hass,t.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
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
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>_.adjust(this.hass,t.id,this._moveTo.quantity))}>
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
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>_.remove(this.hass,"purchase",t))}static{this.styles=[S,x`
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
    `]}};function Vs(n){let s=[...new Set((n.given_away??[]).map(t=>t.to).filter(Boolean))];return`${n.given_away_count} given away${s.length?` (to ${s.join(", ")})`:""}`}function Gs(n,s){let t=n.data.purchases.filter(i=>i.order_id===s.order_id&&i.id!==s.id).length,e=s.order_number?`order ${s.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}k("vitola-cigar-view",Be);var ot=180,M={left:40,right:10,top:10,bottom:24},Gi={"24h":5*6e4,"7d":30*6e4,"30d":36e5,"1y":864e5};function Ks(n){let s=n/4;for(let t of[.2,.5,1,2,5,10,20,50])if(t>=s)return t;return 100}var ze=class extends b{constructor(){super(...arguments);this.points=[];this.period="7d";this.start="";this.end="";this.unit=null;this.band=null;this.marker=null;this.locale="en";this.color="var(--primary-color)";this.label="";this._width=0;this._picked=null}static{this.properties={points:{attribute:!1},period:{attribute:!1},start:{attribute:!1},end:{attribute:!1},unit:{attribute:!1},band:{attribute:!1},marker:{attribute:!1},locale:{attribute:!1},color:{attribute:!1},label:{attribute:!1},_width:{state:!0},_picked:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{let e=Math.floor(t[0].contentRect.width);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(t){(t.has("points")||t.has("period"))&&(this._picked=null)}render(){let t=this._width,e=new Date(this.start).getTime(),i=new Date(this.end).getTime();if(!t||!(i>e))return a`<div style="height:${ot}px"></div>`;let r=this.points,l=t-M.left-M.right,o=ot-M.top-M.bottom,d=1/0,h=-1/0;for(let[,,T,N]of r)d=Math.min(d,T),h=Math.max(h,N);if(this.band&&(d=Math.min(d,this.band.min),h=Math.max(h,this.band.max)),!isFinite(d))return c;h-d<1&&(d-=.5,h+=.5);let u=Ks(h-d);d=Math.floor(d/u)*u,h=Math.ceil(h/u)*u;let m=T=>M.left+(T-e)/(i-e)*l,v=T=>M.top+(1-(T-d)/(h-d))*o,p=Gi[this.period]/2,w=[],H=[];for(let T of r)H.length&&T[0]-H[H.length-1][0]>Gi[this.period]*2.5&&(w.push(H),H=[]),H.push(T);H.length&&w.push(H);let I=T=>T.map((N,Y)=>`${Y?"L":"M"}${m(N[0]+p).toFixed(1)},${v(N[1]).toFixed(1)}`).join("")+(T.length===1?"h2":""),Tt=T=>T.map((N,Y)=>`${Y?"L":"M"}${m(N[0]+p).toFixed(1)},${v(N[3]).toFixed(1)}`).join("")+[...T].reverse().map(N=>`L${m(N[0]+p).toFixed(1)},${v(N[2]).toFixed(1)}`).join("")+"Z",C=[];for(let T=d;T<=h+1e-9;T+=u)C.push(Math.round(T*100)/100);let R=this.xTicks(e,i),st=this.marker?new Date(this.marker+"T00:00:00").getTime():NaN,B=this._picked!=null?r[this._picked]:null;return a`
      <div class="readout" aria-live="polite">
        ${B?a`<span>${this.when(B[0]+p)}</span>
              <b>${D(B[1],this.unit)}</b>
              ${B[2]!==B[3]?a`<span class="muted">${D(B[2],this.unit)}–${D(B[3],this.unit)}</span>`:c}`:a`<span class="muted">${this.label}</span>`}
      </div>
      <svg
        width=${t}
        height=${ot}
        viewBox="0 0 ${t} ${ot}"
        role="img"
        aria-label=${this.label}
        @pointerdown=${this.pick}
        @pointermove=${this.pick}
      >
        ${this.band?A`<rect class="band" x=${M.left} width=${l}
              y=${v(this.band.max)} height=${Math.max(v(this.band.min)-v(this.band.max),0)}></rect>`:c}
        ${C.map(T=>A`<line class="grid" x1=${M.left} x2=${t-M.right} y1=${v(T)} y2=${v(T)}></line>
            <text class="axis" x=${M.left-6} y=${v(T)+4} text-anchor="end">${D(T,this.unit,1)}</text>`)}
        ${R.map(([T,N])=>A`<line class="grid" x1=${m(T)} x2=${m(T)} y1=${M.top} y2=${ot-M.bottom}></line>
            <text class="axis" x=${m(T)} y=${ot-6} text-anchor="middle">${N}</text>`)}
        ${w.map(T=>A`<path class="envelope" style="fill:${this.color}" d=${Tt(T)}></path>
            <path class="line" style="stroke:${this.color}" d=${I(T)}></path>`)}
        ${st>=e&&st<=i?A`<line class="marker" x1=${m(st)} x2=${m(st)} y1=${M.top} y2=${ot-M.bottom}></line>
              <text class="marker-text" x=${Math.min(m(st)+4,t-M.right-4)} y=${M.top+10}
                text-anchor=${m(st)>t-90?"end":"start"}>Humidification</text>`:c}
        ${B?A`<line class="pick" x1=${m(B[0]+p)} x2=${m(B[0]+p)} y1=${M.top} y2=${ot-M.bottom}></line>
              <circle class="dot" style="fill:${this.color}" cx=${m(B[0]+p)} cy=${v(B[1])} r="4"></circle>`:c}
      </svg>
    `}pick(t){if(t.type==="pointermove"&&t.pointerType!=="mouse")return;let e=this.points;if(!e.length)return;let i=t.currentTarget.getBoundingClientRect(),r=new Date(this.start).getTime(),l=new Date(this.end).getTime(),o=r+(t.clientX-i.left-M.left)/(i.width-M.left-M.right)*(l-r),d=0;for(let h=1;h<e.length;h++)Math.abs(e[h][0]-o)<Math.abs(e[d][0]-o)&&(d=h);this._picked=d}when(t){let e=new Date(t);return this.period==="1y"?e.toLocaleDateString(this.locale,{month:"short",day:"numeric"}):e.toLocaleString(this.locale,{weekday:this.period==="30d"?void 0:"short",month:this.period==="30d"?"short":void 0,day:this.period==="30d"?"numeric":void 0,hour:"numeric",minute:"2-digit"})}xTicks(t,e){let i=[],r=new Date(t),l=h=>u=>new Date(u).toLocaleString(this.locale,h),o,d;for(this.period==="24h"?(r.setMinutes(0,0,0),r.setHours(Math.ceil(r.getHours()/6)*6),o=l({hour:"numeric"}),d=h=>h.setHours(h.getHours()+6)):this.period==="7d"?(r.setHours(24,0,0,0),o=l({weekday:"short"}),d=h=>h.setDate(h.getDate()+1)):this.period==="30d"?(r.setHours(24,0,0,0),o=l({month:"short",day:"numeric"}),d=h=>h.setDate(h.getDate()+7)):(r.setHours(0,0,0,0),r.setDate(1),r.setMonth(r.getMonth()+1),o=l({month:"short"}),d=h=>h.setMonth(h.getMonth()+(this._width<500?2:1)));r.getTime()<e;d(r))r.getTime()>t&&i.push([r.getTime(),o(r.getTime())]);return i}static{this.styles=x`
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
  `}};k("vitola-climate-graph",ze);function E(n,s,t,e={}){let i=e.label??(l=>f(String(l))),r=e.clearable??!0;return a`<div class="segmented" role="group">
    ${n.map(l=>a`<button
        type="button"
        aria-pressed=${l===s?"true":"false"}
        @click=${()=>t(l===s&&r?null:l)}
      >
        ${i(l)}
      </button>`)}
  </div>`}var Fe=class extends b{constructor(){super(...arguments);this._period="7d";this._climate=null;this._error="";this._loading=!1;this._loadedKey="";this._request=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_period:{state:!0},_climate:{state:!0},_error:{state:!0},_loading:{state:!0}}}willUpdate(t){let e=this.index?.humidors.get(this.humidorId),i=e?[e.id,this._period,e.humidity_entity,e.temperature_entity,e.target_humidity_min,e.target_humidity_max,e.humidification_changed_on].join("|"):"";i&&i!==this._loadedKey&&(t.has("index")||t.has("_period")||t.has("humidorId"))&&(this._loadedKey=i,this.load())}async load(){let t=++this._request;this._loading=!0,this._error="";try{let e=await kt.history(this.hass,this.humidorId,this._period);t===this._request&&(this._climate=e)}catch(e){t===this._request&&(this._error=y(e))}finally{t===this._request&&(this._loading=!1)}}render(){let t=this.index.humidors.get(this.humidorId);if(!t)return a`<div class="card">This humidor was deleted.</div>`;let e=this._climate?.period===this._period&&this._climate.humidor_id===t.id?this._climate:null;return a`
      <div class="card">
        <div class="row">
          <h2 class="grow">${t.name}</h2>
          <button class="link" @click=${()=>g(this,{view:"humidor-form",id:t.id})}>Edit</button>
        </div>
        ${E(zi,this._period,i=>i&&(this._period=i),{clearable:!1,label:i=>Fi[i]})}
        ${this._error?a`<div class="error-box">${this._error}</div>`:c}
        ${e?this.renderClimate(e):a`<p class="muted">${this._loading?"Loading\u2026":""}</p>`}
      </div>
    `}renderClimate(t){if(t.status==="no_sensor")return a`<p class="muted">
        Link a humidity or temperature sensor to this humidor to see its history.
      </p>`;if(t.status==="no_recorder")return a`<p class="muted">
        Home Assistant's recorder is not running, so there is no history to show. The live readings on the
        humidor's card still work.
      </p>`;let e=t.humidification_changed_on;return a`
      ${t.humidity?this.renderSensor(t,t.humidity,"humidity"):c}
      ${t.temperature?this.renderSensor(t,t.temperature,"temperature"):c}
      ${e?a`<p class="muted small">
            Humidification last changed ${P(this.hass,e)}${new Date(e+"T00:00:00").getTime()>=new Date(t.start).getTime()?" (the dashed line)":""}.
          </p>`:c}
      ${[t.humidity,t.temperature].some(i=>i?.source==="statistics"&&i.figures)?a`<p class="muted small">
            ${t.period==="1y"?"Daily":"Hourly"} averages from Home Assistant's long-term statistics; the
            shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.
          </p>`:c}
    `}renderSensor(t,e,i){let r=i==="humidity"?"Humidity":"Temperature";return!e.figures||!e.points?.length?a`<h3>${r}</h3>
        <p class="muted">${Ui(e,t.period)||`No history for ${e.entity_id} in this period yet.`}</p>`:a`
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
      <p class="figure">${Wi(this.hass,t,e,i)}</p>
    `}static{this.styles=[S,x`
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
    `]}};k("vitola-climate-view",Fe);var Ys=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],Js=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],Ki=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,humidification_interval_days:60,notes:"",archived:!1}),qe=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((r,l)=>{let o=r.trim();if(!o)return;t.push(o);let d=(this._comps[l]??[]).map(h=>h.trim()).filter(Boolean);d.length&&(e[o]=d)});let i={...this._v,shelves:t,compartments:e};if(!i.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await _.update(this.hass,"humidor",this.humidorId,i):await _.create(this.hass,"humidor",i),L(this)}catch(r){this._error=y(r)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await _.remove(this.hass,"humidor",this.humidorId),L(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...l}=t;this._v={...Ki(),...l,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(o=>[...t.compartments?.[o]??[]])}else this._v=Ki()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,i)=>e.name.localeCompare(i.name))}entitySelect(t,e,i){let r=this._v[t],l=this.sensors(i);return r&&!l.some(o=>o.id===r)&&l.unshift({id:r,name:r}),a`<label class="field wide">
      ${e}
      <select @change=${o=>this.set(t,o.target.value||null)}>
        <option value="" ?selected=${!r}>None</option>
        ${l.map(o=>a`<option value=${o.id} ?selected=${o.id===r}>${o.name}</option>`)}
      </select>
    </label>`}number(t,e,i=""){let r=this._v[t];return a`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${i}
        .value=${r==null?"":String(r)}
        @input=${l=>{let o=l.target.value;this.set(t,o===""?t==="capacity"?null:0:Number(o))}}
      />
    </label>`}render(){let t=this._v,e=!!this.humidorId;return a`
      <div class="card">
        <div class="fields">
          <label class="field">
            Name *
            <input .value=${t.name} placeholder="Cabinet" @input=${i=>this.set("name",i.target.value)} />
          </label>
          <label class="field">
            Type
            <select @change=${i=>this.set("type",i.target.value)}>
              ${Ys.map(i=>a`<option value=${i} ?selected=${i===t.type}>${f(i)}</option>`)}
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
        ${t.shelves.map((i,r)=>a`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${i}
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
                  @input=${d=>this.setComp(r,o,d.target.value)}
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
            <select @change=${i=>this.set("humidification",i.target.value)}>
              ${Js.map(i=>a`<option value=${i} ?selected=${i===t.humidification}>${f(i).replace("Boveda ","Boveda ")}</option>`)}
            </select>
          </label>
          ${t.humidification!=="none"&&t.humidification!=="active"?a`<label class="field">
                Last changed
                <input
                  type="date"
                  .value=${t.humidification_changed_on??""}
                  @input=${i=>this.set("humidification_changed_on",i.target.value||null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${()=>this.set("humidification_changed_on",yt())}>Changed today</button>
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
              </label>`:c}
        </div>
        <label class="field">
          Notes
          <textarea .value=${t.notes} @input=${i=>this.set("notes",i.target.value)}></textarea>
        </label>
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        ${e?a`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>Delete</button>`:c}
        <span class="grow"></span>
        <button @click=${()=>L(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${e?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,e){let i=[...this._v.shelves];[i[t+e],i[t]]=[i[t],i[t+e]];let r=[...this._comps];[r[t+e],r[t]]=[r[t]??[],r[t+e]??[]],this._comps=r,this.set("shelves",i)}removeShelf(t){this._comps=this._comps.filter((e,i)=>i!==t),this.set("shelves",this._v.shelves.filter((e,i)=>i!==t))}setComps(t,e){let i=[...this._comps];for(;i.length<=t;)i.push([]);i[t]=e,this._comps=i}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,i){this.setComps(t,(this._comps[t]??[]).map((r,l)=>l===e?i:r))}moveComp(t,e){let i=[...this._comps[t]??[]];[i[e-1],i[e]]=[i[e],i[e-1]],this.setComps(t,i)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((i,r)=>r!==e))}static{this.styles=[S,x`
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
    `]}};k("vitola-humidor-form",qe);var Yi=n=>[...n.values()].sort((s,t)=>s.name.localeCompare(t.name));function Ji(n,s){let t=new Map;for(let e of[...s.shelves,""]){let i=new Map([["",new Map]]);for(let r of Dt(s,e))i.set(r,new Map);t.set(e,i)}for(let e of n.holdingsIn(s.id)){let i=n.cigarOf(e);if(!i)continue;let r=t.get(e.shelf??"")??t.get(""),l=r.get(e.compartment??"")??r.get(""),o=l.get(i.id)??{cigarId:i.id,name:$(i),count:0,aging:null};o.count+=e.quantity;let d=n.purchases.get(e.purchase_id);o.aging=re([o.aging,d?J(d):null]),l.set(i.id,o)}return[...t.entries()].filter(([e,i])=>e!==""||i.get("").size).map(([e,i])=>({name:e,loose:Yi(i.get("")),compartments:[...i.entries()].filter(([r])=>r!=="").map(([r,l])=>({name:r,lines:Yi(l)}))}))}var Zi=(n,s)=>n.holdingsIn(s.id).reduce((t,e)=>t+e.quantity,0);function Qi(n,s){if(!s.humidity_entity)return null;let t=parseFloat(n[s.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<s.target_humidity_min||t>s.target_humidity_max)}}function Xi(n,s){if(!s.temperature_entity)return null;let t=n[s.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var We=class extends b{constructor(){super(...arguments);this._climate=new Map;this._ready=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_climate:{state:!0},_ready:{state:!0}}}willUpdate(t){if(t.has("index"))for(let e of this.index.data.humidors){if(e.archived||!e.humidity_entity)continue;let i=[e.humidity_entity,e.target_humidity_min,e.target_humidity_max].join("|");this._climate.get(e.id)?.key!==i&&(this._climate.set(e.id,{key:i,line:""}),kt.history(this.hass,e.id,"7d",!1).then(r=>{this._climate=new Map(this._climate).set(e.id,{key:i,line:ji(r)})}).catch(()=>{}))}}render(){let t=this.index.data.humidors.filter(o=>!o.archived);if(!t.length)return a`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>g(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let e=this.index.data.holdings.reduce((o,d)=>o+d.quantity,0),i=this.index.data.holdings.filter(o=>{let d=this.index.purchases.get(o.purchase_id);return d&&J(d)==="ready"}),r=this.index.data.holdings.some(o=>this.index.purchases.get(o.purchase_id)?.aging_goal),l=i.reduce((o,d)=>o+d.quantity,0);return a`
      <div class="row summary">
        <span class="muted grow">${e} sticks in ${t.length} ${t.length===1?"humidor":"humidors"}</span>
        <button class="link" @click=${()=>g(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${e?a`<button class="pick" @click=${()=>g(this,{view:"pick"})}>What should I smoke?</button>`:c}
      ${r||this._ready?a`<div class="segmented filter" role="group" aria-label="Show">
            <button aria-pressed=${String(!this._ready)} @click=${()=>this._ready=!1}>All</button>
            <button aria-pressed=${String(this._ready)} @click=${()=>this._ready=!0}>
              Ready to smoke${l?` (${l})`:""}
            </button>
          </div>`:c}
      ${this._ready?this.renderReady(i):t.map(o=>this.renderHumidor(o))}
    `}renderReady(t){if(!t.length)return a`<div class="card"><p class="muted">
        Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings)
        to see it here once it is ready.
      </p></div>`;let e=t.map(r=>({h:r,p:this.index.purchases.get(r.purchase_id),cigar:this.index.cigarOf(r)})).sort((r,l)=>(wt(r.p)??"").localeCompare(wt(l.p)??"")||$(r.cigar).localeCompare($(l.cigar))),i=e.some(({cigar:r})=>rt(r));return a`<div class="card">
      ${e.map(({h:r,p:l,cigar:o})=>{let h=[this.index.humidors.get(r.humidor_id)?.name,r.shelf,r.compartment].filter(Boolean).join(" \xB7 "),u=rt(o);return a`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>g(this,{view:"cigar",id:l.cigar_id})}
          @keydown=${m=>m.key==="Enter"&&g(this,{view:"cigar",id:l.cigar_id})}
        >
          ${i?u?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${u}></vitola-photo>`:a`<span class="thumb"></span>`:c}
          <span class="grow">
            ${$(o)}
            <span class="muted sub">${h} · ready since ${P(this.hass,wt(l))}</span>
          </span>
          <span class="count">${r.quantity}</span>
        </div>`})}
    </div>`}renderHumidor(t){let e=Zi(this.index,t);return a`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${t.name}</h2>
          ${f(t.type).toLowerCase()!==t.name.toLowerCase()?a`<span class="muted">${f(t.type)}</span>`:c}
        </div>
        <button class="link" @click=${()=>g(this,{view:"humidor-form",id:t.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(t)} ${this.renderTemperature(t)}
        <div class="stat">
          <span class="value">${e}${t.capacity?a`<small> / ${t.capacity}</small>`:c}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${t.humidity_entity||t.temperature_entity?a`<div class="row climate">
            <span class="muted grow">${this._climate.get(t.id)?.line??""}</span>
            <button class="link" @click=${()=>g(this,{view:"climate",id:t.id})}>Climate</button>
          </div>`:c}
      ${Ji(this.index,t).map(i=>a`
          ${t.shelves.length?a`<h3>${i.name||"No shelf"}</h3>`:c}
          ${i.loose.length||!i.compartments.length?this.renderLines(i.loose):c}
          ${i.compartments.map(r=>a`<div class="compartment">
              <h4>${r.name}</h4>
              ${this.renderLines(r.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>g(this,{view:"purchase",humidorId:t.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(t){if(!t.length)return a`<div class="muted empty-shelf">Empty</div>`;let e=r=>rt(this.index.cigars.get(r.cigarId)),i=t.some(e);return t.map(r=>a`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>g(this,{view:"cigar",id:r.cigarId})}
          @keydown=${l=>l.key==="Enter"&&g(this,{view:"cigar",id:r.cigarId})}
        >
          ${i?e(r)?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e(r)}></vitola-photo>`:a`<span class="thumb"></span>`:c}
          <span class="grow">${r.name} ${Z(r.aging)}</span><span class="count">${r.count}</span>
        </div>`)}renderHumidity(t){let e=Qi(this.hass.states,t);if(!e)return c;let{value:i,out:r}=e;return a`<div class="stat">
      <span class="value ${r?"bad":""}">${isNaN(i)?"\u2014":`${Math.round(i)}%`}</span>
      <span class="muted">humidity · ${t.target_humidity_min}–${t.target_humidity_max}%</span>
    </div>`}renderTemperature(t){let e=Xi(this.hass.states,t);if(!e)return c;let{value:i,unit:r}=e;return a`<div class="stat">
      <span class="value">${isNaN(i)?"\u2014":`${Math.round(i*10)/10}${r}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[S,x`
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
    `]}};k("vitola-humidors-view",We);function ts(n,s){return new Intl.DateTimeFormat("en-CA",{timeZone:n.config.time_zone}).format(new Date(s))}var je=class extends b{constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&_.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,i=[...e.files??[]];if(e.value="",!!i.length){this._error="",this._step="upload",this._total=i.reduce((r,l)=>r+l.size,0),this._sent=0;try{this._session&&await _.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await _.importStart(this.hass)).session;let r=0;for(let l of i)await _.importFile(this.hass,this._session,l,o=>this._sent=r+o),r+=l.size;this.start(await _.importPreview(this.hass,this._session))}catch(r){this._error=y(r),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${$(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let i=ts(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(l=>l.started_at&&ts(this.hass,l.started_at)===i)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,i=!1){return i?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(o=>this.ticked(o.key,this.stockReason(o),o.quantity<1)),i=t.smokes.filter(o=>this.ticked(o.key,this.smokeReason(o))),r=new Set([...e.map(o=>o.cigar),...i.map(o=>o.cigar)]),l=new Set(e.map(o=>o.box??""));return{stock:e,smokes:i,cigarKeys:r,boxKeys:l}}cigarFills(t,e){let i=this.index.cigars.get(e);if(!i)return[];let r=[];return!i.shape&&t.shape&&t.shape!=="other"&&r.push(`shape ${f(t.shape)}`),!i.vitola_name&&t.vitola_name&&r.push(`vitola name ${t.vitola_name}`),i.length_mm==null&&t.length_mm&&r.push(`length ${$t(this.hass,t.length_mm)}`),i.ring_gauge==null&&t.ring_gauge&&r.push(`ring ${t.ring_gauge}`),!i.strength&&t.strength&&r.push(`strength ${f(t.strength)}`),!i.photo_ids.length&&!i.band_photo_id&&t.has_photo&&r.push("a photo"),r}async commit(){let{stock:t,smokes:e,cigarKeys:i,boxKeys:r}=this.chosen,l={currency:this._currency||null,boxes:Object.fromEntries([...r].map(o=>[o,{humidor_id:this._boxes[o]?.humidorId??null,shelf:this._boxes[o]?.shelf??null}])),cigars:Object.fromEntries([...i].map(o=>{let d=this._cigars[o];return[o,d.cigarId?{cigar_id:d.cigarId}:{brand:d.brand.trim(),line:d.line.trim(),vitola_name:d.vitolaName.trim(),shape:d.shape}]})),stock:t.map(o=>o.key),smokes:e.map(o=>o.key)};this._error="",this._step="saving";try{this._result=await _.importCommit(this.hass,this._session,l),this._step="done"}catch(o){this._error=y(o),this._step="preview"}}async undo(){if(this._result){this._error="";try{await _.importUndo(this.hass,this._result.id),g(this,{view:"settings"},!0)}catch(t){this._error=y(t)}}}render(){let t=this._error?a`<div class="error-box">${this._error}</div>`:c;switch(this._step){case"pick":return a`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return a`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return a`${t}${this.renderPreview()}`;case"done":return a`${t}${this.renderDone()}`}}renderPick(){return a`<div class="card">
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
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:i,cigarKeys:r,boxKeys:l}=this.chosen,o=[...r].filter(p=>!this._cigars[p].cigarId).length,d=e.reduce((p,w)=>p+w.quantity,0),h=[...r].some(p=>!this._cigars[p].cigarId&&!this._cigars[p].brand.trim()),u=this._step==="saving",m=this.index.data.humidors.filter(p=>!p.archived),v=[...this.index.cigars.values()].sort((p,w)=>$(p).localeCompare($(w)));return a`
      ${l.size?a`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(p=>l.has(p.key)).map(p=>{let w=this._boxes[p.key],H=w.humidorId?this.index.humidors.get(w.humidorId):void 0;return a`<div class="item">
                  <div class="row"><strong class="grow">${p.name}</strong><span class="muted">${p.size?`${p.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${I=>this.setBox(p.key,{humidorId:I.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!w.humidorId}>New humidor “${p.name}”</option>
                        ${m.map(I=>a`<option value=${I.id} ?selected=${I.id===w.humidorId}>${I.name}</option>`)}
                      </select>
                    </label>
                    ${H?.shelves.length?a`<label class="field">
                          Shelf
                          <select @change=${I=>this.setBox(p.key,{...w,shelf:I.target.value||null})}>
                            <option value="" ?selected=${!w.shelf}>No shelf</option>
                            ${H.shelves.map(I=>a`<option value=${I} ?selected=${I===w.shelf}>${I}</option>`)}
                          </select>
                        </label>`:c}
                  </div>
                  ${H&&H.capacity==null&&p.size?a`<p class="muted fill">Fills in: capacity ${p.size}</p>`:c}
                </div>`})}
          </div>`:c}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(p=>r.has(p.key)).map(p=>{let w=this._cigars[p.key],H=w.cigarId?this.cigarFills(p,w.cigarId):[];return a`<div class="item">
              <div class="row"><strong class="grow">${p.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${I=>this.setCigar(p.key,{cigarId:I.target.value||null})}>
                    <option value="" ?selected=${!w.cigarId}>New cigar</option>
                    ${v.map(I=>a`<option value=${I.id} ?selected=${I.id===w.cigarId}>${$(I)}</option>`)}
                  </select>
                </label>
                ${w.cigarId?c:a`
                      ${this.text(p.key,"brand","Brand")} ${this.text(p.key,"line","Line")}
                      ${this.text(p.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${I=>this.setCigar(p.key,{shape:I.target.value||null})}>
                          <option value="" ?selected=${!w.shape}>—</option>
                          ${Me.map(I=>a`<option value=${I} ?selected=${I===w.shape}>${f(I)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${w.cigarId?a`<p class="muted fill">${H.length?`Fills in: ${H.join(", ")}`:"Nothing on it changes."}</p>`:p.length_mm||p.ring_gauge?a`<p class="muted fill">${[p.length_mm?$t(this.hass,p.length_mm):"",p.ring_gauge?`ring ${p.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:c}
            </div>`})}
        ${r.size?c:a`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${p=>this._currency=p.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(p=>{let w=this.stockReason(p),H=t.boxes.find(I=>I.key===p.box);return this.tickRow(p.key,w,p.quantity<1,a`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.quantity} · ${H?.name??"\u2014"}${p.added_on?` \xB7 ${P(this.hass,p.added_on)}`:""}${p.price?` \xB7 ${j(this.hass,p.price,this._currency||null)}`:""}${p.aging_goal_months?` \xB7 rest goal ${U(p.aging_goal_months,"months")}`:""}${p.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(p=>this.tickRow(p.key,this.smokeReason(p),!1,a`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.smoked_on?P(this.hass,p.smoked_on):""}${p.score!=null?` \xB7 ${p.score}`:""}${p.photos?" \xB7 photo":""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          Adds ${o} new cigar${o===1?"":"s"}, ${e.length} purchase${e.length===1?"":"s"}
          (${d} stick${d===1?"":"s"}) and ${i.length} review${i.length===1?"":"s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${()=>g(this,{view:"settings"},!0)}>Cancel</button>
          <button class="primary" ?disabled=${u||h||!(e.length+i.length)} @click=${this.commit}>
            ${u?"Importing\u2026":"Import"}
          </button>
        </div>
        ${h?a`<p class="bad">Every new cigar needs a brand.</p>`:c}
      </div>
    `}renderDone(){let t=this._result.counts;return a`<div class="card">
      <h3>Imported</h3>
      <p>
        ${t.humidors?`${t.humidors} humidor${t.humidors===1?"":"s"}, `:""}${t.cigars} cigar${t.cigars===1?"":"s"},
        ${t.purchases} purchase${t.purchases===1?"":"s"} (${t.sticks} sticks), ${t.reviews} review${t.reviews===1?"":"s"}
        and ${t.photos} photo${t.photos===1?"":"s"}${t.fields_filled?`; ${t.fields_filled} empty field${t.fields_filled===1?"":"s"} filled`:""}.
      </p>
      ${t.photos_skipped?a`<p class="muted">${t.photos_skipped} photo${t.photos_skipped===1?"":"s"} could not be read and ${t.photos_skipped===1?"was":"were"} left out.</p>`:c}
      <div class="actions">
        <button class="danger" @click=${this.undo}>Undo import</button>
        <button class="primary" @click=${()=>g(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,i,r){let l=this.ticked(t,e,i);return a`<label class="tick ${i?"off":""}">
      <input type="checkbox" .checked=${l} ?disabled=${i} @change=${o=>this._ticks={...this._ticks,[t]:o.target.checked}} />
      <span class="grow">
        <span class="row wrap">${r}</span>
        ${e?a`<span class="reason">${e}</span>`:c}
      </span>
    </label>`}text(t,e,i){return a`<label class="field">
      ${i}
      <input .value=${this._cigars[t][e]} @input=${r=>this.setCigar(t,{[e]:r.target.value})} />
    </label>`}setCigar(t,e){this._cigars={...this._cigars,[t]:{...this._cigars[t],...e}}}setBox(t,e){this._boxes={...this._boxes,[t]:e}}static{this.styles=[S,x`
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
    `]}};k("vitola-import-view",je);var Ue=class extends b{constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),i=this.index.reviewsOf().filter(r=>{if(this._favorites&&!r.favorite||this._place&&r.place_id!==this._place||e!=null&&(ee(this.index.settings,r.score)??-1)<e)return!1;if(t){let l=this.index.cigars.get(r.cigar_id);if(![$(l),l?.wrapper,r.summary,r.pairing_drink,...r.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&i.sort((r,l)=>(l.score??-1)-(r.score??-1)),i}render(){if(!this.index.data.reviews.length)return a`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>g(this,{view:"review-form"})}>Log a smoke</button>
      </div>`;let e=this.filtered(),i=this.index.averageScore(e),r=Number(this.index.settings.score_scale),l=r===100?[95,90,85,80]:r===10?[9,8,7]:[4.5,4,3];return a`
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
        ${e.length} ${e.length===1?"smoke":"smokes"}${i!=null?a` · average ${r===100?Math.round(i*r/100):z(i*r/100,1)}`:c}
      </div>
      ${e.map(o=>this.renderRow(o))}
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.photo_ids[0]??rt(e);return a`<div class="card review" @click=${()=>g(this,{view:"review",id:t.id})}>
      ${r?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${l=>l.stopPropagation()}></vitola-photo>`:c}
      <div class="grow">
        <div class="name">${t.favorite?a`<span class="star">★</span> `:c}${$(e)}</div>
        <div class="muted">${[P(this.hass,t.started_at.slice(0,10)),i?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?a`<div class="muted clip">${t.summary}</div>`:c}
      </div>
      ${t.score!=null?a`<span class="score">${G(this.index.settings,t.score)}</span>`:c}
    </div>`}static{this.styles=[S,x`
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
    `]}};k("vitola-journal-view",Ue);var Zs={short:45,hour:75,long:null},Qs={short:"Under 45 min",hour:"About an hour",long:"90 min or more"},Xs=["mild","mild_medium","medium","medium_full","full"],tr={mild:"Mild",mild_medium:"Mild\u2013med",medium:"Medium",medium_full:"Med\u2013full",full:"Full"},er={liked:"Something I like",new:"Something new"},ir=3,sr=50,es="vitola-pick",zt=()=>({time:null,strength:[],humidors:[],ready_only:!1,preference:null,include_last:!1}),Ve=class extends b{constructor(){super(...arguments);this._answers=zt();this._surprise=!1;this._page=0;this._busy=!1;this._error="";this._ask=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_answers:{state:!0},_result:{state:!0},_surprise:{state:!0},_page:{state:!0},_busy:{state:!0},_error:{state:!0}}}updated(t){t.has("index")&&t.get("index")&&this.fetch(!1)}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(sessionStorage.getItem(es)||"null");t&&(this._answers={...zt(),...t.answers},this._surprise=t.surprise,this._page=t.page)}catch{}this.fetch(!1)}save(){let t={answers:this._answers,surprise:this._surprise,page:this._page};sessionStorage.setItem(es,JSON.stringify(t))}async fetch(t=!0){let e=++this._ask,i=this._answers;this._busy=!0;try{let r=await this.hass.callWS({type:"vitola/suggest",minutes:i.time?Zs[i.time]:null,strength:i.strength,humidors:i.humidors.filter(l=>this.index.humidors.has(l)),ready_only:i.ready_only,preference:i.preference,include_last:i.include_last,surprise:this._surprise,limit:sr});if(e!==this._ask)return;this._result=r,this._error="",(t||this._page*this.pageSize>=r.suggestions.length)&&(this._page=0)}catch(r){e===this._ask&&(this._error=y(r))}finally{e===this._ask&&(this._busy=!1),this.save()}}set(t){this._answers={...this._answers,...t},this._surprise=!1,this.fetch()}get pageSize(){return this._surprise?1:ir}surprise(){this._surprise=!0,this.fetch()}another(){let t=this._result?.suggestions.length??0;this._page=(this._page+1)*this.pageSize>=t?0:this._page+1,this.save(),this.renderRoot.querySelector(".results")?.scrollIntoView({behavior:"smooth",block:"start"})}clear(t){let e=zt();t==="include_last"?this.set({include_last:!0}):t==="minutes"?this.set({time:null}):this.set({[t]:e[t]})}render(){return a`${this.renderQuestions()} ${this.renderResults()}`}renderQuestions(){let t=this._answers,e=this.index.data.humidors.filter(r=>!r.archived),i=(r,l)=>r.includes(l)?r.filter(o=>o!==l):[...r,l];return a`<div class="card questions">
      <h3>How long do you have?</h3>
      ${E(["short","hour","long"],t.time,r=>this.set({time:r}),{label:r=>Qs[r]})}

      <h3>Strength</h3>
      <div class="segmented" role="group" aria-label="Strength">
        ${Xs.map(r=>a`<button
            type="button"
            aria-pressed=${String(t.strength.includes(r))}
            @click=${()=>this.set({strength:i(t.strength,r)})}
          >
            ${tr[r]}
          </button>`)}
      </div>

      ${e.length>1?a`<h3>Humidors</h3>
            <div class="segmented" role="group" aria-label="Humidors">
              ${e.map(r=>a`<button
                  type="button"
                  aria-pressed=${String(t.humidors.includes(r.id))}
                  @click=${()=>this.set({humidors:i(t.humidors,r.id)})}
                >
                  ${r.name}
                </button>`)}
            </div>`:c}

      <h3>In the mood for</h3>
      ${E(["liked","new"],t.preference,r=>this.set({preference:r}),{label:r=>er[r]})}

      <label class="check">
        <input type="checkbox" .checked=${t.ready_only} @change=${r=>this.set({ready_only:r.target.checked})} />
        <span>Only ready to smoke <span class="muted hint">Sticks without a rest goal count as ready.</span></span>
      </label>
      <label class="check">
        <input type="checkbox" .checked=${t.include_last} @change=${r=>this.set({include_last:r.target.checked})} />
        <span>Include last sticks <span class="muted hint">A cigar you have only one of.</span></span>
      </label>

      <div class="actions">
        <button class="link" ?disabled=${!this.answered} @click=${()=>{this._answers=zt(),this._surprise=!1,this.fetch()}}>
          Clear answers
        </button>
        <button class="primary" ?disabled=${!this._result?.total} @click=${()=>this.surprise()}>Surprise me</button>
      </div>
    </div>`}get answered(){let t=this._answers;return!!(t.time||t.strength.length||t.humidors.length||t.ready_only||t.preference||t.include_last)}renderResults(){if(this._error)return a`<div class="error-box">${this._error}</div>`;let t=this._result;if(!t)return a`<p class="muted results">Looking…</p>`;if(!t.suggestions.length)return this.renderNothing(t);let e=this._page*this.pageSize,i=t.suggestions.slice(e,e+this.pageSize),r=t.suggestions.length>this.pageSize,l=e+this.pageSize>=t.suggestions.length;return a`<div class="results ${this._busy?"busy":""}">
      <div class="row heading">
        <h3 class="grow">
          ${this._surprise?"Surprise pick":t.total===1?"1 cigar fits":`${t.total} cigars fit`}
        </h3>
        ${this._surprise?a`<span class="muted">of ${t.total}</span>`:c}
      </div>
      ${i.map(o=>this.renderSuggestion(o))}
      ${r?a`<div class="actions another">
            <button @click=${()=>this.another()}>
              ${this._surprise?"Another surprise":l?"Start over":"Another"}
            </button>
          </div>`:c}
    </div>`}renderNothing(t){return t.in_stock?a`<div class="card results">
      <p>${t.message}</p>
      ${t.blocked_by.length?a`<div class="actions">
            ${t.blocked_by.map(e=>a`<button @click=${()=>this.clear(e.answer)}>
                ${e.answer==="include_last"?"Include last sticks":`Drop \u201C${e.text}\u201D`}
              </button>`)}
          </div>`:a`<div class="actions">
            <button @click=${()=>{this._answers=zt(),this.fetch()}}>Clear answers</button>
          </div>`}
    </div>`:a`<div class="card results">
        <p>Nothing in stock to pick from.</p>
        <div class="actions">
          <button class="primary" @click=${()=>g(this,{view:"purchase"})}>Add purchase</button>
        </div>
      </div>`}renderSuggestion(t){let e=[t.humidor,t.shelf,t.compartment].filter(Boolean).join(" \xB7 "),r=[[$t(this.hass,t.length_mm),t.ring_gauge?`${t.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 "),f(t.strength)].filter(Boolean).join(" \xB7 "),l=()=>g(this,{view:"cigar",id:t.cigar_id}),o=this.index.cigars.get(t.cigar_id);return a`<div class="card suggestion">
      <div class="top" role="button" tabindex="0" @click=${l} @keydown=${d=>d.key==="Enter"&&l()}>
        ${t.photo_id?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t.photo_id}></vitola-photo>`:a`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${o?$(o):t.cigar}</div>
          ${r?a`<div class="muted">${r}</div>`:c}
          <div class="muted where">${e}</div>
        </div>
        ${t.average_score!=null?a`<span class="score">${G(this.index.settings,t.average_score)}</span>`:c}
      </div>
      <p class="why">${t.reason}</p>
      <div class="facts muted">
        ${t.aging_state?a`<span>${Z(t.aging_state)}</span>`:c}
        <span>${t.sticks_left} ${t.sticks_left===1?"stick":"sticks"} left${t.sticks_here!==t.sticks_left?` (${t.sticks_here} here)`:""}</span>
        ${t.last_smoked?a`<span>last smoked ${P(this.hass,t.last_smoked.slice(0,10))}</span>`:c}
      </div>
      <div class="actions">
        <button class="link" @click=${l}>Cigar page</button>
        <button class="primary" @click=${()=>g(this,{view:"review-form",holdingId:t.holding_id})}>Smoke this</button>
      </div>
    </div>`}static{this.styles=[S,x`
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
    `]}};k("vitola-pick-view",Ve);function It(n,s,t,e,i){let r=Object.values(n.states).filter(l=>e(l.entity_id,l.attributes)).map(l=>({id:l.entity_id,name:l.attributes.friendly_name||l.entity_id})).sort((l,o)=>l.name.localeCompare(o.name));return t&&!r.some(l=>l.id===t)&&r.unshift({id:t,name:t}),a`<label class="field wide">
    ${s}
    <select @change=${l=>i(l.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${r.map(l=>a`<option value=${l.id} ?selected=${l.id===t}>${l.name}</option>`)}
    </select>
  </label>`}var le=(...n)=>(s,t)=>s.startsWith("sensor.")&&n.includes(t.device_class);var rr=["indoor","outdoor","covered_outdoor"],is=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),Ge=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await _.update(this.hass,"place",this.placeId,this._v):await _.create(this.hass,"place",this._v),L(this)}catch(t){this._error=y(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await _.remove(this.hass,"place",this.placeId),L(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...l}=t;this._v={...is(),...l}}else this._v=is()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return a`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[t]==null?"":String(this._v[t])}
        @input=${i=>{let r=i.target.value;this.set(t,r===""?null:Number(r))}}
      />
    </label>`}render(){let t=this._v,e=this.placeId?this.index.data.reviews.filter(i=>i.place_id===this.placeId).length:0;return a`
      <div class="card">
        <label class="field">
          Name *
          <input .value=${t.name} placeholder="Veranda" @input=${i=>this.set("name",i.target.value)} />
        </label>
        ${E(rr,t.setting,i=>i&&this.set("setting",i),{clearable:!1})}
        <label class="check">
          <input type="checkbox" .checked=${t.is_home} @change=${i=>this.set("is_home",i.target.checked)} />
          At home
        </label>
      </div>

      ${t.is_home?a`<div class="card">
            <h3>Sensors</h3>
            <p class="muted">
              Read for the time of each smoke here. ${t.setting==="indoor"?"Indoors only these are used.":"Outdoors these take precedence over the weather entity set in Vitola's settings."}
            </p>
            <div class="fields">
              ${It(this.hass,"Temperature",t.temperature_entity,le("temperature"),i=>this.set("temperature_entity",i))}
              ${It(this.hass,"Humidity",t.humidity_entity,le("humidity"),i=>this.set("humidity_entity",i))}
              ${It(this.hass,"PM2.5",t.pm25_entity,le("pm25"),i=>this.set("pm25_entity",i))}
            </div>
          </div>`:a`<div class="card">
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

      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        ${this.placeId?a`<button class="danger" ?disabled=${this._busy||e>0} title=${e?`${e} reviews were smoked here`:""} @click=${this.deletePlace}>Delete</button>`:c}
        <span class="grow"></span>
        <button @click=${()=>L(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?"Save":"Add place"}</button>
      </div>
    `}static{this.styles=[S,x`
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
    `]}};k("vitola-place-form",Ge);var ar=["single","pack","box","sampler","gift"],de=["pack","box","sampler"],nr={pack:"Packs",box:"Boxes",sampler:"Samplers"},or=["online","brick_and_mortar","duty_free","private"],O="__new__",_t="__auto__",lt="__given__",lr=1,q=n=>parseInt(n,10)||0,Ke=class extends b{constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===O&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===O||t.store===_t?null:t.store,i=[];for(let[r,l]of this._lines.entries()){let o=this.toLine(l,r,e);if(typeof o=="string")return void(this._error=o);i.push(o)}this._busy=!0;try{if(t.store===O){let o=await _.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});i.forEach(d=>d.purchase.store_id=o.id),this._order={...t,store:o.id}}let{purchases:r}=await _.addOrder(this.hass,i),l=new Set(r.map(o=>o.cigar_id));g(this,l.size===1?{view:"cigar",id:r[0].cigar_id}:{view:"humidors"},!0)}catch(r){this._error=y(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},wishlistId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._order)return;this._order={store:_t,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:yt(),into_humidor_on:yt()};let t=this.wishlistId?this.index.data.wishlist?.find(e=>e.id===this.wishlistId):void 0;this._lines=[{...this.newLine(t?.cigar_id??this.cigarId??""),product_url:t?.product_url??""}]}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}lineGoal(t){let e=t.cigar===O?t.newCigar:this.index.cigars.get(t.cigar),i=Oi(e,this.index.data.settings);return{aging_goal:i.aging_goal?String(i.aging_goal):"",aging_goal_unit:i.aging_goal_unit}}newLine(t=""){let e=t||(this.index.data.cigars.length?"":O);return{...this.lineGoal({cigar:e,newCigar:{}}),goalTyped:!1,key:lr++,product_url:"",cigar:e,newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((i,r)=>{if(r!==t)return i;let l={...i,...e};if(("cigar"in e||"newCigar"in e)&&!l.goalTyped&&(l={...l,...this.lineGoal(l)}),("packs"in e||"pack_size"in e||"packaging"in e)&&!l.quantityTyped){let o=q(l.pack_size);de.includes(l.packaging)&&o&&(l.quantity=String((q(l.packs)||1)*o))}return l.quantity!==i.quantity&&l.places.length===1&&(l={...l,places:[{...l.places[0],quantity:l.quantity}]}),l})}setPlace(t,e,i){let r=this._lines[t];this.setLine(t,{places:r.places.map((l,o)=>o===e?{...l,...i}:l)})}addPlace(t,e){let i=this._lines[t],r=i.places.reduce((h,u)=>h+q(u.quantity),0),l=Math.max(0,q(i.quantity)-r),o=i.places;if(e&&!l&&o.length===1){let h=de.includes(i.packaging)?q(i.pack_size):0,u=h&&h<q(o[0].quantity)?h:1;q(o[0].quantity)>u&&(o=[{...o[0],quantity:String(q(o[0].quantity)-u)}],l=u)}let d=e?lt:i.places.find(h=>h.humidor_id!==lt)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...o,{humidor_id:d,shelf:"",compartment:"",quantity:l?String(l):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((i,r)=>r!==e)})}removeLine(t){this._lines=this._lines.filter((e,i)=>i!==t)}input(t,e,i,r="text",l={}){return a`<label class="field ${l.class??""}">
      ${i}
      <input
        type=${r}
        inputmode=${l.inputmode??(r==="number"?"decimal":"text")}
        placeholder=${l.placeholder??""}
        min=${l.min??""}
        step=${l.step??"any"}
        .value=${t}
        @input=${o=>e(o.target.value)}
      />
    </label>`}orderInput(t,e,i="text",r={}){return this.input(this._order[t],l=>this.setOrder(t,l),e,i,r)}lineInput(t,e,i,r="text",l={}){return this.input(this._lines[t][e],o=>this.setLine(t,{[e]:o}),i,r,l)}render(){let t=this._order;if(!this.index.data.humidors.filter(h=>!h.archived).length)return a`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>g(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let i=this._lines.map(h=>Ai(h.product_url)).find(Boolean),r=i?this.index.data.stores.find(h=>(h.website??"").replace(/^www\./,"")===i):void 0,l=this._lines.length>1,o=this._lines.reduce((h,u)=>h+(u.packaging==="gift"?0:parseFloat(u.price_total)||0),0),d=this._lines.reduce((h,u)=>h+q(u.quantity),0);return a`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${h=>this.setOrder("store",h.target.value)}>
              <option value=${_t} ?selected=${t.store===_t}>
                ${i?r?`${r.name} (from link)`:`New: ${i} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(h=>a`<option value=${h.id} ?selected=${t.store===h.id}>${h.name}</option>`)}
              <option value=${O} ?selected=${t.store===O}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===O?a`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${h=>this.setOrder("new_store_kind",h.target.value)}>
                    ${or.map(h=>a`<option value=${h} ?selected=${t.new_store_kind===h}>${f(h)}</option>`)}
                  </select>
                </label>`:c}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((h,u)=>this.renderLine(h,u,l))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${l?a`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${d} sticks</span>
            ${o?a`<strong>${j(this.hass,o,t.currency)}</strong>`:c}
          </div>`:c}
      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>L(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${l?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let i=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((r,l)=>l===t?{...r,link:{...i,...e}}:r)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let i=await _.readLink(this.hass,e),r=this._lines[t],l={store:this._order.store===_t&&!!(i.store_id||i.store_name),cigar:!!(i.cigar_id||i.cigar.brand)&&(r.cigar===""||r.cigar===O),pack:!!i.packaging&&!r.quantityTyped,price:i.price!=null&&!r.price_total,image:!1};this.setLink(t,{busy:!1,found:i,ticks:l})}catch(i){this.setLink(t,{busy:!1,error:y(i)})}}async applyLink(t){let e=this._lines[t].link,i=e?.found;if(!e||!i)return;let r=e.ticks,l=this._lines[t],o={};if(r.cigar)if(i.cigar_id)o.cigar=i.cigar_id;else{let d={...l.newCigar};for(let[h,u]of Object.entries(i.cigar)){let m=h;u!=null&&u!==""&&(d[m]==null||d[m]==="")&&(d[m]=u)}o.cigar=O,o.newCigar=d}if(r.pack&&i.packaging&&(o.packaging=i.packaging,i.packaging==="single"?o.quantity="1":i.pack_size&&(o.pack_size=String(i.pack_size),o.packs=l.packs||"1")),r.price&&i.price!=null&&(o.price_total=String(i.price)),this.setLine(t,o),r.price&&i.currency&&i.currency!==this._order.currency&&(this._lines.some((h,u)=>u!==t&&h.price_total)||this.setOrder("currency",i.currency)),r.store&&this._order.store===_t&&(i.store_id?this.setOrder("store",i.store_id):i.store_name&&(this._order={...this._order,store:O,new_store_name:i.store_name,new_store_kind:"online",new_store_website:i.facts.domain??""})),r.image&&i.image_url&&(o.cigar??l.cigar)===O){this.setLink(t,{busy:!0});try{let d=await _.linkImage(this.hass,i.image_url),h=this._lines[t];this.setLine(t,{newCigar:{...h.newCigar,photo_ids:[...h.newCigar.photo_ids??[],d.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(d){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${y(d)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let i=t.link,r=i?.found,l=a`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||i?.busy} @click=${()=>this.readLink(e)}>
        ${i?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!r)return a`${l}${i?.error?a`<div class="wide error-box">${i.error}</div>`:c}`;let o=(p,w,H=!1)=>a`<label class="tick">
      <input
        type="checkbox"
        .checked=${i.ticks[p]&&!H}
        ?disabled=${H}
        @change=${I=>this.setLink(e,{ticks:{...i.ticks,[p]:I.target.checked}})}
      />
      <span>${w}</span>
    </label>`,d=r.cigar_id?this.index.cigars.get(r.cigar_id):void 0,h=r.store_id?this.index.stores.get(r.store_id)?.name:r.store_name,u=r.cigar,m=d?a`Cigar: <strong>${$(d)}</strong> (already in Vitola)`:a`New cigar: <strong>${[u.brand,u.line].filter(Boolean).join(" ")}</strong>${u.shape?`, ${f(u.shape)}`:""}${u.length_mm&&u.ring_gauge?`, ${u.length_mm} mm \xD7 ${u.ring_gauge}`:""}`,v=!r.cigar_id&&(i.ticks.cigar||t.cigar===O);return a`<div class="wide found">
      <div class="muted small">Found on ${r.facts.domain}: “${r.name||r.facts.product_name}”. Tick what to use:</div>
      ${h?o("store",a`Store: <strong>${h}</strong>${r.store_id?"":" (new)"}`,this._order.store!==_t):c}
      ${u.brand||d?o("cigar",m):c}
      ${r.packaging?o("pack",a`${f(r.packaging)}${r.pack_size&&r.packaging!=="single"?` of ${r.pack_size}`:""}`):c}
      ${r.price!=null?o("price",a`Price: <strong>${j(this.hass,r.price,r.currency??this._order.currency)}</strong>`):c}
      ${r.image_url?o("image",a`Use the store's picture as a cigar photo${v?"":" (only for a new cigar)"}`,!v):c}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${i.busy} @click=${()=>this.applyLink(e)}>${i.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,i){let r=[...this.index.data.cigars].sort((m,v)=>$(m).localeCompare($(v))),l=q(t.quantity),o=t.places.reduce((m,v)=>m+q(v.quantity),0),d=parseFloat(t.price_total),h=de.includes(t.packaging),u=t.places.some(m=>m.humidor_id===lt);return a`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${i?`Cigar ${e+1}`:"Cigar"}</h3>
          ${i?a`<button class="link danger" @click=${()=>this.removeLine(e)}>Remove</button>`:c}
        </div>
        <div class="fields">
          ${this.lineInput(e,"product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(t,e)}
          <label class="field wide">
            Cigar *
            <select @change=${m=>this.setLine(e,{cigar:m.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${r.map(m=>a`<option value=${m.id} ?selected=${t.cigar===m.id}>${$(m)}</option>`)}
              <option value=${O} ?selected=${t.cigar===O}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===O?a`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${t.newCigar}
              @change=${m=>this.setLine(e,{newCigar:m.target.values})}
            ></vitola-cigar-fields>`:c}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${m=>this.setLine(e,{packaging:m.target.value})}>
              ${ar.map(m=>a`<option value=${m} ?selected=${t.packaging===m}>${f(m)}</option>`)}
            </select>
          </label>
          ${h?a`${this.lineInput(e,"packs",nr[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:c}
          ${this.input(t.quantity,m=>this.setLine(e,{quantity:m,quantityTyped:m!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?a`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:c}
          ${nt("Rest goal",{amount:t.aging_goal,unit:t.aging_goal_unit},(m,v)=>this.setLine(e,{aging_goal:m,aging_goal_unit:v,goalTyped:!0}))}
        </div>
        ${!isNaN(d)&&l?a`<div class="muted">${j(this.hass,d/l,this._order.currency)} per stick</div>`:c}
        ${this.readyHint(t)}

        <h4>Put them in</h4>
        ${t.places.map((m,v)=>this.renderPlace(e,v,m,t.places.length))}
        <div class="row">
          <span class="grow muted ${l&&o!==l?"bad":""}">
            ${l?`${o} of ${l} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${u?c:a`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}readyHint(t){let e=Q(t.aging_goal,t.aging_goal_unit),i=this._order,r=i.into_humidor_on||i.received_on||i.ordered_on||yt();if(!e.aging_goal)return c;let l=Ee(new Date(r+"T00:00:00"),e.aging_goal,e.aging_goal_unit),o=`${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`;return a`<div class="muted">
      Ready to smoke on ${P(this.hass,o)} (${U(e.aging_goal,e.aging_goal_unit)})
    </div>`}renderPlace(t,e,i,r){let l=this.index.data.humidors.filter(u=>!u.archived),o=this.index.humidors.get(i.humidor_id),d=i.humidor_id===lt,h=this._lines[t].places.some((u,m)=>m!==e&&u.humidor_id===lt);return a`<div class="placement">
      <label class="field">
        ${d?"Where":"Humidor"}
        <select @change=${u=>this.setPlace(t,e,{humidor_id:u.target.value,shelf:"",compartment:""})}>
          ${l.map(u=>a`<option value=${u.id} ?selected=${u.id===i.humidor_id}>${u.name}</option>`)}
          ${h?c:a`<option value=${lt} ?selected=${d}>Given away</option>`}
        </select>
      </label>
      ${d?a`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${i.to}
              @input=${u=>this.setPlace(t,e,{to:u.target.value})}
            />
          </label>`:o?.shelves.length?ne(o,i,u=>this.setPlace(t,e,u)):a`<span></span>`}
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
      ${r>1?a`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:c}
    </div>`}toLine(t,e,i){let r=this._order,l=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${l}Pick a cigar or add a new one.`;if(t.cigar===O&&!t.newCigar.brand?.trim())return`${l}The new cigar needs a brand.`;let o=q(t.quantity);if(o<1)return`${l}How many sticks?`;let d=m=>m.trim()===""?null:Number(m),h=t.places.filter(m=>m.humidor_id!==lt).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:q(m.quantity)})),u=t.places.find(m=>m.humidor_id===lt);return{purchase:{cigar_id:t.cigar===O?"new":t.cigar,store_id:i,product_url:t.product_url.trim()||null,order_number:r.order_number,packaging:t.packaging,pack_size:de.includes(t.packaging)?d(t.pack_size):null,quantity:o,price_total:t.packaging==="gift"?null:d(t.price_total),currency:r.currency.trim()||null,ordered_on:r.ordered_on||null,received_on:r.received_on||null,into_humidor_on:r.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes,...Q(t.aging_goal,t.aging_goal_unit)},placements:h,...t.cigar===O?{new_cigar:t.newCigar}:{},...u?{given_away:{quantity:q(u.quantity),to:u.to.trim()}}:{}}}static{this.styles=[S,x`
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
    `]}};k("vitola-purchase-form",Ke);var dr=["single","pack","box","sampler","gift"],ss=["pack","box","sampler"],cr=["online","brick_and_mortar","duty_free","private"],rs="",ce="__new__",it=n=>n==null?"":String(n),Ye=class extends b{constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===ce&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=r=>r.trim()===""?null:Number(r),i={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:ss.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes,...Q(t.aging_goal,t.aging_goal_unit)};this._busy=!0;try{let r=t.store||null;if(t.store===ce){let l=await _.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});r=l.id,this._f={...t,store:l.id}}await _.update(this.hass,"purchase",this.purchaseId,{...i,store_id:r}),L(this)}catch(r){this._error=y(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??rs,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:it(t.product_url),packaging:t.packaging,pack_size:it(t.pack_size),price_total:it(t.price_total),currency:it(t.currency),ordered_on:it(t.ordered_on),received_on:it(t.received_on),into_humidor_on:it(t.into_humidor_on),box_code:t.box_code,box_date:it(t.box_date),gifted_by:t.gifted_by,notes:t.notes,aging_goal:it(t.aging_goal),aging_goal_unit:t.aging_goal_unit||"months"})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,i="text",r={}){return a`<label class="field ${r.class??""}">
      ${e}
      <input
        type=${i}
        inputmode=${r.inputmode??(i==="number"?"decimal":"text")}
        placeholder=${r.placeholder??""}
        min=${r.min??""}
        step=${r.step??"any"}
        .value=${this._f[t]}
        @input=${l=>this.set(t,l.target.value)}
      />
    </label>`}select(t,e,i){return a`<label class="field">
      ${e}
      <select @change=${r=>this.set(t,r.target.value)}>
        ${i.map(([r,l])=>a`<option value=${r} ?selected=${this._f[t]===r}>${l}</option>`)}
      </select>
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return a`<div class="card">This purchase was deleted.</div>`;let i=this.index.cigars.get(t.cigar_id),r=ss.includes(e.packaging),l=parseFloat(e.price_total),o=[[rs,"None"],...this.index.data.stores.map(d=>[d.id,d.name]),[ce,"New store\u2026"]];return a`
      <div class="card">
        <h3>${$(i)}</h3>
        <p class="muted">
          ${t.quantity} sticks. To correct the count, fix it on the stick in its humidor.
          ${t.order_id?"Changes here apply to this cigar only, not the rest of its order.":c}
        </p>
      </div>

      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          ${this.select("store","Store",o)} ${this.input("order_number","Order number")}
          ${e.store===ce?a`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",cr.map(d=>[d,f(d)]))}`:c}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
          ${nt("Rest goal",{amount:e.aging_goal,unit:e.aging_goal_unit},(d,h)=>{this._f={...this._f,aging_goal:d,aging_goal_unit:h}})}
        </div>
        <div class="muted">${Z(J(this.preview(t,e)))} ${se(this.hass,this.preview(t,e))}</div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",dr.map(d=>[d,f(d)]))}
          ${r?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):c}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):a`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?a`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:c}
        </div>
        ${e.packaging!=="gift"&&!isNaN(l)?a`<div class="muted">${j(this.hass,l/t.quantity,e.currency||null)} per stick</div>`:c}
        <label class="field">
          Notes
          <textarea .value=${e.notes} @input=${d=>this.set("notes",d.target.value)}></textarea>
        </label>
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>L(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}preview(t,e){return{...t,ordered_on:e.ordered_on||null,received_on:e.received_on||null,into_humidor_on:e.into_humidor_on||null,box_date:e.packaging==="box"&&e.box_date||null,...Q(e.aging_goal,e.aging_goal_unit)}}static{this.styles=[S,x`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};k("vitola-purchase-edit-form",Ye);var as=[1,2,3,4,5],hr=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],ur=["Light","Light\u2013med","Medium","Med\u2013full","Full"],he=()=>({flavors:[],strength:null,body:null,notes:""});function ue(n,s,t){let e=new Map(s.flavors.map(r=>[r.tag,r.intensity])),i=r=>{let l=((e.get(r)??0)+1)%4,o=s.flavors.filter(d=>d.tag!==r);l&&o.push({tag:r,intensity:l}),t({flavors:o})};return a`
    <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
    ${n.flavorGroups.map(([r,l])=>a`<div class="group">
        <span class="group-name">${r==="mine"?"Yours":f(r.split("_").join(" / "))}</span>
        <div class="flavors">
          ${l.map(o=>{let d=e.get(o)??0;return a`<button class="flavor level-${d}" aria-pressed=${d?"true":"false"} @click=${()=>i(o)}>
              ${o}${d?a`<span class="dots">${"\u2022".repeat(d)}</span>`:c}
            </button>`})}
        </div>
      </div>`)}
    <div class="field-label">Strength</div>
    ${E(as,s.strength,r=>t({strength:r}),{label:r=>hr[r-1]})}
    <div class="field-label">Body</div>
    ${E(as,s.body,r=>t({body:r}),{label:r=>ur[r-1]})}
    <label class="field spaced">
      Notes
      <textarea .value=${s.notes} @input=${r=>t({notes:r.target.value})}></textarea>
    </label>
  `}var pe=x`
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
`;var pr=["indoor","outdoor","covered_outdoor"],mr=["straight","v_cut","punch","none"],gr=["torch","soft_flame","cedar","matches"],vr=["even","some_correction","canoe","tunnel"],_r=["flaky","medium","firm"],fr=["yes","maybe","no"],br=[1,2,3,4,5],$r=["Tight","Firm","Right","Easy","Loose"],yr=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],V="new",ns=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:he(),second:he(),final:he()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),Je=class extends b{constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._startError="";this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.startNow=async()=>{if(this._startError="",!this.cigarId&&this._source!==V)return void(this._startError="Pick what you're smoking.");if(this._source===V&&!this._newCigar.brand?.trim())return void(this._startError="The new cigar needs a brand.");this._busy=!0;try{let t=this.holdingId,e=await _.smokeStart(this.hass,{...t?{holding_id:t}:this._source===V?{new_cigar:this._newCigar}:{cigar_id:this.cigarId},place_id:this._v.place_id,setting:this._v.setting});g(this,{view:"smoke",id:e.id},!0)}catch(t){this._startError=y(t)}finally{this._busy=!1}};this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==V)return void(this._error="Pick what you're smoking.");if(this._source===V&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:i,humidor_id:r,...l}=this._v,o={...l,started_at:Rt(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:Pi(this.index.settings,this._score)};this._busy=!0;try{let d;if(this.editing)d=await _.update(this.hass,"review",this.route.id,o);else{let h=this.holdingId;!h&&this._source!==V&&Object.assign(o,{cigar_id:this.cigarId,purchase_id:i,humidor_id:r}),d=await _.logReview(this.hass,o,{holding_id:h,new_cigar:this._source===V?this._newCigar:void 0,fill_conditions:!this._fetched})}g(this,{view:"review",id:d.id},!0)}catch(d){this._error=y(d)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await _.remove(this.hass,"review",this.route.id),g(this,{view:"journal"},!0)}catch(t){this._error=y(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0},_startError:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:l,updated_at:o,created_by:d,smoked_by:h,started_at:u,live:m,...v}=t;this._v=structuredClone({...ns(),...v}),this._started=Mt(u),this._score=ee(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.entries(t.conditions).filter(([,p])=>!p.source||p.source==="manual").map(([p])=>p)),this._fetched=!0;return}this._v=ns(),this._started=Mt(null);let e=this.index.reviewsOf()[0],i=e?.place_id&&this.index.places.get(e.place_id)||this.index.data.places[0];if(i&&(this._v={...this._v,place_id:i.id,setting:i.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":V);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await _.conditions(this.hass,{place_id:this._v.place_id,started_at:Rt(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting,duration_min:this._v.duration_min}),e={};for(let[i,r]of Object.entries(this._v.conditions))(this._edited.has(i)||this.editing&&!(i in t))&&(e[i]=r);for(let[i,r]of Object.entries(t))this._edited.has(i)||(e[i]=r);this.set("conditions",e),this._fetched=!0}catch(t){this._error=y(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let i of Object.keys(xt))this._v.conditions[i]&&!e.includes(i)&&e.push(i);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let i={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete i[t];else{let r=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(r))return;i[t]={value:r,unit:i[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",i)}render(){let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,i=this.index.settings,r=Number(i.score_scale),l=this.editing?this.index.reviews.get(this.route.id)?.live:null;return a`
      ${this.renderStick()}
      ${l?.auto_closed&&t.duration_min==null?a`<div class="card note">This smoke was still going after ${Math.round(this.index.data.session_limit_min/60)} hours, so Vitola closed it. Fill in how many minutes it lasted.</div>`:c}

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
              @input=${o=>{let d=o.target.value;this.set("duration_min",d===""?null:parseInt(d,10)),this.fetchConditions(600)}}
            />
          </label>
          <label class="field wide">
            Place
            <select
              @change=${o=>{let d=o.target.value||null;if(d==="__new__")return g(this,{view:"place-form"});this._v={...this._v,place_id:d,setting:d?this.index.places.get(d).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(o=>a`<option value=${o.id} ?selected=${o.id===t.place_id}>${o.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${E(pr,t.setting,o=>{this.set("setting",o),this.fetchConditions()})}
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
          ${this.conditionKeys().map(o=>{let d=t.conditions[o];return a`<label class="field">
              ${xt[o]}${d?.unit&&o!=="condition"?a` (${d.unit})`:c}
              <input
                type=${o==="condition"?"text":"number"}
                inputmode=${o==="condition"?"text":"decimal"}
                step="any"
                .value=${d?.value==null?"":String(d.value)}
                @change=${h=>this.editCondition(o,h.target.value)}
              />
              ${d?.source&&d.source!=="manual"?a`<span class="source">${o==="humidor_humidity_7d"?Nt(o,d)+" \xB7 ":d.min!=null&&d.max!=null&&d.min!==d.max?`${d.min}\u2013${d.max} \xB7 `:""}${d.source==="open-meteo"?"Open-Meteo":this.hass.states[d.source]?.attributes.friendly_name??d.source}</span>`:c}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${gt.map(o=>a`<button role="tab" aria-selected=${this._third===o?"true":"false"} @click=${()=>this._third=o}>
              ${f(o)}${t.thirds[o].flavors.length?a` <span class="chip">${t.thirds[o].flavors.length}</span>`:c}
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
            @input=${o=>{let d=o.target.value;this._score=d===""?null:Number(d)}}
          />
          <span class="muted">/ ${r}</span>
        </div>
        <div class="field-label">Would buy again</div>
        ${E(fr,t.would_buy_again,o=>this.set("would_buy_again",o))}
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
            <datalist id="drinks">${yr.map(o=>a`<option value=${o}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${E(mr,t.cut,o=>this.set("cut",o),{label:o=>o==="v_cut"?"V-cut":f(o)})}
        <div class="field-label">Light</div>
        ${E(gr,t.light,o=>this.set("light",o))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${E(br,t.draw,o=>this.set("draw",o),{label:o=>$r[o-1]})}
        <div class="field-label">Burn</div>
        ${E(vr,t.burn,o=>this.set("burn",o))}
        <div class="field-label">Ash</div>
        ${E(_r,t.ash_firmness,o=>this.set("ash_firmness",o))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        ${this.editing?a`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:c}
        <button @click=${()=>L(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this.holdingId?"Save and take from stock":"Save review"}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let i=this.index.cigars.get(this._v.cigar_id);return a`<div class="card">
        <h2>${$(i)}</h2>
        ${this.route.purchaseId?a`<span class="muted">Already taken out of stock.</span>`:c}
        ${this.route.cigarId?a`<span class="muted">Not from your humidors; stock is not changed.</span>`:c}
        ${this.route.cigarId?this.renderStartNow():c}
      </div>`}if(this.route.holdingId){let i=this.index.holdings.get(this.route.holdingId);return i?a`<div class="card">
        <h2>${$(this.index.cigarOf(i))}</h2>
        <span class="muted">${this.holdingText(i.id,!1)} · one stick comes out of stock when you save.</span>
        ${this.renderStartNow()}
      </div>`:a`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((i,r)=>$(this.index.cigarOf(i)).localeCompare($(this.index.cigarOf(r)))),e=[...this.index.data.cigars].sort((i,r)=>$(i).localeCompare($(r)));return a`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${i=>{this._source=i.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${t.length?a`<optgroup label="From my humidors">
                ${t.map(i=>a`<option value=${"h:"+i.id} ?selected=${this._source==="h:"+i.id}>${this.holdingText(i.id,!0)}</option>`)}
              </optgroup>`:c}
          <optgroup label="Not from my humidors">
            ${e.map(i=>a`<option value=${"c:"+i.id} ?selected=${this._source==="c:"+i.id}>${$(i)}</option>`)}
            <option value=${V} ?selected=${this._source===V}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?a`<span class="muted">One stick comes out of stock when you save.</span>`:c}
      ${this._source.startsWith("c:")?a`<span class="muted">Stock is not changed.</span>`:c}
      ${this._source===V?a`<vitola-cigar-fields
            .hass=${this.hass}
            .values=${this._newCigar}
            @change=${i=>this._newCigar=i.target.values}
          ></vitola-cigar-fields>`:c}
      ${this.cigarId||this._source===V?this.renderStartNow():c}
    </div>`}renderStartNow(){return a`<div class="row start-now">
      <span class="grow muted">Lighting it now?</span>
      <button ?disabled=${this._busy} @click=${this.startNow}>Start smoke</button>
    </div>
    ${this._startError?a`<div class="error-box">${this._startError}</div>`:c}`}holdingText(t,e){let i=this.index.holdings.get(t),l=[this.index.humidors.get(i.humidor_id)?.name,ae(i.shelf,i.compartment)].filter(Boolean).join(" \xB7 ");return e?`${$(this.index.cigarOf(i))} \u2014 ${l} (${i.quantity})`:l}conditionsNote(t){if(!t)return a`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let r=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(o=>o.source==="open-meteo")?a`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:r?this.index.settings.online_weather?t.latitude==null||t.longitude==null?a`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?a`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:c:a`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:a`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",i=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&i.push(a`Link sensors to ${t.name}${e?a`, or pick a weather entity in settings,`:c} to fill these in.`),this.index.data.recorder||i.push(a` The recorder is off, so only a smoke happening now can be filled.`),i.length?a`<p class="muted">${i}</p>`:c}renderThird(t){return ue(this.index,this._v.thirds[t],e=>this.setThird(t,e))}text(t,e,i=""){return a`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${i} @input=${r=>this.set(t,r.target.value)} />
    </label>`}static{this.styles=[S,pe,x`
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
    `]}};k("vitola-review-form",Je);var xr=["Tight","Firm","Just right","Easy","Loose"],wr=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],kr=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],Ze=class extends b{constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return a`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,l=this.index.settings,o=[at(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],d=[i?.name,t.setting&&i?.setting!==t.setting?f(t.setting).toLowerCase():""],h=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":f(t.cut)],["Light",f(t.light)],["From",r?r.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,v])=>v),u=[["Draw",t.draw?xr[t.draw-1]:""],["Burn",f(t.burn)],["Ash",[f(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,v])=>v),m=Object.entries(t.conditions).filter(([v,p])=>xt[v]&&Nt(v,p));return a`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${v=>this.go(v,t.cigar_id)}>${$(e)}</a></h2>
            <div class="muted">${o.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${d.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?a`<span class="score big">${G(l,t.score)}</span>`:c}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?a`<span class="chip">Buy again: ${t.would_buy_again}</span>`:c}
          ${t.tags.map(v=>a`<span class="chip">${v}</span>`)}
        </div>
        ${t.summary?a`<p class="summary">${t.summary}</p>`:c}
        ${t.would_buy_again==="yes"?a`<vitola-wishlist-toggle class="wish" offer .hass=${this.hass} .index=${this.index} .cigarId=${t.cigar_id}></vitola-wishlist-toggle>`:c}
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      ${t.live?.auto_closed&&t.duration_min==null?a`<div class="card">This smoke was left running, so Vitola closed it. <a href="#" @click=${v=>{v.preventDefault(),g(this,{view:"review-form",id:t.id})}}>Add how long it lasted</a>.</div>`:c}

      ${t.photo_ids.length?a`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:c}

      ${gt.some(v=>this.hasThird(t,v))?a`<div class="card">
            ${gt.filter(v=>this.hasThird(t,v)).map(v=>{let p=t.thirds[v],w=[p.strength?`strength ${wr[p.strength-1].toLowerCase()}`:"",p.body?`body ${kr[p.body-1].toLowerCase()}`:""],H=v==="second"?t.live?.second_at:v==="final"?t.live?.final_at:null;return a`<div class="third">
                <h3>${f(v)} third${H?a` <span class="since">· from ${new Date(H).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"})}</span>`:c}</h3>
                <div class="flavors">
                  ${[...p.flavors].sort((I,Tt)=>Tt.intensity-I.intensity).map(I=>a`<span class="flavor level-${I.intensity}">${I.tag}</span>`)}
                </div>
                ${w.some(Boolean)?a`<div class="muted">${w.filter(Boolean).join(" \xB7 ")}</div>`:c}
                ${p.notes?a`<p class="notes">${p.notes}</p>`:c}
              </div>`})}
          </div>`:c}

      ${h.length||u.length?a`<div class="card">
            ${h.length?a`<dl>${h.map(([v,p])=>a`<dt>${v}</dt><dd>${p}</dd>`)}</dl>`:c}
            ${u.length?a`<h3>Construction</h3>
                  <dl>${u.map(([v,p])=>a`<dt>${v}</dt><dd>${p}</dd>`)}</dl>`:c}
          </div>`:c}

      ${m.length?a`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${m.map(([v,p])=>a`<dt>${xt[v]}</dt>
                  <dd>${Nt(v,p)}${p.source==="manual"?a` <span class="muted">(typed)</span>`:c}</dd>`)}
            </dl>
          </div>`:c}

      <div class="actions">
        <button class="primary" @click=${()=>g(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,e){let i=t.thirds[e];return!!(i.flavors.length||i.strength||i.body||i.notes)}go(t,e){t.preventDefault(),g(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await _.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=y(e)}}static{this.styles=[S,x`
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
    `]}};k("vitola-review-view",Ze);var ft={status:n=>n.callWS({type:"vitola/restore/status"}),start:n=>n.callWS({type:"vitola/restore/start"}),preview:(n,s)=>n.callWS({type:"vitola/restore/preview",session:s}),apply:(n,s,t)=>n.callWS({type:"vitola/restore/apply",session:s,mine:t}),cancel:(n,s)=>n.callWS({type:"vitola/restore/cancel",session:s})};var Qe=class extends b{constructor(){super(...arguments);this._step="idle";this._sent=0;this._total=0;this._problems=[];this._mine={};this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_status:{state:!0},_step:{state:!0},_sent:{state:!0},_total:{state:!0},_problems:{state:!0},_preview:{state:!0},_mine:{state:!0},_error:{state:!0}}}updated(t){t.has("index")&&this._step==="idle"&&this.loadStatus()}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&ft.cancel(this.hass,this._session).catch(()=>{})}async loadStatus(){try{this._status=await ft.status(this.hass)}catch(t){this._error=y(t)}}async pick(t){let e=t.target,i=e.files?.[0];if(e.value="",!!i){this._error="",this._problems=[],this._step="upload",this._total=i.size,this._sent=0;try{this._session=(await ft.start(this.hass)).session,await _.importFile(this.hass,this._session,i,l=>this._sent=l),this._step="checking";let r=await ft.preview(this.hass,this._session);if(!r.ok){this._session=void 0,this._problems=r.problems,this._step="refused";return}this._preview=r.preview,this._mine={},this._step="preview"}catch(r){this._error=y(r),this._step="idle"}}}async restore(){if(!this._session)return;this._error="",this._step="restoring";let t=Object.entries(this._mine).filter(([,e])=>e).map(([e])=>e);try{await ft.apply(this.hass,this._session,t),this._session=void 0,this._step="done",await this.loadStatus()}catch(e){this._session=void 0,this._error=y(e),this._step="idle",await this.loadStatus()}}async cancel(){this._session&&await ft.cancel(this.hass,this._session).catch(()=>{}),this._session=void 0,this._step="idle",this._preview=void 0,this._problems=[],await this.loadStatus()}renderRestored(){let t=this._status?.restored;if(!t)return c;let e=t.exported_at?` from an export made ${at(this.hass,t.exported_at)}`:"",i=t.vitola_version?` by Vitola ${t.vitola_version}`:"";return a`<p class="muted">Restored ${at(this.hass,t.restored_at)}${e}${i}.</p>`}renderPick(){let t=this._status;return t?t.available?a`
      <p class="muted">
        Bring back a zip made by Export: moving to a new Home Assistant, or starting over. You see what's in it before
        anything is saved, and then everything goes in at once, or nothing.
      </p>
      <label class="file">
        <input type="file" accept=".zip,application/zip" @change=${this.pick} />
        <span class="button">Pick the zip</span>
      </label>
    `:a`<p class="muted">
        Restore only goes into an empty Vitola, so nothing here is overwritten. This one has
        ${t.reasons.join(", ")}. On a new Home Assistant it is empty until you add something; to start over, delete
        those first.
      </p>`:c}renderPreview(t){let e=[];t.migrated&&e.push(a`<li>Made by an older Vitola (schema ${t.schema_version}); it is brought up to date on the way in.</li>`),t.smokes_closed&&e.push(a`<li>${t.smokes_closed} smoke${t.smokes_closed>1?"s":""} still going when the zip was made
        will be saved as ${t.smokes_closed>1?"reviews":"a review"}, closed the way Vitola closes one left
        running.</li>`),t.photos_dropped&&e.push(a`<li>${t.photos_dropped} photo${t.photos_dropped>1?"s aren't":" isn't"} in the zip (an export
        without photos?), so ${t.photos_dropped>1?"they are":"it is"} left out.</li>`),t.thumbnails_made&&e.push(a`<li>${t.thumbnails_made} missing thumbnail${t.thumbnails_made>1?"s":""} will be made again.</li>`),t.files_ignored&&e.push(a`<li>${t.files_ignored} file${t.files_ignored>1?"s":""} in the zip belong to nothing and are skipped.</li>`),t.photos_attached&&e.push(a`<li>${t.photos_attached} receipt or box photo${t.photos_attached>1?"s":""} that an older
        Vitola left loose will be kept with ${t.photos_attached>1?"their purchases":"its purchase"}.</li>`);for(let i of t.links_cleared)e.push(a`<li>${i} is cleared.</li>`);return a`
      <p>
        ${t.exported_at?a`Exported ${at(this.hass,t.exported_at)}`:"An export"}${t.vitola_version?a` by Vitola ${t.vitola_version}`:c}.
      </p>
      <ul class="counts">
        ${t.count_text.map(i=>a`<li>${i}</li>`)}
        <li>${t.sticks} sticks in stock</li>
        ${t.settings_changed?a`<li>your settings</li>`:c}
      </ul>
      ${e.length?a`<ul class="notes">${e}</ul>`:c}
      ${t.entities_not_found.length?a`<h4>Not found here, check them</h4>
            <p class="muted">These sensors and entities are kept as they were, but this Home Assistant has none by that
              name. Pick the right ones afterwards.</p>
            <ul class="notes">
              ${t.entities_not_found.map(i=>a`<li>${i.where}: <code>${i.entity_id}</code></li>`)}
            </ul>`:c}
      ${t.unknown_users.length?a`<h4>People from the other Home Assistant</h4>
            <p class="muted">Reviews and records made by users who aren't on this Home Assistant show as by an unknown
              person. Tick the ones that were you to make them yours.</p>
            ${t.unknown_users.map((i,r)=>a`<label class="check">
                <input type="checkbox" .checked=${!!this._mine[i.user_id]}
                  @change=${l=>this._mine={...this._mine,[i.user_id]:l.target.checked}} />
                ${t.unknown_users.length>1?`Person ${r+1}`:"The person"} with ${i.records} record${i.records>1?"s":""}
                was me${this.hass.user?` (${this.hass.user.name})`:""}
              </label>`)}`:c}
      <p class="muted">Nothing is saved until you press Restore. There's no undo: to go back, start over with an empty Vitola.</p>
      <div class="row wrap">
        <button class="primary" ?disabled=${this._step==="restoring"} @click=${this.restore}>
          ${this._step==="restoring"?"Restoring\u2026":"Restore"}
        </button>
        <button ?disabled=${this._step==="restoring"} @click=${this.cancel}>Cancel</button>
      </div>
    `}renderBody(){switch(this._step){case"idle":return this.renderPick();case"upload":{let t=this._total?Math.round(this._sent/this._total*100):0;return a`<p>Sending the zip… ${t}%</p><progress max="100" value=${t}></progress>`}case"checking":return a`<p>Checking every record and photo…</p><progress></progress>`;case"refused":return a`<div class="error-box">
            <strong>This zip can't be restored. Nothing was saved.</strong>
            <ul>${this._problems.map(t=>a`<li>${t}</li>`)}</ul>
          </div>
          <button @click=${this.cancel}>Pick another zip</button>`;case"preview":case"restoring":return this._preview?this.renderPreview(this._preview):c;case"done":return a`<p class="ok">Restored. Everything from the zip is in Vitola now.</p>`}}render(){return a`<div class="card">
      <h3>Restore from a Vitola zip</h3>
      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      ${this.renderRestored()} ${this.renderBody()}
    </div>`}static{this.styles=[S,x`
      h3 {
        margin-top: 0;
      }
      h4 {
        margin: 14px 0 4px;
      }
      progress {
        width: 100%;
      }
      ul {
        margin: 6px 0;
        padding-left: 20px;
      }
      ul.counts {
        list-style: none;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 4px 14px;
      }
      .notes li {
        margin: 4px 0;
      }
      code {
        word-break: break-all;
      }
      .error-box ul {
        margin-bottom: 0;
      }
      .error-box li {
        overflow-wrap: anywhere;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 6px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .file input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
      }
      .file .button {
        display: inline-block;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        cursor: pointer;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .file input:focus-visible + .button {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
    `]}};k("vitola-restore-card",Qe);var Sr=["100","10","5"],Ir={100:"100 points",10:"10 points",5:"5 stars"},Xe=class extends b{constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),i=this.index.settings.custom_flavors,r=Object.values(this.index.data.flavor_wheel).flat();if(!e||i.includes(e)||r.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...i,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await _.settings(this.hass,t)}catch(e){this._error=y(e)}}async download(t){this._error="";try{await _.download(this.hass,t)}catch(e){this._error=y(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await _.importUndo(this.hass,t)}catch(e){this._error=y(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,i)=>i.created_at.localeCompare(e.created_at));return a`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>g(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let i=e.counts;return a`<div class="line static">
          <span class="grow">
            ${at(this.hass,e.created_at)}
            <span class="muted">· ${i.cigars} cigars, ${i.sticks} sticks, ${i.reviews} reviews</span>
          </span>
          ${e.undone_at?a`<span class="muted">Undone</span>`:a`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return a`
      ${this._error?a`<div class="error-box">${this._error}</div>`:c}

      <div class="card">
        <h3>Score</h3>
        ${E(Sr,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>Ir[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Rest after shipping</h3>
        <div class="fields">
          ${nt("Default rest goal",{amount:t.default_aging_goal==null?"":String(t.default_aging_goal),unit:t.default_aging_goal_unit??"weeks"},(e,i)=>{let r=Q(e,i);this.save({default_aging_goal:r.aging_goal,default_aging_goal_unit:r.aging_goal_unit})})}
        </div>
        <p class="muted">
          New purchases get this rest goal unless their cigar has its own. Each purchase shows fresh, resting or
          ready, and Home Assistant gets a "ready to smoke" event when the goal is reached.
        </p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${It(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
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
          <button class="link" @click=${()=>g(this,{view:"place-form"})}>Add place</button>
        </div>
        ${this.index.data.places.map(e=>{let i=[e.temperature_entity,e.humidity_entity,e.pm25_entity].filter(Boolean).length;return a`<div class="line" @click=${()=>g(this,{view:"place-form",id:e.id})}>
            <span class="grow">${e.name}</span>
            <span class="muted">${f(e.setting)}${e.is_home?i?` \xB7 ${i} sensor${i>1?"s":""}`:" \xB7 home":" \xB7 away"}</span>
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

      <vitola-restore-card .hass=${this.hass} .index=${this.index}></vitola-restore-card>

      ${this.renderImports()}

      <div class="card">
        <h3>Your flavors</h3>
        <p class="muted">Added to the flavor wheel under "Yours".</p>
        <div class="row wrap chips">
          ${t.custom_flavors.map(e=>a`<span class="chip">${e}
              <button class="link x" aria-label=${`Remove ${e}`} @click=${()=>this.save({custom_flavors:t.custom_flavors.filter(i=>i!==e)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder="e.g. barnyard" @input=${e=>this._flavor=e.target.value} />
          <button type="submit">Add</button>
        </form>
      </div>
    `}static{this.styles=[S,x`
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
    `]}};k("vitola-settings-view",Xe);var F={top:10,right:10,bottom:22,left:36};function os(n){if(n<=0)return 1;let s=10**Math.floor(Math.log10(n));for(let t of[1,2,2.5,5,10])if(n<=t*s)return t*s;return 10*s}var ls=n=>Math.abs(n)>=1e4?`${Math.round(n/1e3)}k`:Math.abs(n)>=1e3?`${Math.round(n/100)/10}k`:String(Math.round(n*10)/10),ti=class extends b{constructor(){super(...arguments);this.kind="columns";this.points=[];this.dots=[];this.yFormat=ls;this.xFormat=ls;this.hint="Tap a column to see it";this.height=160;this._width=0;this._sel=null}static{this.properties={kind:{},points:{attribute:!1},dots:{attribute:!1},yMin:{attribute:!1},yMax:{attribute:!1},xLabel:{attribute:!1},yFormat:{attribute:!1},xFormat:{attribute:!1},hint:{},height:{type:Number},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{let e=Math.floor(t[0].contentRect.width);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(t){(t.has("points")||t.has("dots"))&&(this._sel=null)}pick(t){this._sel=this._sel===t?null:t}render(){let t=this._sel!=null?(this.kind==="dots"?this.dots[this._sel]?.text:this.points[this._sel]?.text)??"":this.hint;return a`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${t}</div>
      ${this._width?this.chart():a`<div style="height:${this.height}px"></div>`}`}chart(){let t=this._width,e=this.height,i=Math.max(10,t-F.left-F.right),r=e-F.top-F.bottom,l=this.kind==="dots"?this.dots.map(w=>w.y):this.points.map(w=>w.value).filter(w=>w!=null),o=this.yMin??0,d=this.yMax??os(Math.max(0,...l)),h=d-o||1,u=w=>F.top+r-(Math.min(d,Math.max(o,w))-o)/h*r,m=[o,o+h/2,d],v=A`${m.map(w=>A`<line class="grid" x1=${F.left} x2=${t-F.right} y1=${u(w)} y2=${u(w)}></line>
        <text class="tick" x=${F.left-6} y=${u(w)+4} text-anchor="end">${this.yFormat(w)}</text>`)}`,p;return this.kind==="dots"?p=this.dotMarks(i,u):p=this.seriesMarks(i,u,o),a`<svg width=${t} height=${e} viewBox="0 0 ${t} ${e}" role="img">
      ${v}${p}
    </svg>`}seriesMarks(t,e,i){let r=this.points.length||1,l=t/r,o=C=>F.left+l*C+l/2,d=e(i),h=Math.max(1,Math.ceil(38*r/t)),u=this.points.flatMap((C,R)=>C.major?[R]:[]),m=C=>u.length?this.points[C].major||u.every(R=>Math.abs(R-C)>=h)&&(C-u[0])%h===0:(r-1-C)%h===0,v=this.points.map((C,R)=>m(R)?A`<text class="tick" x=${o(R)} y=${this.height-6} text-anchor="middle">${C.label}</text>`:c),p=this._sel,w=this.points.map((C,R)=>A`<rect class="hit" x=${F.left+l*R} y=${F.top} width=${l} height=${d-F.top+4}
        @click=${()=>this.pick(R)}><title>${C.text}</title></rect>`);if(this.kind==="columns"){let C=Math.max(2,Math.min(28,l-2)),R=Math.min(4,C/2),st=this.points.map((B,T)=>{if(!B.value)return c;let N=e(B.value),Y=o(T)-C/2,gs=Math.max(2,d-N),Ft=Math.min(R,gs),vs=`M${Y},${d}V${N+Ft}Q${Y},${N} ${Y+Ft},${N}H${Y+C-Ft}Q${Y+C},${N} ${Y+C},${N+Ft}V${d}Z`;return A`<path class="mark ${p!=null&&p!==T?"dim":""}" d=${vs}></path>`});return A`${st}<line class="axis" x1=${F.left} x2=${F.left+t} y1=${d} y2=${d}></line>${v}${w}`}let H=[],I="";this.points.forEach((C,R)=>{if(C.value==null){I&&H.push(I),I="";return}I+=`${I?"L":"M"}${o(R)},${e(C.value)}`}),I&&H.push(I);let Tt=this.points.map((C,R)=>C.value==null?c:A`<circle class="dot ${p===R?"on":""}" cx=${o(R)} cy=${e(C.value)} r=${p===R?6:4}></circle>`);return A`${H.map(C=>A`<path class="line" d=${C}></path>`)}${Tt}${v}${w}`}dotMarks(t,e){let i=this.dots.map(h=>h.x),r=os(Math.max(0,...i)),l=h=>F.left+h/r*t,o=[0,r/2,r],d=this._sel;return A`
      ${o.map((h,u)=>A`<text class="tick" x=${l(h)} y=${this.height-6} text-anchor=${u===0?"start":u===2?"end":"middle"}>${this.xFormat(h)}</text>`)}
      ${this.dots.map((h,u)=>A`<circle class="dot ${d===u?"on":d!=null?"dim":""}" cx=${l(h.x)} cy=${e(h.y)} r=${d===u?7:5}></circle>`)}
      ${this.dots.map((h,u)=>A`<circle class="hit" cx=${l(h.x)} cy=${e(h.y)} r="14" @click=${()=>this.pick(u)}><title>${h.text}</title></circle>`)}`}static{this.styles=x`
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
  `}};k("vitola-chart",ti);function ds(n,s){let t=s??Math.max(0,...n.map(e=>e.value));return a`<div class="bars">
    ${n.map(e=>a`<div class="bar-row ${e.click?"link":""}" @click=${e.click??c}>
        <div class="bar-label">${e.label}</div>
        <div class="bar-text">${e.text}</div>
        <svg class="bar" width="100%" height="8" aria-hidden="true">
          <rect class="bar-bg" x="0" y="0" width="100%" height="8" rx="4"></rect>
          ${e.value>0?A`<rect class="bar-fill" x="0" y="0" width="${Math.max(2,t?e.value/t*100:0)}%" height="8" rx="4"></rect>`:c}
        </svg>
      </div>`)}
  </div>`}var cs=x`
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
`;var Tr=["12m","year","all"],Er={"12m":"Last 12 months",year:"This year",all:"All time"},Cr=["brand","country","wrapper","strength","shape"],hs={brand:"Brand",country:"Country",wrapper:"Wrapper",strength:"Strength",shape:"Shape"},Hr=["brand","wrapper","strength"],us=["<1m","1\u20133m","3\u20136m","6\u201312m","1\u20132y","2y+"],ps=8,W=(n,s,t=`${s}s`)=>`${n} ${n===1?s:t}`;function ei(n){return n>=730?`${z(n/365.25,1)} years`:n>=60?`${Math.floor(n/30.44)} months`:n>=14?`${Math.floor(n/7)} weeks`:W(n,"day")}var ii=class extends b{constructor(){super(...arguments);this._period="12m";this._error="";this._currency="";this._group="brand";this._metric="sticks";this._scoreGroup="brand";this._open=new Set;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_period:{state:!0},_stats:{state:!0},_error:{state:!0},_currency:{state:!0},_group:{state:!0},_metric:{state:!0},_scoreGroup:{state:!0},_open:{state:!0}}}updated(t){(t.has("index")||t.has("_period"))&&this.load()}async load(){let t=++this._asked;try{let e=await _.stats(this.hass,this._period);if(t!==this._asked)return;this._stats=e,this._error="",e.money.currencies.includes(this._currency)||(this._currency=e.money.currencies[0]??"")}catch(e){t===this._asked&&(this._error=y(e))}}score(t){if(t==null)return"\u2013";let e=this._stats?.score_scale??100,i=String(e===100?Math.round(t):z(t,1));return e===5?`${i} \u2605`:i}money(t,e){return j(this.hass,t,e)}get locale(){return this.hass.locale?.language||this.hass.language}bucketNames(t,e=!1){if(!t.includes("-"))return{short:t,long:t,major:!1};let[i,r]=t.split("-").map(Number),l=new Date(i,r-1,1);return{short:e&&r===1?String(i):l.toLocaleDateString(this.locale,{month:"short"}),long:l.toLocaleDateString(this.locale,{month:"long",year:"numeric"}),major:e&&r===1}}groupLabel(t,e){return e?t==="strength"||t==="shape"?f(e):e:"Not set"}toggle(t){let e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e}top(t,e,i){if(!e.length)return a`<p class="muted">Nothing yet.</p>`;let r=this._open.has(t);return a`${ds(r?e:e.slice(0,ps),i)}
    ${e.length>ps?a`<button class="link more" @click=${()=>this.toggle(t)}>
          ${r?"Show fewer":`Show all ${e.length}`}
        </button>`:c}`}render(){let t=this._stats;if(!t)return this._error?a`<div class="error-box">${this._error}</div>`:a`<p class="muted">Loading…</p>`;if(t.empty)return a`<div class="card">
        <h2>Nothing to count yet</h2>
        <p class="muted">Stats fill in as you add purchases and log smokes.</p>
        <button class="primary" @click=${()=>g(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>`;let e=t.money.currencies;return a`
      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      <div class="filters">
        ${E(Tr,this._period,i=>i&&(this._period=i),{clearable:!1,label:i=>Er[i]})}
        ${e.length>1?a`<div class="row currency">
              <span class="muted">Currency</span>
              ${E(e,this._currency,i=>i&&(this._currency=i),{clearable:!1,label:i=>i})}
            </div>`:c}
      </div>
      ${this.renderCollection(t)} ${this.renderSmoking(t)} ${this.renderTaste(t)} ${this.renderMoney(t)}
      ${this.renderAging(t)}
    `}tiles(t){return a`<div class="tiles">
      ${t.map(([e,i])=>a`<div class="tile"><div class="tile-value">${i}</div><div class="muted">${e}</div></div>`)}
    </div>`}renderCollection(t){let e=t.collection,i=this._currency,r=e.value.find(d=>d.currency===i),l=this._metric==="value"&&!!i,o=e.by[this._group].map(d=>{let h=d.value[i]??0;return{label:this.groupLabel(this._group,d.key),value:l?h:d.sticks,text:[W(d.sticks,"stick"),h?this.money(h,i):""].filter(Boolean).join(" \xB7 ")}}).filter(d=>!l||d.value>0);return l&&o.sort((d,h)=>h.value-d.value),a`<section class="card">
      <h2>Collection</h2>
      <p class="muted sub">In your humidors now, at purchase price</p>
      ${this.tiles([["Sticks",e.sticks],["Cigars",e.cigars],...e.value.map(d=>[e.value.length>1?`Value, ${W(d.sticks,"stick")}`:"Value",this.money(d.amount,d.currency)])])}
      ${e.unpriced_sticks?a`<p class="muted">${W(e.unpriced_sticks,"stick")} without a price.</p>`:c}
      ${e.sticks?a`<div class="pickers">
              ${E(Cr,this._group,d=>d&&(this._group=d),{clearable:!1,label:d=>hs[d]})}
              ${r?E(["sticks","value"],this._metric,d=>d&&(this._metric=d),{clearable:!1,label:d=>d==="sticks"?"Sticks":`Value (${i})`}):c}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`,o)}`:a`<p class="muted">No sticks in your humidors.</p>`}
    </section>`}renderSmoking(t){let e=t.smoking,i=t.buckets.map(d=>this.bucketNames(d,t.buckets.length>12)),r=e.series.map((d,h)=>({label:i[h].short,major:i[h].major,value:d.smokes,text:`${i[h].long}: ${W(d.smokes,"smoke")}`})),l=e.series.map((d,h)=>({label:i[h].short,major:i[h].major,value:d.average_score,text:d.average_score==null?`${i[h].long}: no scores`:`${i[h].long}: average ${this.score(d.average_score)}`})),o=t.bucket==="year"?"year":"month";return a`<section class="card">
      <h2>Smoking</h2>
      ${this.tiles([["Smokes",e.smokes],["Average score",this.score(e.average_score)],["From your humidors",e.from_stock],["Elsewhere",e.elsewhere]])}
      ${e.smokes?a`
            <h3>Smokes per ${o}</h3>
            <vitola-chart kind="columns" .points=${r} .yFormat=${d=>String(Math.round(d))}></vitola-chart>
            ${e.scored?a`<h3>Average score per ${o}</h3>${this.scoreLine(l)}`:c}
            <h3>Places</h3>
            ${this.top("places",e.places.map(d=>({label:d.key?d.label||"Removed place":"No place",value:d.smokes,text:W(d.smokes,"smoke")})))}
            ${e.settings.some(d=>d.key)?a`<h3>Indoor or outdoor</h3>
                  ${this.top("settings",e.settings.map(d=>({label:d.key?f(d.key):"Not set",value:d.smokes,text:W(d.smokes,"smoke")})))}`:c}
            <h3>Pairings</h3>
            ${this.top("pairings",e.pairings.map(d=>({label:d.label,value:d.smokes,text:W(d.smokes,"smoke")})))}
          `:a`<p class="muted">No smokes in this period.</p>`}
    </section>`}scoreAxis(t){let e=this._stats.score_scale,i=e/10;return{yMin:t.length?Math.max(0,Math.floor((Math.min(...t)-i)/i)*i):0,yMax:e,yFormat:l=>String(z(l,e===100?0:1))}}scoreLine(t,e="Tap a point to see it"){let i=this.scoreAxis(t.map(r=>r.value).filter(r=>r!=null));return a`<vitola-chart
      kind="line"
      hint=${e}
      .points=${t}
      .yMin=${i.yMin}
      .yMax=${i.yMax}
      .yFormat=${i.yFormat}
    ></vitola-chart>`}scoreDots(t,e,i){let r=this.scoreAxis(t.map(l=>l.y));return a`<vitola-chart
      kind="dots"
      hint=${e}
      .dots=${t}
      .xFormat=${i??(l=>String(z(l,1)))}
      .yMin=${r.yMin}
      .yMax=${r.yMax}
      .yFormat=${r.yFormat}
    ></vitola-chart>`}renderTaste(t){let e=t.taste,i=t.score_scale,r=e.score_by[this._scoreGroup].filter(l=>l.average_score!=null).map(l=>({label:this.groupLabel(this._scoreGroup,l.key),value:l.average_score??0,text:`${this.score(l.average_score)} \xB7 ${W(l.smokes,"smoke")}`}));return a`<section class="card">
      <h2>Taste</h2>
      <h3>Flavors you noted most</h3>
      ${e.flavors.length?a`<p class="muted sub">In ${W(e.reviews_with_flavors,"smoke")} with flavors</p>
            ${this.top("flavors",e.flavors.map(l=>({label:l.label,value:l.reviews,text:W(l.reviews,"smoke")})))}`:a`<p class="muted">No flavors noted in this period.</p>`}
      <h3>Average score by</h3>
      <div class="pickers">
        ${E(Hr,this._scoreGroup,l=>l&&(this._scoreGroup=l),{clearable:!1,label:l=>hs[l]})}
      </div>
      ${r.length?this.top(`score-${this._scoreGroup}`,r,i):a`<p class="muted">No scored smokes in this period.</p>`}
    </section>`}renderMoney(t){let e=t.money,i=this._currency,r=e.per_currency.find(u=>u.currency===i),l=t.buckets.map(u=>this.bucketNames(u,t.buckets.length>12)),o=e.series[i],d=e.best_value.filter(u=>u.currency===i&&u.average_score!=null),h=t.bucket==="year"?"year":"month";return a`<section class="card">
      <h2>Money</h2>
      <p class="muted sub">At purchase price${e.currencies.length>1?a`, in ${i}`:c}</p>
      ${r?a`${this.tiles([["Spent",this.money(r.spent,i)],["Sticks bought",r.sticks],["Per stick",r.per_stick!=null?this.money(r.per_stick,i):"\u2013"]])}
            <h3>Spend per ${h}</h3>
            <vitola-chart
              kind="columns"
              .points=${o.map((u,m)=>({label:l[m].short,major:l[m].major,value:u,text:`${l[m].long}: ${this.money(u,i)}`}))}
            ></vitola-chart>`:a`<p class="muted">No priced purchases in this period.</p>`}
      ${e.unpriced_purchases?a`<p class="muted">${W(e.unpriced_purchases,"purchase")} without a price left out.</p>`:c}
      <h3>Best value</h3>
      ${d.length?a`<p class="muted sub">Average score against price per stick; the list is ranked by score for the money.</p>
            ${d.length>1?this.scoreDots(d.map(u=>({x:u.price_per_stick,y:u.average_score,text:`${$(this.index.cigars.get(u.cigar_id))}: ${this.score(u.average_score)} at ${this.money(u.price_per_stick,i)}`})),"Tap a dot to see it; further up and left is better value"):c}
            ${this.top("best",d.map(u=>({label:$(this.index.cigars.get(u.cigar_id)),value:u.value??0,text:`${this.score(u.average_score)} \xB7 ${this.money(u.price_per_stick,i)}`,click:()=>g(this,{view:"cigar",id:u.cigar_id})})))}`:a`<p class="muted">Score a smoke of a cigar you paid for to see it here.</p>`}
    </section>`}renderAging(t){let e=t.aging,i=e.stock.map((o,d)=>({label:us[d],value:o.sticks,text:`${o.label}: ${W(o.sticks,"stick")}`})),r=e.score_by_rest.some(o=>o.average_score!=null),l=e.score_by_rest.map((o,d)=>({label:us[d],value:o.average_score,text:o.average_score==null?`${o.label}: no scored smokes`:`${o.label}: average ${this.score(o.average_score)} from ${W(o.smokes,"smoke")}`}));return a`<section class="card">
      <h2>Aging</h2>
      <h3>How long your sticks have rested</h3>
      ${t.collection.sticks?a`${e.median_days!=null?a`<p class="muted sub">Half have rested ${ei(e.median_days)} or more; the oldest ${ei(e.oldest_days??0)}.</p>`:c}
            <vitola-chart kind="columns" .points=${i} .yFormat=${o=>String(Math.round(o))}></vitola-chart>`:a`<p class="muted">No sticks in your humidors.</p>`}
      <h3>Score by rest when smoked</h3>
      ${r?a`<p class="muted sub">Smokes from your humidors, by how long the stick had rested</p>
            ${this.scoreLine(l)}
            ${e.points.length>=3?a`<h3>Each smoke: score against days rested</h3>
                  ${this.scoreDots(e.points.map(o=>({x:o.days,y:o.score,text:`${$(this.index.cigars.get(o.cigar_id))}: ${this.score(o.score)} after ${ei(o.days)}`})),"Tap a dot to see it",o=>`${Math.round(o)} d`)}`:c}`:a`<p class="muted">No scored smokes from your humidors in this period.</p>`}
    </section>`}static{this.styles=[S,cs,x`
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
    `]}};k("vitola-stats-view",ii);var Lr=["indoor","outdoor","covered_outdoor"],Ar=800,si=n=>String(n).padStart(2,"0");function Pr(n){let s=Math.max(0,Math.floor(n/1e3));return`${Math.floor(s/3600)}:${si(Math.floor(s/60)%60)}:${si(s%60)}`}function Mr(n){let s=Math.max(0,Math.floor(n/6e4));return s<60?`${s} min`:`${Math.floor(s/60)} h ${si(s%60)} min`}function ri(n){return n.thirds_at.final?"final":n.thirds_at.second?"second":"first"}var ai=class extends b{constructor(){super(...arguments);this._tab="first";this._thirds=null;this._editing=!1;this._busy=!1;this._error="";this._dirty=!1;this._syncedAt="";this.finish=()=>this.run(async()=>{await this.saveThirds();let t=await _.smokeFinish(this.hass,this.sessionId);g(this,{view:"review-form",id:t.id},!0)});this.cancel=()=>{let e=this.session?.from_stock?" The stick goes back in the humidor.":"";confirm(`Cancel this smoke? Nothing is saved to the journal.${e}`)&&this.run(async()=>{window.clearTimeout(this._saveTimer),this._dirty=!1,await _.smokeCancel(this.hass,this.sessionId),g(this,{view:"humidors"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessionId:{attribute:!1},_tab:{state:!0},_thirds:{state:!0},_editing:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),1e3);let t=this.session;t&&(this._tab=ri(t))}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick),this._dirty&&this.saveThirds()}get session(){return this.index.data.sessions.find(t=>t.id===this.sessionId)}willUpdate(){let t=this.session;t&&!this._dirty&&t.updated_at!==this._syncedAt&&(this._thirds=structuredClone(t.thirds),this._syncedAt=t.updated_at)}async run(t){this._busy=!0,this._error="";try{await t()}catch(e){this._error=y(e)}finally{this._busy=!1}}changeThird(t,e){this._thirds&&(this._thirds={...this._thirds,[t]:{...this._thirds[t],...e}},this._dirty=!0,window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>this.saveThirds(),Ar))}async saveThirds(){if(window.clearTimeout(this._saveTimer),!this._dirty||!this._thirds)return;let t=this._thirds;this._dirty=!1;try{let e=await _.smokeUpdate(this.hass,this.sessionId,{thirds:t});this._syncedAt=e.updated_at}catch(e){this._dirty=!0,this._error=y(e)}}mark(t){let e=t==="second"?"first":"second";this.run(async()=>{await this.saveThirds(),await _.smokeMark(this.hass,this.sessionId,t),this._tab=e})}saveSession(t){this.run(()=>_.smokeUpdate(this.hass,this.sessionId,t))}render(){let t=this.session;if(!t)return a`<div class="card">
        <h2>This smoke is over</h2>
        <p class="muted">It was finished or cancelled, maybe on another device.</p>
        <button class="primary" @click=${()=>g(this,{view:"journal"},!0)}>Go to the journal</button>
      </div>`;let e=new Date(t.started_at).getTime(),i=Date.now(),r=t.place_id?this.index.places.get(t.place_id):void 0,l=ri(t),o=h=>h?new Date(h).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"}):"",d=Math.round(this.index.data.session_limit_min/60);return a`
      <div class="card live">
        <div class="clock" role="timer" aria-label="Time since it was lit">${Pr(i-e)}</div>
        <div class="now">${f(l)} third${l!=="first"?a` · since ${o(t.thirds_at[l])}`:c}</div>
        <div class="muted">
          Lit ${o(t.started_at)}${r?a` · ${r.name}`:c}${t.setting&&t.setting!==r?.setting?a` · ${f(t.setting).toLowerCase()}`:c}
          <button class="link" @click=${()=>this._editing=!this._editing}>${this._editing?"Done":"Change"}</button>
        </div>
        ${this._editing?this.renderEdit(t):c}
        <div class="marks">
          ${["second","final"].map(h=>t.thirds_at[h]?a`<button class="mark done" disabled>✓ ${f(h)} · ${o(t.thirds_at[h])}</button>`:a`<button class="mark" ?disabled=${this._busy} @click=${()=>this.mark(h)}>${f(h)} third</button>`)}
        </div>
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:c}

      <div class="actions finish">
        <button class="primary big" ?disabled=${this._busy} @click=${this.finish}>Finish</button>
      </div>

      ${this._thirds?a`<div class="card">
            <h3>Notes as you go</h3>
            <div class="tabs" role="tablist">
              ${gt.map(h=>a`<button role="tab" aria-selected=${this._tab===h?"true":"false"} @click=${()=>this._tab=h}>
                  ${f(h)}${this._thirds[h].flavors.length?a` <span class="chip">${this._thirds[h].flavors.length}</span>`:c}
                </button>`)}
            </div>
            ${ue(this.index,this._thirds[this._tab],h=>this.changeThird(this._tab,h))}
          </div>`:c}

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
        ${d} hours.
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
            .value=${Mt(t.started_at)}
            @change=${e=>{let i=e.target.value;i&&this.saveSession({started_at:Rt(i)})}}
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
      ${E(Lr,t.setting,e=>this.saveSession({setting:e}))}
    </div>`}static{this.styles=[S,pe,x`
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
    `]}};k("vitola-smoke-view",ai);var ni=class extends b{constructor(){super(...arguments);this.sessions=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessions:{attribute:!1}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),15e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}render(){return this.sessions.map(t=>a`<button class="bar" @click=${()=>g(this,{view:"smoke",id:t.id})}>
        <span class="dot" aria-hidden="true"></span>
        <span class="grow name">${$(this.index.cigars.get(t.cigar_id))}</span>
        <span class="time">${f(ri(t))} third · ${Mr(Date.now()-new Date(t.started_at).getTime())}</span>
      </button>`)}static{this.styles=[S,x`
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
    `]}};k("vitola-smoke-bar",ni);var ms={high:0,normal:1,low:2};function Rr(n,s){return s?n.user?.id===s?"you":Object.values(n.states).find(e=>e.entity_id.startsWith("person.")&&e.attributes.user_id===s)?.attributes.friendly_name??"":""}var oi=class extends b{constructor(){super(...arguments);this._sort="priority";this._editing=null;this._draft={note:"",priority:"normal",product_url:"",quantity:""};this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_sort:{state:!0},_editing:{state:!0},_draft:{state:!0},_busy:{state:!0},_error:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._editing=null}catch(e){this._error=y(e)}finally{this._busy=!1}}sorted(t){let e=(l,o)=>o.created_at.localeCompare(l.created_at),i=l=>$(this.index.cigars.get(l.cigar_id)),r=[...t];return this._sort==="priority"?r.sort((l,o)=>ms[l.priority]-ms[o.priority]||e(l,o)):this._sort==="brand"?r.sort((l,o)=>i(l).localeCompare(i(o))):r.sort(e),r}render(){let t=Oe(this.index).filter(r=>this.index.cigars.has(r.cigar_id)),e=this.sorted(t.filter(r=>!r.bought_on)),i=t.filter(r=>r.bought_on).sort((r,l)=>(l.bought_on??"").localeCompare(r.bought_on??""));return a`
      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      ${e.length?a`<div class="row bar">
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
            ${e.map(r=>this.renderEntry(r))}`:a`<div class="card empty">
            <h2>Nothing on the wishlist</h2>
            <p class="muted">
              Keep cigars you want to try or buy again here. Add one from its page, from a review you'd buy again, or
              here. Buying it ticks it off.
            </p>
            <button class="primary" @click=${()=>g(this,{view:"wishlist-add"})}>Add a cigar</button>
          </div>`}
      ${i.length?a`<details class="card bought">
            <summary><h3>Bought (${i.length})</h3></summary>
            ${i.map(r=>this.renderBought(r))}
          </details>`:c}
    `}renderEntry(t){let e=this.index.cigars.get(t.cigar_id),i=rt(e),r=this.index.stock(e.id),l=this.index.reviewsOf(e.id).filter(m=>m.smoked_by===this.hass.user?.id),o=this.index.averageScore(l),d=Rr(this.hass,t.created_by),h=te(this.hass,e),u=this._editing===t.id;return a`<div class="card entry">
      <div class="row top">
        ${i?a`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${i}></vitola-photo>`:a`<div class="thumb blank" aria-hidden="true"></div>`}
        <div class="grow">
          <a href="#" class="name plain" @click=${m=>(m.preventDefault(),g(this,{view:"cigar",id:e.id}))}>
            ${$(e)}
          </a>
          ${h||e.shape?a`<div class="muted">${[f(e.shape),h].filter(Boolean).join(" \xB7 ")}</div>`:c}
          <div class="row wrap chips">
            ${t.priority!=="normal"?a`<span class="chip prio-${t.priority}">${f(t.priority)} priority</span>`:c}
            <span class="chip">${r?`${r} in stock`:"none in stock"}</span>
            ${o!=null?a`<span class="chip">your average ${G(this.index.settings,o)}</span>`:c}
            ${t.quantity?a`<span class="chip">want ${t.quantity}</span>`:c}
          </div>
        </div>
      </div>
      ${t.note?a`<p class="note">${t.note}</p>`:c}
      <div class="muted small">
        Added ${P(this.hass,t.created_at.slice(0,10))}${d?` by ${d}`:""}${t.product_url?a` · <a href=${t.product_url} target="_blank" rel="noreferrer">link</a>`:c}
      </div>
      <div class="row buttons">
        <button class="primary" @click=${()=>g(this,{view:"purchase",wishlistId:t.id})}>Buy</button>
        <button ?disabled=${this._busy} @click=${()=>this.edit(t)}>${u?"Close":"Edit"}</button>
      </div>
      ${u?this.renderEdit(t):c}
    </div>`}edit(t){if(this._editing===t.id){this._editing=null;return}this._editing=t.id,this._draft={note:t.note,priority:t.priority,product_url:t.product_url??"",quantity:t.quantity?String(t.quantity):""}}renderEdit(t){let e=this._draft,i=r=>this._draft={...e,...r};return a`<div class="drawer fields">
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
        ${E(oe,e.priority,r=>i({priority:r??"normal"}),{clearable:!1})}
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
        <button class="danger" ?disabled=${this._busy} @click=${()=>this.run(()=>X.remove(this.hass,t.id))}>
          Remove from wishlist
        </button>
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>X.update(this.hass,t.id,{note:e.note,priority:e.priority,product_url:e.product_url.trim()||null,quantity:parseInt(e.quantity,10)||null}))}
        >
          Save
        </button>
      </div>
    </div>`}renderBought(t){let e=this.index.cigars.get(t.cigar_id);return a`<div class="bought-row">
      <div class="grow">
        <a href="#" class="plain" @click=${i=>(i.preventDefault(),g(this,{view:"cigar",id:e.id}))}>${$(e)}</a>
        <div class="muted small">Bought ${P(this.hass,t.bought_on)}${t.note?` \xB7 ${t.note}`:""}</div>
      </div>
      <button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>X.restore(this.hass,t.id))}>Put back</button>
      <button
        class="link danger"
        ?disabled=${this._busy}
        @click=${()=>confirm(`Delete ${$(e)} from the wishlist?`)&&this.run(()=>X.remove(this.hass,t.id))}
      >
        Delete
      </button>
    </div>`}static{this.styles=[S,x`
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
    `]}};k("vitola-wishlist-view",oi);var K="__new__",li=class extends b{constructor(){super(...arguments);this._cigar="";this._newCigar={};this._note="";this._priority="normal";this._url="";this._quantity="";this._useCigar=!0;this._usePicture=!1;this._reading=!1;this._linkError="";this._busy=!1;this._error="";this.save=async()=>{if(this._error="",!this._cigar)return void(this._error="Pick a cigar or add a new one.");if(this._cigar===K&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");let t={note:this._note,priority:this._priority,product_url:this._url.trim()||null,quantity:parseInt(this._quantity,10)||null};this._busy=!0;try{await X.add(this.hass,this._cigar===K?{new_cigar:this._newCigar}:{cigar_id:this._cigar},t),g(this,{view:"wishlist"},!0)}catch(e){this._error=y(e)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_cigar:{state:!0},_newCigar:{state:!0},_note:{state:!0},_priority:{state:!0},_url:{state:!0},_quantity:{state:!0},_found:{state:!0},_useCigar:{state:!0},_usePicture:{state:!0},_reading:{state:!0},_linkError:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._cigar&&!this.index.data.cigars.length&&(this._cigar=K)}async readLink(){let t=this._url.trim();if(!/^https?:\/\//i.test(t)){this._linkError="Paste a link starting with https://";return}this._reading=!0,this._linkError="",this._found=void 0;try{let e=await _.readLink(this.hass,t);this._found=e,this._useCigar=!!(e.cigar_id||e.cigar.brand)&&(this._cigar===""||this._cigar===K),this._usePicture=!1}catch(e){this._linkError=y(e)}finally{this._reading=!1}}async useFound(){let t=this._found;if(t){if(this._useCigar)if(t.cigar_id)this._cigar=t.cigar_id;else{let e={...this._newCigar};for(let[i,r]of Object.entries(t.cigar)){let l=i;r!=null&&r!==""&&(e[l]==null||e[l]==="")&&(e[l]=r)}this._cigar=K,this._newCigar=e}if(this._usePicture&&t.image_url&&this._cigar===K){this._reading=!0;try{let e=await _.linkImage(this.hass,t.image_url);this._newCigar={...this._newCigar,photo_ids:[...this._newCigar.photo_ids??[],e.id]}}catch(e){this._linkError=`The picture couldn't be fetched: ${y(e)}`}finally{this._reading=!1}}this._found=void 0}}renderFound(t){let e=t.cigar_id?this.index.cigars.get(t.cigar_id):void 0,i=t.cigar,r=!t.cigar_id&&(this._useCigar||this._cigar===K),l=(o,d,h,u=!1)=>a`<label class="tick">
      <input type="checkbox" .checked=${o&&!u} ?disabled=${u} @change=${m=>d(m.target.checked)} />
      <span>${h}</span>
    </label>`;return a`<div class="wide found">
      <div class="muted small">Found on ${t.facts.domain}: “${t.name||t.facts.product_name}”. Tick what to use:</div>
      ${i.brand||e?l(this._useCigar,o=>this._useCigar=o,e?a`Cigar: <strong>${$(e)}</strong> (already in Vitola)`:a`New cigar: <strong>${[i.brand,i.line].filter(Boolean).join(" ")}</strong>${i.shape?`, ${f(i.shape)}`:""}${i.length_mm&&i.ring_gauge?`, ${i.length_mm} mm \xD7 ${i.ring_gauge}`:""}`):a`<div class="muted small">No cigar details on that page.</div>`}
      ${t.image_url?l(this._usePicture,o=>this._usePicture=o,a`Use the store's picture as a cigar photo${r?"":" (only for a new cigar)"}`,!r):c}
      <div class="row">
        <button class="link" @click=${()=>this._found=void 0}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${this._reading} @click=${()=>this.useFound()}>${this._reading?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save.</div>
    </div>`}render(){let t=[...this.index.data.cigars].sort((i,r)=>$(i).localeCompare($(r))),e=this._cigar&&this._cigar!==K?Bt(this.index,this._cigar):void 0;return a`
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
          ${this._linkError?a`<div class="wide error-box">${this._linkError}</div>`:c}
          ${this._found?this.renderFound(this._found):c}
          <label class="field wide">
            Cigar *
            <select @change=${i=>this._cigar=i.target.value}>
              <option value="" ?selected=${this._cigar===""} disabled>Pick a cigar</option>
              ${t.map(i=>a`<option value=${i.id} ?selected=${this._cigar===i.id}>
                  ${$(i)}${Bt(this.index,i.id)?" (on the wishlist)":""}
                </option>`)}
              <option value=${K} ?selected=${this._cigar===K}>New cigar…</option>
            </select>
          </label>
          ${e?a`<div class="wide muted small">Already on the wishlist; saving changes its entry.</div>`:c}
        </div>
        ${this._cigar===K?a`<vitola-cigar-fields
              .hass=${this.hass}
              .values=${this._newCigar}
              @change=${i=>this._newCigar=i.target.values}
            ></vitola-cigar-fields>`:c}
      </div>

      <div class="card">
        <div class="fields">
          <label class="field wide">
            Note
            <textarea placeholder="Why, or who recommended it" .value=${this._note} @input=${i=>this._note=i.target.value}></textarea>
          </label>
          <div class="field wide">
            Priority
            ${E(oe,this._priority,i=>this._priority=i??"normal",{clearable:!1})}
          </div>
          <label class="field">
            How many you'd like
            <input type="number" inputmode="numeric" min="1" placeholder="Optional" .value=${this._quantity} @input=${i=>this._quantity=i.target.value} />
          </label>
        </div>
      </div>

      ${this._error?a`<div class="error-box">${this._error}</div>`:c}
      <div class="actions">
        <button @click=${()=>L(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Add to wishlist</button>
      </div>
    `}static{this.styles=[S,x`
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
    `]}};k("vitola-wishlist-add",li);var di=class extends b{constructor(){super(...arguments);this.narrow=!1;this._error="";this._awaited=new Map}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=_.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=y(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new Qt(await _.data(this.hass)),this._error=""}catch(t){this._error=y(t)}}get current(){return Bi(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return $(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"climate":return"Climate";case"journal":case"stats":case"wishlist":return"Vitola";case"wishlist-add":return"Add to wishlist";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?$(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke";case"pick":return"What should I smoke?";case"smoke":{let e=this._index?.data.sessions.find(i=>i.id===t.id);return e?$(this._index?.cigars.get(e.cigar_id)):"Smoke"}}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal"||t.view==="wishlist"||t.view==="stats";return a`
      <header>
        ${e?a`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:a`<button class="icon" aria-label="Back" @click=${()=>L(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?a`<button class="icon" aria-label="Settings" @click=${()=>g(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:c}
      </header>
      ${e?a`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>g(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>g(this,{view:"journal"},!0)}>Journal</button>
            <button role="tab" aria-selected=${t.view==="wishlist"?"true":"false"} @click=${()=>g(this,{view:"wishlist"},!0)}>Wishlist</button>
            <button role="tab" aria-selected=${t.view==="stats"?"true":"false"} @click=${()=>g(this,{view:"stats"},!0)}>Stats</button>
          </nav>`:c}
      <main>
        ${this._error?a`<div class="error-box">${this._error}</div>`:c}
        ${this.renderSmokeBar(t)}
        ${this._index?this.renderView(t,this._index):this._error?c:a`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderSmokeBar(t){let e=this._index;if(!e)return c;let i=e.sessionsFor(this.hass.user?.id).filter(r=>t.view!=="smoke"||r.id!==t.id);return i.length?a`<vitola-smoke-bar .hass=${this.hass} .index=${e} .sessions=${i}></vitola-smoke-bar>`:c}renderFab(t){let e=this._index;if(!e)return c;let i=a`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?a`<button class="fab primary" @click=${()=>g(this,{view:"purchase"})}>${i} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?a`<button class="fab primary" @click=${()=>g(this,{view:"review-form"})}>${i} Log a smoke</button>`:t.view==="wishlist"&&e.data.wishlist?.some(r=>!r.bought_on)?a`<button class="fab primary" @click=${()=>g(this,{view:"wishlist-add"})}>${i} Add a cigar</button>`:c}arriving(t,e){if(e)return this._awaited.delete(t),!1;let i=this._awaited.get(t)??Date.now();return this._awaited.has(t)||(this._awaited.set(t,i),window.setTimeout(()=>this.requestUpdate(),3e3)),Date.now()-i<3e3}renderView(t,e){let i=a`<p class="muted">Loading…</p>`;if(t.view==="smoke"&&this.arriving(`s:${t.id}`,e.data.sessions.some(r=>r.id===t.id)))return i;if(t.view==="review-form"&&t.id){let r=e.reviews.has(t.id);if(this.arriving(`r:${t.id}`,r))return i;if(!r)return a`<div class="card">This review was deleted.</div>`}switch(t.view){case"humidors":return a`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return a`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return a`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
          .wishlistId=${t.wishlistId}
        ></vitola-purchase-form>`;case"purchase-edit":return a`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return a`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return a`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"climate":return a`<vitola-climate-view .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-climate-view>`;case"journal":return a`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"stats":return a`<vitola-stats-view .hass=${this.hass} .index=${e}></vitola-stats-view>`;case"wishlist":return a`<vitola-wishlist-view .hass=${this.hass} .index=${e}></vitola-wishlist-view>`;case"wishlist-add":return a`<vitola-wishlist-add .hass=${this.hass} .index=${e}></vitola-wishlist-add>`;case"import":return a`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return a`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return a`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"pick":return a`<vitola-pick-view .hass=${this.hass} .index=${e}></vitola-pick-view>`;case"review":return a`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"smoke":return ke(t.id,a`<vitola-smoke-view .hass=${this.hass} .index=${e} .sessionId=${t.id}></vitola-smoke-view>`);case"review-form":return ke(this.route?.path??"",a`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[S,x`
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
    `]}};k("vitola-panel",di);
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
