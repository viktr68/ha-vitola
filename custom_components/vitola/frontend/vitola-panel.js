function k(n,s){customElements.get(n)||customElements.define(n,s)}var ye=globalThis,$e=ye.ShadowRoot&&(ye.ShadyCSS===void 0||ye.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Xe=Symbol(),ys=new WeakMap,Xt=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==Xe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if($e&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=ys.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&ys.set(t,s))}return s}toString(){return this.cssText}},$s=n=>new Xt(typeof n=="string"?n:n+"",void 0,Xe),x=(n,...s)=>{let t=n.length===1?n[0]:s.reduce((e,i,r)=>e+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new Xt(t,n,Xe)},xs=(n,s)=>{if($e)n.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=ye.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,n.appendChild(e)}},ti=$e?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return $s(t)})(n):n;var{is:en,defineProperty:sn,getOwnPropertyDescriptor:rn,getOwnPropertyNames:nn,getOwnPropertySymbols:an,getPrototypeOf:on}=Object,xe=globalThis,ws=xe.trustedTypes,ln=ws?ws.emptyScript:"",dn=xe.reactiveElementPolyfillSupport,te=(n,s)=>n,ei={toAttribute(n,s){switch(s){case Boolean:n=n?ln:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let t=n;switch(s){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},Ss=(n,s)=>!en(n,s),ks={attribute:!0,type:String,converter:ei,reflect:!1,useDefault:!1,hasChanged:Ss};Symbol.metadata??=Symbol("metadata"),xe.litPropertyMetadata??=new WeakMap;var ft=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=ks){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&sn(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:r}=rn(this.prototype,s)??{get(){return this[t]},set(a){this[t]=a}};return{get:i,set(a){let o=i?.call(this);r?.call(this,a),this.requestUpdate(s,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??ks}static _$Ei(){if(this.hasOwnProperty(te("elementProperties")))return;let s=on(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(te("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(te("properties"))){let t=this.properties,e=[...nn(t),...an(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(ti(i))}else s!==void 0&&t.push(ti(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xs(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:ei).toAttribute(t,e.type);this._$Em=s,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let r=e.getPropertyOptions(i),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:ei;this._$Em=i;let o=a.fromAttribute(t,r.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(s,t,e,i=!1,r){if(s!==void 0){let a=this.constructor;if(i===!1&&(r=this[s]),e??=a.getPropertyOptions(s),!((e.hasChanged??Ss)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(a._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:r},a){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,a??t??this[s]),r!==!0||a!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,r]of e){let{wrapped:a}=r,o=this[i];a!==!0||this._$AL.has(i)||o===void 0||this.C(i,void 0,r,o)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};ft.elementStyles=[],ft.shadowRootOptions={mode:"open"},ft[te("elementProperties")]=new Map,ft[te("finalized")]=new Map,dn?.({ReactiveElement:ft}),(xe.reactiveElementVersions??=[]).push("2.1.2");var si=globalThis,Ts=n=>n,we=si.trustedTypes,Cs=we?we.createPolicy("lit-html",{createHTML:n=>n}):void 0,ri="$lit$",vt=`lit$${Math.random().toFixed(9).slice(2)}$`,ni="?"+vt,cn=`<${ni}>`,Pt=document,ie=()=>Pt.createComment(""),se=n=>n===null||typeof n!="object"&&typeof n!="function",ai=Array.isArray,Ms=n=>ai(n)||typeof n?.[Symbol.iterator]=="function",ii=`[ 	
\f\r]`,ee=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Is=/-->/g,Es=/>/g,Lt=RegExp(`>|${ii}(?:([^\\s"'>=/]+)(${ii}*=${ii}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ls=/'/g,Hs=/"/g,As=/^(?:script|style|textarea|title)$/i,oi=n=>(s,...t)=>({_$litType$:n,strings:s,values:t}),l=oi(1),j=oi(2),so=oi(3),_t=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Ps=new WeakMap,Ht=Pt.createTreeWalker(Pt,129);function Rs(n,s){if(!ai(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Cs!==void 0?Cs.createHTML(s):s}var Ns=(n,s)=>{let t=n.length-1,e=[],i,r=s===2?"<svg>":s===3?"<math>":"",a=ee;for(let o=0;o<t;o++){let d=n[o],c,u,m=-1,g=0;for(;g<d.length&&(a.lastIndex=g,u=a.exec(d),u!==null);)g=a.lastIndex,a===ee?u[1]==="!--"?a=Is:u[1]!==void 0?a=Es:u[2]!==void 0?(As.test(u[2])&&(i=RegExp("</"+u[2],"g")),a=Lt):u[3]!==void 0&&(a=Lt):a===Lt?u[0]===">"?(a=i??ee,m=-1):u[1]===void 0?m=-2:(m=a.lastIndex-u[2].length,c=u[1],a=u[3]===void 0?Lt:u[3]==='"'?Hs:Ls):a===Hs||a===Ls?a=Lt:a===Is||a===Es?a=ee:(a=Lt,i=void 0);let p=a===Lt&&n[o+1].startsWith("/>")?" ":"";r+=a===ee?d+cn:m>=0?(e.push(c),d.slice(0,m)+ri+d.slice(m)+vt+p):d+vt+(m===-2?o:p)}return[Rs(n,r+(n[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},re=class n{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let r=0,a=0,o=s.length-1,d=this.parts,[c,u]=Ns(s,t);if(this.el=n.createElement(c,e),Ht.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=Ht.nextNode())!==null&&d.length<o;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(ri)){let g=u[a++],p=i.getAttribute(m).split(vt),v=/([.?@])?(.*)/.exec(g);d.push({type:1,index:r,name:v[2],strings:p,ctor:v[1]==="."?Se:v[1]==="?"?Te:v[1]==="@"?Ce:At}),i.removeAttribute(m)}else m.startsWith(vt)&&(d.push({type:6,index:r}),i.removeAttribute(m));if(As.test(i.tagName)){let m=i.textContent.split(vt),g=m.length-1;if(g>0){i.textContent=we?we.emptyScript:"";for(let p=0;p<g;p++)i.append(m[p],ie()),Ht.nextNode(),d.push({type:2,index:++r});i.append(m[g],ie())}}}else if(i.nodeType===8)if(i.data===ni)d.push({type:2,index:r});else{let m=-1;for(;(m=i.data.indexOf(vt,m+1))!==-1;)d.push({type:7,index:r}),m+=vt.length-1}r++}}static createElement(s,t){let e=Pt.createElement("template");return e.innerHTML=s,e}};function Mt(n,s,t=n,e){if(s===_t)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,r=se(s)?void 0:s._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=Mt(n,i._$AS(n,s.values),i,e)),s}var ke=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??Pt).importNode(t,!0);Ht.currentNode=i;let r=Ht.nextNode(),a=0,o=0,d=e[0];for(;d!==void 0;){if(a===d.index){let c;d.type===2?c=new zt(r,r.nextSibling,this,s):d.type===1?c=new d.ctor(r,d.name,d.strings,this,s):d.type===6&&(c=new Ie(r,this,s)),this._$AV.push(c),d=e[++o]}a!==d?.index&&(r=Ht.nextNode(),a++)}return Ht.currentNode=Pt,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},zt=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=Mt(this,s,t),se(s)?s===h||s==null||s===""?(this._$AH!==h&&this._$AR(),this._$AH=h):s!==this._$AH&&s!==_t&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):Ms(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==h&&se(this._$AH)?this._$AA.nextSibling.data=s:this.T(Pt.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=re.createElement(Rs(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new ke(i,this),a=r.u(this.options);r.p(t),this.T(a),this._$AH=r}}_$AC(s){let t=Ps.get(s.strings);return t===void 0&&Ps.set(s.strings,t=new re(s)),t}k(s){ai(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let r of s)i===t.length?t.push(e=new n(this.O(ie()),this.O(ie()),this,this.options)):e=t[i],e._$AI(r),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=Ts(s).nextSibling;Ts(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},At=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=h}_$AI(s,t=this,e,i){let r=this.strings,a=!1;if(r===void 0)s=Mt(this,s,t,0),a=!se(s)||s!==this._$AH&&s!==_t,a&&(this._$AH=s);else{let o=s,d,c;for(s=r[0],d=0;d<r.length-1;d++)c=Mt(this,o[e+d],t,d),c===_t&&(c=this._$AH[d]),a||=!se(c)||c!==this._$AH[d],c===h?s=h:s!==h&&(s+=(c??"")+r[d+1]),this._$AH[d]=c}a&&!i&&this.j(s)}j(s){s===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Se=class extends At{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===h?void 0:s}},Te=class extends At{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==h)}},Ce=class extends At{constructor(s,t,e,i,r){super(s,t,e,i,r),this.type=5}_$AI(s,t=this){if((s=Mt(this,s,t,0)??h)===_t)return;let e=this._$AH,i=s===h&&e!==h||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,r=s!==h&&(e===h||i);i&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Ie=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){Mt(this,s)}},Os={M:ri,P:vt,A:ni,C:1,L:Ns,R:ke,D:Ms,V:Mt,I:zt,H:At,N:Te,U:Ce,B:Se,F:Ie},hn=si.litHtmlPolyfillSupport;hn?.(re,zt),(si.litHtmlVersions??=[]).push("3.3.3");var zs=(n,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let r=t?.renderBefore??null;e._$litPart$=i=new zt(s.insertBefore(ie(),r),r,void 0,t??{})}return i._$AI(n),i};var li=globalThis,$=class extends ft{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=zs(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return _t}};$._$litElement$=!0,$.finalized=!0,li.litElementHydrateSupport?.({LitElement:$});var un=li.litElementPolyfillSupport;un?.({LitElement:$});(li.litElementVersions??=[]).push("4.2.2");var Bs={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ee=n=>(...s)=>({_$litDirective$:n,values:s}),Bt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var{I:bo}=Os;var pn={},Ds=(n,s=pn)=>n._$AH=s;var Le=Ee(class extends Bt{constructor(){super(...arguments),this.key=h}render(n,s){return this.key=n,s}update(n,[s,t]){return s!==this.key&&(Ds(n),this.key=s),t}});function ht(n){return n?.band_photo_id??n?.photo_ids?.[0]}var bt=["first","second","final"],di=8*1024*1024,w={data:n=>n.callWS({type:"vitola/data"}),subscribe:(n,s)=>n.connection.subscribeMessage(s,{type:"vitola/subscribe"}),create:(n,s,t)=>n.callWS({type:"vitola/create",record_type:s,values:t}),update:(n,s,t,e)=>n.callWS({type:"vitola/update",record_type:s,record_id:t,values:e}),remove:(n,s,t)=>n.callWS({type:"vitola/delete",record_type:s,record_id:t}),addPurchase:(n,s,t,e)=>n.callWS({type:"vitola/add_purchase",purchase:s,placements:t,...e?{new_cigar:e}:{}}),addOrder:(n,s)=>n.callWS({type:"vitola/add_order",lines:s}),move:(n,s,t,e,i,r)=>n.callWS({type:"vitola/move",holding_id:s,humidor_id:t,shelf:e,compartment:i,quantity:r}),takeOut:(n,s,t,e,i)=>n.callWS({type:"vitola/remove",holding_id:s,quantity:t,reason:e,...i?{to:i}:{}}),adjust:(n,s,t)=>n.callWS({type:"vitola/adjust",holding_id:s,quantity:t}),logReview:(n,s,t={})=>n.callWS({type:"vitola/log_review",review:s,...t}),conditions:(n,s)=>n.callWS({type:"vitola/conditions",...s}),smokeStart:(n,s)=>n.callWS({type:"vitola/smoke/start",...s}),smokeUpdate:(n,s,t)=>n.callWS({type:"vitola/smoke/update",session_id:s,values:t}),smokeMark:(n,s,t)=>n.callWS({type:"vitola/smoke/mark",session_id:s,third:t}),smokeFinish:(n,s,t)=>n.callWS({type:"vitola/smoke/finish",session_id:s,...t!=null?{duration_min:t}:{}}),smokeCancel:(n,s)=>n.callWS({type:"vitola/smoke/cancel",session_id:s}),settings:(n,s)=>n.callWS({type:"vitola/settings",values:s}),stats:(n,s)=>n.callWS({type:"vitola/stats",period:s}),tagLink:(n,s,t,e=!0)=>n.callWS({type:"vitola/tag_link",tag_id:s,target:t,open_on_phone:e}),readLink:(n,s)=>n.callWS({type:"vitola/read_link",url:s}),linkImage:(n,s)=>n.callWS({type:"vitola/link_image",url:s}),bandScanStatus:n=>n.callWS({type:"vitola/band_scan_status"}),scanBand:(n,s)=>n.callWS({type:"vitola/scan_band",photo_id:s}),importStart:n=>n.callWS({type:"vitola/import/start"}),importPreview:(n,s)=>n.callWS({type:"vitola/import/preview",session:s}),importCommit:(n,s,t)=>n.callWS({type:"vitola/import/commit",session:s,...t}),importCancel:(n,s)=>n.callWS({type:"vitola/import/cancel",session:s}),importUndo:(n,s)=>n.callWS({type:"vitola/import/undo",import_id:s}),async importFile(n,s,t,e){for(let i=0;i<t.size||i===0;i+=di){let r=t.slice(i,i+di),a=`/api/vitola/import/${s}?name=${encodeURIComponent(t.name)}&offset=${i}`,o=await n.fetchWithAuth(a,{method:"POST",body:r});if(!o.ok){let d=await o.json().catch(()=>({}));throw new Error(d.message||o.statusText)}if(e(Math.min(i+di,t.size)),t.size===0)break}},async download(n,s){let{path:t}=await n.callWS({type:"auth/sign_path",path:`/api/vitola/export/${s}`,expires:60}),e=document.createElement("a");e.href=t,e.download="",document.body.appendChild(e),e.click(),e.remove()},async upload(n,s,t,e="photo.jpg"){let i=new FormData;i.append("file",s,e),i.append("kind",t);let r=await n.fetchWithAuth("/api/vitola/photos",{method:"POST",body:i});if(!r.ok){let a=await r.json().catch(()=>({}));throw new Error(a.message||(r.status===413?"The photo is too large":r.statusText))}return r.json()}},He=class{constructor(s){this.data=s;this.humidors=new Map;this.stores=new Map;this.cigars=new Map;this.purchases=new Map;this.places=new Map;this.reviews=new Map;this.photos=new Map;this.holdings=new Map;s.humidors.forEach(t=>this.humidors.set(t.id,t)),s.stores.forEach(t=>this.stores.set(t.id,t)),s.cigars.forEach(t=>this.cigars.set(t.id,t)),s.purchases.forEach(t=>this.purchases.set(t.id,t)),s.places.forEach(t=>this.places.set(t.id,t)),s.reviews.forEach(t=>this.reviews.set(t.id,t)),s.photos.forEach(t=>this.photos.set(t.id,t)),s.holdings.forEach(t=>this.holdings.set(t.id,t))}get settings(){return this.data.settings}reviewsOf(s){return this.data.reviews.filter(t=>!s||t.cigar_id===s).sort((t,e)=>e.started_at.localeCompare(t.started_at))}averageScore(s){let t=s.filter(e=>e.score!=null);return t.length?t.reduce((e,i)=>e+(i.score??0),0)/t.length:null}get flavorGroups(){let s=Object.entries(this.data.flavor_wheel),t=this.settings.custom_flavors;return t.length?[...s,["mine",t]]:s}cigarOf(s){let t=this.purchases.get(s.purchase_id);return t?this.cigars.get(t.cigar_id):void 0}holdingsIn(s){return this.data.holdings.filter(t=>t.humidor_id===s)}holdingsOf(s){return this.data.holdings.filter(t=>this.cigarOf(t)?.id===s)}stock(s){return this.holdingsOf(s).reduce((t,e)=>t+e.quantity,0)}sessionsFor(s){return(this.data.sessions??[]).filter(t=>t.smoked_by==null||t.smoked_by===s)}defaultPlace(s){let t=this.data.places.filter(o=>o.is_home),e=o=>t.find(d=>d.id===o.place_id),i=this.reviewsOf(),r=i.find(o=>o.smoked_by===s&&e(o)),a=i.find(o=>e(o));return r&&e(r)||a&&e(a)||t.find(o=>o.setting==="indoor")||t[0]}};var b=n=>n?[n.brand,n.line,n.vitola_name].filter(Boolean).join(" "):"Unknown cigar",ci=n=>n.config.unit_system.length==="mi";function Dt(n,s){return s==null?"":ci(n)?`${G(s/25.4,2)}\u2033`:`${G(s,0)} mm`}function at(n,s){return[Dt(n,s.length_mm),s.ring_gauge?`${s.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 ")}var G=(n,s)=>{let t=10**s;return Math.round(n*t)/t},S=n=>n?n.replace(/_/g," ").replace(/^\w/,s=>s.toUpperCase()):"";function hi(n){return n.into_humidor_on||n.received_on||n.ordered_on||n.created_at.slice(0,10)}function qs(n){let s=new Date(hi(n)+"T00:00:00"),t=Math.max(0,Math.floor((Date.now()-s.getTime())/864e5));return t>=365*2?`resting ${Math.floor(t/365)} years`:t>=60?`resting ${Math.floor(t/30.44)} months`:t>=14?`resting ${Math.floor(t/7)} weeks`:t===0?"resting since today":t===1?"resting 1 day":`resting ${t} days`}function Y(n,s,t){if(s==null)return"";try{return new Intl.NumberFormat(n.locale?.language||n.language,{style:"currency",currency:t||n.config.currency||"USD"}).format(s)}catch{return`${s} ${t??""}`.trim()}}function D(n,s){return s?new Date(s+"T00:00:00").toLocaleDateString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric"}):""}var qt=()=>{let n=new Date,s=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${s(n.getMonth()+1)}-${s(n.getDate())}`},Fs=n=>{try{return new URL(n).hostname.replace(/^www\./,"").toLowerCase()||null}catch{return null}};function y(n){return n&&typeof n=="object"&&"message"in n?String(n.message):String(n)}function tt(n,s){if(s==null)return"";let t=Number(n.score_scale),e=G(s*t/100,t===100?0:1);return t===5?`${e} \u2605`:String(e)}var Me=(n,s)=>s==null?null:G(s*Number(n.score_scale)/100,1),js=(n,s)=>s==null?null:s*100/Number(n.score_scale),Pe=n=>String(n).padStart(2,"0");function ne(n){let s=n?new Date(n):new Date;return`${s.getFullYear()}-${Pe(s.getMonth()+1)}-${Pe(s.getDate())}T${Pe(s.getHours())}:${Pe(s.getMinutes())}`}var ae=n=>new Date(n).toISOString();function Ft(n,s){return s?new Date(s).toLocaleString(n.locale?.language||n.language,{year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):""}var jt={temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",wind_speed:"Wind",wind_gust:"Gusts",condition:"Weather",pm25:"PM2.5",humidor_humidity_7d:"Humidor, 7 days before"};function kt(n,s){if(s.value==null||s.value==="")return"";if(n==="condition")return S(String(s.value).replace(/-/g,"_"));let t=s.unit?s.unit==="%"||s.unit.startsWith("\xB0")?s.unit:` ${s.unit}`:"",e=`${s.value}${t}`;return s.min!=null&&s.max!=null&&s.min!==s.max&&(e+=` (${s.min}\u2013${s.max})`),e}var ui="/vitola";function pi(n){switch(n.view){case"humidors":return"";case"cigar":return`/cigar/${n.id}`;case"purchase":return n.wishlistId?`/purchase/wishlist/${n.wishlistId}`:n.cigarId?`/purchase/cigar/${n.cigarId}`:n.humidorId?`/purchase/humidor/${n.humidorId}`:"/purchase";case"purchase-edit":return`/purchase/${n.id}/edit`;case"humidor-form":return n.id?`/humidor/${n.id}`:"/humidor/new";case"climate":return`/humidor/${n.id}/climate`;case"cigar-form":return`/cigar/${n.id}/edit`;case"journal":return"/journal";case"stats":return"/stats";case"wishlist":return"/wishlist";case"wishlist-add":return"/wishlist/add";case"settings":return"/settings";case"import":return"/settings/import";case"place-form":return n.id?`/place/${n.id}`:"/place/new";case"review":return`/review/${n.id}`;case"pick":return"/pick";case"smoke":return`/smoke/${n.id}`;case"print":return"/print";case"share":return n.reviewId?`/review/${n.reviewId}/share`:`/cigar/${n.cigarId}/share`;case"count":return`/count/${n.id}`;case"count-history":return`/counts/${n.humidorId}`;case"review-form":return n.id?`/review/${n.id}/edit`:n.holdingId?`/review/new/holding/${n.holdingId}`:n.purchaseId?`/review/new/purchase/${n.purchaseId}${n.humidorId?`/${n.humidorId}`:""}`:n.cigarId?`/review/new/cigar/${n.cigarId}`:"/review/new";case"humidor":return`/humidors/${n.id}${n.shelf!=null?`/shelf/${encodeURIComponent(n.shelf)}`:""}`;case"box":return`/box/${n.id}${n.smoke?"/smoke":""}`;case"labels":return n.humidorId?`/labels/humidor/${n.humidorId}`:"/labels"}}function Us(n){let s=n.split("/").filter(Boolean);if(s[0]==="cigar"&&s[1])return s[2]==="share"?{view:"share",cigarId:s[1]}:s[2]==="edit"?{view:"cigar-form",id:s[1]}:{view:"cigar",id:s[1]};if(s[0]==="purchase")return s[1]==="cigar"&&s[2]?{view:"purchase",cigarId:s[2]}:s[1]==="wishlist"&&s[2]?{view:"purchase",wishlistId:s[2]}:s[1]==="humidor"&&s[2]?{view:"purchase",humidorId:s[2]}:s[1]&&s[2]==="edit"?{view:"purchase-edit",id:s[1]}:{view:"purchase"};if(s[0]==="journal")return{view:"journal"};if(s[0]==="stats")return{view:"stats"};if(s[0]==="pick")return{view:"pick"};if(s[0]==="smoke"&&s[1])return{view:"smoke",id:s[1]};if(s[0]==="wishlist")return s[1]==="add"?{view:"wishlist-add"}:{view:"wishlist"};if(s[0]==="print")return{view:"print"};if(s[0]==="count"&&s[1])return{view:"count",id:s[1]};if(s[0]==="counts"&&s[1])return{view:"count-history",humidorId:s[1]};if(s[0]==="settings")return s[1]==="import"?{view:"import"}:{view:"settings"};if(s[0]==="place"&&s[1])return s[1]==="new"?{view:"place-form"}:{view:"place-form",id:s[1]};if(s[0]==="review"&&s[1]==="new")return s[2]==="holding"&&s[3]?{view:"review-form",holdingId:s[3]}:s[2]==="purchase"&&s[3]?{view:"review-form",purchaseId:s[3],humidorId:s[4]}:s[2]==="cigar"&&s[3]?{view:"review-form",cigarId:s[3]}:{view:"review-form"};if(s[0]==="review"&&s[1])return s[2]==="share"?{view:"share",reviewId:s[1]}:s[2]==="edit"?{view:"review-form",id:s[1]}:{view:"review",id:s[1]};if(s[0]==="humidor"&&s[1]&&s[2]==="climate")return{view:"climate",id:s[1]};if(s[0]==="humidors"&&s[1]){let t=s[2]==="shelf"&&s[3]!=null?mn(s[3]):void 0;return t!=null?{view:"humidor",id:s[1],shelf:t}:{view:"humidor",id:s[1]}}return s[0]==="box"&&s[1]?s[2]==="smoke"?{view:"box",id:s[1],smoke:!0}:{view:"box",id:s[1]}:s[0]==="labels"?s[1]==="humidor"&&s[2]?{view:"labels",humidorId:s[2]}:{view:"labels"}:s[0]==="humidor"&&s[1]?s[1]==="new"?{view:"humidor-form"}:{view:"humidor-form",id:s[1]}:{view:"humidors"}}function mn(n){try{return decodeURIComponent(n)}catch{return n}}function f(n,s,t=!1){let e=ui+pi(s);t?history.replaceState(history.state,"",e):history.pushState({vitola:!0},"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}function F(n){history.state?.vitola?history.back():f(n,{view:"humidors"},!0)}function St(n,s,t){return l`<div class="card gone">
    <h2>${s}</h2>
    <p class="muted">${t}</p>
    <div class="row wrap">
      <button class="primary" @click=${()=>f(n,{view:"humidors"},!0)}>All humidors</button>
      <button @click=${()=>f(n,{view:"journal"},!0)}>Journal</button>
    </div>
  </div>`}var Ws="",Ut=(n,s)=>`${n}${Ws}${s}`;function gn(n){let[s="",t=""]=n.split(Ws);return{shelf:s,compartment:t}}var oe=(n,s)=>s&&n?.compartments?.[s]||[],yt=(n,s)=>[n,n?s:null].filter(Boolean).join(" \xB7 ");function Ae(n,s,t){if(!n?.shelves.length)return h;let e=Ut(s.shelf,s.shelf?s.compartment:"");return l`<label class="field">
    Shelf
    <select @change=${i=>t(gn(i.target.value))}>
      <option value=${Ut("","")} ?selected=${!s.shelf}>No shelf</option>
      ${n.shelves.map(i=>l`<option value=${Ut(i,"")} ?selected=${e===Ut(i,"")}>${i}</option>
          ${oe(n,i).map(r=>l`<option value=${Ut(i,r)} ?selected=${e===Ut(i,r)}>${i} › ${r}</option>`)}`)}
    </select>
  </label>`}var Vs=["24h","7d","30d","1y"],Wt={history:(n,s,t,e=!0)=>n.callWS({type:"vitola/climate/history",humidor_id:s,period:t,series:e}),purchases:(n,s)=>n.callWS({type:"vitola/climate/purchases",cigar_id:s})},Gs={"24h":"24 h","7d":"7 days","30d":"30 days","1y":"1 year"},fn={"24h":"the last 24 hours","7d":"the last 7 days","30d":"the last 30 days","1y":"the last year"};function J(n,s,t=1){if(n==null||isNaN(n))return"\u2014";let e=10**t,i=Math.round(n*e)/e;return s?s==="%"||s.startsWith("\xB0")?`${i}${s}`:`${i} ${s}`:String(i)}var Ks=n=>n.locale?.language||n.language;function le(n,s){return new Date(s).toLocaleDateString(Ks(n),{month:"short",day:"numeric"})}function vn(n,s){return new Date(s).toLocaleTimeString(Ks(n),{hour:"numeric",minute:"2-digit"})}function mi(n,s,t=2){return n?new Date(n).getTime()-new Date(s).getTime()>t*36e5:!1}function Ys(n,s,t,e){let i=t.figures;if(!i)return"";let r=t.unit,a=mi(i.data_from,s.start),o=a?`the time since ${le(n,i.data_from)}, when its history starts`:fn[s.period],d=[];if(e==="humidity"&&i.in_range!=null){let{min:c,max:u}=s.target;d.push(`In range ${Math.round(i.in_range)}% of ${o} (target ${c}\u2013${u}%).`),d.push(`Average ${J(i.average,r)}, lowest ${J(i.min,r)}, highest ${J(i.max,r)}.`)}else d.push(`${a?`Since ${le(n,i.data_from)}, when its history starts`:`Over ${o}`}: average ${J(i.average,r)}, lowest ${J(i.min,r)}, highest ${J(i.max,r)}.`);if(i.swing&&i.swing.value>0){let c=s.period==="24h"?`at ${vn(n,i.swing.at)}`:`on ${le(n,i.swing.at)}`;d.push(`Largest swing within a day: ${J(i.swing.value,r)}, ${c}.`)}return d.join(" ")}function Js(n){let s=n.humidity?.figures;if(!s)return"";let t=n.humidity.unit,e=`${J(s.min,t,0)}\u2013${J(s.max,t,0)}`;return s.in_range!=null?`7 days: ${Math.round(s.in_range)}% in range \xB7 ${e}`:`7 days: ${e}`}function Qs(n,s){switch(n.status){case"no_statistics":return s==="24h"||s==="7d"?`No history for ${n.entity_id} in this period.`:`${n.entity_id} keeps no long-term statistics (it has no state class), so only recent history can be shown: pick 24 hours or 7 days.`;case"no_data":return`No history for ${n.entity_id} in this period yet.`;default:return""}}var Zs=["days","weeks","months"],_n=14,bn=864e5,Rt=n=>new Date(n+"T00:00:00"),Xs=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Re=(n,s)=>Math.round((s.getTime()-n.getTime())/bn),tr=()=>Rt(Xs(new Date));function fi(n,s,t){if(t==="days"||t==="weeks"){let o=new Date(n);return o.setDate(o.getDate()+s*(t==="weeks"?7:1)),o}let e=n.getMonth()+s,i=n.getFullYear()+Math.floor(e/12),r=e%12,a=new Date(i,r+1,0).getDate();return new Date(i,r,Math.min(n.getDate(),a))}var vi=n=>n.into_humidor_on||n.received_on||n.ordered_on||n.created_at.slice(0,10);function Vt(n){return n.aging_goal?Xs(fi(Rt(vi(n)),n.aging_goal,n.aging_goal_unit||"months")):null}function ut(n){let s=Vt(n);if(!s)return null;let t=tr();return t>=Rt(s)?"ready":Re(Rt(vi(n)),t)<_n?"fresh":"resting"}function st(n,s){let t=s.replace(/s$/,"");return`${n} ${n===1?t:s}`}function gi(n){if(n>=365){let s=Math.floor(n/365),t=Math.floor((n-s*365)/30.44);return[st(s,"years"),t?st(t,"months"):""].filter(Boolean).join(" ")}return n>=60?st(Math.floor(n/30.44),"months"):n>=14?st(Math.floor(n/7),"weeks"):st(n,"days")}function er(n,s){return n?.aging_goal?{aging_goal:n.aging_goal,aging_goal_unit:n.aging_goal_unit??"months"}:s.default_aging_goal?{aging_goal:s.default_aging_goal,aging_goal_unit:s.default_aging_goal_unit??"weeks"}:{aging_goal:null,aging_goal_unit:"months"}}function Ne(n,s){let t=tr(),e=Math.max(0,Re(Rt(vi(s)),t)),i=e===0?"into the humidor today":`rested ${gi(e)}`,r=s.box_date?` \xB7 box ${gi(Math.max(0,Re(Rt(s.box_date),t)))} old`:"",a=Vt(s);if(!a)return`${qs(s)}${r}`;let o=st(s.aging_goal,s.aging_goal_unit),d=Re(t,Rt(a));return d<=0?`since ${D(n,a)} \xB7 ${i} (goal ${o})${r}`:`ready on ${D(n,a)}, ${gi(d)} left \xB7 ${i} of ${o}${r}`}var yn={fresh:"Fresh",resting:"Resting",ready:"Ready"};function pt(n){return n?l`<span class="aging ${n}">${yn[n]}</span>`:h}function Oe(n){for(let s of["ready","resting","fresh"])if(n.includes(s))return s;return null}function Tt(n,s,t,e="None"){return l`<label class="field goal">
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
        ${Zs.map(i=>l`<option value=${i} ?selected=${s.unit===i}>${i}</option>`)}
      </select>
    </span>
  </label>`}function mt(n,s){let t=parseInt(n,10);return{aging_goal:t>0?t:null,aging_goal_unit:Zs.includes(s)?s:"months"}}var C=x`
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
`;var $n=24*3600,xn=12*3600*1e3,_i=new Map;function Gt(n,s,t){let e=`/api/vitola/photos/${s}${t==="thumb"?"/thumb":""}`,i=_i.get(e);if(i&&Date.now()-i.at<xn)return i.url;let r=n.callWS({type:"auth/sign_path",path:e,expires:$n}).then(a=>a.path);return r.catch(()=>_i.delete(e)),_i.set(e,{at:Date.now(),url:r}),r}var wn=/image\/avif/i,kn=15*1024*1024;async function $i(n){if(!wn.test(n.type)&&n.size<=kn)return n;try{return await Sn(n)}catch{return n}}async function Sn(n){let s=await createImageBitmap(n),t=Math.min(1,3e3/Math.max(s.width,s.height)),e=document.createElement("canvas");return e.width=Math.round(s.width*t),e.height=Math.round(s.height*t),e.getContext("2d").drawImage(s,0,0,e.width,e.height),new Promise((i,r)=>e.toBlob(a=>a?i(a):r(new Error("Could not read the photo")),"image/jpeg",.9))}var bi=class extends ${constructor(){super(...arguments);this._src="";this._full="";this._loaded=""}static{this.properties={hass:{attribute:!1},photoId:{attribute:!1},_src:{state:!0},_full:{state:!0}}}willUpdate(){this.photoId&&this._loaded!==this.photoId&&(this._loaded=this.photoId,this._src="",Gt(this.hass,this.photoId,"thumb").then(t=>this._src=t).catch(()=>{}))}async open(){this._full=await Gt(this.hass,this.photoId,"full")}render(){return l`
      ${this._src?l`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`:l`<div class="blank"></div>`}
      ${this._full?l`<div class="lightbox" @click=${()=>this._full=""}><img src=${this._full} alt="" /></div>`:h}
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
  `}};k("vitola-photo",bi);var yi=class extends ${constructor(){super(...arguments);this.photoIds=[];this.kind="smoke";this.editable=!1;this.max=0;this.addLabel="Add photo";this._busy=0;this._error=""}static{this.properties={hass:{attribute:!1},photoIds:{attribute:!1},kind:{},editable:{type:Boolean},max:{type:Number},addLabel:{},_busy:{state:!0},_error:{state:!0}}}emit(t){this.photoIds=t,this.dispatchEvent(new CustomEvent("photos-changed",{detail:t}))}async picked(t){let e=t.target,i=[...e.files??[]];this.max&&(i=i.slice(0,Math.max(0,this.max-this.photoIds.length))),e.value="",this._error="";for(let r of i){this._busy++;try{let a=await w.upload(this.hass,await $i(r),this.kind,r.name);this.emit([...this.photoIds,a.id])}catch(a){this._error=y(a)}finally{this._busy--}}}render(){return!this.editable&&!this.photoIds.length?h:l`
      <div class="grid">
        ${this.photoIds.map(t=>l`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${t}></vitola-photo>
            ${this.editable?l`<button class="remove" aria-label="Remove photo" @click=${()=>this.emit(this.photoIds.filter(e=>e!==t))}>✕</button>`:h}
          </div>`)}
        ${this._busy?l`<div class="cell busy muted">Uploading…</div>`:h}
        ${this.editable&&!(this.max&&this.photoIds.length+this._busy>=this.max)?l`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max!==1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel}</span>
            </label>`:h}
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
    `}static{this.styles=[C,x`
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
    `]}};k("vitola-photos",yi);var ze=["high","normal","low"],gt={add:(n,s,t={})=>n.callWS({type:"vitola/wishlist/add",...s,values:t}),update:(n,s,t)=>n.callWS({type:"vitola/wishlist/update",entry_id:s,values:t}),remove:(n,s)=>n.callWS({type:"vitola/wishlist/remove",entry_id:s}),restore:(n,s)=>n.callWS({type:"vitola/wishlist/restore",entry_id:s})},xi=n=>n.data.wishlist??[],de=(n,s)=>xi(n).find(t=>t.cigar_id===s&&!t.bought_on);var wi=class extends ${constructor(){super(...arguments);this.offer=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},offer:{type:Boolean},_busy:{state:!0},_error:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t()}catch(e){this._error=y(e)}finally{this._busy=!1}}render(){let t=de(this.index,this.cigarId),e=()=>f(this,{view:"wishlist"}),i=t?l`<span class="grow">
            <span class="heart on" aria-hidden="true">♥</span>
            <a href="#" class="plain" @click=${r=>(r.preventDefault(),e())}>On the wishlist</a>
          </span>
          ${this.offer?h:l`<button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>gt.remove(this.hass,t.id))}>
                Remove
              </button>`}`:l`<span class="grow muted">${this.offer?"You'd buy it again.":"Want more of these?"}</span>
          <button ?disabled=${this._busy} @click=${()=>this.run(()=>gt.add(this.hass,{cigar_id:this.cigarId}))}>
            <span class="heart" aria-hidden="true">♡</span> Add to wishlist
          </button>`;return l`<div class="row">${i}</div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}`}static{this.styles=[C,x`
      .heart {
        color: var(--error-color, #db4437);
      }
      .heart.on {
        margin-right: 4px;
      }
      a.plain {
        text-decoration: none;
      }
    `]}};k("vitola-wishlist-toggle",wi);var ki=class extends ${constructor(){super(...arguments);this._open=null;this._error="";this._busy=!1;this._moveTo={humidorId:"",shelf:"",compartment:"",quantity:1};this._giveTo="";this._confirmSmoke=null;this._smoked=null;this._startPlace="";this._rested=[];this._restedKey="";this.deleteCigar=()=>{confirm("Delete this cigar?")&&this.run(async()=>{await w.remove(this.hass,"cigar",this.cigarId),F(this)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_open:{state:!0},_error:{state:!0},_busy:{state:!0},_moveTo:{state:!0},_giveTo:{state:!0},_confirmSmoke:{state:!0},_smoked:{state:!0},_rested:{state:!0},_startPlace:{state:!0}}}willUpdate(t){if(!t.has("index")&&!t.has("cigarId"))return;let e=this.index.data.purchases.filter(o=>o.cigar_id===this.cigarId),i=new Set(e.map(o=>o.id)),r=JSON.stringify([this.cigarId,e.map(o=>[o.id,o.into_humidor_on,o.received_on]),this.index.data.holdings.filter(o=>i.has(o.purchase_id)).map(o=>o.humidor_id),this.index.data.humidors.map(o=>[o.id,o.humidity_entity,o.temperature_entity])]);if(r===this._restedKey)return;this._restedKey=r;let a=this.cigarId;Wt.purchases(this.hass,a).then(o=>{a===this.cigarId&&(this._rested=o.purchases)}).catch(()=>this._rested=[])}renderRested(t){return this._rested.filter(e=>e.purchase_id===t).map(e=>{let i=[e.humidity,e.temperature].filter(o=>o&&o.status==="ok"&&o.average!=null);if(!i.length)return h;let r=this.index.humidors.get(e.humidor_id),a=i.map(o=>o.data_from).sort().pop();return l`<div class="muted rested">
          Rested in ${r?.name??"a humidor"} at ${i.map(o=>J(o.average,o.unit)).join(" and ")} on
          average${mi(a,e.since,24)?` since ${le(this.hass,a)}, when its history starts`:""}
        </div>`})}async run(t){this._busy=!0,this._error="";try{await t(),this._open=null}catch(e){this._error=y(e)}finally{this._busy=!1}}render(){let t=this.index.cigars.get(this.cigarId);if(!t)return St(this,"This cigar was deleted","It is no longer in Vitola, so this link points nowhere now.");let e=this.index.holdingsOf(t.id),i=e.reduce((c,u)=>c+u.quantity,0),r=new Set(e.map(c=>c.purchase_id)),a=Oe([...r].map(c=>ut(this.index.purchases.get(c)))),o=this.index.data.purchases.filter(c=>c.cigar_id===t.id).sort((c,u)=>(u.received_on??u.created_at).localeCompare(c.received_on??c.created_at)),d=[["Shape",[S(t.shape),t.box_pressed?"box-pressed":""].filter(Boolean).join(", ")],["Cap",S(t.cap)],["Size",at(this.hass,t)],["Wrapper",t.wrapper],["Binder",t.binder],["Filler",t.filler.join(", ")],["Origin",t.country_of_origin],["Strength",S(t.strength)]].filter(([,c])=>c);return l`
      <div class="card">
        <div class="row">
          ${t.band_photo_id?l`<vitola-photo class="band" .hass=${this.hass} .photoId=${t.band_photo_id}></vitola-photo>`:h}
          <div class="grow">
            <h2>${b(t)}</h2>
            <span class="muted">${i} in stock${t.low_stock_threshold!=null&&i<=t.low_stock_threshold?l` · <span class="bad">low</span>`:h}</span>
            ${pt(a)}
          </div>
          <button class="link" @click=${()=>f(this,{view:"cigar-form",id:t.id})}>Edit</button>
        </div>
        ${d.length?l`<dl>${d.map(([c,u])=>l`<dt>${c}</dt><dd>${u}</dd>`)}</dl>`:h}
        ${t.notes?l`<p class="notes">${t.notes}</p>`:h}
        ${t.photo_ids.length?l`<vitola-photos class="gallery" .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos>`:h}
        <vitola-wishlist-toggle class="wish" .hass=${this.hass} .index=${this.index} .cigarId=${t.id}></vitola-wishlist-toggle>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${this._smoked?l`<div class="card row smoked">
            <span class="grow">One taken out of stock.</span>
            <button class="primary" @click=${()=>f(this,{view:"review-form",purchaseId:this._smoked.purchaseId,humidorId:this._smoked.humidorId})}>
              Review it
            </button>
          </div>`:h}

      <div class="card">
        <div class="row">
          <h3 class="grow">Where it is</h3>
          <button class="link" @click=${()=>f(this,{view:"purchase",cigarId:t.id})}>Add more</button>
        </div>
        ${e.length?e.map(c=>this.renderHolding(c)):l`<p class="muted">None left.</p>`}
      </div>

      ${this.renderReviews(t.id)}

      <div class="card">
        <h3>Purchases</h3>
        ${o.map(c=>{let u=c.store_id?this.index.stores.get(c.store_id):void 0,m=c.price_total!=null?c.price_total/c.quantity:null;return l`<div class="purchase">
            <div class="row">
              <span class="grow">
                ${c.quantity} × ${S(c.packaging)}${u?l` · ${u.name}`:h}
                ${r.has(c.id)?pt(ut(c)):h}
              </span>
              <span>${Y(this.hass,c.price_total,c.currency)}</span>
            </div>
            <div class="muted">
              ${D(this.hass,c.received_on??c.ordered_on??c.created_at.slice(0,10))}
              ${m!=null?l` · ${Y(this.hass,m,c.currency)} each`:h}
              ${c.smoked_count?l` · ${c.smoked_count} smoked`:h}
              ${c.given_away_count?l` · ${Tn(c)}`:h}
              ${c.written_off_count?l` · ${c.written_off_count} written off`:h}
              ${c.order_id?l` · ${Cn(this.index,c)}`:h}
              ${c.box_code?l` · box ${c.box_code}`:h}
              ${c.aging_goal?l` · rest goal ${st(c.aging_goal,c.aging_goal_unit)}`:h}
              ${c.product_url?l` · <a href=${c.product_url} target="_blank" rel="noreferrer">link</a>`:h}
            </div>
            ${this.renderRested(c.id)}
            <div class="actions small">
              <button class="link" @click=${()=>f(this,{view:"purchase-edit",id:c.id})}>Edit</button>
              <button class="link danger" ?disabled=${this._busy} @click=${()=>this.deletePurchase(c.id,c.quantity)}>
                Delete purchase
              </button>
            </div>
          </div>`})}
      </div>
      ${!o.length&&!this.index.reviewsOf(t.id).length?l`<div class="actions">
            <button class="danger" @click=${this.deleteCigar}>Delete cigar</button>
          </div>`:h}
    `}renderHolding(t){let e=this.index.humidors.get(t.humidor_id),i=this.index.purchases.get(t.purchase_id),r=this._open?.holdingId===t.id?this._open.action:null;return l`<div class="holding">
      <div class="row">
        <div class="grow">
          <div>${e?.name??"?"}${t.shelf?l` · ${yt(t.shelf,t.compartment)}`:h}</div>
          <div class="muted">${pt(ut(i))} ${Ne(this.hass,i)}</div>
        </div>
        <span class="count">${t.quantity}</span>
      </div>
      <div class="row wrap buttons">
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.toggle(t,"start")}>Start smoke</button>
        <button ?disabled=${this._busy} @click=${()=>f(this,{view:"review-form",holdingId:t.id})}>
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
    </div>`}smoke(t){if(window.clearTimeout(this._confirmTimer),this._confirmSmoke!==t.id){this._confirmSmoke=t.id,this._confirmTimer=window.setTimeout(()=>this._confirmSmoke=null,4e3);return}this._confirmSmoke=null,this.run(async()=>{await w.takeOut(this.hass,t.id,1,"smoked"),this._smoked={purchaseId:t.purchase_id,humidorId:t.humidor_id}})}renderReviews(t){let e=this.index.reviewsOf(t),i=this.index.averageScore(e),r=this.index.settings;return l`<div class="card">
      <div class="row">
        <h3 class="grow">
          Reviews${i!=null?l` <span class="muted normal">· average ${tt(r,i)}</span>`:h}
        </h3>
        ${e.length?l`<button class="link" @click=${()=>f(this,{view:"share",cigarId:t})}>Share</button>`:h}
        <button class="link" @click=${()=>f(this,{view:"review-form",cigarId:t})}>Log one</button>
      </div>
      ${e.length?e.map(a=>l`<div class="review" @click=${()=>f(this,{view:"review",id:a.id})}>
              <div class="grow">
                <div>${a.favorite?l`<span class="star">★</span> `:h}${D(this.hass,a.started_at.slice(0,10))}${a.place_id?l` · ${this.index.places.get(a.place_id)?.name??""}`:h}</div>
                ${a.summary?l`<div class="muted clip">${a.summary}</div>`:h}
              </div>
              ${a.score!=null?l`<span class="score">${tt(r,a.score)}</span>`:h}
            </div>`):l`<p class="muted">Not smoked yet. "Smoke and review" logs one and takes the stick out of stock.</p>`}
    </div>`}moveTarget(t){let e=this.index.humidors.get(t.humidor_id),i=(e?.shelves??[]).flatMap(d=>[{shelf:d,compartment:""},...oe(e,d).map(c=>({shelf:d,compartment:c}))]),r=d=>d.shelf===(t.shelf??"")&&d.compartment===(t.compartment??""),a=i.find(d=>d.shelf===t.shelf&&!r(d))??i.find(d=>!r(d));if(a)return{humidorId:t.humidor_id,...a};let o=this.index.data.humidors.find(d=>!d.archived&&d.id!==t.humidor_id);return o?{humidorId:o.id,shelf:"",compartment:""}:{humidorId:t.humidor_id,shelf:"",compartment:""}}toggle(t,e){if(this._open?.holdingId===t.id&&this._open.action===e){this._open=null;return}this._open={holdingId:t.id,action:e};let i=e==="move"?this.moveTarget(t):{humidorId:t.humidor_id,shelf:t.shelf??"",compartment:t.compartment??""};this._moveTo={...i,quantity:e==="give"?1:t.quantity},this._giveTo="",this._startPlace=this.index.defaultPlace(this.hass.user?.id)?.id??""}renderStart(t){let e=this.index.sessionsFor(this.hass.user?.id).find(i=>i.smoked_by===this.hass.user?.id);return e?l`<div class="drawer row">
        <span class="grow">You have a smoke going: ${b(this.index.cigars.get(e.cigar_id))}.</span>
        <button class="primary" @click=${()=>f(this,{view:"smoke",id:e.id})}>Open it</button>
      </div>`:l`<div class="drawer fields">
      <label class="field">
        Where
        <select @change=${i=>this._startPlace=i.target.value}>
          <option value="" ?selected=${!this._startPlace}>Not set</option>
          ${this.index.data.places.map(i=>l`<option value=${i.id} ?selected=${i.id===this._startPlace}>${i.name}</option>`)}
        </select>
      </label>
      <p class="muted wide">The timer starts now and one stick comes out of stock. Cancel puts it back.</p>
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(async()=>{let i=await w.smokeStart(this.hass,{holding_id:t.id,place_id:this._startPlace||null});f(this,{view:"smoke",id:i.id})})}
        >
          Start
        </button>
      </div>
    </div>`}renderMove(t){let e=this.index.humidors.get(this._moveTo.humidorId);return l`<div class="drawer fields">
      <label class="field">
        To humidor
        <select @change=${i=>this._moveTo={...this._moveTo,humidorId:i.target.value,shelf:"",compartment:""}}>
          ${this.index.data.humidors.filter(i=>!i.archived).map(i=>l`<option value=${i.id} ?selected=${i.id===this._moveTo.humidorId}>${i.name}</option>`)}
        </select>
      </label>
      ${Ae(e,this._moveTo,i=>this._moveTo={...this._moveTo,...i})}
      ${this.quantityField(t.quantity)}
      <div class="actions wide">
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>w.move(this.hass,t.id,this._moveTo.humidorId,this._moveTo.shelf||null,this._moveTo.shelf&&this._moveTo.compartment||null,this._moveTo.quantity))}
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
          @click=${()=>this.run(()=>w.takeOut(this.hass,t.id,this._moveTo.quantity,"given_away",this._giveTo.trim()))}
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
        <button class="primary" ?disabled=${this._busy} @click=${()=>this.run(()=>w.adjust(this.hass,t.id,this._moveTo.quantity))}>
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
    </label>`}deletePurchase(t,e){confirm(`Delete this purchase? Its ${e} sticks and their counts are removed too.`)&&this.run(()=>w.remove(this.hass,"purchase",t))}static{this.styles=[C,x`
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
    `]}};function Tn(n){let s=[...new Set((n.given_away??[]).map(t=>t.to).filter(Boolean))];return`${n.given_away_count} given away${s.length?` (to ${s.join(", ")})`:""}`}function Cn(n,s){let t=n.data.purchases.filter(i=>i.order_id===s.order_id&&i.id!==s.id).length,e=s.order_number?`order ${s.order_number}`:"one order";return t?`${e}, with ${t} other cigar${t===1?"":"s"}`:e}k("vitola-cigar-view",ki);function Be(n,s){return n.data.holdings.filter(t=>t.purchase_id===s&&t.quantity>0).sort((t,e)=>(n.humidors.get(t.humidor_id)?.name??"").localeCompare(n.humidors.get(e.humidor_id)?.name??"")||(t.shelf??"").localeCompare(e.shelf??""))[0]}var Si=class extends ${constructor(){super(...arguments);this.smoke=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},smoke:{type:Boolean}}}render(){let t=this.index.purchases.get(this.purchaseId);if(!t)return St(this,"This box is no longer in Vitola","Its purchase was deleted, so the label points nowhere now.");let e=this.index.cigars.get(t.cigar_id),i=this.index.data.holdings.filter(d=>d.purchase_id===t.id),r=i.reduce((d,c)=>d+c.quantity,0),a=Be(this.index,t.id),o=[S(t.packaging),t.box_code?`code ${t.box_code}`:"",t.box_date?`box date ${D(this.hass,t.box_date)}`:"",t.received_on?`received ${D(this.hass,t.received_on)}`:""].filter(Boolean);return l`
      <div class="card">
        <h2>${b(e)}</h2>
        <span class="muted">${o.join(" \xB7 ")}</span>
        ${r?l`<div class="spots">
              ${i.map(d=>l`<div class="row">
                  <span class="grow">${this.index.humidors.get(d.humidor_id)?.name??"?"}${d.shelf?` \xB7 ${yt(d.shelf,d.compartment)}`:""}</span>
                  <span class="count">${d.quantity}</span>
                </div>`)}
            </div>`:l`<p class="muted">
              No sticks left from this box (${t.smoked_count} smoked${t.given_away_count?`, ${t.given_away_count} given away`:""}).
              ${this.smoke?"Pick another stick of this cigar below, or one from your humidors.":""}
            </p>`}
        ${a?l`<div class="row wrap">
              <button class="primary" @click=${()=>f(this,{view:"review-form",holdingId:a.id})}>Log a smoke from this box</button>
            </div>`:h}
      </div>
      <vitola-cigar-view .hass=${this.hass} .index=${this.index} .cigarId=${t.cigar_id}></vitola-cigar-view>
    `}static{this.styles=[C,x`
      .spots {
        margin: 12px 0;
      }
      .spots .row {
        padding: 6px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .count {
        font-weight: 500;
      }
    `]}};k("vitola-box-view",Si);var ir="vitola-band-scan-notice-seen",In=6e4;function En(){try{return localStorage.getItem(ir)==="1"}catch{return!1}}var Ti=class extends ${constructor(){super(...arguments);this._step="idle";this._error="";this.picked=async t=>{let e=t.target,i=e.files?.[0];if(e.value="",!i)return;try{localStorage.setItem(ir,"1")}catch{}this._error="",this._result=void 0,this._step="uploading";let r;try{r=(await w.upload(this.hass,await $i(i),"band",i.name)).id}catch(a){this._error=`Couldn't upload the photo: ${y(a)}`,this._step="idle";return}this.send("band-photo",r),this._step="reading";try{let a=await Promise.race([w.scanBand(this.hass,r),new Promise((o,d)=>setTimeout(()=>d(new Error("Couldn't read the band: no answer in time.")),In))]);this._result=a,this.send("band-scanned",a)}catch(a){let o=y(a);this._error=o.startsWith("Couldn't read the band")?o:`Couldn't read the band: ${o}`}finally{this._step="idle"}}}static{this.properties={hass:{attribute:!1},_status:{state:!0},_step:{state:!0},_error:{state:!0},_result:{state:!0}}}connectedCallback(){super.connectedCallback(),w.bandScanStatus(this.hass).then(t=>this._status=t).catch(()=>this._status=void 0)}get entityName(){let t=this._status;return t?.entities.find(e=>e.entity_id===t.entity_id)?.name||t?.entity_id||"your AI Task entity"}send(t,e,i=!1){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:i,composed:i}))}picker(t,e=!1){return l`<label class="button ${e?"primary":""}">
      <input type="file" accept="image/*" @change=${this.picked} />
      ${t}
    </label>`}render(){if(!this._status?.available)return h;let t=this._step==="uploading"||this._step==="reading";return l`<div class="scan">
      ${this._step==="notice"?l`<div class="notice">
            <p>
              Scan band sends this band photo to ${this.entityName}, the AI service set up in Home Assistant. It may be
              a cloud service. Vitola itself sends it nowhere else, and fills in suggestions you can change before
              saving.
            </p>
            <div class="row">
              ${this.picker("Take or pick a photo",!0)}
              <button class="link" @click=${()=>this._step="idle"}>Not now</button>
            </div>
          </div>`:t?l`<div class="progress" role="status">
              <span class="spinner"></span>
              ${this._step==="uploading"?"Uploading the photo\u2026":"Reading the band\u2026"}
            </div>`:En()?l`<div class="row">${this.picker("Scan band")}<span class="muted">Fills in what the band shows</span></div>`:l`<div class="row">
                <button @click=${()=>this._step="notice"}>Scan band</button>
                <span class="muted">Fills in what the band shows</span>
              </div>`}
      ${this._error?l`<div class="error-box">${this._error} The form is as it was; the photo is kept as the band photo.</div>`:h}
      ${this._result&&!t?this.renderResult(this._result):h}
    </div>`}renderResult(t){let e=Object.keys(t.suggestions).length;return l`<div class="result">
      ${t.matches.length?l`<p>Already in your collection:</p>
            ${t.matches.map(i=>l`<div class="row match">
                <span class="grow">${i.label}${i.exact?"":l` <span class="muted">(close match)</span>`}</span>
                <button @click=${()=>this.send("use-cigar",i.cigar_id,!0)}>Use this cigar</button>
              </div>`)}
            <p class="muted">Or keep filling in a new cigar below.</p>`:h}
      ${e?l`<p class="muted">Fields marked “from scan” are suggestions. Check them before saving.</p>`:h}
    </div>`}static{this.styles=[C,x`
      .scan {
        margin-bottom: 12px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }
      label.button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 40px;
        padding: 0 16px;
        border-radius: 8px;
        border: 1px solid var(--primary-color);
        color: var(--primary-color);
        cursor: pointer;
        font: inherit;
      }
      label.button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      label.button input {
        display: none;
      }
      .notice,
      .result {
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 12px;
        margin-top: 8px;
      }
      .notice p,
      .result p {
        margin: 0 0 8px;
      }
      .match {
        padding: 4px 0;
      }
      .progress {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 40px;
      }
      .spinner {
        width: 18px;
        height: 18px;
        border: 2px solid var(--divider-color);
        border-top-color: var(--primary-color);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      .error-box {
        margin-top: 8px;
      }
    `]}};k("vitola-band-scan",Ti);var Ii=["cigarillo","robusto","toro","corona","petit_corona","corona_gorda","churchill","double_corona","lancero","lonsdale","panatela","gordo","rothschild","belicoso","torpedo","pyramid","perfecto","salomon","figurado","culebra","cheroot","other"],Ln=["triple_cap","pigtail","flag","sweet_tip"],Hn=["mild","mild_medium","medium","medium_full","full"],Ci=class extends ${constructor(){super(...arguments);this.values={};this.scan=!1;this._fromScan=new Set}static{this.properties={hass:{attribute:!1},values:{attribute:!1},scan:{type:Boolean},_fromScan:{state:!0}}}set(t,e){this._fromScan.has(t)&&(this._fromScan=new Set([...this._fromScan].filter(i=>i!==t))),this.values={...this.values,[t]:e},this.dispatchEvent(new Event("change"))}applyScan(t){let e=new Set(this._fromScan),i={...this.values};for(let[r,a]of Object.entries(t.suggestions)){let o=r;!a||i[o]!=null&&i[o]!==""||(i[o]=a,e.add(o))}this._fromScan=e,this.values=i,this.dispatchEvent(new Event("change"))}mark(t){return this._fromScan.has(t)?l` <span class="from-scan">from scan</span>`:h}text(t,e,i="",r=!1){return l`<label class="field ${r?"wide":""}">
      ${e}${this.mark(t)}
      <input
        .value=${this.values[t]??""}
        placeholder=${i}
        @input=${a=>this.set(t,a.target.value)}
      />
    </label>`}select(t,e,i,r="\u2014"){let a=this.values[t]??"";return l`<label class="field">
      ${e}${this.mark(t)}
      <select @change=${o=>this.set(t,o.target.value||null)}>
        <option value="" ?selected=${!a}>${r}</option>
        ${i.map(o=>l`<option value=${o} ?selected=${o===a}>${S(o)}</option>`)}
      </select>
    </label>`}render(){let t=ci(this.hass),e=this.values.length_mm,i=e==null?"":String(t?G(e/25.4,3):G(e,1));return l`${this.scan?l`<vitola-band-scan
            .hass=${this.hass}
            @band-photo=${r=>this.set("band_photo_id",r.detail)}
            @band-scanned=${r=>this.applyScan(r.detail)}
          ></vitola-band-scan>`:h}
      <div class="fields">
      ${this.text("brand","Brand *","Padr\xF3n")} ${this.text("line","Line","1964 Anniversary")}
      ${this.text("vitola_name","Vitola name","Exclusivo")} ${this.select("shape","Shape",Ii)}
      <label class="field">
        Length (${t?"inches":"mm"})
        <input
          type="number"
          inputmode="decimal"
          step="any"
          min="0"
          .value=${i}
          @input=${r=>{let a=r.target.value,o=parseFloat(a);this.set("length_mm",a===""||isNaN(o)?null:G(t?o*25.4:o,1))}}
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
      ${this.select("cap","Cap",Ln,"Plain")}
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
      ${this.select("strength","Strength",Hn)}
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
      ${Tt("Rest goal for new purchases",{amount:this.values.aging_goal==null?"":String(this.values.aging_goal),unit:this.values.aging_goal_unit??"months"},(r,a)=>{let o=mt(r,a);this.values={...this.values,...o},this.dispatchEvent(new Event("change"))},"Settings' default")}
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
    </div>`}static{this.styles=[C,x`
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
      .from-scan {
        align-self: flex-start;
        width: fit-content;
        font-size: 11px;
        padding: 1px 6px;
        border-radius: 8px;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        vertical-align: middle;
      }
    `]}};k("vitola-cigar-fields",Ci);var Ei=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._values?.brand?.trim())return void(this._error="A cigar needs a brand.");this._busy=!0,this._error="";try{let{created_by:t,...e}=this._values;await w.update(this.hass,"cigar",this.cigarId,e),F(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},_values:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._values)return;let t=this.index.cigars.get(this.cigarId);if(t){let{id:e,created_at:i,updated_at:r,...a}=t;this._values={...a}}}render(){return this._values?l`
      <div class="card">
        <vitola-cigar-fields
          .hass=${this.hass}
          .values=${this._values}
          @change=${t=>this._values=t.target.values}
        ></vitola-cigar-fields>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>F(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `:l`<div class="card">This cigar was deleted.</div>`}static{this.styles=[C]}};k("vitola-cigar-form",Ei);var Ct=180,W={left:40,right:10,top:10,bottom:24},sr={"24h":5*6e4,"7d":30*6e4,"30d":36e5,"1y":864e5};function Pn(n){let s=n/4;for(let t of[.2,.5,1,2,5,10,20,50])if(t>=s)return t;return 100}var Li=class extends ${constructor(){super(...arguments);this.points=[];this.period="7d";this.start="";this.end="";this.unit=null;this.band=null;this.marker=null;this.locale="en";this.color="var(--primary-color)";this.label="";this._width=0;this._picked=null}static{this.properties={points:{attribute:!1},period:{attribute:!1},start:{attribute:!1},end:{attribute:!1},unit:{attribute:!1},band:{attribute:!1},marker:{attribute:!1},locale:{attribute:!1},color:{attribute:!1},label:{attribute:!1},_width:{state:!0},_picked:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{let e=Math.floor(t[0].contentRect.width);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(t){(t.has("points")||t.has("period"))&&(this._picked=null)}render(){let t=this._width,e=new Date(this.start).getTime(),i=new Date(this.end).getTime();if(!t||!(i>e))return l`<div style="height:${Ct}px"></div>`;let r=this.points,a=t-W.left-W.right,o=Ct-W.top-W.bottom,d=1/0,c=-1/0;for(let[,,L,B]of r)d=Math.min(d,L),c=Math.max(c,B);if(this.band&&(d=Math.min(d,this.band.min),c=Math.max(c,this.band.max)),!isFinite(d))return h;c-d<1&&(d-=.5,c+=.5);let u=Pn(c-d);d=Math.floor(d/u)*u,c=Math.ceil(c/u)*u;let m=L=>W.left+(L-e)/(i-e)*a,g=L=>W.top+(1-(L-d)/(c-d))*o,p=sr[this.period]/2,v=[],E=[];for(let L of r)E.length&&L[0]-E[E.length-1][0]>sr[this.period]*2.5&&(v.push(E),E=[]),E.push(L);E.length&&v.push(E);let T=L=>L.map((B,R)=>`${R?"L":"M"}${m(B[0]+p).toFixed(1)},${g(B[1]).toFixed(1)}`).join("")+(L.length===1?"h2":""),I=L=>L.map((B,R)=>`${R?"L":"M"}${m(B[0]+p).toFixed(1)},${g(B[3]).toFixed(1)}`).join("")+[...L].reverse().map(B=>`L${m(B[0]+p).toFixed(1)},${g(B[2]).toFixed(1)}`).join("")+"Z",H=[];for(let L=d;L<=c+1e-9;L+=u)H.push(Math.round(L*100)/100);let _=this.xTicks(e,i),P=this.marker?new Date(this.marker+"T00:00:00").getTime():NaN,O=this._picked!=null?r[this._picked]:null;return l`
      <div class="readout" aria-live="polite">
        ${O?l`<span>${this.when(O[0]+p)}</span>
              <b>${J(O[1],this.unit)}</b>
              ${O[2]!==O[3]?l`<span class="muted">${J(O[2],this.unit)}–${J(O[3],this.unit)}</span>`:h}`:l`<span class="muted">${this.label}</span>`}
      </div>
      <svg
        width=${t}
        height=${Ct}
        viewBox="0 0 ${t} ${Ct}"
        role="img"
        aria-label=${this.label}
        @pointerdown=${this.pick}
        @pointermove=${this.pick}
      >
        ${this.band?j`<rect class="band" x=${W.left} width=${a}
              y=${g(this.band.max)} height=${Math.max(g(this.band.min)-g(this.band.max),0)}></rect>`:h}
        ${H.map(L=>j`<line class="grid" x1=${W.left} x2=${t-W.right} y1=${g(L)} y2=${g(L)}></line>
            <text class="axis" x=${W.left-6} y=${g(L)+4} text-anchor="end">${J(L,this.unit,1)}</text>`)}
        ${_.map(([L,B])=>j`<line class="grid" x1=${m(L)} x2=${m(L)} y1=${W.top} y2=${Ct-W.bottom}></line>
            <text class="axis" x=${m(L)} y=${Ct-6} text-anchor="middle">${B}</text>`)}
        ${v.map(L=>j`<path class="envelope" style="fill:${this.color}" d=${I(L)}></path>
            <path class="line" style="stroke:${this.color}" d=${T(L)}></path>`)}
        ${P>=e&&P<=i?j`<line class="marker" x1=${m(P)} x2=${m(P)} y1=${W.top} y2=${Ct-W.bottom}></line>
              <text class="marker-text" x=${Math.min(m(P)+4,t-W.right-4)} y=${W.top+10}
                text-anchor=${m(P)>t-90?"end":"start"}>Humidification</text>`:h}
        ${O?j`<line class="pick" x1=${m(O[0]+p)} x2=${m(O[0]+p)} y1=${W.top} y2=${Ct-W.bottom}></line>
              <circle class="dot" style="fill:${this.color}" cx=${m(O[0]+p)} cy=${g(O[1])} r="4"></circle>`:h}
      </svg>
    `}pick(t){if(t.type==="pointermove"&&t.pointerType!=="mouse")return;let e=this.points;if(!e.length)return;let i=t.currentTarget.getBoundingClientRect(),r=new Date(this.start).getTime(),a=new Date(this.end).getTime(),o=r+(t.clientX-i.left-W.left)/(i.width-W.left-W.right)*(a-r),d=0;for(let c=1;c<e.length;c++)Math.abs(e[c][0]-o)<Math.abs(e[d][0]-o)&&(d=c);this._picked=d}when(t){let e=new Date(t);return this.period==="1y"?e.toLocaleDateString(this.locale,{month:"short",day:"numeric"}):e.toLocaleString(this.locale,{weekday:this.period==="30d"?void 0:"short",month:this.period==="30d"?"short":void 0,day:this.period==="30d"?"numeric":void 0,hour:"numeric",minute:"2-digit"})}xTicks(t,e){let i=[],r=new Date(t),a=c=>u=>new Date(u).toLocaleString(this.locale,c),o,d;for(this.period==="24h"?(r.setMinutes(0,0,0),r.setHours(Math.ceil(r.getHours()/6)*6),o=a({hour:"numeric"}),d=c=>c.setHours(c.getHours()+6)):this.period==="7d"?(r.setHours(24,0,0,0),o=a({weekday:"short"}),d=c=>c.setDate(c.getDate()+1)):this.period==="30d"?(r.setHours(24,0,0,0),o=a({month:"short",day:"numeric"}),d=c=>c.setDate(c.getDate()+7)):(r.setHours(0,0,0,0),r.setDate(1),r.setMonth(r.getMonth()+1),o=a({month:"short"}),d=c=>c.setMonth(c.getMonth()+(this._width<500?2:1)));r.getTime()<e;d(r))r.getTime()>t&&i.push([r.getTime(),o(r.getTime())]);return i}static{this.styles=x`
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
  `}};k("vitola-climate-graph",Li);function A(n,s,t,e={}){let i=e.label??(a=>S(String(a))),r=e.clearable??!0;return l`<div class="segmented" role="group">
    ${n.map(a=>l`<button
        type="button"
        aria-pressed=${a===s?"true":"false"}
        @click=${()=>t(a===s&&r?null:a)}
      >
        ${i(a)}
      </button>`)}
  </div>`}var Hi=class extends ${constructor(){super(...arguments);this._period="7d";this._climate=null;this._error="";this._loading=!1;this._loadedKey="";this._request=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_period:{state:!0},_climate:{state:!0},_error:{state:!0},_loading:{state:!0}}}willUpdate(t){let e=this.index?.humidors.get(this.humidorId),i=e?[e.id,this._period,e.humidity_entity,e.temperature_entity,e.target_humidity_min,e.target_humidity_max,e.humidification_changed_on].join("|"):"";i&&i!==this._loadedKey&&(t.has("index")||t.has("_period")||t.has("humidorId"))&&(this._loadedKey=i,this.load())}async load(){let t=++this._request;this._loading=!0,this._error="";try{let e=await Wt.history(this.hass,this.humidorId,this._period);t===this._request&&(this._climate=e)}catch(e){t===this._request&&(this._error=y(e))}finally{t===this._request&&(this._loading=!1)}}render(){let t=this.index.humidors.get(this.humidorId);if(!t)return l`<div class="card">This humidor was deleted.</div>`;let e=this._climate?.period===this._period&&this._climate.humidor_id===t.id?this._climate:null;return l`
      <div class="card">
        <div class="row">
          <h2 class="grow">${t.name}</h2>
          <button class="link" @click=${()=>f(this,{view:"humidor-form",id:t.id})}>Edit</button>
        </div>
        ${A(Vs,this._period,i=>i&&(this._period=i),{clearable:!1,label:i=>Gs[i]})}
        ${this._error?l`<div class="error-box">${this._error}</div>`:h}
        ${e?this.renderClimate(e):l`<p class="muted">${this._loading?"Loading\u2026":""}</p>`}
      </div>
    `}renderClimate(t){if(t.status==="no_sensor")return l`<p class="muted">
        Link a humidity or temperature sensor to this humidor to see its history.
      </p>`;if(t.status==="no_recorder")return l`<p class="muted">
        Home Assistant's recorder is not running, so there is no history to show. The live readings on the
        humidor's card still work.
      </p>`;let e=t.humidification_changed_on;return l`
      ${t.humidity?this.renderSensor(t,t.humidity,"humidity"):h}
      ${t.temperature?this.renderSensor(t,t.temperature,"temperature"):h}
      ${e?l`<p class="muted small">
            Humidification last changed ${D(this.hass,e)}${new Date(e+"T00:00:00").getTime()>=new Date(t.start).getTime()?" (the dashed line)":""}.
          </p>`:h}
      ${[t.humidity,t.temperature].some(i=>i?.source==="statistics"&&i.figures)?l`<p class="muted small">
            ${t.period==="1y"?"Daily":"Hourly"} averages from Home Assistant's long-term statistics; the
            shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.
          </p>`:h}
    `}renderSensor(t,e,i){let r=i==="humidity"?"Humidity":"Temperature";return!e.figures||!e.points?.length?l`<h3>${r}</h3>
        <p class="muted">${Qs(e,t.period)||`No history for ${e.entity_id} in this period yet.`}</p>`:l`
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
      <p class="figure">${Ys(this.hass,t,e,i)}</p>
    `}static{this.styles=[C,x`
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
    `]}};k("vitola-climate-view",Hi);var et={start:(n,s,t)=>n.callWS({type:"vitola/count/start",humidor_id:s,shelf:t}),get:(n,s)=>n.callWS({type:"vitola/count/get",count_id:s}),set:(n,s,t,e)=>n.callWS({type:"vitola/count/set",count_id:s,rows:t,...e!=null?{step:e}:{}}),addRow:(n,s,t,e,i,r)=>n.callWS({type:"vitola/count/add_row",count_id:s,shelf:t,compartment:e,cigar_id:i,counted:r}),removeRow:(n,s,t)=>n.callWS({type:"vitola/count/remove_row",count_id:s,row_id:t}),refresh:(n,s)=>n.callWS({type:"vitola/count/refresh",count_id:s}),discard:(n,s)=>n.callWS({type:"vitola/count/discard",count_id:s}),apply:(n,s)=>n.callWS({type:"vitola/count/apply",count_id:s}),undo:(n,s)=>n.callWS({type:"vitola/count/undo",count_id:s})},De=(n,s)=>(n.data.counts??[]).filter(t=>t.humidor_id===s),qe=(n,s)=>De(n,s).find(t=>t.status==="open"),rr=(n,s)=>De(n,s).filter(t=>t.status==="applied").sort((t,e)=>(e.applied_at??"").localeCompare(t.applied_at??""))[0],nr=n=>(n.data.counts??[]).filter(s=>s.status==="applied").sort((s,t)=>(t.applied_at??"").localeCompare(s.applied_at??""))[0];function it(n,s,t){return n?s?`${n} \xB7 ${s}`:n:t&&!t.shelves.length?"In the humidor":"Outside any shelf"}var It=n=>n.shelf?`Shelf ${n.shelf}`:"Whole humidor";function Nt(n,s){if(!s)return"";let t=Math.floor((Date.now()-new Date(s).getTime())/864e5),e=new Intl.RelativeTimeFormat(n.locale?.language||n.language,{numeric:"auto"});return t<1?"today":t<14?e.format(-t,"day"):t<60?e.format(-Math.floor(t/7),"week"):t<730?e.format(-Math.floor(t/30.44),"month"):e.format(-Math.floor(t/365),"year")}var ar=(n,s)=>n.shelf===s.shelf&&n.compartment===s.compartment;function Pi(n,s){let t=[],e=s.shelf?[s.shelf]:n.shelves;for(let i of e){let r=n.compartments?.[i]??[];(!r.length||s.rows.some(a=>a.shelf===i&&!a.compartment))&&t.push({shelf:i,compartment:null}),r.forEach(a=>t.push({shelf:i,compartment:a}))}s.shelf||t.push({shelf:null,compartment:null});for(let i of s.rows){let r={shelf:i.shelf,compartment:i.compartment};t.some(a=>ar(a,r))||t.push(r)}return t}var Mi=(n,s)=>n.rows.filter(t=>ar(t,s)),Fe=(n,s,t)=>s===n.humidor_id&&(n.shelf==null||t===n.shelf);function je(n){let s=new Map;for(let t of n.rows)if(!(t.counted==null||t.counted>=t.expected))for(let e of t.resolutions){if(e.action!=="moved"||e.humidor_id!==n.humidor_id)continue;let i=e.shelf||null,r=i&&e.compartment||null;if(!Fe(n,n.humidor_id,i))continue;let a=n.rows.find(o=>o.cigar_id===t.cigar_id&&o.shelf===i&&o.compartment===r);a&&a!==t&&s.set(a.id,(s.get(a.id)??0)+(e.quantity||0))}return s}var $t=(n,s)=>n.counted==null?0:n.counted-n.expected-(s.get(n.id)??0),ce=["smoked","given_away","moved","written_off"],he=["moved_here","still_here","quantity"],ue={smoked:"Smoked",given_away:"Given away",moved:"Moved",written_off:"Lost or damaged",moved_here:"Moved here",still_here:"Still here",quantity:"Bought more"};function pe(n,s,t){return n.holdingsOf(t).filter(e=>!Fe(s,e.humidor_id,e.shelf)).sort((e,i)=>i.quantity-e.quantity)}var Kt=(n,s)=>n.data.purchases.filter(t=>t.cigar_id===s).sort((t,e)=>(e.received_on??e.created_at).localeCompare(t.received_on??t.created_at));function Yt(n,s,t){return t==="smoked"?s.smoked_count-n.data.reviews.filter(e=>e.purchase_id===s.id).length:t==="given_away"?s.given_away_count:s.written_off_count??0}function or(n,s,t,e){if(e<0)return[{action:"smoked",quantity:-e}];if(e===0)return[];let i=pe(n,s,t.cigar_id)[0];if(i)return[{action:"moved_here",quantity:e,holding_id:i.id}];let r=Object.keys(t.holdings).map(a=>n.holdings.get(a)?.purchase_id).find(Boolean);return[{action:"quantity",quantity:e,purchase_id:r??Kt(n,t.cigar_id)[0]?.id??null}]}function Ue(n,s){if(s===0)return!0;let t=s<0?ce:he;return n.resolutions.length>0&&n.resolutions.every(e=>t.includes(e.action)&&e.quantity>=1)&&n.resolutions.reduce((e,i)=>e+i.quantity,0)===Math.abs(s)}var Ai=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_error:{state:!0},_busy:{state:!0}}}render(){let t=this.index.humidors.get(this.humidorId),e=qe(this.index,this.humidorId),i=De(this.index,this.humidorId).filter(a=>a.status!=="open").sort((a,o)=>(o.applied_at??"").localeCompare(a.applied_at??"")),r=nr(this.index);return l`
      <div class="row summary">
        <span class="grow muted">${t?.name??i[0]?.humidor_name??""}</span>
      </div>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${e?l`<div class="card row">
            <span class="grow">A count is open (${It(e)}, started ${Nt(this.hass,e.started_at)}).</span>
            <button class="primary" @click=${()=>f(this,{view:"count",id:e.id})}>Resume</button>
          </div>`:h}
      ${i.length?i.map(a=>this.renderCount(a,a.id===r?.id)):l`<p class="muted">No counts yet.</p>`}
    `}renderCount(t,e){return l`<div class="card ${t.status==="undone"?"undone":""}">
      <div class="row">
        <div class="grow">
          <h2>${Ft(this.hass,t.applied_at)}</h2>
          <div class="muted">
            ${It(t)} · ${t.rows_checked} ${t.rows_checked===1?"row":"rows"} checked
            ${t.applied_by_name?l` · ${t.applied_by_name}`:h}
          </div>
        </div>
        ${t.status==="undone"?l`<span class="chip">Undone</span>`:l`<span class="chip">${t.differences.length?`${t.differences.length} off`:"All matched"}</span>`}
      </div>
      ${t.differences.map(i=>this.renderDifference(i))}
      ${e?l`<div class="actions">
            <button class="danger" ?disabled=${this._busy} @click=${()=>this.undo(t)}>Undo this count</button>
          </div>`:h}
    </div>`}renderDifference(t){let e=this.index.humidors.get(this.humidorId);return l`<div class="diff">
      <div class="row">
        <span class="grow">${t.cigar}</span>
        <span class="muted">${t.expected} → ${t.counted}</span>
      </div>
      <div class="muted">
        ${it(t.shelf,t.compartment,e)}${t.found?" \xB7 found":""}${t.moved_in?` \xB7 ${t.moved_in} moved here in this count`:""}
      </div>
      ${t.resolutions.length?l`<ul>
            ${t.resolutions.map(i=>l`<li>${this.partText(i)}</li>`)}
          </ul>`:h}
    </div>`}partText(t){let e=`${t.quantity} ${t.quantity===1?"stick":"sticks"}`;switch(t.action){case"smoked":return`${e} smoked without a review${t.on?`, ${t.on}`:""}`;case"given_away":return`${e} given away${t.to?` to ${t.to}`:""}`;case"written_off":return`${e} written off (${t.reason??"unknown"})`;case"moved":return`${e} moved to ${t.humidor??"another humidor"}${t.shelf?` \xB7 ${it(t.shelf,t.compartment??null)}`:""}`;case"moved_here":{let i=t.from_spot;return`${e} moved here from ${i?`${i.humidor??""}${i.shelf?` \xB7 ${it(i.shelf,i.compartment)}`:""}`:"elsewhere"}`}case"still_here":return`${e} still here, no longer ${(ue[t.from??""]??"").toLowerCase()}`;case"quantity":return`${e} more than the purchase said; quantity raised`}return e}async undo(t){if(confirm("Undo this count? Every stick it changed goes back to how it was before.")){this._busy=!0,this._error="";try{await et.undo(this.hass,t.id)}catch(e){this._error=y(e)}finally{this._busy=!1}}}static{this.styles=[C,x`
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
    `]}};k("vitola-count-history",Ai);var We=l`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" /></svg>`,Ri=class extends ${constructor(){super(...arguments);this._step=0;this._error="";this._busy=!1;this._finder=!1;this._query="";this._seq=0;this._loaded="";this.recount=async()=>{let t=this._view;if(!t)return;let e=t.changed;if(this._busy=!0,await this.call(()=>et.refresh(this.hass,t.count.id))){let i=this._view.count,a=this.steps(i).findIndex(o=>e.some(d=>d.shelf===o.shelf&&d.compartment===o.compartment));a>=0&&this.goTo(a)}this._busy=!1};this.apply=async()=>{let t=this._view;if(t){this._busy=!0,this._error="";try{this._done=await et.apply(this.hass,t.count.id)}catch(e){this._error=y(e),await this.fetch(!1)}finally{this._busy=!1}}};this.discard=async()=>{let t=this._view;if(!(!t||!confirm("Discard this count? Nothing in stock has changed.")))try{await et.discard(this.hass,t.count.id),f(this,{view:"humidors"},!0)}catch(e){this._error=y(e)}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},countId:{attribute:!1},_view:{state:!0},_step:{state:!0},_error:{state:!0},_busy:{state:!0},_finder:{state:!0},_query:{state:!0},_done:{state:!0}}}willUpdate(t){t.has("countId")&&this.countId!==this._loaded?(this._loaded=this.countId,this._view=void 0,this._done=void 0,this.fetch(!0)):t.has("index")&&this._view&&!this._done&&this.fetch(!1)}async fetch(t){await this.call(()=>et.get(this.hass,this.countId),t)}async call(t,e=!1){let i=++this._seq;try{let r=await t();return i===this._seq&&(this._view=r,e&&(this._step=Math.min(r.count.step,this.steps(r.count).length))),this._error="",!0}catch(r){return this._error=y(r),i===this._seq&&r?.code==="not_found"&&(this._view=void 0),!1}}get humidor(){return this._view?this.index.humidors.get(this._view.count.humidor_id):void 0}steps(t){let e=this.index.humidors.get(t.humidor_id);return e?Pi(e,t):[]}edit(t){let e=this._view;if(!e)return;let i=e.count.rows.map(r=>{let a=t.find(o=>o.row.id===r.id);return a?{...r,..."counted"in a?{counted:a.counted??null}:{},...a.resolutions?{resolutions:a.resolutions}:{}}:r});this._view={...e,count:{...e.count,rows:i}},this.call(()=>et.set(this.hass,e.count.id,t.map(({row:r,...a})=>({id:r.id,...a}))))}setCount(t,e){this.edit([{row:t,counted:Math.max(0,e)}])}goTo(t){let e=this._view;e&&(this._step=t,this._finder=!1,window.scrollTo?.({top:0}),this.call(()=>et.set(this.hass,e.count.id,[],t)))}render(){if(this._done)return this.renderDone(this._done);let t=this._view;if(!t)return this._error?l`<div class="error-box">${this._error}</div>
            <button @click=${()=>f(this,{view:"humidors"},!0)}>Back to humidors</button>`:l`<p class="muted">Loading…</p>`;let e=t.count;if(e.status!=="open")return l`<div class="card">
        <p>This count is finished.</p>
        <button @click=${()=>f(this,{view:"count-history",humidorId:e.humidor_id})}>Past counts</button>
      </div>`;let i=this.humidor;if(!i)return l`<div class="card">
        <p>The humidor of this count is gone.</p>
        <button class="danger" @click=${this.discard}>Discard count</button>
      </div>`;let r=Pi(i,e),a=Math.min(this._step,r.length);return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${t.changed.length?this.renderChanged(t.changed,i):h}
      ${a<r.length?this.renderStep(e,i,r,a):this.renderReview(e,i,r)}
      <div class="leave">
        <button class="link" @click=${()=>f(this,{view:"humidors"})}>Leave for later</button>
        <button class="link danger" @click=${this.discard}>Discard count</button>
      </div>
    `}renderChanged(t,e){return l`<div class="card warn" role="alert">
      <h2>Stock changed since you started</h2>
      <p class="muted">These were smoked, moved or added while the count was open. Count them again before applying.</p>
      <ul>
        ${t.map(i=>l`<li>${i.cigar} · ${it(i.shelf,i.compartment,e)}: ${i.before} → ${i.after}</li>`)}
      </ul>
      <button class="primary" ?disabled=${this._busy} @click=${this.recount}>Count these again</button>
    </div>`}renderStep(t,e,i,r){let a=i[r],o=Mi(t,a).sort((u,m)=>b(this.index.cigars.get(u.cigar_id)).localeCompare(b(this.index.cigars.get(m.cigar_id)))),d=o.filter(u=>u.counted==null),c=t.rows.filter(u=>u.counted!=null).length;return l`
      <div class="card head">
        <div class="row">
          <div class="grow">
            <div class="muted">${e.name} · ${It(t)}</div>
            <h2>${it(a.shelf,a.compartment,e)}</h2>
          </div>
          <span class="chip">${r+1} of ${i.length}</span>
        </div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax=${i.length} aria-valuenow=${r+1}>
          <span style="width:${(r+1)/i.length*100}%"></span>
        </div>
        <div class="muted small">${c} of ${t.rows.length} rows counted</div>
      </div>
      <div class="card">
        ${o.length?o.map(u=>this.renderRow(u)):l`<p class="muted">Vitola lists nothing here. Anything you find, add below.</p>`}
        <div class="spot-actions">
          ${d.length?l`<button class="primary wide" @click=${()=>this.edit(d.map(u=>({row:u,counted:u.expected})))}>
                ${We} All correct here
              </button>`:h}
          <button class="wide" @click=${()=>this._finder=!this._finder} aria-expanded=${this._finder?"true":"false"}>
            Add a found cigar
          </button>
        </div>
        ${this._finder?this.renderFinder(t,a):h}
      </div>
      <div class="bottom">
        <button ?disabled=${r===0} @click=${()=>this.goTo(r-1)}>Back</button>
        <button class="primary" @click=${()=>this.goTo(r+1)}>
          ${r+1<i.length?"Next":"Review"}
        </button>
      </div>
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),i=ht(e),r=t.counted!=null&&t.counted===t.expected,a=t.counted!=null?t.counted-t.expected:0,o=t.counted??t.expected;return l`<div class="crow ${t.counted==null?"":r?"is-ok":"is-diff"}">
      <div class="row">
        ${i?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${i}></vitola-photo>`:l`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${b(e)}${t.found?l` <span class="chip">found</span>`:h}</div>
          <div class="muted">
            ${e&&at(this.hass,e)?l`${at(this.hass,e)} · `:h}expected ${t.expected}
            ${t.counted!=null&&!r?l` · <span class="bad">${a>0?"+":"\u2212"}${Math.abs(a)}</span>`:h}
          </div>
        </div>
        ${t.found&&!t.expected?l`<button class="link" aria-label="Remove" @click=${()=>this.removeRow(t)}>Remove</button>`:h}
      </div>
      <div class="controls">
        <button
          class="tick"
          aria-pressed=${r?"true":"false"}
          @click=${()=>this.edit([{row:t,counted:r?null:t.expected}])}
        >
          ${We} Correct
        </button>
        <div class="stepper" role="group" aria-label="Counted">
          <button aria-label="One fewer" ?disabled=${o<=0} @click=${()=>this.setCount(t,o-1)}>−</button>
          <input
            type="number"
            inputmode="numeric"
            min="0"
            aria-label="Counted"
            .value=${t.counted==null?"":String(t.counted)}
            placeholder=${String(t.expected)}
            @change=${d=>{let c=d.target.value;this.edit([{row:t,counted:c===""?null:Math.max(0,parseInt(c,10)||0)}])}}
          />
          <button aria-label="One more" @click=${()=>this.setCount(t,o+1)}>+</button>
        </div>
      </div>
    </div>`}async removeRow(t){let e=this._view;e&&await this.call(()=>et.removeRow(this.hass,e.count.id,t.id))}renderFinder(t,e){let i=this._query.trim().toLowerCase(),r=new Set(Mi(t,e).map(o=>o.cigar_id)),a=this.index.data.cigars.filter(o=>!r.has(o.id)).map(o=>({c:o,elsewhere:pe(this.index,t,o.id).reduce((d,c)=>d+c.quantity,0)})).filter(({c:o})=>!i||b(o).toLowerCase().includes(i)).sort((o,d)=>+(d.elsewhere>0)-+(o.elsewhere>0)||b(o.c).localeCompare(b(d.c))).slice(0,30);return l`<div class="finder">
      <input
        type="search"
        placeholder="Find a cigar"
        aria-label="Find a cigar"
        .value=${this._query}
        @input=${o=>this._query=o.target.value}
      />
      ${a.map(({c:o,elsewhere:d})=>l`<button class="pick" @click=${()=>this.addFound(e,o.id)}>
          <span class="grow">${b(o)}</span>
          <span class="muted">${d?`${d} elsewhere`:"none in stock"}</span>
        </button>`)}
      <p class="muted">
        Not in Vitola?
        <button class="link" @click=${()=>f(this,{view:"purchase",humidorId:t.humidor_id})}>Add purchase</button>
        — put it on ${it(e.shelf,e.compartment,this.humidor)}; the count will ask for it again.
      </p>
    </div>`}async addFound(t,e){let i=this._view;i&&(this._finder=!1,this._query="",await this.call(()=>et.addRow(this.hass,i.count.id,t.shelf,t.compartment,e,1)))}updated(){let t=this._view;if(!t||t.count.status!=="open"||this._done)return;let e=this.steps(t.count);if(this._step<e.length)return;let i=je(t.count),r=t.count.rows.filter(a=>a.counted!=null).map(a=>({row:a,n:$t(a,i)})).filter(({row:a,n:o})=>o!==0&&!Ue(a,o)).map(({row:a,n:o})=>this.kindFits(a,o)?a.resolutions.length===1?{row:a,resolutions:[{...a.resolutions[0],quantity:Math.abs(o)}]}:null:{row:a,resolutions:or(this.index,t.count,a,o)}).filter(a=>a!==null);r.length&&this.edit(r)}kindFits(t,e){let i=e<0?ce:he;return t.resolutions.length>0&&t.resolutions.every(r=>i.includes(r.action))}renderReview(t,e,i){let r=je(t),a=t.rows.filter(p=>p.counted==null),o=p=>i.findIndex(v=>v.shelf===p.shelf&&v.compartment===p.compartment),d=t.rows.filter(p=>p.counted!=null&&$t(p,r)!==0).sort((p,v)=>o(p)-o(v)),c=t.rows.filter(p=>p.counted!=null&&p.counted!==p.expected).length,u=t.rows.filter(p=>p.counted!=null&&$t(p,r)===0&&(r.get(p.id)??0)>0),m=!a.length&&d.every(p=>Ue(p,$t(p,r)))&&!this._view?.changed.length,g=i.findIndex(p=>a.some(v=>v.shelf===p.shelf&&v.compartment===p.compartment));return l`
      <div class="card head">
        <div class="muted">${e.name} · ${It(t)} · started ${Nt(this.hass,t.started_at)}</div>
        <h2>Review</h2>
        <div class="muted">${t.rows.length} rows · ${c} ${c===1?"difference":"differences"}</div>
      </div>
      ${a.length?l`<div class="card warn">
            ${a.length} ${a.length===1?"row isn't":"rows aren't"} counted yet.
            <button class="link" @click=${()=>this.goTo(Math.max(0,g))}>Go there</button>
          </div>`:h}
      ${!d.length&&!a.length?l`<div class="card ok-card">
            <h2>${We} Everything matches</h2>
            <p class="muted">Vitola agrees with your hand count. Saving records the count.</p>
          </div>`:h}
      ${d.map(p=>this.renderDiff(t,e,p,$t(p,r),r.get(p.id)??0))}
      ${u.length?l`<div class="card">
            <h3>Explained by moves in this count</h3>
            ${u.map(p=>l`<div class="muted">
                ${b(this.index.cigars.get(p.cigar_id))} · ${it(p.shelf,p.compartment,e)}: ${r.get(p.id)} moved here
              </div>`)}
          </div>`:h}
      <div class="bottom">
        <button @click=${()=>this.goTo(Math.max(0,i.length-1))}>Back</button>
        <button class="primary" ?disabled=${!m||this._busy} @click=${this.apply}>
          ${d.length?"Apply count":"Save count"}
        </button>
      </div>
    `}renderDiff(t,e,i,r,a){let o=this.index.cigars.get(i.cigar_id),d=i.resolutions,c=d.reduce((g,p)=>g+p.quantity,0),u=Ue(i,r),m=g=>this.edit([{row:i,resolutions:g}]);return l`<div class="card diff">
      <div class="row">
        <div class="grow">
          <div class="name">${b(o)}</div>
          <div class="muted">
            ${it(i.shelf,i.compartment,e)} · expected ${i.expected}, counted ${i.counted}
            ${a?l` · ${a} moved here`:h}
          </div>
        </div>
        <span class="chip ${r<0?"minus":"plus"}">${Math.abs(r)} ${r<0?"missing":"extra"}</span>
      </div>
      <h3>${r<0?"What happened to them?":"Where did they come from?"}</h3>
      ${d.map((g,p)=>this.renderPart(t,i,r,g,p,m))}
      ${u?h:l`<div class="bad small">Reasons cover ${c} of ${Math.abs(r)}.</div>`}
      ${Math.abs(r)>1&&d.length<Math.abs(r)?l`<button class="link" @click=${()=>m(this.split(d,r))}>Split over another reason</button>`:h}
    </div>`}split(t,e){let i=t.map(c=>({...c})),r=i.reduce((c,u)=>u.quantity>c.quantity?u:c,i[0]);r&&r.quantity>1&&(r.quantity-=1);let a=new Set(i.map(c=>c.action)),o=e<0?ce:he,d=o.find(c=>!a.has(c))??o[0];return[...i,{action:d,quantity:r&&r.quantity>=1?1:Math.abs(e)}]}renderPart(t,e,i,r,a,o){let d=e.resolutions,c=m=>o(d.map((g,p)=>p===a?{...g,...m}:g)),u=i<0?ce:he;return l`<div class="part">
      ${d.length>1?l`<div class="row">
            <div class="stepper small" role="group" aria-label="Sticks">
              <button aria-label="One fewer" ?disabled=${r.quantity<=1} @click=${()=>c({quantity:r.quantity-1})}>−</button>
              <span class="qty">${r.quantity}</span>
              <button aria-label="One more" @click=${()=>c({quantity:r.quantity+1})}>+</button>
            </div>
            <span class="grow muted">${r.quantity===1?"stick":"sticks"}</span>
            <button class="link" @click=${()=>o(d.filter((m,g)=>g!==a))}>Remove</button>
          </div>`:h}
      ${A(u,r.action,m=>m&&c(this.fresh(t,e,m,r.quantity)),{clearable:!1,label:m=>ue[m]})}
      ${this.renderDetails(t,e,r,c,o,a)}
    </div>`}fresh(t,e,i,r){let a={action:i,quantity:r};if(i==="moved_here"&&(a.holding_id=pe(this.index,t,e.cigar_id)[0]?.id??null),i==="quantity"){let o=Object.keys(e.holdings).map(d=>this.index.holdings.get(d)?.purchase_id).find(Boolean);a.purchase_id=o??Kt(this.index,e.cigar_id)[0]?.id??null}if(i==="still_here"){let o=Kt(this.index,e.cigar_id).find(d=>["smoked","given_away","written_off"].some(c=>Yt(this.index,d,c)>0));a.purchase_id=o?.id??null,a.from=o?["smoked","given_away","written_off"].find(d=>Yt(this.index,o,d)>0)??null:null}if(i==="written_off"&&(a.reason="unknown"),i==="moved"){let o=this.index.data.humidors.find(d=>d.id!==t.humidor_id&&!d.archived);a.humidor_id=o?.id??t.humidor_id}return a}renderDetails(t,e,i,r,a,o){let d=c=>l`<label class="field">
      ${c}
      <input type="date" .value=${i.on??""} @change=${u=>r({on:u.target.value||null})} />
    </label>`;switch(i.action){case"smoked":return l`<div class="fields">${d("Smoked on (optional)")}</div>
          <div class="muted small">Counts as smoked; no review is made.</div>`;case"given_away":return l`<div class="fields">
          <label class="field">
            To (optional)
            <input .value=${i.to??""} @change=${c=>r({to:c.target.value})} />
          </label>
          ${d("On (optional)")}
        </div>`;case"written_off":return l`${A(["lost","damaged","unknown"],i.reason??"unknown",c=>c&&r({reason:c}),{clearable:!1})}
          <div class="fields">${d("Noticed on (optional)")}</div>
          <div class="muted small">Written off: still bought and paid for, never counted as smoked.</div>`;case"moved":return this.renderMoveTo(t,e,i,r);case"moved_here":return this.renderMoveFrom(t,e,i,r,a,o);case"still_here":return this.renderStillHere(e,i,r);case"quantity":{let c=Kt(this.index,e.cigar_id);return l`<label class="field">
            Purchase
            <select @change=${u=>r({purchase_id:u.target.value})}>
              ${c.map(u=>l`<option value=${u.id} ?selected=${u.id===i.purchase_id}>${this.purchaseText(u.id)}</option>`)}
            </select>
          </label>
          <div class="muted small">Its quantity goes up. The total paid stays, so the price per stick falls.</div>`}}}purchaseText(t){let e=this.index.purchases.get(t);if(!e)return"";let i=e.store_id?this.index.stores.get(e.store_id)?.name:"",r=e.received_on??e.ordered_on??e.created_at.slice(0,10);return[`${e.quantity} bought`,D(this.hass,r),i].filter(Boolean).join(" \xB7 ")}renderMoveTo(t,e,i,r){let a=[];for(let c of this.index.data.humidors.filter(u=>!u.archived||u.id===t.humidor_id)){let u=(m,g)=>{if(c.id===t.humidor_id&&m===e.shelf&&g===e.compartment)return;let p=Fe(t,c.id,m);a.push({value:JSON.stringify([c.id,m,g]),text:`${c.name}${m?` \xB7 ${it(m,g)}`:""}${p?" (in this count)":""}`,inCount:p})};u(null,null);for(let m of c.shelves){u(m,null);for(let g of c.compartments?.[m]??[])u(m,g)}}let o=JSON.stringify([i.humidor_id??null,i.shelf||null,i.shelf&&i.compartment||null]),d=a.find(c=>c.value===o);return l`<label class="field">
        Moved to
        <select
          @change=${c=>{let[u,m,g]=JSON.parse(c.target.value);r({humidor_id:u,shelf:m,compartment:g})}}
        >
          ${d?h:l`<option selected disabled value="">Pick where</option>`}
          ${a.map(c=>l`<option value=${c.value} ?selected=${c.value===o}>${c.text}</option>`)}
        </select>
      </label>
      ${d?.inCount?l`<div class="muted small">Count them there too; that row needs no reason then.</div>`:h}`}renderMoveFrom(t,e,i,r,a,o){let d=je(t),c=pe(this.index,t,e.cigar_id),u=t.rows.filter(g=>g.id!==e.id&&g.cigar_id===e.cigar_id&&$t(g,d)<0),m=g=>{let p=this.index.holdings.get(g);return p?`${this.index.humidors.get(p.humidor_id)?.name??""}${p.shelf?` \xB7 ${it(p.shelf,p.compartment??null)}`:""} \xB7 ${p.quantity} there`:""};return!c.length&&!u.length?l`<div class="muted small">This cigar has no stock anywhere else. Pick "Still here" or "Bought more".</div>`:l`<label class="field">
      Came from
      <select
        @change=${g=>{let p=g.target.value;if(p.startsWith("row:")){let v=t.rows.find(H=>H.id===p.slice(4)),E=-$t(v,d),T=Math.min(i.quantity,E),I=[{action:"moved",quantity:T,humidor_id:t.humidor_id,shelf:e.shelf,compartment:e.compartment}];E>T&&I.push({action:"smoked",quantity:E-T}),this.edit([{row:v,resolutions:I},{row:e,resolutions:e.resolutions.filter((H,_)=>_!==o)}])}else r({holding_id:p})}}
      >
        ${i.holding_id?h:l`<option selected disabled value="">Pick where</option>`}
        ${u.map(g=>l`<option value=${`row:${g.id}`}>
            ${it(g.shelf,g.compartment,this.humidor)} (${-$t(g,d)} short in this count)
          </option>`)}
        ${c.map(g=>l`<option value=${g.id} ?selected=${g.id===i.holding_id}>${m(g.id)}</option>`)}
      </select>
    </label>`}renderStillHere(t,e,i){let r=["smoked","given_away","written_off"],a=Kt(this.index,t.cigar_id).filter(c=>r.some(u=>Yt(this.index,c,u)>0));if(!a.length)return l`<div class="muted small">No stick of this cigar is marked smoked, given away or written off that could be taken back.</div>`;let o=this.index.purchases.get(e.purchase_id??"")??a[0],d=r.filter(c=>Yt(this.index,o,c)>0);return l`<label class="field">
        Purchase
        <select @change=${c=>i({purchase_id:c.target.value,from:null})}>
          ${a.map(c=>l`<option value=${c.id} ?selected=${c.id===o.id}>${this.purchaseText(c.id)}</option>`)}
        </select>
      </label>
      <div class="muted small">It was marked as</div>
      ${A(d,e.from??null,c=>i({purchase_id:o.id,from:c}),{clearable:!1,label:c=>`${ue[c]??c} (${Yt(this.index,o,c)})`})}
      ${e.from==null?l`<div class="bad small">Pick one.</div>`:h}
      <div class="muted small">A smoke that has a review stays smoked.</div>`}renderDone(t){let e=t.differences.length;return l`<div class="card ok-card">
      <h2>${We} Count ${e?"applied":"saved"}</h2>
      <p>
        ${t.rows_checked} ${t.rows_checked===1?"row":"rows"} checked,
        ${e?`${e} ${e===1?"difference":"differences"} put right`:"everything matched"}.
        ${t.humidor_name} now matches your hand count.
      </p>
      <div class="actions">
        <button @click=${()=>f(this,{view:"count-history",humidorId:t.humidor_id},!0)}>Past counts</button>
        <button class="primary" @click=${()=>f(this,{view:"humidors"},!0)}>Done</button>
      </div>
    </div>`}static{this.styles=[C,x`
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
    `]}};k("vitola-count-view",Ri);var Mn=["cabinet","desktop","tupperdor","coolerdor","walk_in","other"],An=["none","boveda_62","boveda_65","boveda_69","boveda_72","beads","active"],lr=()=>({name:"",type:"cabinet",capacity:null,shelves:[],compartments:{},humidity_entity:null,temperature_entity:null,target_humidity_min:65,target_humidity_max:72,out_of_range_minutes:30,humidification:"none",humidification_changed_on:null,humidification_interval_days:60,notes:"",archived:!1}),Ni=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this._comps=[];this.addShelf=()=>{this._comps=[...this._comps,[]],this.set("shelves",[...this._v.shelves,""])};this.save=async()=>{let t=[],e={};this._v.shelves.forEach((r,a)=>{let o=r.trim();if(!o)return;t.push(o);let d=(this._comps[a]??[]).map(c=>c.trim()).filter(Boolean);d.length&&(e[o]=d)});let i={...this._v,shelves:t,compartments:e};if(!i.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.humidorId?await w.update(this.hass,"humidor",this.humidorId,i):await w.create(this.hass,"humidor",i),F(this)}catch(r){this._error=y(r)}finally{this._busy=!1}};this.deleteHumidor=async()=>{if(!(!this.humidorId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await w.remove(this.hass,"humidor",this.humidorId),F(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0},_comps:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.humidorId?this.index.humidors.get(this.humidorId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...a}=t;this._v={...lr(),...a,shelves:[...t.shelves],compartments:{...t.compartments??{}}},this._comps=t.shelves.map(o=>[...t.compartments?.[o]??[]])}else this._v=lr()}set(t,e){this._v={...this._v,[t]:e}}sensors(t){return Object.values(this.hass.states).filter(e=>e.entity_id.startsWith("sensor.")&&e.attributes.device_class===t).map(e=>({id:e.entity_id,name:e.attributes.friendly_name||e.entity_id})).sort((e,i)=>e.name.localeCompare(i.name))}entitySelect(t,e,i){let r=this._v[t],a=this.sensors(i);return r&&!a.some(o=>o.id===r)&&a.unshift({id:r,name:r}),l`<label class="field wide">
      ${e}
      <select @change=${o=>this.set(t,o.target.value||null)}>
        <option value="" ?selected=${!r}>None</option>
        ${a.map(o=>l`<option value=${o.id} ?selected=${o.id===r}>${o.name}</option>`)}
      </select>
    </label>`}number(t,e,i=""){let r=this._v[t];return l`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        min="0"
        placeholder=${i}
        .value=${r==null?"":String(r)}
        @input=${a=>{let o=a.target.value;this.set(t,o===""?t==="capacity"?null:0:Number(o))}}
      />
    </label>`}render(){let t=this._v,e=!!this.humidorId;return l`
      <div class="card">
        <div class="fields">
          <label class="field">
            Name *
            <input .value=${t.name} placeholder="Cabinet" @input=${i=>this.set("name",i.target.value)} />
          </label>
          <label class="field">
            Type
            <select @change=${i=>this.set("type",i.target.value)}>
              ${Mn.map(i=>l`<option value=${i} ?selected=${i===t.type}>${S(i)}</option>`)}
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
        ${t.shelves.map((i,r)=>l`<div class="shelf">
            <div class="row">
              <input
                class="grow"
                .value=${i}
                placeholder="Shelf name"
                @input=${a=>{let o=[...t.shelves];o[r]=a.target.value,this.set("shelves",o)}}
              />
              <button class="link" ?disabled=${r===0} aria-label="Move up" @click=${()=>this.moveShelf(r,-1)}>↑</button>
              <button class="link danger" aria-label="Remove shelf" @click=${()=>this.removeShelf(r)}>✕</button>
            </div>
            ${(this._comps[r]??[]).map((a,o)=>l`<div class="row compartment">
                <span class="muted" aria-hidden="true">›</span>
                <input
                  class="grow"
                  .value=${a}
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
              ${An.map(i=>l`<option value=${i} ?selected=${i===t.humidification}>${S(i).replace("Boveda ","Boveda ")}</option>`)}
            </select>
          </label>
          ${t.humidification!=="none"&&t.humidification!=="active"?l`<label class="field">
                Last changed
                <input
                  type="date"
                  .value=${t.humidification_changed_on??""}
                  @input=${i=>this.set("humidification_changed_on",i.target.value||null)}
                />
              </label>
              <div class="field">
                &nbsp;
                <button @click=${()=>this.set("humidification_changed_on",qt())}>Changed today</button>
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

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${e?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteHumidor}>Delete</button>`:h}
        <span class="grow"></span>
        <button @click=${()=>F(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${e?"Save":"Add humidor"}</button>
      </div>
    `}moveShelf(t,e){let i=[...this._v.shelves];[i[t+e],i[t]]=[i[t],i[t+e]];let r=[...this._comps];[r[t+e],r[t]]=[r[t]??[],r[t+e]??[]],this._comps=r,this.set("shelves",i)}removeShelf(t){this._comps=this._comps.filter((e,i)=>i!==t),this.set("shelves",this._v.shelves.filter((e,i)=>i!==t))}setComps(t,e){let i=[...this._comps];for(;i.length<=t;)i.push([]);i[t]=e,this._comps=i}addComp(t){this.setComps(t,[...this._comps[t]??[],""])}setComp(t,e,i){this.setComps(t,(this._comps[t]??[]).map((r,a)=>a===e?i:r))}moveComp(t,e){let i=[...this._comps[t]??[]];[i[e-1],i[e]]=[i[e],i[e-1]],this.setComps(t,i)}removeComp(t,e){this.setComps(t,(this._comps[t]??[]).filter((i,r)=>r!==e))}static{this.styles=[C,x`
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
    `]}};k("vitola-humidor-form",Ni);var dr=n=>[...n.values()].sort((s,t)=>s.name.localeCompare(t.name));function cr(n,s){let t=new Map;for(let e of[...s.shelves,""]){let i=new Map([["",new Map]]);for(let r of oe(s,e))i.set(r,new Map);t.set(e,i)}for(let e of n.holdingsIn(s.id)){let i=n.cigarOf(e);if(!i)continue;let r=t.get(e.shelf??"")??t.get(""),a=r.get(e.compartment??"")??r.get(""),o=a.get(i.id)??{cigarId:i.id,name:b(i),count:0,aging:null};o.count+=e.quantity;let d=n.purchases.get(e.purchase_id);o.aging=Oe([o.aging,d?ut(d):null]),a.set(i.id,o)}return[...t.entries()].filter(([e,i])=>e!==""||i.get("").size).map(([e,i])=>({name:e,loose:dr(i.get("")),compartments:[...i.entries()].filter(([r])=>r!=="").map(([r,a])=>({name:r,lines:dr(a)}))}))}var hr=(n,s)=>n.holdingsIn(s.id).reduce((t,e)=>t+e.quantity,0);function ur(n,s){if(!s.humidity_entity)return null;let t=parseFloat(n[s.humidity_entity]?.state??"");return{value:t,out:!isNaN(t)&&(t<s.target_humidity_min||t>s.target_humidity_max)}}function pr(n,s){if(!s.temperature_entity)return null;let t=n[s.temperature_entity];return{value:parseFloat(t?.state??""),unit:t?.attributes.unit_of_measurement??""}}var Oi=class extends ${constructor(){super(...arguments);this._open=!1;this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidor:{attribute:!1},_open:{state:!0},_busy:{state:!0},_error:{state:!0}}}render(){let t=this.humidor,e=qe(this.index,t.id),i=rr(this.index,t.id);return l`
      <div class="row bar">
        <span class="muted grow">
          ${e?l`Count open since ${Nt(this.hass,e.started_at)}`:i?l`Last counted ${Nt(this.hass,i.applied_at)}${i.shelf?` (${i.shelf})`:""}`:"Never counted"}
        </span>
        ${e?l`<button class="primary" @click=${()=>f(this,{view:"count",id:e.id})}>Resume count</button>`:l`<button aria-expanded=${this._open?"true":"false"} @click=${()=>this._open=!this._open}>Count</button>`}
      </div>
      ${this._open&&!e?l`<div class="sheet" role="menu">
            <p class="muted">Count what's really there, shelf by shelf. Nothing changes until you apply it.</p>
            <button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(null)}>
              Whole humidor
            </button>
            ${t.shelves.map(r=>l`<button class="choice" role="menuitem" ?disabled=${this._busy} @click=${()=>this.start(r)}>
                Shelf ${r}
              </button>`)}
            ${i||this.index.data.counts?.some(r=>r.humidor_id===t.id&&r.status!=="open")?l`<button class="link" @click=${()=>f(this,{view:"count-history",humidorId:t.id})}>
                  Past counts
                </button>`:h}
            ${this._error?l`<div class="error-box">${this._error}</div>`:h}
          </div>`:h}
      ${e?l`<div class="muted small">${It(e)} · ${e.rows.filter(r=>r.counted!=null).length} of ${e.rows.length} counted</div>`:h}
    `}async start(t){this._busy=!0,this._error="";try{let{count:e}=await et.start(this.hass,this.humidor.id,t);f(this,{view:"count",id:e.id})}catch(e){this._error=y(e)}finally{this._busy=!1}}static{this.styles=[C,x`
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
    `]}};k("vitola-count-start",Oi);var zi=class extends ${constructor(){super(...arguments);this._climate=new Map;this._ready=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},shelf:{attribute:!1},_climate:{state:!0},_ready:{state:!0}}}willUpdate(t){if(t.has("index"))for(let e of this.index.data.humidors){if(e.archived||!e.humidity_entity)continue;let i=[e.humidity_entity,e.target_humidity_min,e.target_humidity_max].join("|");this._climate.get(e.id)?.key!==i&&(this._climate.set(e.id,{key:i,line:""}),Wt.history(this.hass,e.id,"7d",!1).then(r=>{this._climate=new Map(this._climate).set(e.id,{key:i,line:Js(r)})}).catch(()=>{}))}}firstUpdated(){this.renderRoot.querySelector(".marked")?.scrollIntoView({block:"center"})}render(){if(this.humidorId)return this.renderOne(this.humidorId);let t=this.index.data.humidors.filter(o=>!o.archived);if(!t.length)return l`<div class="card empty">
        <h2>Start with a humidor</h2>
        <p class="muted">
          Add your humidor, link its humidity and temperature sensors, then add the cigars in it.
        </p>
        <button class="primary" @click=${()=>f(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let e=this.index.data.holdings.reduce((o,d)=>o+d.quantity,0),i=this.index.data.holdings.filter(o=>{let d=this.index.purchases.get(o.purchase_id);return d&&ut(d)==="ready"}),r=this.index.data.holdings.some(o=>this.index.purchases.get(o.purchase_id)?.aging_goal),a=i.reduce((o,d)=>o+d.quantity,0);return l`
      <div class="row summary">
        <span class="muted grow">${e} sticks in ${t.length} ${t.length===1?"humidor":"humidors"}</span>
        ${e?l`<button class="link" @click=${()=>f(this,{view:"print"})}>Print list</button>`:h}
        <button class="link" @click=${()=>f(this,{view:"humidor-form"})}>Add humidor</button>
      </div>
      ${e?l`<button class="pick" @click=${()=>f(this,{view:"pick"})}>What should I smoke?</button>`:h}
      ${r||this._ready?l`<div class="segmented filter" role="group" aria-label="Show">
            <button aria-pressed=${String(!this._ready)} @click=${()=>this._ready=!1}>All</button>
            <button aria-pressed=${String(this._ready)} @click=${()=>this._ready=!0}>
              Ready to smoke${a?` (${a})`:""}
            </button>
          </div>`:h}
      ${this._ready?this.renderReady(i):t.map(o=>this.renderHumidor(o))}
    `}renderReady(t){if(!t.length)return l`<div class="card"><p class="muted">
        Nothing has reached its rest goal yet. Set a goal on a purchase (or a default on the cigar or in Settings)
        to see it here once it is ready.
      </p></div>`;let e=t.map(r=>({h:r,p:this.index.purchases.get(r.purchase_id),cigar:this.index.cigarOf(r)})).sort((r,a)=>(Vt(r.p)??"").localeCompare(Vt(a.p)??"")||b(r.cigar).localeCompare(b(a.cigar))),i=e.some(({cigar:r})=>ht(r));return l`<div class="card">
      ${e.map(({h:r,p:a,cigar:o})=>{let c=[this.index.humidors.get(r.humidor_id)?.name,r.shelf,r.compartment].filter(Boolean).join(" \xB7 "),u=ht(o);return l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>f(this,{view:"cigar",id:a.cigar_id})}
          @keydown=${m=>m.key==="Enter"&&f(this,{view:"cigar",id:a.cigar_id})}
        >
          ${i?u?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${u}></vitola-photo>`:l`<span class="thumb"></span>`:h}
          <span class="grow">
            ${b(o)}
            <span class="muted sub">${c} · ready since ${D(this.hass,Vt(a))}</span>
          </span>
          <span class="count">${r.quantity}</span>
        </div>`})}
    </div>`}renderOne(t){let e=this.index.humidors.get(t);if(!e)return St(this,"This humidor is no longer in Vitola","It was deleted, so the label or tag points nowhere now.");let i=this.shelf!=null&&!e.shelves.includes(this.shelf);return l`
      <div class="row summary">
        <span class="muted grow">${e.archived?"Archived humidor":""}</span>
        <button class="link" @click=${()=>f(this,{view:"humidors"},!0)}>All humidors</button>
      </div>
      ${i?l`<div class="card notice">
            ${e.name} has no shelf called “${this.shelf}” any more; it was renamed or removed. Here is the whole humidor.
          </div>`:h}
      ${this.renderHumidor(e)}
    `}renderHumidor(t){let e=hr(this.index,t);return l`<div class="card">
      <div class="row">
        <div class="grow">
          <h2>${t.name}</h2>
          ${S(t.type).toLowerCase()!==t.name.toLowerCase()?l`<span class="muted">${S(t.type)}</span>`:h}
        </div>
        <button class="link" @click=${()=>f(this,{view:"labels",humidorId:t.id})}>Labels</button>
        <button class="link" @click=${()=>f(this,{view:"humidor-form",id:t.id})}>Edit</button>
      </div>
      <div class="stats">
        ${this.renderHumidity(t)} ${this.renderTemperature(t)}
        <div class="stat">
          <span class="value">${e}${t.capacity?l`<small> / ${t.capacity}</small>`:h}</span>
          <span class="muted">sticks</span>
        </div>
      </div>
      ${t.humidity_entity||t.temperature_entity?l`<div class="row climate">
            <span class="muted grow">${this._climate.get(t.id)?.line??""}</span>
            <button class="link" @click=${()=>f(this,{view:"climate",id:t.id})}>Climate</button>
          </div>`:h}
      <vitola-count-start .hass=${this.hass} .index=${this.index} .humidor=${t}></vitola-count-start>
      ${cr(this.index,t).map(i=>l`
          ${t.shelves.length?l`<h3 class=${this.humidorId&&this.shelf!=null&&i.name===this.shelf?"marked":""}>${i.name||"No shelf"}</h3>`:h}
          ${i.loose.length||!i.compartments.length?this.renderLines(i.loose):h}
          ${i.compartments.map(r=>l`<div class="compartment">
              <h4>${r.name}</h4>
              ${this.renderLines(r.lines)}
            </div>`)}
        `)}
      <div class="actions">
        <button @click=${()=>f(this,{view:"purchase",humidorId:t.id})}>Add cigars here</button>
      </div>
    </div>`}renderLines(t){if(!t.length)return l`<div class="muted empty-shelf">Empty</div>`;let e=r=>ht(this.index.cigars.get(r.cigarId)),i=t.some(e);return t.map(r=>l`<div
          class="line"
          role="button"
          tabindex="0"
          @click=${()=>f(this,{view:"cigar",id:r.cigarId})}
          @keydown=${a=>a.key==="Enter"&&f(this,{view:"cigar",id:r.cigarId})}
        >
          ${i?e(r)?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${e(r)}></vitola-photo>`:l`<span class="thumb"></span>`:h}
          <span class="grow">${r.name} ${pt(r.aging)}</span><span class="count">${r.count}</span>
        </div>`)}renderHumidity(t){let e=ur(this.hass.states,t);if(!e)return h;let{value:i,out:r}=e;return l`<div class="stat">
      <span class="value ${r?"bad":""}">${isNaN(i)?"\u2014":`${Math.round(i)}%`}</span>
      <span class="muted">humidity · ${t.target_humidity_min}–${t.target_humidity_max}%</span>
    </div>`}renderTemperature(t){let e=pr(this.hass.states,t);if(!e)return h;let{value:i,unit:r}=e;return l`<div class="stat">
      <span class="value">${isNaN(i)?"\u2014":`${Math.round(i*10)/10}${r}`}</span>
      <span class="muted">temperature</span>
    </div>`}static{this.styles=[C,x`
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
      h3.marked {
        color: var(--primary-color);
        border-left: 4px solid var(--primary-color);
        padding-left: 8px;
      }
      .notice {
        color: var(--secondary-text-color);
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
    `]}};k("vitola-humidors-view",zi);function mr(n,s){return new Intl.DateTimeFormat("en-CA",{timeZone:n.config.time_zone}).format(new Date(s))}var Bi=class extends ${constructor(){super(...arguments);this._step="pick";this._error="";this._sent=0;this._total=0;this._cigars={};this._boxes={};this._ticks={};this._currency=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_step:{state:!0},_error:{state:!0},_sent:{state:!0},_total:{state:!0},_preview:{state:!0},_cigars:{state:!0},_boxes:{state:!0},_ticks:{state:!0},_currency:{state:!0},_result:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._session&&this._step!=="done"&&w.importCancel(this.hass,this._session).catch(()=>{})}async pick(t){let e=t.target,i=[...e.files??[]];if(e.value="",!!i.length){this._error="",this._step="upload",this._total=i.reduce((r,a)=>r+a.size,0),this._sent=0;try{this._session&&await w.importCancel(this.hass,this._session).catch(()=>{}),this._session=(await w.importStart(this.hass)).session;let r=0;for(let a of i)await w.importFile(this.hass,this._session,a,o=>this._sent=r+o),r+=a.size;this.start(await w.importPreview(this.hass,this._session))}catch(r){this._error=y(r),this._step="pick"}}}start(t){this._preview=t,this._currency=this.index.data.currency,this._cigars=Object.fromEntries(t.cigars.map(e=>[e.key,{cigarId:e.match,brand:e.brand,line:e.line,vitolaName:e.vitola_name,shape:e.shape}])),this._boxes=Object.fromEntries(t.boxes.map(e=>[e.key,{humidorId:e.match,shelf:null}])),this._ticks={},this._step="preview"}stockReason(t){if(t.quantity<1)return"None left";let e=this._cigars[t.cigar]?.cigarId;return e&&this.index.stock(e)>0?`${b(this.index.cigars.get(e))} already has sticks in Vitola`:""}smokeReason(t){let e=this._cigars[t.cigar]?.cigarId;if(!e||!t.smoked_at)return"";let i=mr(this.hass,t.smoked_at);return this.index.reviewsOf(e).some(a=>a.started_at&&mr(this.hass,a.started_at)===i)?"A review of this cigar on the same day is already in Vitola":""}ticked(t,e,i=!1){return i?!1:this._ticks[t]??!e}get chosen(){let t=this._preview,e=t.stock.filter(o=>this.ticked(o.key,this.stockReason(o),o.quantity<1)),i=t.smokes.filter(o=>this.ticked(o.key,this.smokeReason(o))),r=new Set([...e.map(o=>o.cigar),...i.map(o=>o.cigar)]),a=new Set(e.map(o=>o.box??""));return{stock:e,smokes:i,cigarKeys:r,boxKeys:a}}cigarFills(t,e){let i=this.index.cigars.get(e);if(!i)return[];let r=[];return!i.shape&&t.shape&&t.shape!=="other"&&r.push(`shape ${S(t.shape)}`),!i.vitola_name&&t.vitola_name&&r.push(`vitola name ${t.vitola_name}`),i.length_mm==null&&t.length_mm&&r.push(`length ${Dt(this.hass,t.length_mm)}`),i.ring_gauge==null&&t.ring_gauge&&r.push(`ring ${t.ring_gauge}`),!i.strength&&t.strength&&r.push(`strength ${S(t.strength)}`),!i.photo_ids.length&&!i.band_photo_id&&t.has_photo&&r.push("a photo"),r}async commit(){let{stock:t,smokes:e,cigarKeys:i,boxKeys:r}=this.chosen,a={currency:this._currency||null,boxes:Object.fromEntries([...r].map(o=>[o,{humidor_id:this._boxes[o]?.humidorId??null,shelf:this._boxes[o]?.shelf??null}])),cigars:Object.fromEntries([...i].map(o=>{let d=this._cigars[o];return[o,d.cigarId?{cigar_id:d.cigarId}:{brand:d.brand.trim(),line:d.line.trim(),vitola_name:d.vitolaName.trim(),shape:d.shape}]})),stock:t.map(o=>o.key),smokes:e.map(o=>o.key)};this._error="",this._step="saving";try{this._result=await w.importCommit(this.hass,this._session,a),this._step="done"}catch(o){this._error=y(o),this._step="preview"}}async undo(){if(this._result){this._error="";try{await w.importUndo(this.hass,this._result.id),f(this,{view:"settings"},!0)}catch(t){this._error=y(t)}}}render(){let t=this._error?l`<div class="error-box">${this._error}</div>`:h;switch(this._step){case"pick":return l`${t}${this.renderPick()}`;case"upload":{let e=this._total?Math.round(this._sent/this._total*100):0;return l`<div class="card"><p>Sending the backup… ${e}%</p><progress max="100" value=${e}></progress></div>`}case"preview":case"saving":return l`${t}${this.renderPreview()}`;case"done":return l`${t}${this.renderDone()}`}}renderPick(){return l`<div class="card">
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
    </div>`}renderPreview(){let t=this._preview,{stock:e,smokes:i,cigarKeys:r,boxKeys:a}=this.chosen,o=[...r].filter(p=>!this._cigars[p].cigarId).length,d=e.reduce((p,v)=>p+v.quantity,0),c=[...r].some(p=>!this._cigars[p].cigarId&&!this._cigars[p].brand.trim()),u=this._step==="saving",m=this.index.data.humidors.filter(p=>!p.archived),g=[...this.index.cigars.values()].sort((p,v)=>b(p).localeCompare(b(v)));return l`
      ${a.size?l`<div class="card">
            <h3>Humidors</h3>
            <p class="muted">Each My Humidor box is its own humidor. Send it to a new one or to one you already have.</p>
            ${t.boxes.filter(p=>a.has(p.key)).map(p=>{let v=this._boxes[p.key],E=v.humidorId?this.index.humidors.get(v.humidorId):void 0;return l`<div class="item">
                  <div class="row"><strong class="grow">${p.name}</strong><span class="muted">${p.size?`${p.size} sticks`:""}</span></div>
                  <div class="fields">
                    <label class="field">
                      Goes to
                      <select @change=${T=>this.setBox(p.key,{humidorId:T.target.value||null,shelf:null})}>
                        <option value="" ?selected=${!v.humidorId}>New humidor “${p.name}”</option>
                        ${m.map(T=>l`<option value=${T.id} ?selected=${T.id===v.humidorId}>${T.name}</option>`)}
                      </select>
                    </label>
                    ${E?.shelves.length?l`<label class="field">
                          Shelf
                          <select @change=${T=>this.setBox(p.key,{...v,shelf:T.target.value||null})}>
                            <option value="" ?selected=${!v.shelf}>No shelf</option>
                            ${E.shelves.map(T=>l`<option value=${T} ?selected=${T===v.shelf}>${T}</option>`)}
                          </select>
                        </label>`:h}
                  </div>
                  ${E&&E.capacity==null&&p.size?l`<p class="muted fill">Fills in: capacity ${p.size}</p>`:h}
                </div>`})}
          </div>`:h}

      <div class="card">
        <h3>Cigars</h3>
        <p class="muted">My Humidor keeps the name as one text. Check the brand and line, or pick the cigar if it is already in Vitola.</p>
        ${t.cigars.filter(p=>r.has(p.key)).map(p=>{let v=this._cigars[p.key],E=v.cigarId?this.cigarFills(p,v.cigarId):[];return l`<div class="item">
              <div class="row"><strong class="grow">${p.name}</strong></div>
              <div class="fields">
                <label class="field wide">
                  Cigar
                  <select @change=${T=>this.setCigar(p.key,{cigarId:T.target.value||null})}>
                    <option value="" ?selected=${!v.cigarId}>New cigar</option>
                    ${g.map(T=>l`<option value=${T.id} ?selected=${T.id===v.cigarId}>${b(T)}</option>`)}
                  </select>
                </label>
                ${v.cigarId?h:l`
                      ${this.text(p.key,"brand","Brand")} ${this.text(p.key,"line","Line")}
                      ${this.text(p.key,"vitolaName","Vitola name")}
                      <label class="field">
                        Shape
                        <select @change=${T=>this.setCigar(p.key,{shape:T.target.value||null})}>
                          <option value="" ?selected=${!v.shape}>—</option>
                          ${Ii.map(T=>l`<option value=${T} ?selected=${T===v.shape}>${S(T)}</option>`)}
                        </select>
                      </label>
                    `}
              </div>
              ${v.cigarId?l`<p class="muted fill">${E.length?`Fills in: ${E.join(", ")}`:"Nothing on it changes."}</p>`:p.length_mm||p.ring_gauge?l`<p class="muted fill">${[p.length_mm?Dt(this.hass,p.length_mm):"",p.ring_gauge?`ring ${p.ring_gauge}`:""].filter(Boolean).join(" \xD7 ")}</p>`:h}
            </div>`})}
        ${r.size?h:l`<p class="muted">Tick some stock or smokes below.</p>`}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Stock</h3><span class="muted">${t.stock.length} rows</span></div>
        <p class="muted">The count is what is left now; My Humidor doesn't keep how many were bought. Prices are per stick.</p>
        <label class="field narrow">
          Currency
          <input .value=${this._currency} maxlength="3" @input=${p=>this._currency=p.target.value.toUpperCase()} />
        </label>
        ${t.stock.map(p=>{let v=this.stockReason(p),E=t.boxes.find(T=>T.key===p.box);return this.tickRow(p.key,v,p.quantity<1,l`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.quantity} · ${E?.name??"\u2014"}${p.added_on?` \xB7 ${D(this.hass,p.added_on)}`:""}${p.price?` \xB7 ${Y(this.hass,p.price,this._currency||null)}`:""}${p.aging_goal_months?` \xB7 rest goal ${st(p.aging_goal_months,"months")}`:""}${p.has_photo?" \xB7 photo":""}</span>
          `)})}
      </div>

      <div class="card">
        <div class="row"><h3 class="grow">Smokes</h3><span class="muted">${t.smokes.length} reviews</span></div>
        <p class="muted">Scores move from 5 stars to 100 points. The other ratings are kept as text in the summary.</p>
        ${t.smokes.map(p=>this.tickRow(p.key,this.smokeReason(p),!1,l`
            <span class="grow">${p.name}</span>
            <span class="muted">${p.smoked_on?D(this.hass,p.smoked_on):""}${p.score!=null?` \xB7 ${p.score}`:""}${p.photos?" \xB7 photo":""}</span>
          `))}
      </div>

      <div class="card summary">
        <p>
          Adds ${o} new cigar${o===1?"":"s"}, ${e.length} purchase${e.length===1?"":"s"}
          (${d} stick${d===1?"":"s"}) and ${i.length} review${i.length===1?"":"s"}.
          You can undo it from Settings until any of it is used.
        </p>
        <div class="actions">
          <button @click=${()=>f(this,{view:"settings"},!0)}>Cancel</button>
          <button class="primary" ?disabled=${u||c||!(e.length+i.length)} @click=${this.commit}>
            ${u?"Importing\u2026":"Import"}
          </button>
        </div>
        ${c?l`<p class="bad">Every new cigar needs a brand.</p>`:h}
      </div>
    `}renderDone(){let t=this._result.counts;return l`<div class="card">
      <h3>Imported</h3>
      <p>
        ${t.humidors?`${t.humidors} humidor${t.humidors===1?"":"s"}, `:""}${t.cigars} cigar${t.cigars===1?"":"s"},
        ${t.purchases} purchase${t.purchases===1?"":"s"} (${t.sticks} sticks), ${t.reviews} review${t.reviews===1?"":"s"}
        and ${t.photos} photo${t.photos===1?"":"s"}${t.fields_filled?`; ${t.fields_filled} empty field${t.fields_filled===1?"":"s"} filled`:""}.
      </p>
      ${t.photos_skipped?l`<p class="muted">${t.photos_skipped} photo${t.photos_skipped===1?"":"s"} could not be read and ${t.photos_skipped===1?"was":"were"} left out.</p>`:h}
      <div class="actions">
        <button class="danger" @click=${this.undo}>Undo import</button>
        <button class="primary" @click=${()=>f(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>
    </div>`}tickRow(t,e,i,r){let a=this.ticked(t,e,i);return l`<label class="tick ${i?"off":""}">
      <input type="checkbox" .checked=${a} ?disabled=${i} @change=${o=>this._ticks={...this._ticks,[t]:o.target.checked}} />
      <span class="grow">
        <span class="row wrap">${r}</span>
        ${e?l`<span class="reason">${e}</span>`:h}
      </span>
    </label>`}text(t,e,i){return l`<label class="field">
      ${i}
      <input .value=${this._cigars[t][e]} @input=${r=>this.setCigar(t,{[e]:r.target.value})} />
    </label>`}setCigar(t,e){this._cigars={...this._cigars,[t]:{...this._cigars[t],...e}}}setBox(t,e){this._boxes={...this._boxes,[t]:e}}static{this.styles=[C,x`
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
    `]}};k("vitola-import-view",Bi);var Di=class extends ${constructor(){super(...arguments);this._q="";this._place="";this._min="";this._favorites=!1;this._sort="newest"}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_q:{state:!0},_place:{state:!0},_min:{state:!0},_favorites:{state:!0},_sort:{state:!0}}}filtered(){let t=this._q.trim().toLowerCase(),e=this._min===""?null:Number(this._min),i=this.index.reviewsOf().filter(r=>{if(this._favorites&&!r.favorite||this._place&&r.place_id!==this._place||e!=null&&(Me(this.index.settings,r.score)??-1)<e)return!1;if(t){let a=this.index.cigars.get(r.cigar_id);if(![b(a),a?.wrapper,r.summary,r.pairing_drink,...r.tags].join(" ").toLowerCase().includes(t))return!1}return!0});return this._sort==="score"&&i.sort((r,a)=>(a.score??-1)-(r.score??-1)),i}render(){if(!this.index.data.reviews.length)return l`<div class="card empty">
        <h2>No smokes yet</h2>
        <p class="muted">Log a smoke from a stick in your humidor, or one you had somewhere else.</p>
        <button class="primary" @click=${()=>f(this,{view:"review-form"})}>Log a smoke</button>
      </div>`;let e=this.filtered(),i=this.index.averageScore(e),r=Number(this.index.settings.score_scale),a=r===100?[95,90,85,80]:r===10?[9,8,7]:[4.5,4,3];return l`
      <div class="filters">
        <input type="search" placeholder="Search cigars, notes, drinks" .value=${this._q} @input=${o=>this._q=o.target.value} />
        <div class="filter-grid">
          <select @change=${o=>this._place=o.target.value}>
            <option value="">All places</option>
            ${this.index.data.places.map(o=>l`<option value=${o.id} ?selected=${o.id===this._place}>${o.name}</option>`)}
          </select>
          <select @change=${o=>this._min=o.target.value}>
            <option value="">Any score</option>
            ${a.map(o=>l`<option value=${o} ?selected=${String(o)===this._min}>${o}+</option>`)}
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
        ${e.length} ${e.length===1?"smoke":"smokes"}${i!=null?l` · average ${r===100?Math.round(i*r/100):G(i*r/100,1)}`:h}
      </div>
      ${e.map(o=>this.renderRow(o))}
    `}renderRow(t){let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.photo_ids[0]??ht(e);return l`<div class="card review" @click=${()=>f(this,{view:"review",id:t.id})}>
      ${r?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${r} @click=${a=>a.stopPropagation()}></vitola-photo>`:h}
      <div class="grow">
        <div class="name">${t.favorite?l`<span class="star">★</span> `:h}${b(e)}</div>
        <div class="muted">${[D(this.hass,t.started_at.slice(0,10)),i?.name].filter(Boolean).join(" \xB7 ")}</div>
        ${t.summary?l`<div class="muted clip">${t.summary}</div>`:h}
      </div>
      ${t.score!=null?l`<span class="score">${tt(this.index.settings,t.score)}</span>`:h}
    </div>`}static{this.styles=[C,x`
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
    `]}};k("vitola-journal-view",Di);var Rn={short:45,hour:75,long:null},Nn={short:"Under 45 min",hour:"About an hour",long:"90 min or more"},On=["mild","mild_medium","medium","medium_full","full"],zn={mild:"Mild",mild_medium:"Mild\u2013med",medium:"Medium",medium_full:"Med\u2013full",full:"Full"},Bn={liked:"Something I like",new:"Something new"},Dn=3,qn=50,gr="vitola-pick",me=()=>({time:null,strength:[],humidors:[],ready_only:!1,preference:null,include_last:!1}),qi=class extends ${constructor(){super(...arguments);this._answers=me();this._surprise=!1;this._page=0;this._busy=!1;this._error="";this._ask=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_answers:{state:!0},_result:{state:!0},_surprise:{state:!0},_page:{state:!0},_busy:{state:!0},_error:{state:!0}}}updated(t){t.has("index")&&t.get("index")&&this.fetch(!1)}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(sessionStorage.getItem(gr)||"null");t&&(this._answers={...me(),...t.answers},this._surprise=t.surprise,this._page=t.page)}catch{}this.fetch(!1)}save(){let t={answers:this._answers,surprise:this._surprise,page:this._page};sessionStorage.setItem(gr,JSON.stringify(t))}async fetch(t=!0){let e=++this._ask,i=this._answers;this._busy=!0;try{let r=await this.hass.callWS({type:"vitola/suggest",minutes:i.time?Rn[i.time]:null,strength:i.strength,humidors:i.humidors.filter(a=>this.index.humidors.has(a)),ready_only:i.ready_only,preference:i.preference,include_last:i.include_last,surprise:this._surprise,limit:qn});if(e!==this._ask)return;this._result=r,this._error="",(t||this._page*this.pageSize>=r.suggestions.length)&&(this._page=0)}catch(r){e===this._ask&&(this._error=y(r))}finally{e===this._ask&&(this._busy=!1),this.save()}}set(t){this._answers={...this._answers,...t},this._surprise=!1,this.fetch()}get pageSize(){return this._surprise?1:Dn}surprise(){this._surprise=!0,this.fetch()}another(){let t=this._result?.suggestions.length??0;this._page=(this._page+1)*this.pageSize>=t?0:this._page+1,this.save(),this.renderRoot.querySelector(".results")?.scrollIntoView({behavior:"smooth",block:"start"})}clear(t){let e=me();t==="include_last"?this.set({include_last:!0}):t==="minutes"?this.set({time:null}):this.set({[t]:e[t]})}render(){return l`${this.renderQuestions()} ${this.renderResults()}`}renderQuestions(){let t=this._answers,e=this.index.data.humidors.filter(r=>!r.archived),i=(r,a)=>r.includes(a)?r.filter(o=>o!==a):[...r,a];return l`<div class="card questions">
      <h3>How long do you have?</h3>
      ${A(["short","hour","long"],t.time,r=>this.set({time:r}),{label:r=>Nn[r]})}

      <h3>Strength</h3>
      <div class="segmented" role="group" aria-label="Strength">
        ${On.map(r=>l`<button
            type="button"
            aria-pressed=${String(t.strength.includes(r))}
            @click=${()=>this.set({strength:i(t.strength,r)})}
          >
            ${zn[r]}
          </button>`)}
      </div>

      ${e.length>1?l`<h3>Humidors</h3>
            <div class="segmented" role="group" aria-label="Humidors">
              ${e.map(r=>l`<button
                  type="button"
                  aria-pressed=${String(t.humidors.includes(r.id))}
                  @click=${()=>this.set({humidors:i(t.humidors,r.id)})}
                >
                  ${r.name}
                </button>`)}
            </div>`:h}

      <h3>In the mood for</h3>
      ${A(["liked","new"],t.preference,r=>this.set({preference:r}),{label:r=>Bn[r]})}

      <label class="check">
        <input type="checkbox" .checked=${t.ready_only} @change=${r=>this.set({ready_only:r.target.checked})} />
        <span>Only ready to smoke <span class="muted hint">Sticks without a rest goal count as ready.</span></span>
      </label>
      <label class="check">
        <input type="checkbox" .checked=${t.include_last} @change=${r=>this.set({include_last:r.target.checked})} />
        <span>Include last sticks <span class="muted hint">A cigar you have only one of.</span></span>
      </label>

      <div class="actions">
        <button class="link" ?disabled=${!this.answered} @click=${()=>{this._answers=me(),this._surprise=!1,this.fetch()}}>
          Clear answers
        </button>
        <button class="primary" ?disabled=${!this._result?.total} @click=${()=>this.surprise()}>Surprise me</button>
      </div>
    </div>`}get answered(){let t=this._answers;return!!(t.time||t.strength.length||t.humidors.length||t.ready_only||t.preference||t.include_last)}renderResults(){if(this._error)return l`<div class="error-box">${this._error}</div>`;let t=this._result;if(!t)return l`<p class="muted results">Looking…</p>`;if(!t.suggestions.length)return this.renderNothing(t);let e=this._page*this.pageSize,i=t.suggestions.slice(e,e+this.pageSize),r=t.suggestions.length>this.pageSize,a=e+this.pageSize>=t.suggestions.length;return l`<div class="results ${this._busy?"busy":""}">
      <div class="row heading">
        <h3 class="grow">
          ${this._surprise?"Surprise pick":t.total===1?"1 cigar fits":`${t.total} cigars fit`}
        </h3>
        ${this._surprise?l`<span class="muted">of ${t.total}</span>`:h}
      </div>
      ${i.map(o=>this.renderSuggestion(o))}
      ${r?l`<div class="actions another">
            <button @click=${()=>this.another()}>
              ${this._surprise?"Another surprise":a?"Start over":"Another"}
            </button>
          </div>`:h}
    </div>`}renderNothing(t){return t.in_stock?l`<div class="card results">
      <p>${t.message}</p>
      ${t.blocked_by.length?l`<div class="actions">
            ${t.blocked_by.map(e=>l`<button @click=${()=>this.clear(e.answer)}>
                ${e.answer==="include_last"?"Include last sticks":`Drop \u201C${e.text}\u201D`}
              </button>`)}
          </div>`:l`<div class="actions">
            <button @click=${()=>{this._answers=me(),this.fetch()}}>Clear answers</button>
          </div>`}
    </div>`:l`<div class="card results">
        <p>Nothing in stock to pick from.</p>
        <div class="actions">
          <button class="primary" @click=${()=>f(this,{view:"purchase"})}>Add purchase</button>
        </div>
      </div>`}renderSuggestion(t){let e=[t.humidor,t.shelf,t.compartment].filter(Boolean).join(" \xB7 "),r=[[Dt(this.hass,t.length_mm),t.ring_gauge?`${t.ring_gauge} ring`:""].filter(Boolean).join(" \xD7 "),S(t.strength)].filter(Boolean).join(" \xB7 "),a=()=>f(this,{view:"cigar",id:t.cigar_id}),o=this.index.cigars.get(t.cigar_id);return l`<div class="card suggestion">
      <div class="top" role="button" tabindex="0" @click=${a} @keydown=${d=>d.key==="Enter"&&a()}>
        ${t.photo_id?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${t.photo_id}></vitola-photo>`:l`<span class="thumb blank"></span>`}
        <div class="grow">
          <div class="name">${o?b(o):t.cigar}</div>
          ${r?l`<div class="muted">${r}</div>`:h}
          <div class="muted where">${e}</div>
        </div>
        ${t.average_score!=null?l`<span class="score">${tt(this.index.settings,t.average_score)}</span>`:h}
      </div>
      <p class="why">${t.reason}</p>
      <div class="facts muted">
        ${t.aging_state?l`<span>${pt(t.aging_state)}</span>`:h}
        <span>${t.sticks_left} ${t.sticks_left===1?"stick":"sticks"} left${t.sticks_here!==t.sticks_left?` (${t.sticks_here} here)`:""}</span>
        ${t.last_smoked?l`<span>last smoked ${D(this.hass,t.last_smoked.slice(0,10))}</span>`:h}
      </div>
      <div class="actions">
        <button class="link" @click=${a}>Cigar page</button>
        <button class="primary" @click=${()=>f(this,{view:"review-form",holdingId:t.holding_id})}>Smoke this</button>
      </div>
    </div>`}static{this.styles=[C,x`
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
    `]}};k("vitola-pick-view",qi);var ge=class extends Bt{constructor(s){if(super(s),this.it=h,s.type!==Bs.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(s){if(s===h||s==null)return this._t=void 0,this.it=s;if(s===_t)return s;if(typeof s!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(s===this.it)return this._t;this.it=s;let t=[s];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};ge.directiveName="unsafeHTML",ge.resultType=1;var fe=Ee(ge);function Fn(n){switch(n.target){case"humidor":return{view:"humidor",id:n.humidor_id??""};case"shelf":return{view:"humidor",id:n.humidor_id??"",shelf:n.shelf??""};case"cigar":return{view:"cigar",id:n.cigar_id??""};case"box":return{view:"box",id:n.purchase_id??""}}}function fr(n){return ui+pi(Fn(n))}function ot(n){return[n.target,n.humidor_id,n.shelf,n.cigar_id,n.purchase_id].filter(s=>s!=null).join("|")}function Jt(n,s){switch(s.target){case"humidor":return n.humidors.get(s.humidor_id??"")?.name??null;case"shelf":{let t=n.humidors.get(s.humidor_id??"");return t&&s.shelf!=null&&t.shelves.includes(s.shelf)?`${t.name} \xB7 ${s.shelf}`:null}case"cigar":{let t=n.cigars.get(s.cigar_id??"");return t?b(t):null}case"box":{let t=n.purchases.get(s.purchase_id??"");return t?b(n.cigars.get(t.cigar_id)):null}}}function ve(n,s){if(s.target!=="box")return"";let t=n.purchases.get(s.purchase_id??"");return t?[t.box_code,t.box_date??t.received_on??t.ordered_on??""].filter(Boolean).join(" \xB7 "):""}function Fi(n){let t=[{label:"This address",url:n.auth?.data?.hassUrl||window.location.origin},{label:"Home Assistant's internal URL",url:n.config.internal_url??""},{label:"Home Assistant's external URL",url:n.config.external_url??""}],e=new Set;return t.map(i=>({...i,url:i.url.replace(/\/+$/,"")})).filter(i=>/^https?:\/\//i.test(i.url)&&!e.has(i.url)&&e.add(i.url))}function vr(n,s,t){return s==="app"?`homeassistant://navigate${n}`:`${t.replace(/\/+$/,"")}${n}`}var jn={L:1,M:0,Q:3,H:2},_r={L:[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],M:[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],Q:[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],H:[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]},br={L:[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],M:[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],Q:[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],H:[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]};function yr(n){let s=(16*n+128)*n+64;if(n>=2){let t=Math.floor(n/7)+2;s-=(25*t-10)*t-55,n>=7&&(s-=36)}return s}function $r(n,s){return Math.floor(yr(n)/8)-_r[s][n]*br[s][n]}function Un(n,s){let t=$r(n,s)*8-4-(n<=9?8:16);return Math.floor(t/8)}function ji(n,s){let t=0;for(let e=7;e>=0;e--)t=t<<1^(t>>>7)*285,t^=(s>>>e&1)*n;return t&255}function Wn(n){let s=new Array(n).fill(0);s[n-1]=1;let t=1;for(let e=0;e<n;e++){for(let i=0;i<s.length;i++)s[i]=ji(s[i],t),i+1<s.length&&(s[i]^=s[i+1]);t=ji(t,2)}return s}function Vn(n,s){let t=s.map(()=>0);for(let e of n){let i=e^t.shift();t.push(0),s.forEach((r,a)=>t[a]^=ji(r,i))}return t}function Gn(n,s,t){let e=br[t][s],i=_r[t][s],r=Math.floor(yr(s)/8),a=e-r%e,o=Math.floor(r/e),d=Wn(i),c=[];for(let m=0,g=0;m<e;m++){let p=n.slice(g,g+o-i+(m<a?0:1));g+=p.length;let v=p.concat(Vn(p,d));m<a&&v.splice(o-i,0,-1),c.push(v)}let u=[];for(let m=0;m<c[0].length;m++)c.forEach((g,p)=>{(m!==o-i||p>=a)&&u.push(g[m])});return u}function Kn(n){if(n===1)return[];let s=Math.floor(n/7)+2,t=n===32?26:Math.ceil((n*4+4)/(s*2-2))*2,e=[6];for(let i=n*4+10;e.length<s;i-=t)e.splice(1,0,i);return e}var Ui=class{constructor(s){this.ver=s,this.size=s*4+17,this.dark=Array.from({length:this.size},()=>new Array(this.size).fill(!1)),this.fixed=Array.from({length:this.size},()=>new Array(this.size).fill(!1))}set(s,t,e){this.dark[t][s]=e,this.fixed[t][s]=!0}drawPatterns(){let{size:s}=this;for(let i=0;i<s;i++)this.set(6,i,i%2===0),this.set(i,6,i%2===0);this.finder(3,3),this.finder(s-4,3),this.finder(3,s-4);let t=Kn(this.ver),e=t.length;for(let i=0;i<e;i++)for(let r=0;r<e;r++)if(!(i===0&&r===0||i===0&&r===e-1||i===e-1&&r===0))for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++)this.set(t[i]+o,t[r]+a,Math.max(Math.abs(o),Math.abs(a))!==1);this.drawFormat("M",0),this.drawVersion()}finder(s,t){for(let e=-4;e<=4;e++)for(let i=-4;i<=4;i++){let r=Math.max(Math.abs(i),Math.abs(e)),a=s+i,o=t+e;a>=0&&a<this.size&&o>=0&&o<this.size&&this.set(a,o,r!==2&&r!==4)}}drawFormat(s,t){let e=jn[s]<<3|t,i=e;for(let o=0;o<10;o++)i=i<<1^(i>>>9)*1335;let r=(e<<10|i)^21522,a=o=>(r>>>o&1)!==0;for(let o=0;o<=5;o++)this.set(8,o,a(o));this.set(8,7,a(6)),this.set(8,8,a(7)),this.set(7,8,a(8));for(let o=9;o<15;o++)this.set(14-o,8,a(o));for(let o=0;o<8;o++)this.set(this.size-1-o,8,a(o));for(let o=8;o<15;o++)this.set(8,this.size-15+o,a(o));this.set(8,this.size-8,!0)}drawVersion(){if(this.ver<7)return;let s=this.ver;for(let e=0;e<12;e++)s=s<<1^(s>>>11)*7973;let t=this.ver<<12|s;for(let e=0;e<18;e++){let i=(t>>>e&1)!==0,r=this.size-11+e%3,a=Math.floor(e/3);this.set(r,a,i),this.set(a,r,i)}}drawCodewords(s){let t=0;for(let e=this.size-1;e>=1;e-=2){e===6&&(e=5);for(let i=0;i<this.size;i++)for(let r=0;r<2;r++){let a=e-r,d=(e+1&2)===0?this.size-1-i:i;!this.fixed[d][a]&&t<s.length*8&&(this.dark[d][a]=(s[t>>>3]>>>7-(t&7)&1)!==0,t++)}}}applyMask(s){for(let t=0;t<this.size;t++)for(let e=0;e<this.size;e++){if(this.fixed[t][e])continue;let i;switch(s){case 0:i=(e+t)%2===0;break;case 1:i=t%2===0;break;case 2:i=e%3===0;break;case 3:i=(e+t)%3===0;break;case 4:i=(Math.floor(e/3)+Math.floor(t/2))%2===0;break;case 5:i=e*t%2+e*t%3===0;break;case 6:i=(e*t%2+e*t%3)%2===0;break;default:i=((e+t)%2+e*t%3)%2===0;break}i&&(this.dark[t][e]=!this.dark[t][e])}}penalty(){let{size:s,dark:t}=this,e=0,i=d=>{for(let c=0;c<s;c++){let u=!1,m=0,g=[0,0,0,0,0,0,0];for(let p=0;p<s;p++)d(c,p)===u?(m++,m===5?e+=3:m>5&&e++):(this.addHistory(m,g),u||(e+=this.finderCount(g)*40),u=d(c,p),m=1);e+=this.finderTerminate(u,m,g)*40}};i((d,c)=>t[d][c]),i((d,c)=>t[c][d]);for(let d=0;d<s-1;d++)for(let c=0;c<s-1;c++){let u=t[d][c];u===t[d][c+1]&&u===t[d+1][c]&&u===t[d+1][c+1]&&(e+=3)}let r=0;for(let d of t)for(let c of d)c&&r++;let a=s*s,o=Math.ceil(Math.abs(r*20-a*10)/a)-1;return e+=o*10,e}addHistory(s,t){t[0]===0&&(s+=this.size),t.pop(),t.unshift(s)}finderCount(s){let t=s[1],e=t>0&&s[2]===t&&s[3]===t*3&&s[4]===t&&s[5]===t;return(e&&s[0]>=t*4&&s[6]>=t?1:0)+(e&&s[6]>=t*4&&s[0]>=t?1:0)}finderTerminate(s,t,e){return s&&(this.addHistory(t,e),t=0),t+=this.size,this.addHistory(t,e),this.finderCount(e)}};function xr(n,s={}){let t=s.ecc??"M",e=Array.from(new TextEncoder().encode(n)),i=Math.max(1,s.minVersion??1);for(;i<=40&&e.length>Un(i,t);)i++;if(i>40)throw new Error("Text too long for a QR code");let r=[],a=(m,g)=>{for(let p=g-1;p>=0;p--)r.push(m>>>p&1)};a(4,4),a(e.length,i<=9?8:16),e.forEach(m=>a(m,8));let o=$r(i,t)*8;a(0,Math.min(4,o-r.length)),a(0,(8-r.length%8)%8);for(let m=236;r.length<o;m^=253)a(m,8);let d=[];for(let m=0;m<r.length;m+=8)d.push(r.slice(m,m+8).reduce((g,p)=>g<<1|p,0));let c=new Ui(i);c.drawPatterns(),c.drawCodewords(Gn(d,i,t));let u=s.mask??-1;if(u<0){let m=1/0;for(let g=0;g<8;g++){c.applyMask(g),c.drawFormat(t,g);let p=c.penalty();p<m&&(m=p,u=g),c.applyMask(g)}}return c.applyMask(u),c.drawFormat(t,u),{version:i,ecc:t,mask:u,size:c.size,modules:c.dark}}function wr(n,s={}){let t=s.border??4,e=n.size+t*2,i="";n.modules.forEach((a,o)=>a.forEach((d,c)=>{d&&(i+=`M${c+t},${o+t}h1v1h-1z`)}));let r=s.title?`<title>${Yn(s.title)}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${e}" shape-rendering="crispEdges">${r}<rect width="${e}" height="${e}" fill="#fff"/><path d="${i}" fill="#000"/></svg>`}function Yn(n){return n.replace(/[&<>"']/g,s=>`&#${s.charCodeAt(0)};`)}var Jn=["small","medium","large"],Sr={small:[40,25],medium:[60,35],large:[90,50]},Qn={small:"Small 40\xD725 mm",medium:"Medium 60\xD735 mm",large:"Large 90\xD750 mm"},Zn=["app","web"],Xn={app:"Home Assistant app",web:"Web address"},Tr="vitola-labels";function ta(){try{return{style:"app",base:"",size:"medium",...JSON.parse(localStorage.getItem(Tr)??"{}")}}catch{return{style:"app",base:"",size:"medium"}}}function kr(n){return n.replace(/[&<>"']/g,s=>`&#${s.charCodeAt(0)};`)}function Wi(n){return`<div class="label"><div class="qr">${wr(n.code,{title:n.name})}</div><div class="text"><div class="name">${kr(n.name)}</div>`+(n.detail?`<div class="detail">${kr(n.detail)}</div>`:"")+'<div class="mark">Vitola</div></div></div>'}function Vi(n,s=".sheet"){let[t,e]=Sr[n],i=n==="small"?2:2.5,r=e-i*2,a=n==="small"?2.6:n==="medium"?3.4:4.6;return`
    ${s} { display: grid; grid-template-columns: repeat(auto-fill, ${t}mm); gap: 0; background: #fff; color: #000; }
    ${s} .label { box-sizing: border-box; width: ${t}mm; height: ${e}mm; padding: ${i}mm; display: flex; gap: ${i}mm;
      align-items: stretch; border: 0.25mm dashed #000; margin: -0.125mm; background: #fff; color: #000;
      break-inside: avoid; page-break-inside: avoid; overflow: hidden; font-family: Helvetica, Arial, sans-serif; }
    ${s} .qr { flex: none; width: ${r}mm; height: ${r}mm; }
    ${s} .qr svg { display: block; width: 100%; height: 100%; }
    ${s} .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    ${s} .name { font-size: ${a}mm; line-height: 1.15; font-weight: 700; overflow: hidden; overflow-wrap: anywhere;
      display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; }
    ${s} .detail { font-size: ${a*.75}mm; margin-top: 0.8mm; overflow-wrap: anywhere; }
    ${s} .mark { margin-top: auto; font-size: ${Math.max(2,a*.6)}mm; letter-spacing: 0.08em; text-transform: uppercase; }
  `}var Gi=class extends ${constructor(){super(...arguments);this._prefs=ta();this._picked=new Set;this._big=null;this._tags=null;this._error="";this._copied=!1}static{this.properties={hass:{attribute:!1},index:{attribute:!1},humidorId:{attribute:!1},_prefs:{state:!0},_picked:{state:!0},_big:{state:!0},_tags:{state:!0},_error:{state:!0},_copied:{state:!0}}}get tagLoaded(){return!!this.hass.config.components?.includes("tag")}connectedCallback(){super.connectedCallback(),this.humidorId&&this.targetsOf(this.humidorId).forEach(t=>t.target!=="box"&&this._picked.add(ot(t))),this.tagLoaded&&this.loadTags()}async loadTags(){try{this._tags=await this.hass.callWS({type:"tag/list"})}catch(t){this._error=`Couldn't read Home Assistant's tags: ${y(t)}`,this._tags=[]}}targetsOf(t){let e=this.index.humidors.get(t);if(!e)return[];let i=this.index.data.purchases.filter(r=>{let a=this.index.data.holdings.filter(o=>o.purchase_id===r.id&&o.quantity>0);return a.length&&a[0].humidor_id===e.id}).sort((r,a)=>b(this.index.cigars.get(r.cigar_id)).localeCompare(b(this.index.cigars.get(a.cigar_id))));return[{target:"humidor",humidor_id:e.id},...e.shelves.map(r=>({target:"shelf",humidor_id:e.id,shelf:r})),...i.map(r=>({target:"box",purchase_id:r.id}))]}get humidors(){return this.index.data.humidors.filter(t=>!t.archived||t.id===this.humidorId)}base(){let t=Fi(this.hass);return t.find(e=>e.url===this._prefs.base)?.url??t[0]?.url??window.location.origin}makeLabel(t){let e=Jt(this.index,t);if(e==null)return null;let i=vr(fr(t),this._prefs.style,this.base());return{key:ot(t),target:t,name:e,detail:ve(this.index,t),link:i,code:xr(i)}}get labels(){return this.humidors.flatMap(t=>this.targetsOf(t.id)).filter(t=>this._picked.has(ot(t))).map(t=>this.makeLabel(t)).filter(t=>t!=null)}setPrefs(t){this._prefs={...this._prefs,...t},localStorage.setItem(Tr,JSON.stringify(this._prefs))}toggle(t,e){let i=new Set(this._picked);t.forEach(r=>e?i.add(r):i.delete(r)),this._picked=i}print(t){let e=document.createElement("iframe");e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;",e.srcdoc='<!DOCTYPE html><html><head><meta charset="utf-8"><title>Vitola labels</title><style>@page { margin: 10mm; } html, body { margin: 0; background: #fff; color: #000; }* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }'+Vi(this._prefs.size)+`</style></head><body><div class="sheet">${t.map(Wi).join("")}</div></body></html>`,e.onload=()=>{e.contentWindow?.focus(),e.contentWindow?.print(),window.setTimeout(()=>e.remove(),6e4)},document.body.appendChild(e)}async saveImage(t){let[e,i]=Sr.large,r=12,a=document.createElement("canvas");a.width=e*r,a.height=i*r;let o=a.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,a.width,a.height);let d=3*r,c=Math.floor((a.height-d*2)/(t.code.size+8)),u=c*(t.code.size+8),m=Math.round((a.height-u)/2);o.fillStyle="#000",t.code.modules.forEach((I,H)=>I.forEach((_,P)=>_&&o.fillRect(d+(P+4)*c,m+(H+4)*c,c,c)));let g=d*2+u,p=a.width-g-d,v=d+5*r;o.font=`bold ${5*r}px Helvetica, Arial, sans-serif`;for(let I of ea(o,t.name,p).slice(0,4))o.fillText(I,g,v),v+=6*r;t.detail&&(o.font=`${3.6*r}px Helvetica, Arial, sans-serif`,o.fillText(t.detail,g,v,p)),o.font=`${3*r}px Helvetica, Arial, sans-serif`,o.fillText("VITOLA",g,a.height-d);let E=await new Promise(I=>a.toBlob(I,"image/png"));if(!E)return;let T=document.createElement("a");T.href=URL.createObjectURL(E),T.download=`vitola-${t.name.replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"").toLowerCase()||"label"}.png`,document.body.appendChild(T),T.click(),T.remove(),window.setTimeout(()=>URL.revokeObjectURL(T.href),1e4)}async copy(t){try{await navigator.clipboard.writeText(t),this._copied=!0,window.setTimeout(()=>this._copied=!1,2e3)}catch{this._error="Couldn't copy; select the link and copy it by hand."}}render(){let t=this.labels;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="card">
        <h2>QR labels</h2>
        <p class="muted">
          Stick a label on a humidor, a shelf or a box. Scanning it with a phone opens that place in Vitola; it never
          changes your stock. A label holds only a link (no password, no token), and opening it still needs your Home
          Assistant login.
        </p>
        <h3>The code opens</h3>
        ${A(Zn,this._prefs.style,e=>e&&this.setPrefs({style:e}),{clearable:!1,label:e=>Xn[e]})}
        ${this._prefs.style==="app"?l`<p class="muted">
              The Home Assistant app on the phone, at home or away. Works on iPhone and Android wherever the app is
              set up (with several servers, the app asks which). A phone without the app can't open it.
            </p>`:l`<div class="fields">
                <label class="field wide">
                  Address
                  <select @change=${e=>this.setPrefs({base:e.target.value})}>
                    ${Fi(this.hass).map(e=>l`<option value=${e.url} ?selected=${e.url===this.base()}>${e.label}: ${e.url}</option>`)}
                  </select>
                </label>
              </div>
              <p class="muted">
                Opens in any browser or camera app, but only where that address works: an address inside your home
                only at home. Use the external URL (or the app) for labels you scan away from home.
              </p>`}
        <h3>Size</h3>
        ${A(Jn,this._prefs.size,e=>e&&this.setPrefs({size:e}),{clearable:!1,label:e=>Qn[e]})}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">What to label</h2>
          <button class="link" @click=${()=>this._picked=new Set}>None</button>
        </div>
        ${this.humidors.length?this.humidors.map(e=>this.renderPicker(e.id)):l`<p class="muted">Add a humidor first.</p>`}
      </div>

      <div class="card">
        <div class="row">
          <h2 class="grow">${t.length} ${t.length===1?"label":"labels"}</h2>
          <button class="primary" ?disabled=${!t.length} @click=${()=>this.print(t)}>Print</button>
        </div>
        <p class="muted">Tap a label to see it large, save it as an image or copy its link. Print uses the browser's print dialog; cut along the dashed lines.</p>
        <div class="preview">
          ${fe(`<style>${Vi(this._prefs.size)}</style>`)}
          <div class="sheet">
            ${t.map(e=>l`<div class="pick" role="button" tabindex="0" @click=${()=>this._big=e} @keydown=${i=>i.key==="Enter"&&(this._big=e)}>
                ${fe(Wi(e))}
              </div>`)}
          </div>
        </div>
      </div>

      ${this.renderTags()} ${this._big?this.renderBig(this._big):h}
    `}renderPicker(t){let e=this.targetsOf(t),i=e.map(ot),r=i.every(o=>this._picked.has(o)),a=this.index.humidors.get(t);return l`<div class="group">
      <div class="row">
        <h3 class="grow">${a.name}</h3>
        <button class="link" @click=${()=>this.toggle(i,!r)}>${r?"None":"All"}</button>
      </div>
      ${e.map(o=>{let d=ot(o),c=o.target==="humidor"?"The humidor":o.target==="shelf"?`Shelf: ${o.shelf}`:`Box: ${Jt(this.index,o)}${ve(this.index,o)?` \xB7 ${ve(this.index,o)}`:""}`;return l`<label class="check">
          <input type="checkbox" .checked=${this._picked.has(d)} @change=${u=>this.toggle([d],u.target.checked)} />
          ${c}
        </label>`})}
    </div>`}renderBig(t){return l`<div class="overlay" @click=${e=>e.target===e.currentTarget&&(this._big=null)}>
      <div class="big card">
        <div class="big-label">
          ${fe(`<style>${Vi("large",".big-label")}</style>`)}
          ${fe(Wi(t))}
        </div>
        <p class="muted">This code opens:</p>
        <code class="link-text">${t.link}</code>
        <div class="row wrap">
          <button class="primary" @click=${()=>this.saveImage(t)}>Save image</button>
          <button @click=${()=>this.copy(t.link)}>${this._copied?"Copied":"Copy link"}</button>
          <span class="grow"></span>
          <button @click=${()=>this._big=null}>Close</button>
        </div>
        <p class="muted">The link can also be written onto an NFC tag with any NFC writer app.</p>
      </div>
    </div>`}get tagTargets(){let t=Object.values(this.index.settings.tag_links??{}),e=[];for(let i of this.humidors)for(let r of this.targetsOf(i.id)){let a=Jt(this.index,r)??"",o=ve(this.index,r);e.push({key:ot(r),target:r,text:r.target==="box"?`Box: ${a}${o?` \xB7 ${o}`:""}`:a})}for(let i of t){let r={...i};delete r.open_on_phone,r.target==="box"&&!e.some(a=>a.key===ot(r))&&e.push({key:ot(r),target:r,text:`Box: ${Jt(this.index,r)??"deleted"}`})}return[...this.index.data.cigars].sort((i,r)=>b(i).localeCompare(b(r))).forEach(i=>{let r={target:"cigar",cigar_id:i.id};e.push({key:ot(r),target:r,text:`Cigar: ${b(i)}`})}),e}async link(t,e,i){this._error="";try{let r=e?this.tagTargets.find(a=>a.key===e)?.target??null:null;await w.tagLink(this.hass,t,r,i)}catch(r){this._error=y(r)}}renderTags(){if(!this.tagLoaded)return l`<div class="card">
        <h2>NFC tags</h2>
        <p class="muted">Home Assistant's Tags integration isn't loaded here, so NFC tags can't be linked. It comes with Home Assistant's default setup.</p>
      </div>`;let t=this.index.settings.tag_links??{},e=this._tags??[],i=this.tagTargets;return l`<div class="card">
      <h2>NFC tags</h2>
      <p class="muted">
        Write a tag with the Home Assistant app (Settings → Tags → Add tag → Write), then link it here. When it is
        scanned, Vitola fires “Tag scanned” on its Activity event (for automations) and, if you leave it on, sends the
        phone that scanned it a notification that opens the page. A scan alone never opens a page: that's up to the
        phone, see the README.
      </p>
      ${this._tags==null?l`<p class="muted">Loading tags…</p>`:h}
      ${this._tags!=null&&!e.length?l`<p class="muted">No tags yet.</p>`:h}
      ${e.map(r=>{let a=t[r.id],o=a?ot(a):"",d=a&&Jt(this.index,a)==null;return l`<div class="tag">
          <div class="field">
            ${r.name||r.id}
            <select @change=${c=>this.link(r.id,c.target.value,a?.open_on_phone??!0)}>
              <option value="" ?selected=${!a}>Not linked</option>
              ${d&&!i.some(c=>c.key===o)?l`<option value=${o} selected>(deleted)</option>`:h}
              ${i.map(c=>l`<option value=${c.key} ?selected=${c.key===o}>${c.text}</option>`)}
            </select>
          </div>
          ${a?l`<label class="check">
                <input
                  type="checkbox"
                  .checked=${a.open_on_phone??!0}
                  @change=${c=>this.link(r.id,o,c.target.checked)}
                />
                Send the phone that scans it a notification that opens the page
              </label>`:h}
        </div>`})}
    </div>`}static{this.styles=[C,x`
      .group {
        margin-bottom: 8px;
      }
      .group h3 {
        margin: 12px 0 4px;
      }
      label.check {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
        font-size: 15px;
      }
      label.check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .preview {
        overflow-x: auto;
        background: #fff;
        border-radius: 8px;
        padding: 8px;
      }
      .pick {
        cursor: pointer;
      }
      .tag {
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .tag:last-child {
        border-bottom: none;
      }
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 10;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }
      .big {
        max-width: 560px;
        width: 100%;
        max-height: 100%;
        overflow: auto;
      }
      .big-label {
        background: #fff;
        padding: 8px;
        border-radius: 8px;
        display: flex;
        justify-content: center;
        overflow: hidden;
        zoom: 1.5;
      }
      @media (max-width: 500px) {
        .big-label {
          zoom: 0.85;
        }
      }
      .link-text {
        display: block;
        font-size: 13px;
        overflow-wrap: anywhere;
        margin: 4px 0 12px;
        user-select: all;
      }
    `]}};k("vitola-labels-view",Gi);function ea(n,s,t){let e=[],i="";for(let r of s.split(/\s+/)){let a=i?`${i} ${r}`:r;n.measureText(a).width>t&&i?(e.push(i),i=r):i=a}return i&&e.push(i),e}function Qt(n,s,t,e,i){let r=Object.values(n.states).filter(a=>e(a.entity_id,a.attributes)).map(a=>({id:a.entity_id,name:a.attributes.friendly_name||a.entity_id})).sort((a,o)=>a.name.localeCompare(o.name));return t&&!r.some(a=>a.id===t)&&r.unshift({id:t,name:t}),l`<label class="field wide">
    ${s}
    <select @change=${a=>i(a.target.value||null)}>
      <option value="" ?selected=${!t}>None</option>
      ${r.map(a=>l`<option value=${a.id} ?selected=${a.id===t}>${a.name}</option>`)}
    </select>
  </label>`}var Ve=(...n)=>(s,t)=>s.startsWith("sensor.")&&n.includes(t.device_class);var ia=["indoor","outdoor","covered_outdoor"],Cr=()=>({name:"",setting:"indoor",is_home:!0,latitude:null,longitude:null,temperature_entity:null,humidity_entity:null,pm25_entity:null,notes:""}),Ki=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{if(!this._v.name.trim())return void(this._error="Give it a name.");this._busy=!0,this._error="";try{this.placeId?await w.update(this.hass,"place",this.placeId,this._v):await w.create(this.hass,"place",this._v),F(this)}catch(t){this._error=y(t)}finally{this._busy=!1}};this.deletePlace=async()=>{if(!(!this.placeId||!confirm(`Delete ${this._v.name}?`))){this._busy=!0;try{await w.remove(this.hass,"place",this.placeId),F(this)}catch(t){this._error=y(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},placeId:{attribute:!1},_v:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.placeId?this.index.places.get(this.placeId):void 0;if(t){let{id:e,created_at:i,updated_at:r,...a}=t;this._v={...Cr(),...a}}else this._v=Cr()}set(t,e){this._v={...this._v,[t]:e}}coordinate(t,e){return l`<label class="field">
      ${e}
      <input
        type="number"
        inputmode="decimal"
        step="any"
        .value=${this._v[t]==null?"":String(this._v[t])}
        @input=${i=>{let r=i.target.value;this.set(t,r===""?null:Number(r))}}
      />
    </label>`}render(){let t=this._v,e=this.placeId?this.index.data.reviews.filter(i=>i.place_id===this.placeId).length:0;return l`
      <div class="card">
        <label class="field">
          Name *
          <input .value=${t.name} placeholder="Veranda" @input=${i=>this.set("name",i.target.value)} />
        </label>
        ${A(ia,t.setting,i=>i&&this.set("setting",i),{clearable:!1})}
        <label class="check">
          <input type="checkbox" .checked=${t.is_home} @change=${i=>this.set("is_home",i.target.checked)} />
          At home
        </label>
      </div>

      ${t.is_home?l`<div class="card">
            <h3>Sensors</h3>
            <p class="muted">
              Read for the time of each smoke here. ${t.setting==="indoor"?"Indoors only these are used.":"Outdoors these take precedence over the weather entity set in Vitola's settings."}
            </p>
            <div class="fields">
              ${Qt(this.hass,"Temperature",t.temperature_entity,Ve("temperature"),i=>this.set("temperature_entity",i))}
              ${Qt(this.hass,"Humidity",t.humidity_entity,Ve("humidity"),i=>this.set("humidity_entity",i))}
              ${Qt(this.hass,"PM2.5",t.pm25_entity,Ve("pm25"),i=>this.set("pm25_entity",i))}
            </div>
          </div>`:l`<div class="card">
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

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${this.placeId?l`<button class="danger" ?disabled=${this._busy||e>0} title=${e?`${e} reviews were smoked here`:""} @click=${this.deletePlace}>Delete</button>`:h}
        <span class="grow"></span>
        <button @click=${()=>F(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.placeId?"Save":"Add place"}</button>
      </div>
    `}static{this.styles=[C,x`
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
    `]}};k("vitola-place-form",Ki);var Ge=["size","wrapper","strength","count","location","date_in","rested","price","score"],Ji=["size","wrapper","strength","score"],Qi={size:"Size",wrapper:"Wrapper",strength:"Strength",count:"Count",location:"Location",date_in:"In since",rested:"Rested",price:"Per stick",score:"My score"},_e={humidors:null,grouping:"location",columns:["size","strength","count","rested"],prices:!1,photos:!1,title:"",dateLine:!0},Zi={location:"What's in the humidor",brand:"Collection",menu:"Cigar menu"};function sa(n){return(n.grouping==="menu"?Ji:Ge).filter(t=>!n.columns.includes(t)&&t!=="price"?!1:t==="price"?n.prices&&n.grouping!=="menu":t==="location"?n.grouping==="brand":!0)}var Yi=new Intl.Collator(void 0,{sensitivity:"base",numeric:!0}),Ir=(n,s)=>Yi.compare(n.name,s.name),lt=(n,s,t=`${s}s`)=>`${n} ${n===1?s:t}`;function ra(n,s=Date.now()){let t=Math.max(0,Math.floor((s-new Date(n+"T00:00:00").getTime())/864e5));return t>=365*2?lt(Math.floor(t/365),"year"):t>=60?lt(Math.floor(t/30.44),"month"):t>=14?lt(Math.floor(t/7),"week"):lt(t,"day")}function Er(n,s){return!n||n.price_total==null||!n.quantity?null:{currency:n.currency||s,amount:n.price_total/n.quantity}}function Lr(n,s,t,e=Date.now()){let i=sa(t),r=s.data.currency||n.config.currency||"USD",a=s.data.humidors.filter(_=>!_.archived&&(t.humidors==null||t.humidors.includes(_.id))).sort(Ir),o=new Set(a.map(_=>_.id)),d=s.data.holdings.filter(_=>o.has(_.humidor_id)&&_.quantity>0),c=a.length>1,u=new Map,m=_=>(u.has(_)||u.set(_,tt(s.settings,s.averageScore(s.reviewsOf(_)))),u.get(_)),g=_=>{let P=s.humidors.get(_.humidor_id);return[c?P?.name:"",yt(_.shelf,_.compartment)].filter(Boolean).join(" \xB7 ")||P?.name||""},p=(_,P,O)=>{let L=P.reduce((z,q)=>z+q.quantity,0),R=P.map(z=>s.purchases.get(z.purchase_id)).filter(z=>!!z).map(hi).sort()[0]??"",M=new Map;for(let z of P){let q=Er(s.purchases.get(z.purchase_id),r);if(!q)continue;let ct=M.get(q.currency)??{amount:0,sticks:0};ct.amount+=q.amount*z.quantity,ct.sticks+=z.quantity,M.set(q.currency,ct)}let N=new Map;for(let z of P)N.set(g(z),(N.get(g(z))??0)+z.quantity);let U=[_.line,_.vitola_name].filter(Boolean).join(" ");return{cigarId:_.id,name:O?b(_):U||_.brand,size:[at(n,_),S(_.shape),_.box_pressed?"box-pressed":""].filter(Boolean).join(", "),wrapper:_.wrapper,strength:S(_.strength),count:L,location:[...N.entries()].map(([z,q])=>N.size>1?`${z} (${q})`:z).join("; "),dateIn:R?D(n,R):"",rested:R?ra(R,e):"",price:[...M.entries()].sort(([z],[q])=>z.localeCompare(q)).map(([z,q])=>Y(n,q.amount/q.sticks,z)).join(" / "),score:m(_.id),photoId:_.band_photo_id??_.photo_ids?.[0]??null}},v=(_,P)=>{let O=new Map;for(let L of _){let B=s.cigarOf(L);B&&O.set(B.id,[...O.get(B.id)??[],L])}return[...O.entries()].map(([L,B])=>p(s.cigars.get(L),B,P)).sort(Ir)},E=[],T=_=>_.reduce((P,O)=>P+O.quantity,0);if(t.grouping==="location")for(let _ of a){let P=d.filter(R=>R.humidor_id===_.id);if(!P.length)continue;E.push({level:1,title:_.name,note:lt(T(P),"stick"),rows:[]});let O=[];for(let R of _.shelves){O.push({shelf:R,compartment:""});for(let M of _.compartments?.[R]??[])O.push({shelf:R,compartment:M})}let L=new Set(O.map(R=>`${R.shelf}${R.compartment}`)),B=R=>{let M=`${R.shelf??""}${R.shelf?R.compartment??"":""}`;return L.has(M)?M:`${R.shelf&&L.has(`${R.shelf}`)?R.shelf:""}`};for(let R of[...O,{shelf:"",compartment:""}]){let M=`${R.shelf}${R.compartment}`,N=P.filter(z=>B(z)===M);if(!N.length)continue;let U=R.shelf?yt(R.shelf,R.compartment):_.shelves.length?"No shelf":"";U?E.push({level:2,title:U,note:lt(T(N),"stick"),rows:v(N,!0)}):E[E.length-1].rows.push(...v(N,!0))}}else{let _=new Map;for(let P of d){let O=s.cigarOf(P)?.brand.trim()||"Other",L=[..._.keys()].find(B=>Yi.compare(B,O)===0)??O;_.set(L,[..._.get(L)??[],P])}for(let[P,O]of[..._.entries()].sort(([L],[B])=>Yi.compare(L,B))){let L=v(O,!1);E.push({level:1,title:P,note:t.grouping==="menu"?"":`${lt(L.length,"cigar")}, ${lt(T(O),"stick")}`,rows:L})}}let I=new Map,H=0;for(let _ of d){let P=Er(s.purchases.get(_.purchase_id),r);P?I.set(P.currency,(I.get(P.currency)??0)+P.amount*_.quantity):H+=_.quantity}return{title:t.title.trim()||Zi[t.grouping],dateLine:t.dateLine?D(n,na(e)):"",grouping:t.grouping,columns:i,groups:E,totals:{sticks:T(d),cigars:new Set(d.map(_=>s.cigarOf(_)?.id).filter(Boolean)).size,value:[...I.entries()].sort(([_],[P])=>_.localeCompare(P)).map(([_,P])=>({currency:_,amount:P})),unpriced:H}}}function na(n){let s=new Date(n),t=e=>String(e).padStart(2,"0");return`${s.getFullYear()}-${t(s.getMonth()+1)}-${t(s.getDate())}`}var aa={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},K=n=>n.replace(/[&<>"']/g,s=>aa[s]);function Xi(n,s,t,e="en"){let i=s.grouping==="menu",r=s.columns,a=!!t,o=1+(a?1:0)+(i?1:r.length),d=I=>{let H=I.photoId?t?.get(I.photoId):void 0;return`<td class="pic">${H?`<img src="${K(H)}" alt="">`:""}</td>`},c=(I,H)=>{let _=H==="count"?String(I.count):I[{date_in:"dateIn"}[H]??H];return`<td class="c-${H}">${K(String(_??""))}</td>`},u=I=>{if(i){let H=r.filter(P=>P!=="score").map(P=>I[P]).filter(Boolean),_=r.includes("score")&&I.score?I.score:"";return`<tr class="row">${a?d(I):""}<td class="name"><span class="item">${K(I.name)}</span>${H.length?`<span class="sub">${K(H.join(" \xB7 "))}</span>`:""}</td><td class="c-score">${K(_)}</td></tr>`}return`<tr class="row">${a?d(I):""}<td class="name">${K(I.name)}</td>${r.map(H=>c(I,H)).join("")}</tr>`},m=I=>`<tr class="h${I.level}"><td colspan="${o}"><span>${K(I.title)}</span>${I.note?`<span class="note">${K(I.note)}</span>`:""}</td></tr>`,g=[],p=[];for(let I of s.groups)p.push(m(I)),I.rows.length&&(g.push(`<tbody class="keep">${p.join("")}${u(I.rows[0])}</tbody>`),p=[],I.rows.length>1&&g.push(`<tbody>${I.rows.slice(1).map(u).join("")}</tbody>`));let v=s.totals,E=i?"":`<section class="totals"><span>${K(lt(v.sticks,"stick"))}</span><span>${K(lt(v.cigars,"cigar"))}</span>${r.includes("price")?v.value.map(I=>`<span>${K(Y(n,I.amount,I.currency))}</span>`).join("")+(v.value.length?"":"<span>No prices</span>")+(v.unpriced&&v.value.length?`<span class="note">${K(lt(v.unpriced,"stick"))} without a price</span>`:""):""}</section>`,T=i?"":`<tr class="cols">${a?"<th></th>":""}<th>Cigar</th>${r.map(I=>`<th class="c-${I}">${K(Qi[I])}</th>`).join("")}</tr>`;return`<!DOCTYPE html>
<html lang="${K(e)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${K(s.title)}</title>
<style>${oa}</style></head>
<body class="${i?"menu":"list"}${a?" photos":""}">
<table>
<thead><tr class="title"><th colspan="${o}"><span class="t">${K(s.title)}</span>${s.dateLine?`<span class="d">${K(s.dateLine)}</span>`:""}</th></tr>${T}</thead>
${g.join(`
`)||`<tbody><tr><td class="empty" colspan="${o}">Nothing in stock.</td></tr></tbody>`}
</table>
${E}
</body></html>`}var oa=`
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
`;var Hr=["location","brand","menu"],la={location:"Where it is",brand:"By brand",menu:"Menu"},da={location:"By humidor, shelf and compartment: a list for the humidor door.",brand:"Every cigar by brand, wherever it sits: a collector's master list.",menu:"Brand, cigar, size, strength and your score, to hand to a guest. No prices, counts or places."},Pr=720;function ca(){let n=window;return n.externalApp?"android":n.webkit?.messageHandlers?.getExternalAuth?"ios":null}var ts=class extends ${constructor(){super(...arguments);this._o={..._e};this._doc="";this._busy=!1;this._error="";this._scale=1;this._height=400;this._built="";this._token=0;this.fit=()=>{let t=this.renderRoot.querySelector(".paper"),e=this.frame?.contentDocument;!t||!e?.documentElement||(this._scale=Math.min(1,t.clientWidth/Pr),this._height=e.documentElement.scrollHeight)}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_o:{state:!0},_doc:{state:!0},_busy:{state:!0},_error:{state:!0},_scale:{state:!0},_height:{state:!0}}}get prefsKey(){return`vitola.print.${this.hass?.user?.id??"anyone"}`}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(localStorage.getItem(this.prefsKey)??"null");t&&typeof t=="object"&&(this._o={..._e,...t,grouping:Hr.includes(t.grouping)?t.grouping:_e.grouping,columns:Array.isArray(t.columns)?t.columns.filter(e=>Ge.includes(e)):_e.columns,prices:t.prices===!0})}catch{}this._resize=new ResizeObserver(()=>this.fit())}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect()}firstUpdated(){let t=this.renderRoot.querySelector(".paper");t&&this._resize?.observe(t)}set(t){this._o={...this._o,...t},localStorage.setItem(this.prefsKey,JSON.stringify(this._o))}list(){return Lr(this.hass,this.index,this._o)}updated(){let t=JSON.stringify([this._o,this.index.data.holdings.length,this.index.data.purchases.map(e=>e.updated_at).join()]);t!==this._built&&(this._built=t,this.rebuild())}async signedThumbs(t){let e=[...new Set(t.groups.flatMap(r=>r.rows.map(a=>a.photoId)).filter(r=>!!r))],i=new Map;return await Promise.all(e.map(async r=>{try{let a=new URL(await Gt(this.hass,r,"thumb"),location.origin).href,o=new Image;o.src=a,await o.decode(),i.set(r,a)}catch{}})),i}async rebuild(){let t=++this._token;this._busy=!0;try{let e=this.list(),i=this._o.photos?await this.signedThumbs(e):null;if(t!==this._token)return;this._doc=Xi(this.hass,e,i,this.hass.language),this._error=""}catch(e){this._error=y(e)}finally{t===this._token&&(this._busy=!1)}}get frame(){return this.renderRoot.querySelector("iframe")}async imagesReady(t){let e=[...t.images].filter(i=>!i.complete);e.length&&await Promise.race([Promise.all(e.map(i=>new Promise(r=>(i.onload=r,i.onerror=r)))),new Promise(i=>setTimeout(i,8e3))])}async print(){let t=this.frame?.contentWindow;t&&(await this.imagesReady(t.document),t.focus(),t.print())}async file(){let t=this.list(),e=null;if(this._o.photos){e=new Map;for(let[a,o]of await this.signedThumbs(t))try{e.set(a,await ha(o))}catch{}}let i=Xi(this.hass,t,e,this.hass.language),r=`${t.title.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")||"vitola"}.html`;return new File([i],r,{type:"text/html"})}async save(){this._error="";try{let t=await this.file(),e=URL.createObjectURL(t),i=document.createElement("a");i.href=e,i.download=t.name,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(e),6e4)}catch(t){this._error=y(t)}}async share(){this._error="";try{let t=await this.file();await navigator.share({files:[t]})}catch(t){t?.name!=="AbortError"&&(this._error=y(t))}}get canShareFiles(){try{return typeof navigator.share=="function"&&!!navigator.canShare?.({files:[new File([""],"x.html",{type:"text/html"})]})}catch{return!1}}render(){let t=this._o,e=this.index.data.humidors.filter(u=>!u.archived),i=u=>t.humidors==null||t.humidors.includes(u),r=(u,m)=>{let g=e.map(p=>p.id).filter(p=>p===u?m:i(p));this.set({humidors:g.length===e.length?null:g})},a=t.grouping==="menu"?Ji:Ge.filter(u=>u!=="price"&&!(u==="location"&&t.grouping==="location")),o=(u,m)=>this.set({columns:m?[...t.columns.filter(g=>g!==u),u]:t.columns.filter(g=>g!==u)}),d=ca(),c=(u,m,g,p=!1)=>l`<label class="check"><input type="checkbox" .checked=${u} ?disabled=${p} @change=${v=>m(v.target.checked)} />${g}</label>`;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="card">
        <h3>Style</h3>
        ${A(Hr,t.grouping,u=>u&&this.set({grouping:u}),{clearable:!1,label:u=>la[u]})}
        <p class="muted">${da[t.grouping]}</p>

        ${e.length>1?l`<h3>Humidors</h3>
              <div class="checks">${e.map(u=>c(i(u.id),m=>r(u.id,m),u.name,i(u.id)&&t.humidors?.length===1))}</div>`:h}

        <h3>Columns</h3>
        <div class="checks">${a.map(u=>c(t.columns.includes(u),m=>o(u,m),Qi[u]))}</div>
        <div class="checks">
          ${c(t.photos,u=>this.set({photos:u}),"Thumbnails")}
          ${t.grouping==="menu"?h:c(t.prices,u=>this.set({prices:u}),"Prices (per stick, and the value in the totals)")}
        </div>

        <h3>Heading</h3>
        <div class="fields">
          <label class="field wide">Title
            <input .value=${t.title} placeholder=${Zi[t.grouping]} @change=${u=>this.set({title:u.target.value})} />
          </label>
        </div>
        ${c(t.dateLine,u=>this.set({dateLine:u}),"Today's date under the title")}
      </div>

      <div class="card">
        <div class="actions first">
          ${d?h:l`<button class="primary" ?disabled=${this._busy||!this._doc} @click=${this.print}>Print</button>`}
          ${this.canShareFiles?l`<button class=${d?"primary":""} ?disabled=${this._busy} @click=${this.share}>Share file…</button>`:h}
          <button class=${d&&!this.canShareFiles?"primary":""} ?disabled=${this._busy} @click=${this.save}>Save as file</button>
        </div>
        <p class="muted">
          ${d?l`The Home Assistant app can't print. ${d==="ios"?"Share or save":"Save"} the file and open it in
                ${d==="ios"?"Safari (or Files)":"Chrome"} to print it or save it as a PDF; or open Vitola in your
                phone's browser and print from there.`:"Your browser's print dialog can also save it as a PDF; pick A4 or Letter there."}
          Made on this device; Vitola sends it nowhere.
        </p>
      </div>

      <div class="paper" style=${`height:${Math.ceil(this._height*this._scale)}px`}>
        <iframe
          title="Print preview"
          sandbox="allow-same-origin allow-modals"
          .srcdoc=${this._doc}
          style=${`width:${Pr}px;height:${this._height}px;transform:scale(${this._scale})`}
          @load=${this.fit}
        ></iframe>
      </div>
    `}static{this.styles=[C,x`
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
    `]}};k("vitola-print-view",ts);async function ha(n){let s=await fetch(n,{credentials:"same-origin"});if(!s.ok)throw new Error(s.statusText);let t=await createImageBitmap(await s.blob()),e=96,i=document.createElement("canvas");i.width=i.height=e;let r=Math.min(t.width,t.height);return i.getContext("2d").drawImage(t,(t.width-r)/2,(t.height-r)/2,r,r,0,0,e,e),i.toDataURL("image/jpeg",.8)}var ua=["single","pack","box","sampler","gift"],Ke=["pack","box","sampler"],pa={pack:"Packs",box:"Boxes",sampler:"Samplers"},ma=["online","brick_and_mortar","duty_free","private"],V="__new__",Ot="__auto__",Et="__given__",ga=1,Z=n=>parseInt(n,10)||0,es=class extends ${constructor(){super(...arguments);this._lines=[];this._error="";this._busy=!1;this.addLine=()=>{this._lines=[...this._lines,this.newLine()],this.updateComplete.then(()=>{let t=this.renderRoot.querySelectorAll(".line");t[t.length-1]?.scrollIntoView({behavior:"smooth",block:"start"})})};this.save=async()=>{let t=this._order;if(this._error="",t.store===V&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=t.store===V||t.store===Ot?null:t.store,i=[];for(let[r,a]of this._lines.entries()){let o=this.toLine(a,r,e);if(typeof o=="string")return void(this._error=o);i.push(o)}this._busy=!0;try{if(t.store===V){let o=await w.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind,...t.new_store_website?{website:t.new_store_website}:{}});i.forEach(d=>d.purchase.store_id=o.id),this._order={...t,store:o.id}}let{purchases:r}=await w.addOrder(this.hass,i),a=new Set(r.map(o=>o.cigar_id));f(this,a.size===1?{view:"cigar",id:r[0].cigar_id}:{view:"humidors"},!0)}catch(r){this._error=y(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},cigarId:{attribute:!1},humidorId:{attribute:!1},wishlistId:{attribute:!1},_order:{state:!0},_lines:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._order)return;this._order={store:Ot,new_store_name:"",new_store_kind:"brick_and_mortar",new_store_website:"",order_number:"",currency:this.index.data.currency||this.hass.config.currency||"USD",ordered_on:"",received_on:qt(),into_humidor_on:qt()};let t=this.wishlistId?this.index.data.wishlist?.find(e=>e.id===this.wishlistId):void 0;this._lines=[{...this.newLine(t?.cigar_id??this.cigarId??""),product_url:t?.product_url??""}]}defaultHumidor(){return this.humidorId??this.index.data.humidors.find(t=>!t.archived)?.id??""}lineGoal(t){let e=t.cigar===V?t.newCigar:this.index.cigars.get(t.cigar),i=er(e,this.index.data.settings);return{aging_goal:i.aging_goal?String(i.aging_goal):"",aging_goal_unit:i.aging_goal_unit}}newLine(t=""){let e=t||(this.index.data.cigars.length?"":V);return{...this.lineGoal({cigar:e,newCigar:{}}),goalTyped:!1,key:ga++,product_url:"",cigar:e,newCigar:{},packaging:"box",packs:"1",pack_size:"",quantity:"",quantityTyped:!1,price_total:"",box_code:"",box_date:"",gifted_by:"",notes:"",places:[{humidor_id:this.defaultHumidor(),shelf:"",compartment:"",quantity:"",to:""}]}}setOrder(t,e){this._order={...this._order,[t]:e}}setLine(t,e){this._lines=this._lines.map((i,r)=>{if(r!==t)return i;let a={...i,...e};if(("cigar"in e||"newCigar"in e)&&!a.goalTyped&&(a={...a,...this.lineGoal(a)}),("packs"in e||"pack_size"in e||"packaging"in e)&&!a.quantityTyped){let o=Z(a.pack_size);Ke.includes(a.packaging)&&o&&(a.quantity=String((Z(a.packs)||1)*o))}return a.quantity!==i.quantity&&a.places.length===1&&(a={...a,places:[{...a.places[0],quantity:a.quantity}]}),a})}setPlace(t,e,i){let r=this._lines[t];this.setLine(t,{places:r.places.map((a,o)=>o===e?{...a,...i}:a)})}addPlace(t,e){let i=this._lines[t],r=i.places.reduce((c,u)=>c+Z(u.quantity),0),a=Math.max(0,Z(i.quantity)-r),o=i.places;if(e&&!a&&o.length===1){let c=Ke.includes(i.packaging)?Z(i.pack_size):0,u=c&&c<Z(o[0].quantity)?c:1;Z(o[0].quantity)>u&&(o=[{...o[0],quantity:String(Z(o[0].quantity)-u)}],a=u)}let d=e?Et:i.places.find(c=>c.humidor_id!==Et)?.humidor_id??this.defaultHumidor();this.setLine(t,{places:[...o,{humidor_id:d,shelf:"",compartment:"",quantity:a?String(a):"",to:""}]})}removePlace(t,e){this.setLine(t,{places:this._lines[t].places.filter((i,r)=>r!==e)})}removeLine(t){this._lines=this._lines.filter((e,i)=>i!==t)}input(t,e,i,r="text",a={}){return l`<label class="field ${a.class??""}">
      ${i}
      <input
        type=${r}
        inputmode=${a.inputmode??(r==="number"?"decimal":"text")}
        placeholder=${a.placeholder??""}
        min=${a.min??""}
        step=${a.step??"any"}
        .value=${t}
        @input=${o=>e(o.target.value)}
      />
    </label>`}orderInput(t,e,i="text",r={}){return this.input(this._order[t],a=>this.setOrder(t,a),e,i,r)}lineInput(t,e,i,r="text",a={}){return this.input(this._lines[t][e],o=>this.setLine(t,{[e]:o}),i,r,a)}render(){let t=this._order;if(!this.index.data.humidors.filter(c=>!c.archived).length)return l`<div class="card">
        <p>Add a humidor first, so the sticks have somewhere to go.</p>
        <button class="primary" @click=${()=>f(this,{view:"humidor-form"})}>Add humidor</button>
      </div>`;let i=this._lines.map(c=>Fs(c.product_url)).find(Boolean),r=i?this.index.data.stores.find(c=>(c.website??"").replace(/^www\./,"")===i):void 0,a=this._lines.length>1,o=this._lines.reduce((c,u)=>c+(u.packaging==="gift"?0:parseFloat(u.price_total)||0),0),d=this._lines.reduce((c,u)=>c+Z(u.quantity),0);return l`
      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          <label class="field">
            Store
            <select @change=${c=>this.setOrder("store",c.target.value)}>
              <option value=${Ot} ?selected=${t.store===Ot}>
                ${i?r?`${r.name} (from link)`:`New: ${i} (from link)`:"None"}
              </option>
              ${this.index.data.stores.map(c=>l`<option value=${c.id} ?selected=${t.store===c.id}>${c.name}</option>`)}
              <option value=${V} ?selected=${t.store===V}>New store…</option>
            </select>
          </label>
          ${this.orderInput("order_number","Order number")}
          ${t.store===V?l`${this.orderInput("new_store_name","Store name")}
                <label class="field">
                  Kind
                  <select @change=${c=>this.setOrder("new_store_kind",c.target.value)}>
                    ${ma.map(c=>l`<option value=${c} ?selected=${t.new_store_kind===c}>${S(c)}</option>`)}
                  </select>
                </label>`:h}
          ${this.orderInput("ordered_on","Ordered","date")} ${this.orderInput("received_on","Received","date")}
          ${this.orderInput("into_humidor_on","Into humidor","date")} ${this.orderInput("currency","Currency")}
        </div>
      </div>

      ${this._lines.map((c,u)=>this.renderLine(c,u,a))}

      <button class="add-line" @click=${this.addLine}>+ Add another cigar</button>

      ${a?l`<div class="card summary row">
            <span class="grow">${this._lines.length} cigars · ${d} sticks</span>
            ${o?l`<strong>${Y(this.hass,o,t.currency)}</strong>`:h}
          </div>`:h}
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>F(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          ${a?"Save order":"Save purchase"}
        </button>
      </div>
    `}setLink(t,e){let i=this._lines[t].link??{busy:!1,error:"",ticks:{}};this._lines=this._lines.map((r,a)=>a===t?{...r,link:{...i,...e}}:r)}async readLink(t){let e=this._lines[t].product_url.trim();if(!/^https?:\/\//i.test(e))return this.setLink(t,{error:"Paste a link starting with https://",found:void 0});this.setLink(t,{busy:!0,error:"",found:void 0});try{let i=await w.readLink(this.hass,e),r=this._lines[t],a={store:this._order.store===Ot&&!!(i.store_id||i.store_name),cigar:!!(i.cigar_id||i.cigar.brand)&&(r.cigar===""||r.cigar===V),pack:!!i.packaging&&!r.quantityTyped,price:i.price!=null&&!r.price_total,image:!1};this.setLink(t,{busy:!1,found:i,ticks:a})}catch(i){this.setLink(t,{busy:!1,error:y(i)})}}async applyLink(t){let e=this._lines[t].link,i=e?.found;if(!e||!i)return;let r=e.ticks,a=this._lines[t],o={};if(r.cigar)if(i.cigar_id)o.cigar=i.cigar_id;else{let d={...a.newCigar};for(let[c,u]of Object.entries(i.cigar)){let m=c;u!=null&&u!==""&&(d[m]==null||d[m]==="")&&(d[m]=u)}o.cigar=V,o.newCigar=d}if(r.pack&&i.packaging&&(o.packaging=i.packaging,i.packaging==="single"?o.quantity="1":i.pack_size&&(o.pack_size=String(i.pack_size),o.packs=a.packs||"1")),r.price&&i.price!=null&&(o.price_total=String(i.price)),this.setLine(t,o),r.price&&i.currency&&i.currency!==this._order.currency&&(this._lines.some((c,u)=>u!==t&&c.price_total)||this.setOrder("currency",i.currency)),r.store&&this._order.store===Ot&&(i.store_id?this.setOrder("store",i.store_id):i.store_name&&(this._order={...this._order,store:V,new_store_name:i.store_name,new_store_kind:"online",new_store_website:i.facts.domain??""})),r.image&&i.image_url&&(o.cigar??a.cigar)===V){this.setLink(t,{busy:!0});try{let d=await w.linkImage(this.hass,i.image_url),c=this._lines[t];this.setLine(t,{newCigar:{...c.newCigar,photo_ids:[...c.newCigar.photo_ids??[],d.id]}}),this.setLink(t,{busy:!1,found:void 0})}catch(d){this.setLink(t,{busy:!1,error:`The picture couldn't be fetched: ${y(d)}`,found:void 0})}return}this.setLink(t,{found:void 0})}renderLink(t,e){let i=t.link,r=i?.found,a=l`<div class="wide row link-row">
      <button class="link" ?disabled=${!t.product_url.trim()||i?.busy} @click=${()=>this.readLink(e)}>
        ${i?.busy?"Reading\u2026":"Fill from link"}
      </button>
      <span class="muted small">Vitola opens this one page and reads its public product details.</span>
    </div>`;if(!r)return l`${a}${i?.error?l`<div class="wide error-box">${i.error}</div>`:h}`;let o=(p,v,E=!1)=>l`<label class="tick">
      <input
        type="checkbox"
        .checked=${i.ticks[p]&&!E}
        ?disabled=${E}
        @change=${T=>this.setLink(e,{ticks:{...i.ticks,[p]:T.target.checked}})}
      />
      <span>${v}</span>
    </label>`,d=r.cigar_id?this.index.cigars.get(r.cigar_id):void 0,c=r.store_id?this.index.stores.get(r.store_id)?.name:r.store_name,u=r.cigar,m=d?l`Cigar: <strong>${b(d)}</strong> (already in Vitola)`:l`New cigar: <strong>${[u.brand,u.line].filter(Boolean).join(" ")}</strong>${u.shape?`, ${S(u.shape)}`:""}${u.length_mm&&u.ring_gauge?`, ${u.length_mm} mm \xD7 ${u.ring_gauge}`:""}`,g=!r.cigar_id&&(i.ticks.cigar||t.cigar===V);return l`<div class="wide found">
      <div class="muted small">Found on ${r.facts.domain}: “${r.name||r.facts.product_name}”. Tick what to use:</div>
      ${c?o("store",l`Store: <strong>${c}</strong>${r.store_id?"":" (new)"}`,this._order.store!==Ot):h}
      ${u.brand||d?o("cigar",m):h}
      ${r.packaging?o("pack",l`${S(r.packaging)}${r.pack_size&&r.packaging!=="single"?` of ${r.pack_size}`:""}`):h}
      ${r.price!=null?o("price",l`Price: <strong>${Y(this.hass,r.price,r.currency??this._order.currency)}</strong>`):h}
      ${r.image_url?o("image",l`Use the store's picture as a cigar photo${g?"":" (only for a new cigar)"}`,!g):h}
      <div class="row">
        <button class="link" @click=${()=>this.setLink(e,{found:void 0})}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${i.busy} @click=${()=>this.applyLink(e)}>${i.busy?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save the purchase.</div>
    </div>`}renderLine(t,e,i){let r=[...this.index.data.cigars].sort((m,g)=>b(m).localeCompare(b(g))),a=Z(t.quantity),o=t.places.reduce((m,g)=>m+Z(g.quantity),0),d=parseFloat(t.price_total),c=Ke.includes(t.packaging),u=t.places.some(m=>m.humidor_id===Et);return l`
      <div class="card line">
        <div class="row head">
          <h3 class="grow">${i?`Cigar ${e+1}`:"Cigar"}</h3>
          ${i?l`<button class="link danger" @click=${()=>this.removeLine(e)}>Remove</button>`:h}
        </div>
        <div class="fields">
          ${this.lineInput(e,"product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.renderLink(t,e)}
          <label class="field wide">
            Cigar *
            <select @change=${m=>this.setLine(e,{cigar:m.target.value})}>
              <option value="" ?selected=${t.cigar===""} disabled>Pick a cigar</option>
              ${r.map(m=>l`<option value=${m.id} ?selected=${t.cigar===m.id}>${b(m)}</option>`)}
              <option value=${V} ?selected=${t.cigar===V}>New cigar…</option>
            </select>
          </label>
        </div>
        ${t.cigar===V?l`<vitola-cigar-fields
              scan
              .hass=${this.hass}
              .values=${t.newCigar}
              @use-cigar=${m=>this.setLine(e,{cigar:m.detail})}
              @change=${m=>this.setLine(e,{newCigar:m.target.values})}
            ></vitola-cigar-fields>`:h}

        <div class="fields">
          <label class="field">
            Packaging
            <select @change=${m=>this.setLine(e,{packaging:m.target.value})}>
              ${ua.map(m=>l`<option value=${m} ?selected=${t.packaging===m}>${S(m)}</option>`)}
            </select>
          </label>
          ${c?l`${this.lineInput(e,"packs",pa[t.packaging],"number",{min:"1",step:"1",inputmode:"numeric"})}
                ${this.lineInput(e,"pack_size",`Sticks per ${t.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"})}`:h}
          ${this.input(t.quantity,m=>this.setLine(e,{quantity:m,quantityTyped:m!==""}),"Sticks *","number",{min:"1",step:"1",inputmode:"numeric"})}
          ${t.packaging==="gift"?this.lineInput(e,"gifted_by","Gift from"):this.lineInput(e,"price_total","Price","number",{min:"0"})}
          ${t.packaging==="box"?l`${this.lineInput(e,"box_code","Box code")} ${this.lineInput(e,"box_date","Box date","date")}`:h}
          ${Tt("Rest goal",{amount:t.aging_goal,unit:t.aging_goal_unit},(m,g)=>this.setLine(e,{aging_goal:m,aging_goal_unit:g,goalTyped:!0}))}
        </div>
        ${!isNaN(d)&&a?l`<div class="muted">${Y(this.hass,d/a,this._order.currency)} per stick</div>`:h}
        ${this.readyHint(t)}

        <h4>Put them in</h4>
        ${t.places.map((m,g)=>this.renderPlace(e,g,m,t.places.length))}
        <div class="row">
          <span class="grow muted ${a&&o!==a?"bad":""}">
            ${a?`${o} of ${a} placed`:""}
          </span>
          <button class="link" @click=${()=>this.addPlace(e,!1)}>Split</button>
          ${u?h:l`<button class="link" @click=${()=>this.addPlace(e,!0)}>Give some away</button>`}
        </div>
        ${this.lineInput(e,"notes","Notes","text",{class:"wide"})}
      </div>
    `}readyHint(t){let e=mt(t.aging_goal,t.aging_goal_unit),i=this._order,r=i.into_humidor_on||i.received_on||i.ordered_on||qt();if(!e.aging_goal)return h;let a=fi(new Date(r+"T00:00:00"),e.aging_goal,e.aging_goal_unit),o=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`;return l`<div class="muted">
      Ready to smoke on ${D(this.hass,o)} (${st(e.aging_goal,e.aging_goal_unit)})
    </div>`}renderPlace(t,e,i,r){let a=this.index.data.humidors.filter(u=>!u.archived),o=this.index.humidors.get(i.humidor_id),d=i.humidor_id===Et,c=this._lines[t].places.some((u,m)=>m!==e&&u.humidor_id===Et);return l`<div class="placement">
      <label class="field">
        ${d?"Where":"Humidor"}
        <select @change=${u=>this.setPlace(t,e,{humidor_id:u.target.value,shelf:"",compartment:""})}>
          ${a.map(u=>l`<option value=${u.id} ?selected=${u.id===i.humidor_id}>${u.name}</option>`)}
          ${c?h:l`<option value=${Et} ?selected=${d}>Given away</option>`}
        </select>
      </label>
      ${d?l`<label class="field">
            To
            <input
              placeholder="Who got them"
              .value=${i.to}
              @input=${u=>this.setPlace(t,e,{to:u.target.value})}
            />
          </label>`:o?.shelves.length?Ae(o,i,u=>this.setPlace(t,e,u)):l`<span></span>`}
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
      ${r>1?l`<button class="link danger remove" aria-label="Remove" @click=${()=>this.removePlace(t,e)}>✕</button>`:h}
    </div>`}toLine(t,e,i){let r=this._order,a=this._lines.length>1?`Cigar ${e+1}: `:"";if(!t.cigar)return`${a}Pick a cigar or add a new one.`;if(t.cigar===V&&!t.newCigar.brand?.trim())return`${a}The new cigar needs a brand.`;let o=Z(t.quantity);if(o<1)return`${a}How many sticks?`;let d=m=>m.trim()===""?null:Number(m),c=t.places.filter(m=>m.humidor_id!==Et).map(m=>({humidor_id:m.humidor_id,shelf:m.shelf||null,compartment:m.shelf&&m.compartment||null,quantity:Z(m.quantity)})),u=t.places.find(m=>m.humidor_id===Et);return{purchase:{cigar_id:t.cigar===V?"new":t.cigar,store_id:i,product_url:t.product_url.trim()||null,order_number:r.order_number,packaging:t.packaging,pack_size:Ke.includes(t.packaging)?d(t.pack_size):null,quantity:o,price_total:t.packaging==="gift"?null:d(t.price_total),currency:r.currency.trim()||null,ordered_on:r.ordered_on||null,received_on:r.received_on||null,into_humidor_on:r.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes,...mt(t.aging_goal,t.aging_goal_unit)},placements:c,...t.cigar===V?{new_cigar:t.newCigar}:{},...u?{given_away:{quantity:Z(u.quantity),to:u.to.trim()}}:{}}}static{this.styles=[C,x`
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
    `]}};k("vitola-purchase-form",es);var fa=["single","pack","box","sampler","gift"],Mr=["pack","box","sampler"],va=["online","brick_and_mortar","duty_free","private"],Ar="",Ye="__new__",xt=n=>n==null?"":String(n),is=class extends ${constructor(){super(...arguments);this._error="";this._busy=!1;this.save=async()=>{let t=this._f;if(this._error="",t.store===Ye&&!t.new_store_name.trim())return void(this._error="The new store needs a name.");let e=r=>r.trim()===""?null:Number(r),i={order_number:t.order_number,product_url:t.product_url.trim()||null,packaging:t.packaging,pack_size:Mr.includes(t.packaging)?e(t.pack_size):null,price_total:t.packaging==="gift"?null:e(t.price_total),currency:t.currency.trim()||null,ordered_on:t.ordered_on||null,received_on:t.received_on||null,into_humidor_on:t.into_humidor_on||null,box_code:t.packaging==="box"?t.box_code:"",box_date:t.packaging==="box"&&t.box_date||null,gifted_by:t.packaging==="gift"?t.gifted_by:"",notes:t.notes,...mt(t.aging_goal,t.aging_goal_unit)};this._busy=!0;try{let r=t.store||null;if(t.store===Ye){let a=await w.create(this.hass,"store",{name:t.new_store_name,kind:t.new_store_kind});r=a.id,this._f={...t,store:a.id}}await w.update(this.hass,"purchase",this.purchaseId,{...i,store_id:r}),F(this)}catch(r){this._error=y(r)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},purchaseId:{attribute:!1},_f:{state:!0},_error:{state:!0},_busy:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._f)return;let t=this.index.purchases.get(this.purchaseId);t&&(this._f={store:t.store_id??Ar,new_store_name:"",new_store_kind:"brick_and_mortar",order_number:t.order_number,product_url:xt(t.product_url),packaging:t.packaging,pack_size:xt(t.pack_size),price_total:xt(t.price_total),currency:xt(t.currency),ordered_on:xt(t.ordered_on),received_on:xt(t.received_on),into_humidor_on:xt(t.into_humidor_on),box_code:t.box_code,box_date:xt(t.box_date),gifted_by:t.gifted_by,notes:t.notes,aging_goal:xt(t.aging_goal),aging_goal_unit:t.aging_goal_unit||"months"})}set(t,e){this._f={...this._f,[t]:e}}input(t,e,i="text",r={}){return l`<label class="field ${r.class??""}">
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
    </label>`}select(t,e,i){return l`<label class="field">
      ${e}
      <select @change=${r=>this.set(t,r.target.value)}>
        ${i.map(([r,a])=>l`<option value=${r} ?selected=${this._f[t]===r}>${a}</option>`)}
      </select>
    </label>`}render(){let t=this.index.purchases.get(this.purchaseId),e=this._f;if(!t||!e)return l`<div class="card">This purchase was deleted.</div>`;let i=this.index.cigars.get(t.cigar_id),r=Mr.includes(e.packaging),a=parseFloat(e.price_total),o=[[Ar,"None"],...this.index.data.stores.map(d=>[d.id,d.name]),[Ye,"New store\u2026"]];return l`
      <div class="card">
        <h3>${b(i)}</h3>
        <p class="muted">
          ${t.quantity} sticks. To correct the count, fix it on the stick in its humidor.
          ${t.order_id?"Changes here apply to this cigar only, not the rest of its order.":h}
        </p>
      </div>

      <div class="card">
        <h3>Where from</h3>
        <div class="fields">
          ${this.select("store","Store",o)} ${this.input("order_number","Order number")}
          ${e.store===Ye?l`${this.input("new_store_name","Store name")}
              ${this.select("new_store_kind","Kind",va.map(d=>[d,S(d)]))}`:h}
          ${this.input("product_url","Product link","url",{class:"wide",placeholder:"https://\u2026",inputmode:"url"})}
          ${this.input("ordered_on","Ordered","date")} ${this.input("received_on","Received","date")}
          ${this.input("into_humidor_on","Into humidor","date")}
          ${Tt("Rest goal",{amount:e.aging_goal,unit:e.aging_goal_unit},(d,c)=>{this._f={...this._f,aging_goal:d,aging_goal_unit:c}})}
        </div>
        <div class="muted">${pt(ut(this.preview(t,e)))} ${Ne(this.hass,this.preview(t,e))}</div>
      </div>

      <div class="card">
        <h3>What</h3>
        <div class="fields">
          ${this.select("packaging","Packaging",fa.map(d=>[d,S(d)]))}
          ${r?this.input("pack_size",`Sticks per ${e.packaging}`,"number",{min:"1",step:"1",inputmode:"numeric"}):h}
          ${e.packaging==="gift"?this.input("gifted_by","Gift from"):l`${this.input("price_total","Price","number",{min:"0"})} ${this.input("currency","Currency")}`}
          ${e.packaging==="box"?l`${this.input("box_code","Box code")} ${this.input("box_date","Box date","date")}`:h}
        </div>
        ${e.packaging!=="gift"&&!isNaN(a)?l`<div class="muted">${Y(this.hass,a/t.quantity,e.currency||null)} per stick</div>`:h}
        <label class="field">
          Notes
          <textarea .value=${e.notes} @input=${d=>this.set("notes",d.target.value)}></textarea>
        </label>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>F(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Save</button>
      </div>
    `}preview(t,e){return{...t,ordered_on:e.ordered_on||null,received_on:e.received_on||null,into_humidor_on:e.into_humidor_on||null,box_date:e.packaging==="box"&&e.box_date||null,...mt(e.aging_goal,e.aging_goal_unit)}}static{this.styles=[C,x`
      h3 {
        margin: 0 0 8px;
      }
      textarea {
        margin-top: 4px;
      }
    `]}};k("vitola-purchase-edit-form",is);var Rr=[1,2,3,4,5],_a=["Mild","Mild\u2013med","Medium","Med\u2013full","Full"],ba=["Light","Light\u2013med","Medium","Med\u2013full","Full"],Je=()=>({flavors:[],strength:null,body:null,notes:""});function Qe(n,s,t){let e=new Map(s.flavors.map(r=>[r.tag,r.intensity])),i=r=>{let a=((e.get(r)??0)+1)%4,o=s.flavors.filter(d=>d.tag!==r);a&&o.push({tag:r,intensity:a}),t({flavors:o})};return l`
    <p class="muted hint">Tap a flavor once, twice or three times for how strong it is.</p>
    ${n.flavorGroups.map(([r,a])=>l`<div class="group">
        <span class="group-name">${r==="mine"?"Yours":S(r.split("_").join(" / "))}</span>
        <div class="flavors">
          ${a.map(o=>{let d=e.get(o)??0;return l`<button class="flavor level-${d}" aria-pressed=${d?"true":"false"} @click=${()=>i(o)}>
              ${o}${d?l`<span class="dots">${"\u2022".repeat(d)}</span>`:h}
            </button>`})}
        </div>
      </div>`)}
    <div class="field-label">Strength</div>
    ${A(Rr,s.strength,r=>t({strength:r}),{label:r=>_a[r-1]})}
    <div class="field-label">Body</div>
    ${A(Rr,s.body,r=>t({body:r}),{label:r=>ba[r-1]})}
    <label class="field spaced">
      Notes
      <textarea .value=${s.notes} @input=${r=>t({notes:r.target.value})}></textarea>
    </label>
  `}var Ze=x`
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
`;var ya=["indoor","outdoor","covered_outdoor"],$a=["straight","v_cut","punch","none"],xa=["torch","soft_flame","cedar","matches"],wa=["even","some_correction","canoe","tunnel"],ka=["flaky","medium","firm"],Sa=["yes","maybe","no"],Ta=[1,2,3,4,5],Ca=["Tight","Firm","Right","Easy","Loose"],Ia=["Coffee","Espresso","Whisky","Bourbon","Rum","Cognac","Port","Beer","Wine","Tea","Water","Soda"],rt="new",Nr=()=>({cigar_id:"",purchase_id:null,humidor_id:null,duration_min:null,place_id:null,setting:null,occasion:"",pairing_drink:"",pairing_notes:"",cut:null,light:null,draw:null,burn:null,ash_color:"",ash_firmness:null,ash_hold:"",wrapper_condition:"",thirds:{first:Je(),second:Je(),final:Je()},aroma:"",retrohale:"",finish:"",score:null,would_buy_again:null,favorite:!1,summary:"",conditions:{},photo_ids:[],tags:[]}),ss=class extends ${constructor(){super(...arguments);this._source="";this._newCigar={};this._started="";this._score=null;this._third="first";this._fetching=!1;this._error="";this._busy=!1;this._startError="";this._fetched=!1;this._stored={score:null,shown:null};this._edited=new Set;this.startNow=async()=>{if(this._startError="",!this.cigarId&&this._source!==rt)return void(this._startError="Pick what you're smoking.");if(this._source===rt&&!this._newCigar.brand?.trim())return void(this._startError="The new cigar needs a brand.");this._busy=!0;try{let t=this.holdingId,e=await w.smokeStart(this.hass,{...t?{holding_id:t}:this._source===rt?{new_cigar:this._newCigar}:{cigar_id:this.cigarId},place_id:this._v.place_id,setting:this._v.setting});f(this,{view:"smoke",id:e.id},!0)}catch(t){this._startError=y(t)}finally{this._busy=!1}};this.save=async()=>{this._error="";let t=Number(this.index.settings.score_scale);if(this._score!=null&&(this._score<0||this._score>t))return void(this._error=`The score goes from 0 to ${t}.`);if(!this.editing&&!this.cigarId&&this._source!==rt)return void(this._error="Pick what you're smoking.");if(this._source===rt&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");if(!this._started)return void(this._error="When did you light it?");let{cigar_id:e,purchase_id:i,humidor_id:r,...a}=this._v,o={...a,started_at:ae(this._started),score:this.editing&&this._score===this._stored.shown?this._stored.score:js(this.index.settings,this._score)};this._busy=!0;try{let d;if(this.editing)d=await w.update(this.hass,"review",this.route.id,o);else{let c=this.holdingId;!c&&this._source!==rt&&Object.assign(o,{cigar_id:this.cigarId,purchase_id:i,humidor_id:r}),d=await w.logReview(this.hass,o,{holding_id:c,new_cigar:this._source===rt?this._newCigar:void 0,fill_conditions:!this._fetched})}f(this,{view:"review",id:d.id},!0)}catch(d){this._error=y(d)}finally{this._busy=!1}};this.deleteReview=async()=>{if(!(!this.route.id||!confirm("Delete this review and its photos? The stick stays smoked."))){this._busy=!0;try{await w.remove(this.hass,"review",this.route.id),f(this,{view:"journal"},!0)}catch(t){this._error=y(t)}finally{this._busy=!1}}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},route:{attribute:!1},_v:{state:!0},_source:{state:!0},_newCigar:{state:!0},_started:{state:!0},_score:{state:!0},_third:{state:!0},_fetching:{state:!0},_error:{state:!0},_busy:{state:!0},_startError:{state:!0}}}connectedCallback(){if(super.connectedCallback(),this._v)return;let t=this.route.id?this.index.reviews.get(this.route.id):void 0;if(t){let{id:r,created_at:a,updated_at:o,created_by:d,smoked_by:c,started_at:u,live:m,...g}=t;this._v=structuredClone({...Nr(),...g}),this._started=ne(u),this._score=Me(this.index.settings,t.score),this._stored={score:t.score,shown:this._score},this._edited=new Set(Object.entries(t.conditions).filter(([,p])=>!p.source||p.source==="manual").map(([p])=>p)),this._fetched=!0;return}this._v=Nr(),this._started=ne(null);let e=this.index.reviewsOf()[0],i=e?.place_id&&this.index.places.get(e.place_id)||this.index.data.places[0];if(i&&(this._v={...this._v,place_id:i.id,setting:i.setting}),this.route.purchaseId){let r=this.index.purchases.get(this.route.purchaseId);r&&(this._v={...this._v,cigar_id:r.cigar_id,purchase_id:r.id,humidor_id:this.route.humidorId??null})}else this.route.cigarId?this._v={...this._v,cigar_id:this.route.cigarId}:!this.route.holdingId&&!this.index.data.holdings.length&&(this._source=this.index.data.cigars.length?"":rt);this.fetchConditions()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._fetchTimer)}get editing(){return!!this.route.id}get holdingId(){return this.route.holdingId?this.route.holdingId:this._source.startsWith("h:")?this._source.slice(2):void 0}get cigarId(){let t=this.holdingId?this.index.holdings.get(this.holdingId):void 0;return t?this.index.purchases.get(t.purchase_id)?.cigar_id:this._source.startsWith("c:")?this._source.slice(2):this._v.cigar_id||void 0}set(t,e){this._v={...this._v,[t]:e}}setThird(t,e){this._v={...this._v,thirds:{...this._v.thirds,[t]:{...this._v.thirds[t],...e}}}}fetchConditions(t=300){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>this.doFetch(),t)}async doFetch(){if(this._started){this._fetching=!0;try{let t=await w.conditions(this.hass,{place_id:this._v.place_id,started_at:ae(this._started),holding_id:this.holdingId??null,humidor_id:this._v.humidor_id,setting:this._v.setting,duration_min:this._v.duration_min}),e={};for(let[i,r]of Object.entries(this._v.conditions))(this._edited.has(i)||this.editing&&!(i in t))&&(e[i]=r);for(let[i,r]of Object.entries(t))this._edited.has(i)||(e[i]=r);this.set("conditions",e),this._fetched=!0}catch(t){this._error=y(t)}finally{this._fetching=!1}}}conditionKeys(){let e=["temperature","humidity",...this._v.setting&&this._v.setting!=="indoor"?["wind_speed","condition"]:[]];for(let i of Object.keys(jt))this._v.conditions[i]&&!e.includes(i)&&e.push(i);return e}defaultUnit(t){let e=this.hass.config.unit_system;return t==="temperature"||t==="dew_point"?e.temperature:t==="humidity"||t==="humidor_humidity_7d"?"%":t==="wind_speed"||t==="wind_gust"?e.wind_speed??null:t==="pm25"?"\xB5g/m\xB3":null}editCondition(t,e){let i={...this._v.conditions};if(this._edited.add(t),e.trim()==="")delete i[t];else{let r=t==="condition"?e:Number(e);if(t!=="condition"&&Number.isNaN(r))return;i[t]={value:r,unit:i[t]?.unit??this.defaultUnit(t),source:"manual"}}this.set("conditions",i)}render(){if(this.route.holdingId&&!this._busy&&!this.index.holdings.has(this.route.holdingId))return St(this,"Those sticks are gone","They were smoked, given away or moved since this link was made. Pick a cigar from your humidors.");let t=this._v,e=t.place_id?this.index.places.get(t.place_id):void 0,i=this.index.settings,r=Number(i.score_scale),a=this.editing?this.index.reviews.get(this.route.id)?.live:null;return l`
      ${this.renderStick()}
      ${a?.auto_closed&&t.duration_min==null?l`<div class="card note">This smoke was still going after ${Math.round(this.index.data.session_limit_min/60)} hours, so Vitola closed it. Fill in how many minutes it lasted.</div>`:h}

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
              @change=${o=>{let d=o.target.value||null;if(d==="__new__")return f(this,{view:"place-form"});this._v={...this._v,place_id:d,setting:d?this.index.places.get(d).setting:this._v.setting},this.fetchConditions()}}
            >
              <option value="" ?selected=${!t.place_id}>Not set</option>
              ${this.index.data.places.map(o=>l`<option value=${o.id} ?selected=${o.id===t.place_id}>${o.name}</option>`)}
              <option value="__new__">New place…</option>
            </select>
          </label>
        </div>
        ${A(ya,t.setting,o=>{this.set("setting",o),this.fetchConditions()})}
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
          ${this._fetching?l`<span class="muted">Reading…</span>`:l`<button class="link" @click=${()=>{this._edited.clear(),this.fetchConditions(0)}}>Fill from Home Assistant</button>`}
        </div>
        <div class="fields">
          ${this.conditionKeys().map(o=>{let d=t.conditions[o];return l`<label class="field">
              ${jt[o]}${d?.unit&&o!=="condition"?l` (${d.unit})`:h}
              <input
                type=${o==="condition"?"text":"number"}
                inputmode=${o==="condition"?"text":"decimal"}
                step="any"
                .value=${d?.value==null?"":String(d.value)}
                @change=${c=>this.editCondition(o,c.target.value)}
              />
              ${d?.source&&d.source!=="manual"?l`<span class="source">${o==="humidor_humidity_7d"?kt(o,d)+" \xB7 ":d.min!=null&&d.max!=null&&d.min!==d.max?`${d.min}\u2013${d.max} \xB7 `:""}${d.source==="open-meteo"?"Open-Meteo":this.hass.states[d.source]?.attributes.friendly_name??d.source}</span>`:h}
            </label>`})}
        </div>
        ${this.conditionsNote(e)}
      </div>

      <div class="card">
        <h3>By third</h3>
        <div class="tabs" role="tablist">
          ${bt.map(o=>l`<button role="tab" aria-selected=${this._third===o?"true":"false"} @click=${()=>this._third=o}>
              ${S(o)}${t.thirds[o].flavors.length?l` <span class="chip">${t.thirds[o].flavors.length}</span>`:h}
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
        ${A(Sa,t.would_buy_again,o=>this.set("would_buy_again",o))}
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
            <datalist id="drinks">${Ia.map(o=>l`<option value=${o}></option>`)}</datalist>
          </label>
          ${this.text("pairing_notes","Pairing notes")}
        </div>
        <div class="field-label">Cut</div>
        ${A($a,t.cut,o=>this.set("cut",o),{label:o=>o==="v_cut"?"V-cut":S(o)})}
        <div class="field-label">Light</div>
        ${A(xa,t.light,o=>this.set("light",o))}
      </details>

      <details class="card">
        <summary><h3>Construction</h3></summary>
        <div class="field-label">Draw</div>
        ${A(Ta,t.draw,o=>this.set("draw",o),{label:o=>Ca[o-1]})}
        <div class="field-label">Burn</div>
        ${A(wa,t.burn,o=>this.set("burn",o))}
        <div class="field-label">Ash</div>
        ${A(ka,t.ash_firmness,o=>this.set("ash_firmness",o))}
        <div class="fields spaced">
          ${this.text("ash_color","Ash color","Light grey")} ${this.text("ash_hold","Ash held","1 inch")}
          ${this.text("wrapper_condition","Wrapper","Oily, no cracks")}
        </div>
      </details>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        ${this.editing?l`<button class="danger" ?disabled=${this._busy} @click=${this.deleteReview}>Delete</button><span class="grow"></span>`:h}
        <button @click=${()=>F(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>${this.saveLabel()}</button>
      </div>
    `}saveLabel(){return this.editing?"Save":this.holdingId?"Save and take from stock":"Save review"}renderStick(){if(this.editing||this.route.purchaseId||this.route.cigarId){let i=this.index.cigars.get(this._v.cigar_id);return l`<div class="card">
        <h2>${b(i)}</h2>
        ${this.route.purchaseId?l`<span class="muted">Already taken out of stock.</span>`:h}
        ${this.route.cigarId?l`<span class="muted">Not from your humidors; stock is not changed.</span>`:h}
        ${this.route.cigarId?this.renderStartNow():h}
      </div>`}if(this.route.holdingId){let i=this.index.holdings.get(this.route.holdingId);return i?l`<div class="card">
        <h2>${b(this.index.cigarOf(i))}</h2>
        <span class="muted">${this.holdingText(i.id,!1)} · one stick comes out of stock when you save.</span>
        ${this.renderStartNow()}
      </div>`:l`<div class="card error-box">Those sticks are gone. Go back and pick another.</div>`}let t=[...this.index.data.holdings].sort((i,r)=>b(this.index.cigarOf(i)).localeCompare(b(this.index.cigarOf(r)))),e=[...this.index.data.cigars].sort((i,r)=>b(i).localeCompare(b(r)));return l`<div class="card">
      <h3>What are you smoking?</h3>
      <label class="field">
        <select
          @change=${i=>{this._source=i.target.value,this.fetchConditions()}}
        >
          <option value="" ?selected=${!this._source} disabled>Pick a cigar</option>
          ${t.length?l`<optgroup label="From my humidors">
                ${t.map(i=>l`<option value=${"h:"+i.id} ?selected=${this._source==="h:"+i.id}>${this.holdingText(i.id,!0)}</option>`)}
              </optgroup>`:h}
          <optgroup label="Not from my humidors">
            ${e.map(i=>l`<option value=${"c:"+i.id} ?selected=${this._source==="c:"+i.id}>${b(i)}</option>`)}
            <option value=${rt} ?selected=${this._source===rt}>New cigar…</option>
          </optgroup>
        </select>
      </label>
      ${this.holdingId?l`<span class="muted">One stick comes out of stock when you save.</span>`:h}
      ${this._source.startsWith("c:")?l`<span class="muted">Stock is not changed.</span>`:h}
      ${this._source===rt?l`<vitola-cigar-fields
            scan
            .hass=${this.hass}
            .values=${this._newCigar}
            @use-cigar=${i=>{this._source="c:"+i.detail,this.fetchConditions()}}
            @change=${i=>this._newCigar=i.target.values}
          ></vitola-cigar-fields>`:h}
      ${this.cigarId||this._source===rt?this.renderStartNow():h}
    </div>`}renderStartNow(){return l`<div class="row start-now">
      <span class="grow muted">Lighting it now?</span>
      <button ?disabled=${this._busy} @click=${this.startNow}>Start smoke</button>
    </div>
    ${this._startError?l`<div class="error-box">${this._startError}</div>`:h}`}holdingText(t,e){let i=this.index.holdings.get(t),a=[this.index.humidors.get(i.humidor_id)?.name,yt(i.shelf,i.compartment)].filter(Boolean).join(" \xB7 ");return e?`${b(this.index.cigarOf(i))} \u2014 ${a} (${i.quantity})`:a}conditionsNote(t){if(!t)return l`<p class="muted">Pick a place to fill these from Home Assistant.</p>`;if(!t.is_home){let r=(this._v.setting??t.setting)!=="indoor";return Object.values(this._v.conditions).some(o=>o.source==="open-meteo")?l`<p class="muted">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>`:r?this.index.settings.online_weather?t.latitude==null||t.longitude==null?l`<p class="muted">Add coordinates to ${t.name} to fill in the weather, or type what you know.</p>`:this._fetched&&!this._fetching?l`<p class="muted">Open-Meteo had no weather for that time; type what you know.</p>`:h:l`<p class="muted">Turn on "Weather away from home" in Vitola's settings to fill this in from Open-Meteo, or type what you know.</p>`:l`<p class="muted">Indoors away from home nothing is filled in; type what you know.</p>`}let e=this._v.setting&&this._v.setting!=="indoor",i=[];return!t.temperature_entity&&!t.humidity_entity&&!(e&&this.index.settings.weather_entity)&&i.push(l`Link sensors to ${t.name}${e?l`, or pick a weather entity in settings,`:h} to fill these in.`),this.index.data.recorder||i.push(l` The recorder is off, so only a smoke happening now can be filled.`),i.length?l`<p class="muted">${i}</p>`:h}renderThird(t){return Qe(this.index,this._v.thirds[t],e=>this.setThird(t,e))}text(t,e,i=""){return l`<label class="field">
      ${e}
      <input .value=${this._v[t]} placeholder=${i} @input=${r=>this.set(t,r.target.value)} />
    </label>`}static{this.styles=[C,Ze,x`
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
    `]}};k("vitola-review-form",ss);var Ea=["Tight","Firm","Just right","Easy","Loose"],La=["Mild","Mild\u2013medium","Medium","Medium\u2013full","Full"],Ha=["Light","Light\u2013medium","Medium","Medium\u2013full","Full"],rs=class extends ${constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},_error:{state:!0}}}render(){let t=this.index.reviews.get(this.reviewId);if(!t)return l`<div class="card">This review was deleted.</div>`;let e=this.index.cigars.get(t.cigar_id),i=t.place_id?this.index.places.get(t.place_id):void 0,r=t.humidor_id?this.index.humidors.get(t.humidor_id):void 0,a=this.index.settings,o=[Ft(this.hass,t.started_at),t.duration_min?`${t.duration_min} min`:""],d=[i?.name,t.setting&&i?.setting!==t.setting?S(t.setting).toLowerCase():""],c=[["Occasion",t.occasion],["Drink",[t.pairing_drink,t.pairing_notes].filter(Boolean).join(" \xB7 ")],["Cut",t.cut==="v_cut"?"V-cut":S(t.cut)],["Light",S(t.light)],["From",r?r.name:""],["Aroma",t.aroma],["Retrohale",t.retrohale],["Finish",t.finish]].filter(([,g])=>g),u=[["Draw",t.draw?Ea[t.draw-1]:""],["Burn",S(t.burn)],["Ash",[S(t.ash_firmness),t.ash_color,t.ash_hold?`held ${t.ash_hold}`:""].filter(Boolean).join(", ")],["Wrapper",t.wrapper_condition]].filter(([,g])=>g),m=Object.entries(t.conditions).filter(([g,p])=>jt[g]&&kt(g,p));return l`
      <div class="card">
        <div class="row top">
          <div class="grow">
            <h2><a class="plain" href="#" @click=${g=>this.go(g,t.cigar_id)}>${b(e)}</a></h2>
            <div class="muted">${o.filter(Boolean).join(" \xB7 ")}</div>
            <div class="muted">${d.filter(Boolean).join(", ")}</div>
          </div>
          ${t.score!=null?l`<span class="score big">${tt(a,t.score)}</span>`:h}
        </div>
        <div class="row wrap tags">
          <button class="link fav" aria-pressed=${t.favorite?"true":"false"} @click=${()=>this.toggleFavorite(t)}>
            <span class=${t.favorite?"star":"muted"}>${t.favorite?"\u2605":"\u2606"}</span> Favorite
          </button>
          ${t.would_buy_again?l`<span class="chip">Buy again: ${t.would_buy_again}</span>`:h}
          ${t.tags.map(g=>l`<span class="chip">${g}</span>`)}
        </div>
        ${t.summary?l`<p class="summary">${t.summary}</p>`:h}
        ${t.would_buy_again==="yes"?l`<vitola-wishlist-toggle class="wish" offer .hass=${this.hass} .index=${this.index} .cigarId=${t.cigar_id}></vitola-wishlist-toggle>`:h}
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${t.live?.auto_closed&&t.duration_min==null?l`<div class="card">This smoke was left running, so Vitola closed it. <a href="#" @click=${g=>{g.preventDefault(),f(this,{view:"review-form",id:t.id})}}>Add how long it lasted</a>.</div>`:h}

      ${t.photo_ids.length?l`<div class="card"><vitola-photos .hass=${this.hass} .photoIds=${t.photo_ids}></vitola-photos></div>`:h}

      ${bt.some(g=>this.hasThird(t,g))?l`<div class="card">
            ${bt.filter(g=>this.hasThird(t,g)).map(g=>{let p=t.thirds[g],v=[p.strength?`strength ${La[p.strength-1].toLowerCase()}`:"",p.body?`body ${Ha[p.body-1].toLowerCase()}`:""],E=g==="second"?t.live?.second_at:g==="final"?t.live?.final_at:null;return l`<div class="third">
                <h3>${S(g)} third${E?l` <span class="since">· from ${new Date(E).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"})}</span>`:h}</h3>
                <div class="flavors">
                  ${[...p.flavors].sort((T,I)=>I.intensity-T.intensity).map(T=>l`<span class="flavor level-${T.intensity}">${T.tag}</span>`)}
                </div>
                ${v.some(Boolean)?l`<div class="muted">${v.filter(Boolean).join(" \xB7 ")}</div>`:h}
                ${p.notes?l`<p class="notes">${p.notes}</p>`:h}
              </div>`})}
          </div>`:h}

      ${c.length||u.length?l`<div class="card">
            ${c.length?l`<dl>${c.map(([g,p])=>l`<dt>${g}</dt><dd>${p}</dd>`)}</dl>`:h}
            ${u.length?l`<h3>Construction</h3>
                  <dl>${u.map(([g,p])=>l`<dt>${g}</dt><dd>${p}</dd>`)}</dl>`:h}
          </div>`:h}

      ${m.length?l`<div class="card">
            <h3>Conditions</h3>
            <dl>
              ${m.map(([g,p])=>l`<dt>${jt[g]}</dt>
                  <dd>${kt(g,p)}${p.source==="manual"?l` <span class="muted">(typed)</span>`:h}</dd>`)}
            </dl>
          </div>`:h}

      <div class="actions">
        <button @click=${()=>f(this,{view:"share",reviewId:t.id})}>Share as image</button>
        <button class="primary" @click=${()=>f(this,{view:"review-form",id:t.id})}>Edit</button>
      </div>
    `}hasThird(t,e){let i=t.thirds[e];return!!(i.flavors.length||i.strength||i.body||i.notes)}go(t,e){t.preventDefault(),f(this,{view:"cigar",id:e})}async toggleFavorite(t){try{await w.update(this.hass,"review",t.id,{favorite:!t.favorite})}catch(e){this._error=y(e)}}static{this.styles=[C,x`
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
    `]}};k("vitola-review-view",rs);var ns="",as=class extends ${constructor(){super(...arguments);this._error=""}static{this.properties={hass:{attribute:!1},settings:{attribute:!1},_status:{state:!0},_error:{state:!0}}}willUpdate(t){t.has("settings")&&w.bandScanStatus(this.hass).then(e=>this._status=e).catch(()=>this._status=void 0)}async save(t){this._error="";try{await w.settings(this.hass,t)}catch(e){this._error=y(e)}}needed(t){switch(t.reason){case"no_ai_task":case"no_entity":return"Needs an AI Task entity that accepts images, set up in Home Assistant from an AI integration (Settings \u2192 Devices & services).";case"entity_missing":return"The picked AI Task entity is gone or unavailable. Pick another one.";case"pick_entity":return"Pick which AI Task entity reads bands, or set a preferred one in Settings \u2192 System \u2192 AI.";default:return""}}render(){let t=this.settings,e=this._status,i=t.band_scan??!0,r=e?.entities??[],a=t.band_scan_entity??ns,o=e?this.needed(e):"";return l`<div class="card">
      <h3>Band scan</h3>
      <label class="check">
        <input
          type="checkbox"
          .checked=${i}
          @change=${d=>this.save({band_scan:d.target.checked})}
        />
        Show Scan band when adding a new cigar
      </label>
      ${r.length?l`<div class="fields">
            <label class="field">
              AI Task entity
              <select
                @change=${d=>this.save({band_scan_entity:d.target.value||null})}
              >
                <option value=${ns} ?selected=${a===ns}>Home Assistant's default</option>
                ${r.map(d=>l`<option value=${d.entity_id} ?selected=${a===d.entity_id}>${d.name}</option>`)}
                ${a&&!r.some(d=>d.entity_id===a)?l`<option value=${a} selected>${a} (missing)</option>`:h}
              </select>
            </label>
          </div>`:h}
      ${i&&o?l`<p>${o}</p>`:h}
      <p class="muted">
        Only when you press Scan band: the band photo goes to the AI service you set up in Home Assistant, which may be a
        cloud service, and it suggests the brand, line, vitola name, wrapper and country printed on it. Vitola itself
        ships no AI and sends the photo nowhere else. Nothing is saved until you save the cigar.
      </p>
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
    </div>`}static{this.styles=[C,x`
      :host {
        display: block;
      }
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
    `]}};k("vitola-band-scan-settings",as);var Pa=["100","10","5"],Ma={100:"100 points",10:"10 points",5:"5 stars"},os=class extends ${constructor(){super(...arguments);this._flavor="";this._error="";this.addFlavor=t=>{t.preventDefault();let e=this._flavor.trim().toLowerCase(),i=this.index.settings.custom_flavors,r=Object.values(this.index.data.flavor_wheel).flat();if(!e||i.includes(e)||r.includes(e)){this._flavor="";return}this._flavor="",this.save({custom_flavors:[...i,e]})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_flavor:{state:!0},_error:{state:!0}}}async save(t){this._error="";try{await w.settings(this.hass,t)}catch(e){this._error=y(e)}}async download(t){this._error="";try{await w.download(this.hass,t)}catch(e){this._error=y(e)}}async undo(t){if(confirm("Remove everything this import added?")){this._error="";try{await w.importUndo(this.hass,t)}catch(e){this._error=y(e)}}}renderImports(){let t=[...this.index.data.imports??[]].sort((e,i)=>i.created_at.localeCompare(e.created_at));return l`<div class="card">
      <div class="row">
        <h3 class="grow">Import</h3>
        <button class="link" @click=${()=>f(this,{view:"import"})}>From My Humidor</button>
      </div>
      <p class="muted">Adds cigars, stock and reviews from a My Humidor backup. Nothing already in Vitola is overwritten.</p>
      ${t.map(e=>{let i=e.counts;return l`<div class="line static">
          <span class="grow">
            ${Ft(this.hass,e.created_at)}
            <span class="muted">· ${i.cigars} cigars, ${i.sticks} sticks, ${i.reviews} reviews</span>
          </span>
          ${e.undone_at?l`<span class="muted">Undone</span>`:l`<button class="link danger" @click=${()=>this.undo(e.id)}>Undo</button>`}
        </div>`})}
    </div>`}render(){let t=this.index.settings;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}

      <div class="card">
        <h3>Score</h3>
        ${A(Pa,t.score_scale,e=>e&&this.save({score_scale:e}),{clearable:!1,label:e=>Ma[e]})}
        <p class="muted">Changing the scale converts every score; nothing is lost.</p>
      </div>

      <div class="card">
        <h3>Rest after shipping</h3>
        <div class="fields">
          ${Tt("Default rest goal",{amount:t.default_aging_goal==null?"":String(t.default_aging_goal),unit:t.default_aging_goal_unit??"weeks"},(e,i)=>{let r=mt(e,i);this.save({default_aging_goal:r.aging_goal,default_aging_goal_unit:r.aging_goal_unit})})}
        </div>
        <p class="muted">
          New purchases get this rest goal unless their cigar has its own. Each purchase shows fresh, resting or
          ready, and Home Assistant gets a "ready to smoke" event when the goal is reached.
        </p>
      </div>

      <div class="card">
        <h3>Weather at home</h3>
        <div class="fields">
          ${Qt(this.hass,"Weather entity",t.weather_entity,e=>e.startsWith("weather."),e=>this.save({weather_entity:e}))}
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

      <vitola-band-scan-settings .hass=${this.hass} .settings=${t}></vitola-band-scan-settings>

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
          <h3 class="grow">Labels and tags</h3>
          <button class="link" @click=${()=>f(this,{view:"labels"})}>Open</button>
        </div>
        <p class="muted">Print QR labels for humidors, shelves and boxes, and link Home Assistant's NFC tags to them.</p>
      </div>

      <div class="card">
        <div class="row">
          <h3 class="grow">Places</h3>
          <button class="link" @click=${()=>f(this,{view:"place-form"})}>Add place</button>
        </div>
        ${this.index.data.places.map(e=>{let i=[e.temperature_entity,e.humidity_entity,e.pm25_entity].filter(Boolean).length;return l`<div class="line" @click=${()=>f(this,{view:"place-form",id:e.id})}>
            <span class="grow">${e.name}</span>
            <span class="muted">${S(e.setting)}${e.is_home?i?` \xB7 ${i} sensor${i>1?"s":""}`:" \xB7 home":" \xB7 away"}</span>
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
          <button @click=${()=>f(this,{view:"print"})}>Print list</button>
        </div>
      </div>

      ${this.renderImports()}

      <div class="card">
        <h3>Your flavors</h3>
        <p class="muted">Added to the flavor wheel under "Yours".</p>
        <div class="row wrap chips">
          ${t.custom_flavors.map(e=>l`<span class="chip">${e}
              <button class="link x" aria-label=${`Remove ${e}`} @click=${()=>this.save({custom_flavors:t.custom_flavors.filter(i=>i!==e)})}>✕</button>
            </span>`)}
        </div>
        <form class="row" @submit=${this.addFlavor}>
          <input class="grow" .value=${this._flavor} placeholder="e.g. barnyard" @input=${e=>this._flavor=e.target.value} />
          <button type="submit">Add</button>
        </form>
      </div>
    `}static{this.styles=[C,x`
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
    `]}};k("vitola-settings-view",os);var Q={top:10,right:10,bottom:22,left:36};function Or(n){if(n<=0)return 1;let s=10**Math.floor(Math.log10(n));for(let t of[1,2,2.5,5,10])if(n<=t*s)return t*s;return 10*s}var zr=n=>Math.abs(n)>=1e4?`${Math.round(n/1e3)}k`:Math.abs(n)>=1e3?`${Math.round(n/100)/10}k`:String(Math.round(n*10)/10),ls=class extends ${constructor(){super(...arguments);this.kind="columns";this.points=[];this.dots=[];this.yFormat=zr;this.xFormat=zr;this.hint="Tap a column to see it";this.height=160;this._width=0;this._sel=null}static{this.properties={kind:{},points:{attribute:!1},dots:{attribute:!1},yMin:{attribute:!1},yMax:{attribute:!1},xLabel:{attribute:!1},yFormat:{attribute:!1},xFormat:{attribute:!1},hint:{},height:{type:Number},_width:{state:!0},_sel:{state:!0}}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{let e=Math.floor(t[0].contentRect.width);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect()}willUpdate(t){(t.has("points")||t.has("dots"))&&(this._sel=null)}pick(t){this._sel=this._sel===t?null:t}render(){let t=this._sel!=null?(this.kind==="dots"?this.dots[this._sel]?.text:this.points[this._sel]?.text)??"":this.hint;return l`<div class="readout ${this._sel!=null?"on":""}" aria-live="polite">${t}</div>
      ${this._width?this.chart():l`<div style="height:${this.height}px"></div>`}`}chart(){let t=this._width,e=this.height,i=Math.max(10,t-Q.left-Q.right),r=e-Q.top-Q.bottom,a=this.kind==="dots"?this.dots.map(v=>v.y):this.points.map(v=>v.value).filter(v=>v!=null),o=this.yMin??0,d=this.yMax??Or(Math.max(0,...a)),c=d-o||1,u=v=>Q.top+r-(Math.min(d,Math.max(o,v))-o)/c*r,m=[o,o+c/2,d],g=j`${m.map(v=>j`<line class="grid" x1=${Q.left} x2=${t-Q.right} y1=${u(v)} y2=${u(v)}></line>
        <text class="tick" x=${Q.left-6} y=${u(v)+4} text-anchor="end">${this.yFormat(v)}</text>`)}`,p;return this.kind==="dots"?p=this.dotMarks(i,u):p=this.seriesMarks(i,u,o),l`<svg width=${t} height=${e} viewBox="0 0 ${t} ${e}" role="img">
      ${g}${p}
    </svg>`}seriesMarks(t,e,i){let r=this.points.length||1,a=t/r,o=H=>Q.left+a*H+a/2,d=e(i),c=Math.max(1,Math.ceil(38*r/t)),u=this.points.flatMap((H,_)=>H.major?[_]:[]),m=H=>u.length?this.points[H].major||u.every(_=>Math.abs(_-H)>=c)&&(H-u[0])%c===0:(r-1-H)%c===0,g=this.points.map((H,_)=>m(_)?j`<text class="tick" x=${o(_)} y=${this.height-6} text-anchor="middle">${H.label}</text>`:h),p=this._sel,v=this.points.map((H,_)=>j`<rect class="hit" x=${Q.left+a*_} y=${Q.top} width=${a} height=${d-Q.top+4}
        @click=${()=>this.pick(_)}><title>${H.text}</title></rect>`);if(this.kind==="columns"){let H=Math.max(2,Math.min(28,a-2)),_=Math.min(4,H/2),P=this.points.map((O,L)=>{if(!O.value)return h;let B=e(O.value),R=o(L)-H/2,M=Math.max(2,d-B),N=Math.min(_,M),U=`M${R},${d}V${B+N}Q${R},${B} ${R+N},${B}H${R+H-N}Q${R+H},${B} ${R+H},${B+N}V${d}Z`;return j`<path class="mark ${p!=null&&p!==L?"dim":""}" d=${U}></path>`});return j`${P}<line class="axis" x1=${Q.left} x2=${Q.left+t} y1=${d} y2=${d}></line>${g}${v}`}let E=[],T="";this.points.forEach((H,_)=>{if(H.value==null){T&&E.push(T),T="";return}T+=`${T?"L":"M"}${o(_)},${e(H.value)}`}),T&&E.push(T);let I=this.points.map((H,_)=>H.value==null?h:j`<circle class="dot ${p===_?"on":""}" cx=${o(_)} cy=${e(H.value)} r=${p===_?6:4}></circle>`);return j`${E.map(H=>j`<path class="line" d=${H}></path>`)}${I}${g}${v}`}dotMarks(t,e){let i=this.dots.map(c=>c.x),r=Or(Math.max(0,...i)),a=c=>Q.left+c/r*t,o=[0,r/2,r],d=this._sel;return j`
      ${o.map((c,u)=>j`<text class="tick" x=${a(c)} y=${this.height-6} text-anchor=${u===0?"start":u===2?"end":"middle"}>${this.xFormat(c)}</text>`)}
      ${this.dots.map((c,u)=>j`<circle class="dot ${d===u?"on":d!=null?"dim":""}" cx=${a(c.x)} cy=${e(c.y)} r=${d===u?7:5}></circle>`)}
      ${this.dots.map((c,u)=>j`<circle class="hit" cx=${a(c.x)} cy=${e(c.y)} r="14" @click=${()=>this.pick(u)}><title>${c.text}</title></circle>`)}`}static{this.styles=x`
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
  `}};k("vitola-chart",ls);function Br(n,s){let t=s??Math.max(0,...n.map(e=>e.value));return l`<div class="bars">
    ${n.map(e=>l`<div class="bar-row ${e.click?"link":""}" @click=${e.click??h}>
        <div class="bar-label">${e.label}</div>
        <div class="bar-text">${e.text}</div>
        <svg class="bar" width="100%" height="8" aria-hidden="true">
          <rect class="bar-bg" x="0" y="0" width="100%" height="8" rx="4"></rect>
          ${e.value>0?j`<rect class="bar-fill" x="0" y="0" width="${Math.max(2,t?e.value/t*100:0)}%" height="8" rx="4"></rect>`:h}
        </svg>
      </div>`)}
  </div>`}var Dr=x`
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
`;var Aa=["12m","year","all"],Ra={"12m":"Last 12 months",year:"This year",all:"All time"},Na=["brand","country","wrapper","strength","shape"],qr={brand:"Brand",country:"Country",wrapper:"Wrapper",strength:"Strength",shape:"Shape"},Oa=["brand","wrapper","strength"],Fr=["<1m","1\u20133m","3\u20136m","6\u201312m","1\u20132y","2y+"],jr=8,X=(n,s,t=`${s}s`)=>`${n} ${n===1?s:t}`;function ds(n){return n>=730?`${G(n/365.25,1)} years`:n>=60?`${Math.floor(n/30.44)} months`:n>=14?`${Math.floor(n/7)} weeks`:X(n,"day")}var cs=class extends ${constructor(){super(...arguments);this._period="12m";this._error="";this._currency="";this._group="brand";this._metric="sticks";this._scoreGroup="brand";this._open=new Set;this._asked=0}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_period:{state:!0},_stats:{state:!0},_error:{state:!0},_currency:{state:!0},_group:{state:!0},_metric:{state:!0},_scoreGroup:{state:!0},_open:{state:!0}}}updated(t){(t.has("index")||t.has("_period"))&&this.load()}async load(){let t=++this._asked;try{let e=await w.stats(this.hass,this._period);if(t!==this._asked)return;this._stats=e,this._error="",e.money.currencies.includes(this._currency)||(this._currency=e.money.currencies[0]??"")}catch(e){t===this._asked&&(this._error=y(e))}}score(t){if(t==null)return"\u2013";let e=this._stats?.score_scale??100,i=String(e===100?Math.round(t):G(t,1));return e===5?`${i} \u2605`:i}money(t,e){return Y(this.hass,t,e)}get locale(){return this.hass.locale?.language||this.hass.language}bucketNames(t,e=!1){if(!t.includes("-"))return{short:t,long:t,major:!1};let[i,r]=t.split("-").map(Number),a=new Date(i,r-1,1);return{short:e&&r===1?String(i):a.toLocaleDateString(this.locale,{month:"short"}),long:a.toLocaleDateString(this.locale,{month:"long",year:"numeric"}),major:e&&r===1}}groupLabel(t,e){return e?t==="strength"||t==="shape"?S(e):e:"Not set"}toggle(t){let e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e}top(t,e,i){if(!e.length)return l`<p class="muted">Nothing yet.</p>`;let r=this._open.has(t);return l`${Br(r?e:e.slice(0,jr),i)}
    ${e.length>jr?l`<button class="link more" @click=${()=>this.toggle(t)}>
          ${r?"Show fewer":`Show all ${e.length}`}
        </button>`:h}`}render(){let t=this._stats;if(!t)return this._error?l`<div class="error-box">${this._error}</div>`:l`<p class="muted">Loading…</p>`;if(t.empty)return l`<div class="card">
        <h2>Nothing to count yet</h2>
        <p class="muted">Stats fill in as you add purchases and log smokes.</p>
        <button class="primary" @click=${()=>f(this,{view:"humidors"},!0)}>Go to humidors</button>
      </div>`;let e=t.money.currencies;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="filters">
        ${A(Aa,this._period,i=>i&&(this._period=i),{clearable:!1,label:i=>Ra[i]})}
        ${e.length>1?l`<div class="row currency">
              <span class="muted">Currency</span>
              ${A(e,this._currency,i=>i&&(this._currency=i),{clearable:!1,label:i=>i})}
            </div>`:h}
      </div>
      ${this.renderCollection(t)} ${this.renderSmoking(t)} ${this.renderTaste(t)} ${this.renderMoney(t)}
      ${this.renderAging(t)}
    `}tiles(t){return l`<div class="tiles">
      ${t.map(([e,i])=>l`<div class="tile"><div class="tile-value">${i}</div><div class="muted">${e}</div></div>`)}
    </div>`}renderCollection(t){let e=t.collection,i=this._currency,r=e.value.find(d=>d.currency===i),a=this._metric==="value"&&!!i,o=e.by[this._group].map(d=>{let c=d.value[i]??0;return{label:this.groupLabel(this._group,d.key),value:a?c:d.sticks,text:[X(d.sticks,"stick"),c?this.money(c,i):""].filter(Boolean).join(" \xB7 ")}}).filter(d=>!a||d.value>0);return a&&o.sort((d,c)=>c.value-d.value),l`<section class="card">
      <h2>Collection</h2>
      <p class="muted sub">In your humidors now, at purchase price</p>
      ${this.tiles([["Sticks",e.sticks],["Cigars",e.cigars],...e.value.map(d=>[e.value.length>1?`Value, ${X(d.sticks,"stick")}`:"Value",this.money(d.amount,d.currency)])])}
      ${e.unpriced_sticks?l`<p class="muted">${X(e.unpriced_sticks,"stick")} without a price.</p>`:h}
      ${e.sticks?l`<div class="pickers">
              ${A(Na,this._group,d=>d&&(this._group=d),{clearable:!1,label:d=>qr[d]})}
              ${r?A(["sticks","value"],this._metric,d=>d&&(this._metric=d),{clearable:!1,label:d=>d==="sticks"?"Sticks":`Value (${i})`}):h}
            </div>
            ${this.top(`by-${this._group}-${this._metric}`,o)}`:l`<p class="muted">No sticks in your humidors.</p>`}
    </section>`}renderSmoking(t){let e=t.smoking,i=t.buckets.map(d=>this.bucketNames(d,t.buckets.length>12)),r=e.series.map((d,c)=>({label:i[c].short,major:i[c].major,value:d.smokes,text:`${i[c].long}: ${X(d.smokes,"smoke")}`})),a=e.series.map((d,c)=>({label:i[c].short,major:i[c].major,value:d.average_score,text:d.average_score==null?`${i[c].long}: no scores`:`${i[c].long}: average ${this.score(d.average_score)}`})),o=t.bucket==="year"?"year":"month";return l`<section class="card">
      <h2>Smoking</h2>
      ${this.tiles([["Smokes",e.smokes],["Average score",this.score(e.average_score)],["From your humidors",e.from_stock],["Elsewhere",e.elsewhere]])}
      ${e.smokes?l`
            <h3>Smokes per ${o}</h3>
            <vitola-chart kind="columns" .points=${r} .yFormat=${d=>String(Math.round(d))}></vitola-chart>
            ${e.scored?l`<h3>Average score per ${o}</h3>${this.scoreLine(a)}`:h}
            <h3>Places</h3>
            ${this.top("places",e.places.map(d=>({label:d.key?d.label||"Removed place":"No place",value:d.smokes,text:X(d.smokes,"smoke")})))}
            ${e.settings.some(d=>d.key)?l`<h3>Indoor or outdoor</h3>
                  ${this.top("settings",e.settings.map(d=>({label:d.key?S(d.key):"Not set",value:d.smokes,text:X(d.smokes,"smoke")})))}`:h}
            <h3>Pairings</h3>
            ${this.top("pairings",e.pairings.map(d=>({label:d.label,value:d.smokes,text:X(d.smokes,"smoke")})))}
          `:l`<p class="muted">No smokes in this period.</p>`}
    </section>`}scoreAxis(t){let e=this._stats.score_scale,i=e/10;return{yMin:t.length?Math.max(0,Math.floor((Math.min(...t)-i)/i)*i):0,yMax:e,yFormat:a=>String(G(a,e===100?0:1))}}scoreLine(t,e="Tap a point to see it"){let i=this.scoreAxis(t.map(r=>r.value).filter(r=>r!=null));return l`<vitola-chart
      kind="line"
      hint=${e}
      .points=${t}
      .yMin=${i.yMin}
      .yMax=${i.yMax}
      .yFormat=${i.yFormat}
    ></vitola-chart>`}scoreDots(t,e,i){let r=this.scoreAxis(t.map(a=>a.y));return l`<vitola-chart
      kind="dots"
      hint=${e}
      .dots=${t}
      .xFormat=${i??(a=>String(G(a,1)))}
      .yMin=${r.yMin}
      .yMax=${r.yMax}
      .yFormat=${r.yFormat}
    ></vitola-chart>`}renderTaste(t){let e=t.taste,i=t.score_scale,r=e.score_by[this._scoreGroup].filter(a=>a.average_score!=null).map(a=>({label:this.groupLabel(this._scoreGroup,a.key),value:a.average_score??0,text:`${this.score(a.average_score)} \xB7 ${X(a.smokes,"smoke")}`}));return l`<section class="card">
      <h2>Taste</h2>
      <h3>Flavors you noted most</h3>
      ${e.flavors.length?l`<p class="muted sub">In ${X(e.reviews_with_flavors,"smoke")} with flavors</p>
            ${this.top("flavors",e.flavors.map(a=>({label:a.label,value:a.reviews,text:X(a.reviews,"smoke")})))}`:l`<p class="muted">No flavors noted in this period.</p>`}
      <h3>Average score by</h3>
      <div class="pickers">
        ${A(Oa,this._scoreGroup,a=>a&&(this._scoreGroup=a),{clearable:!1,label:a=>qr[a]})}
      </div>
      ${r.length?this.top(`score-${this._scoreGroup}`,r,i):l`<p class="muted">No scored smokes in this period.</p>`}
    </section>`}renderMoney(t){let e=t.money,i=this._currency,r=e.per_currency.find(u=>u.currency===i),a=t.buckets.map(u=>this.bucketNames(u,t.buckets.length>12)),o=e.series[i],d=e.best_value.filter(u=>u.currency===i&&u.average_score!=null),c=t.bucket==="year"?"year":"month";return l`<section class="card">
      <h2>Money</h2>
      <p class="muted sub">At purchase price${e.currencies.length>1?l`, in ${i}`:h}</p>
      ${r?l`${this.tiles([["Spent",this.money(r.spent,i)],["Sticks bought",r.sticks],["Per stick",r.per_stick!=null?this.money(r.per_stick,i):"\u2013"]])}
            <h3>Spend per ${c}</h3>
            <vitola-chart
              kind="columns"
              .points=${o.map((u,m)=>({label:a[m].short,major:a[m].major,value:u,text:`${a[m].long}: ${this.money(u,i)}`}))}
            ></vitola-chart>`:l`<p class="muted">No priced purchases in this period.</p>`}
      ${e.unpriced_purchases?l`<p class="muted">${X(e.unpriced_purchases,"purchase")} without a price left out.</p>`:h}
      <h3>Best value</h3>
      ${d.length?l`<p class="muted sub">Average score against price per stick; the list is ranked by score for the money.</p>
            ${d.length>1?this.scoreDots(d.map(u=>({x:u.price_per_stick,y:u.average_score,text:`${b(this.index.cigars.get(u.cigar_id))}: ${this.score(u.average_score)} at ${this.money(u.price_per_stick,i)}`})),"Tap a dot to see it; further up and left is better value"):h}
            ${this.top("best",d.map(u=>({label:b(this.index.cigars.get(u.cigar_id)),value:u.value??0,text:`${this.score(u.average_score)} \xB7 ${this.money(u.price_per_stick,i)}`,click:()=>f(this,{view:"cigar",id:u.cigar_id})})))}`:l`<p class="muted">Score a smoke of a cigar you paid for to see it here.</p>`}
    </section>`}renderAging(t){let e=t.aging,i=e.stock.map((o,d)=>({label:Fr[d],value:o.sticks,text:`${o.label}: ${X(o.sticks,"stick")}`})),r=e.score_by_rest.some(o=>o.average_score!=null),a=e.score_by_rest.map((o,d)=>({label:Fr[d],value:o.average_score,text:o.average_score==null?`${o.label}: no scored smokes`:`${o.label}: average ${this.score(o.average_score)} from ${X(o.smokes,"smoke")}`}));return l`<section class="card">
      <h2>Aging</h2>
      <h3>How long your sticks have rested</h3>
      ${t.collection.sticks?l`${e.median_days!=null?l`<p class="muted sub">Half have rested ${ds(e.median_days)} or more; the oldest ${ds(e.oldest_days??0)}.</p>`:h}
            <vitola-chart kind="columns" .points=${i} .yFormat=${o=>String(Math.round(o))}></vitola-chart>`:l`<p class="muted">No sticks in your humidors.</p>`}
      <h3>Score by rest when smoked</h3>
      ${r?l`<p class="muted sub">Smokes from your humidors, by how long the stick had rested</p>
            ${this.scoreLine(a)}
            ${e.points.length>=3?l`<h3>Each smoke: score against days rested</h3>
                  ${this.scoreDots(e.points.map(o=>({x:o.days,y:o.score,text:`${b(this.index.cigars.get(o.cigar_id))}: ${this.score(o.score)} after ${ds(o.days)}`})),"Tap a dot to see it",o=>`${Math.round(o)} d`)}`:h}`:l`<p class="muted">No scored smokes from your humidors in this period.</p>`}
    </section>`}static{this.styles=[C,Dr,x`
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
    `]}};k("vitola-stats-view",cs);var za=["indoor","outdoor","covered_outdoor"],Ba=800,hs=n=>String(n).padStart(2,"0");function Da(n){let s=Math.max(0,Math.floor(n/1e3));return`${Math.floor(s/3600)}:${hs(Math.floor(s/60)%60)}:${hs(s%60)}`}function qa(n){let s=Math.max(0,Math.floor(n/6e4));return s<60?`${s} min`:`${Math.floor(s/60)} h ${hs(s%60)} min`}function us(n){return n.thirds_at.final?"final":n.thirds_at.second?"second":"first"}var ps=class extends ${constructor(){super(...arguments);this._tab="first";this._thirds=null;this._editing=!1;this._busy=!1;this._error="";this._dirty=!1;this._syncedAt="";this.finish=()=>this.run(async()=>{await this.saveThirds();let t=await w.smokeFinish(this.hass,this.sessionId);f(this,{view:"review-form",id:t.id},!0)});this.cancel=()=>{let e=this.session?.from_stock?" The stick goes back in the humidor.":"";confirm(`Cancel this smoke? Nothing is saved to the journal.${e}`)&&this.run(async()=>{window.clearTimeout(this._saveTimer),this._dirty=!1,await w.smokeCancel(this.hass,this.sessionId),f(this,{view:"humidors"},!0)})}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessionId:{attribute:!1},_tab:{state:!0},_thirds:{state:!0},_editing:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),1e3);let t=this.session;t&&(this._tab=us(t))}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick),this._dirty&&this.saveThirds()}get session(){return this.index.data.sessions.find(t=>t.id===this.sessionId)}willUpdate(){let t=this.session;t&&!this._dirty&&t.updated_at!==this._syncedAt&&(this._thirds=structuredClone(t.thirds),this._syncedAt=t.updated_at)}async run(t){this._busy=!0,this._error="";try{await t()}catch(e){this._error=y(e)}finally{this._busy=!1}}changeThird(t,e){this._thirds&&(this._thirds={...this._thirds,[t]:{...this._thirds[t],...e}},this._dirty=!0,window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>this.saveThirds(),Ba))}async saveThirds(){if(window.clearTimeout(this._saveTimer),!this._dirty||!this._thirds)return;let t=this._thirds;this._dirty=!1;try{let e=await w.smokeUpdate(this.hass,this.sessionId,{thirds:t});this._syncedAt=e.updated_at}catch(e){this._dirty=!0,this._error=y(e)}}mark(t){let e=t==="second"?"first":"second";this.run(async()=>{await this.saveThirds(),await w.smokeMark(this.hass,this.sessionId,t),this._tab=e})}saveSession(t){this.run(()=>w.smokeUpdate(this.hass,this.sessionId,t))}render(){let t=this.session;if(!t)return l`<div class="card">
        <h2>This smoke is over</h2>
        <p class="muted">It was finished or cancelled, maybe on another device.</p>
        <button class="primary" @click=${()=>f(this,{view:"journal"},!0)}>Go to the journal</button>
      </div>`;let e=new Date(t.started_at).getTime(),i=Date.now(),r=t.place_id?this.index.places.get(t.place_id):void 0,a=us(t),o=c=>c?new Date(c).toLocaleTimeString(this.hass.locale?.language||this.hass.language,{hour:"numeric",minute:"2-digit"}):"",d=Math.round(this.index.data.session_limit_min/60);return l`
      <div class="card live">
        <div class="clock" role="timer" aria-label="Time since it was lit">${Da(i-e)}</div>
        <div class="now">${S(a)} third${a!=="first"?l` · since ${o(t.thirds_at[a])}`:h}</div>
        <div class="muted">
          Lit ${o(t.started_at)}${r?l` · ${r.name}`:h}${t.setting&&t.setting!==r?.setting?l` · ${S(t.setting).toLowerCase()}`:h}
          <button class="link" @click=${()=>this._editing=!this._editing}>${this._editing?"Done":"Change"}</button>
        </div>
        ${this._editing?this.renderEdit(t):h}
        <div class="marks">
          ${["second","final"].map(c=>t.thirds_at[c]?l`<button class="mark done" disabled>✓ ${S(c)} · ${o(t.thirds_at[c])}</button>`:l`<button class="mark" ?disabled=${this._busy} @click=${()=>this.mark(c)}>${S(c)} third</button>`)}
        </div>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}

      <div class="actions finish">
        <button class="primary big" ?disabled=${this._busy} @click=${this.finish}>Finish</button>
      </div>

      ${this._thirds?l`<div class="card">
            <h3>Notes as you go</h3>
            <div class="tabs" role="tablist">
              ${bt.map(c=>l`<button role="tab" aria-selected=${this._tab===c?"true":"false"} @click=${()=>this._tab=c}>
                  ${S(c)}${this._thirds[c].flavors.length?l` <span class="chip">${this._thirds[c].flavors.length}</span>`:h}
                </button>`)}
            </div>
            ${Qe(this.index,this._thirds[this._tab],c=>this.changeThird(this._tab,c))}
          </div>`:h}

      <div class="card">
        <h3>Photos</h3>
        <vitola-photos
          .hass=${this.hass}
          .photoIds=${t.photo_ids}
          kind="smoke"
          editable
          @photos-changed=${c=>this.saveSession({photo_ids:c.detail})}
        ></vitola-photos>
      </div>

      <p class="muted small">
        Finish saves it to the journal straight away and opens the review for the rest. Left running, it is closed after
        ${d} hours.
      </p>
      <div class="actions">
        <button class="danger" ?disabled=${this._busy} @click=${this.cancel}>Cancel smoke</button>
      </div>
    `}renderEdit(t){return l`<div class="edit">
      <div class="fields">
        <label class="field">
          Lit at
          <input
            type="datetime-local"
            .value=${ne(t.started_at)}
            @change=${e=>{let i=e.target.value;i&&this.saveSession({started_at:ae(i)})}}
          />
        </label>
        <label class="field">
          Place
          <select @change=${e=>this.saveSession({place_id:e.target.value||null})}>
            <option value="" ?selected=${!t.place_id}>Not set</option>
            ${this.index.data.places.map(e=>l`<option value=${e.id} ?selected=${e.id===t.place_id}>${e.name}</option>`)}
          </select>
        </label>
      </div>
      ${A(za,t.setting,e=>this.saveSession({setting:e}))}
    </div>`}static{this.styles=[C,Ze,x`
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
    `]}};k("vitola-smoke-view",ps);var ms=class extends ${constructor(){super(...arguments);this.sessions=[]}static{this.properties={hass:{attribute:!1},index:{attribute:!1},sessions:{attribute:!1}}}connectedCallback(){super.connectedCallback(),this._tick=window.setInterval(()=>this.requestUpdate(),15e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._tick)}render(){return this.sessions.map(t=>l`<button class="bar" @click=${()=>f(this,{view:"smoke",id:t.id})}>
        <span class="dot" aria-hidden="true"></span>
        <span class="grow name">${b(this.index.cigars.get(t.cigar_id))}</span>
        <span class="time">${S(us(t))} third · ${qa(Date.now()-new Date(t.started_at).getTime())}</span>
      </button>`)}static{this.styles=[C,x`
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
    `]}};k("vitola-smoke-bar",ms);var Ur={high:0,normal:1,low:2};function Fa(n,s){return s?n.user?.id===s?"you":Object.values(n.states).find(e=>e.entity_id.startsWith("person.")&&e.attributes.user_id===s)?.attributes.friendly_name??"":""}var gs=class extends ${constructor(){super(...arguments);this._sort="priority";this._editing=null;this._draft={note:"",priority:"normal",product_url:"",quantity:""};this._busy=!1;this._error=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_sort:{state:!0},_editing:{state:!0},_draft:{state:!0},_busy:{state:!0},_error:{state:!0}}}async run(t){this._busy=!0,this._error="";try{await t(),this._editing=null}catch(e){this._error=y(e)}finally{this._busy=!1}}sorted(t){let e=(a,o)=>o.created_at.localeCompare(a.created_at),i=a=>b(this.index.cigars.get(a.cigar_id)),r=[...t];return this._sort==="priority"?r.sort((a,o)=>Ur[a.priority]-Ur[o.priority]||e(a,o)):this._sort==="brand"?r.sort((a,o)=>i(a).localeCompare(i(o))):r.sort(e),r}render(){let t=xi(this.index).filter(r=>this.index.cigars.has(r.cigar_id)),e=this.sorted(t.filter(r=>!r.bought_on)),i=t.filter(r=>r.bought_on).sort((r,a)=>(a.bought_on??"").localeCompare(r.bought_on??""));return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      ${e.length?l`<div class="row bar">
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
            ${e.map(r=>this.renderEntry(r))}`:l`<div class="card empty">
            <h2>Nothing on the wishlist</h2>
            <p class="muted">
              Keep cigars you want to try or buy again here. Add one from its page, from a review you'd buy again, or
              here. Buying it ticks it off.
            </p>
            <button class="primary" @click=${()=>f(this,{view:"wishlist-add"})}>Add a cigar</button>
          </div>`}
      ${i.length?l`<details class="card bought">
            <summary><h3>Bought (${i.length})</h3></summary>
            ${i.map(r=>this.renderBought(r))}
          </details>`:h}
    `}renderEntry(t){let e=this.index.cigars.get(t.cigar_id),i=ht(e),r=this.index.stock(e.id),a=this.index.reviewsOf(e.id).filter(m=>m.smoked_by===this.hass.user?.id),o=this.index.averageScore(a),d=Fa(this.hass,t.created_by),c=at(this.hass,e),u=this._editing===t.id;return l`<div class="card entry">
      <div class="row top">
        ${i?l`<vitola-photo class="thumb" .hass=${this.hass} .photoId=${i}></vitola-photo>`:l`<div class="thumb blank" aria-hidden="true"></div>`}
        <div class="grow">
          <a href="#" class="name plain" @click=${m=>(m.preventDefault(),f(this,{view:"cigar",id:e.id}))}>
            ${b(e)}
          </a>
          ${c||e.shape?l`<div class="muted">${[S(e.shape),c].filter(Boolean).join(" \xB7 ")}</div>`:h}
          <div class="row wrap chips">
            ${t.priority!=="normal"?l`<span class="chip prio-${t.priority}">${S(t.priority)} priority</span>`:h}
            <span class="chip">${r?`${r} in stock`:"none in stock"}</span>
            ${o!=null?l`<span class="chip">your average ${tt(this.index.settings,o)}</span>`:h}
            ${t.quantity?l`<span class="chip">want ${t.quantity}</span>`:h}
          </div>
        </div>
      </div>
      ${t.note?l`<p class="note">${t.note}</p>`:h}
      <div class="muted small">
        Added ${D(this.hass,t.created_at.slice(0,10))}${d?` by ${d}`:""}${t.product_url?l` · <a href=${t.product_url} target="_blank" rel="noreferrer">link</a>`:h}
      </div>
      <div class="row buttons">
        <button class="primary" @click=${()=>f(this,{view:"purchase",wishlistId:t.id})}>Buy</button>
        <button ?disabled=${this._busy} @click=${()=>this.edit(t)}>${u?"Close":"Edit"}</button>
      </div>
      ${u?this.renderEdit(t):h}
    </div>`}edit(t){if(this._editing===t.id){this._editing=null;return}this._editing=t.id,this._draft={note:t.note,priority:t.priority,product_url:t.product_url??"",quantity:t.quantity?String(t.quantity):""}}renderEdit(t){let e=this._draft,i=r=>this._draft={...e,...r};return l`<div class="drawer fields">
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
        ${A(ze,e.priority,r=>i({priority:r??"normal"}),{clearable:!1})}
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
        <button class="danger" ?disabled=${this._busy} @click=${()=>this.run(()=>gt.remove(this.hass,t.id))}>
          Remove from wishlist
        </button>
        <button
          class="primary"
          ?disabled=${this._busy}
          @click=${()=>this.run(()=>gt.update(this.hass,t.id,{note:e.note,priority:e.priority,product_url:e.product_url.trim()||null,quantity:parseInt(e.quantity,10)||null}))}
        >
          Save
        </button>
      </div>
    </div>`}renderBought(t){let e=this.index.cigars.get(t.cigar_id);return l`<div class="bought-row">
      <div class="grow">
        <a href="#" class="plain" @click=${i=>(i.preventDefault(),f(this,{view:"cigar",id:e.id}))}>${b(e)}</a>
        <div class="muted small">Bought ${D(this.hass,t.bought_on)}${t.note?` \xB7 ${t.note}`:""}</div>
      </div>
      <button class="link" ?disabled=${this._busy} @click=${()=>this.run(()=>gt.restore(this.hass,t.id))}>Put back</button>
      <button
        class="link danger"
        ?disabled=${this._busy}
        @click=${()=>confirm(`Delete ${b(e)} from the wishlist?`)&&this.run(()=>gt.remove(this.hass,t.id))}
      >
        Delete
      </button>
    </div>`}static{this.styles=[C,x`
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
    `]}};k("vitola-wishlist-view",gs);var dt="__new__",fs=class extends ${constructor(){super(...arguments);this._cigar="";this._newCigar={};this._note="";this._priority="normal";this._url="";this._quantity="";this._useCigar=!0;this._usePicture=!1;this._reading=!1;this._linkError="";this._busy=!1;this._error="";this.save=async()=>{if(this._error="",!this._cigar)return void(this._error="Pick a cigar or add a new one.");if(this._cigar===dt&&!this._newCigar.brand?.trim())return void(this._error="The new cigar needs a brand.");let t={note:this._note,priority:this._priority,product_url:this._url.trim()||null,quantity:parseInt(this._quantity,10)||null};this._busy=!0;try{await gt.add(this.hass,this._cigar===dt?{new_cigar:this._newCigar}:{cigar_id:this._cigar},t),f(this,{view:"wishlist"},!0)}catch(e){this._error=y(e)}finally{this._busy=!1}}}static{this.properties={hass:{attribute:!1},index:{attribute:!1},_cigar:{state:!0},_newCigar:{state:!0},_note:{state:!0},_priority:{state:!0},_url:{state:!0},_quantity:{state:!0},_found:{state:!0},_useCigar:{state:!0},_usePicture:{state:!0},_reading:{state:!0},_linkError:{state:!0},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),!this._cigar&&!this.index.data.cigars.length&&(this._cigar=dt)}async readLink(){let t=this._url.trim();if(!/^https?:\/\//i.test(t)){this._linkError="Paste a link starting with https://";return}this._reading=!0,this._linkError="",this._found=void 0;try{let e=await w.readLink(this.hass,t);this._found=e,this._useCigar=!!(e.cigar_id||e.cigar.brand)&&(this._cigar===""||this._cigar===dt),this._usePicture=!1}catch(e){this._linkError=y(e)}finally{this._reading=!1}}async useFound(){let t=this._found;if(t){if(this._useCigar)if(t.cigar_id)this._cigar=t.cigar_id;else{let e={...this._newCigar};for(let[i,r]of Object.entries(t.cigar)){let a=i;r!=null&&r!==""&&(e[a]==null||e[a]==="")&&(e[a]=r)}this._cigar=dt,this._newCigar=e}if(this._usePicture&&t.image_url&&this._cigar===dt){this._reading=!0;try{let e=await w.linkImage(this.hass,t.image_url);this._newCigar={...this._newCigar,photo_ids:[...this._newCigar.photo_ids??[],e.id]}}catch(e){this._linkError=`The picture couldn't be fetched: ${y(e)}`}finally{this._reading=!1}}this._found=void 0}}renderFound(t){let e=t.cigar_id?this.index.cigars.get(t.cigar_id):void 0,i=t.cigar,r=!t.cigar_id&&(this._useCigar||this._cigar===dt),a=(o,d,c,u=!1)=>l`<label class="tick">
      <input type="checkbox" .checked=${o&&!u} ?disabled=${u} @change=${m=>d(m.target.checked)} />
      <span>${c}</span>
    </label>`;return l`<div class="wide found">
      <div class="muted small">Found on ${t.facts.domain}: “${t.name||t.facts.product_name}”. Tick what to use:</div>
      ${i.brand||e?a(this._useCigar,o=>this._useCigar=o,e?l`Cigar: <strong>${b(e)}</strong> (already in Vitola)`:l`New cigar: <strong>${[i.brand,i.line].filter(Boolean).join(" ")}</strong>${i.shape?`, ${S(i.shape)}`:""}${i.length_mm&&i.ring_gauge?`, ${i.length_mm} mm \xD7 ${i.ring_gauge}`:""}`):l`<div class="muted small">No cigar details on that page.</div>`}
      ${t.image_url?a(this._usePicture,o=>this._usePicture=o,l`Use the store's picture as a cigar photo${r?"":" (only for a new cigar)"}`,!r):h}
      <div class="row">
        <button class="link" @click=${()=>this._found=void 0}>Dismiss</button>
        <span class="grow"></span>
        <button class="primary" ?disabled=${this._reading} @click=${()=>this.useFound()}>${this._reading?"Fetching picture\u2026":"Use these"}</button>
      </div>
      <div class="muted small">The form is only filled in; nothing is saved until you save.</div>
    </div>`}render(){let t=[...this.index.data.cigars].sort((i,r)=>b(i).localeCompare(b(r))),e=this._cigar&&this._cigar!==dt?de(this.index,this._cigar):void 0;return l`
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
          ${this._linkError?l`<div class="wide error-box">${this._linkError}</div>`:h}
          ${this._found?this.renderFound(this._found):h}
          <label class="field wide">
            Cigar *
            <select @change=${i=>this._cigar=i.target.value}>
              <option value="" ?selected=${this._cigar===""} disabled>Pick a cigar</option>
              ${t.map(i=>l`<option value=${i.id} ?selected=${this._cigar===i.id}>
                  ${b(i)}${de(this.index,i.id)?" (on the wishlist)":""}
                </option>`)}
              <option value=${dt} ?selected=${this._cigar===dt}>New cigar…</option>
            </select>
          </label>
          ${e?l`<div class="wide muted small">Already on the wishlist; saving changes its entry.</div>`:h}
        </div>
        ${this._cigar===dt?l`<vitola-cigar-fields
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
            ${A(ze,this._priority,i=>this._priority=i??"normal",{clearable:!1})}
          </div>
          <label class="field">
            How many you'd like
            <input type="number" inputmode="numeric" min="1" placeholder="Optional" .value=${this._quantity} @input=${i=>this._quantity=i.target.value} />
          </label>
        </div>
      </div>

      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="actions">
        <button @click=${()=>F(this)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>Add to wishlist</button>
      </div>
    `}static{this.styles=[C,x`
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
    `]}};k("vitola-wishlist-add",fs);var ja={square:{w:1080,h:1080},story:{w:1080,h:1920}},Ua={light:{bg:"#f6f0e6",ink:"#2a1d14",soft:"#6d5848",accent:"#8a5226",accentInk:"#fff8ee",chip:"#e8dccb"},dark:{bg:"#17110e",ink:"#f4ead9",soft:"#c2ad95",accent:"#d39a5c",accentInk:"#1b130e",chip:"#2e231c"}},Wa='system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',Zt='Georgia, "Times New Roman", "Noto Serif", serif',nt=(n,s=400,t=Wa)=>`${s} ${n}px ${t}`;function Wr(n,s,t){let e=[];for(let i of s.split(/\n+/)){let r=i.split(/\s+/).filter(Boolean),a="";for(let o of r){let d=a?`${a} ${o}`:o;a&&n(d)>t?(e.push(a),a=o):a=d}a&&e.push(a)}return e}function Va(n,s,t,e){if(s.length<=t)return s;let i=s.slice(0,t),r=i[t-1].split(" ");for(;r.length>1&&n(`${r.join(" ")}\u2026`)>e;)r.pop();return i[t-1]=`${r.join(" ").replace(/[\s,;:.–—-]+$/,"")}\u2026`,i}function be(n,s,t,e,i){let r=o=>n.measureText(o).width;for(let o=i.max;o>=i.min;o-=2){n.font=nt(o,i.weight,i.family);let d=Wr(r,s,t);if(d.length<=e&&d.every(c=>r(c)<=t))return{size:o,lines:d}}n.font=nt(i.min,i.weight,i.family);let a=Va(r,Wr(r,s,t),e,t);return a=a.map(o=>{if(r(o)<=t)return o;let d=o;for(;d.length>1&&r(`${d}\u2026`)>t;)d=d.slice(0,-1);return`${d}\u2026`}),{size:i.min,lines:a}}function Ga(n,s,t,e,i,r){let a=Math.max(i/s.width,r/s.height),o=i/a,d=r/a;n.drawImage(s,(s.width-o)/2,(s.height-d)/2,o,d,t,e,i,r)}function Vr(n,s,t,e,i,r){n.beginPath(),n.moveTo(s+r,t),n.arcTo(s+e,t,s+e,t+i,r),n.arcTo(s+e,t+i,s,t+i,r),n.arcTo(s,t+i,s,t,r),n.arcTo(s,t,s+e,t,r),n.closePath()}function Gr(n,s,t,e){let{w:i,h:r}=ja[t];n.width=i,n.height=r;let a=n.getContext("2d"),o=Ua[e],d=t==="story",c=d?84:64,u=i-c*2,m=!d&&!!s.photo;a.fillStyle=o.bg,a.fillRect(0,0,i,r),a.textBaseline="alphabetic";let g=c;if(s.photo){let M=d?820:360;Ga(a,s.photo,0,0,i,M);let N=a.createLinearGradient(0,M-160,0,M);N.addColorStop(0,Ka(o.bg,0)),N.addColorStop(1,o.bg),a.fillStyle=N,a.fillRect(0,M-160,i,160),g=M+(d?20:4)}else d&&(g=220);let p=d?120:84,v=r-p,E=s.score?d?210:176:0,T=u-(E?E+28:0),I=be(a,s.name,T,d?4:m?2:3,{max:d?88:s.photo?64:76,min:d?48:38,weight:600,family:Zt}),H=g;a.fillStyle=o.ink,a.font=nt(I.size,600,Zt);let _=Math.round(I.size*1.14);for(let M of I.lines)g+=_,a.fillText(M,c,g-Math.round(I.size*.22));g+=6;let P=0;if(E){let M=i-c-E,N=H+4,U=d?190:160;a.fillStyle=o.accent,Vr(a,M,N,E,U,28),a.fill(),a.fillStyle=o.accentInk,a.textAlign="center";let z=be(a,s.score,E-24,1,{max:d?104:88,min:40,weight:700});a.font=nt(z.size,700),a.fillText(s.score,M+E/2,N+U*.6),a.font=nt(d?30:26,500),a.fillText(s.scale,M+E/2,N+U*.6+(d?50:42)),a.textAlign="left",s.scoreNote&&(a.fillStyle=o.soft,a.textAlign="center",a.font=nt(d?26:22,400),a.fillText(s.scoreNote,M+E/2,N+U+(d?38:32)),a.textAlign="left"),P=N+U+(s.scoreNote?d?50:42:0)}let O=d?34:28,L=(M,N,U,z=400,q=1)=>{if(!M)return;let ct=g+N<P?T:u,wt=be(a,M,ct,q,{max:N,min:Math.round(N*.8),weight:z});a.fillStyle=U,a.font=nt(wt.size,z);for(let tn of wt.lines)g+=Math.round(wt.size*1.3),a.fillText(tn,c,g)};L(s.specs,O,o.soft,400,2);for(let M of s.meta)L(M,O,o.soft,400,1);if(g=Math.max(g,P),g+=d?28:18,s.flavors.length){let M=d?32:26,N=Math.round(M*1.7),U=12;a.font=nt(M,500);let z=c,q=0;for(let ct of s.flavors){let wt=Math.min(a.measureText(ct).width+M*1.2,u);if(z>c&&z+wt>c+u&&(q++,z=c,q>=(m?1:2)))break;a.fillStyle=o.chip,Vr(a,z,g+q*(N+U),wt,N,N/2),a.fill(),a.fillStyle=o.ink,a.fillText(ct,z+M*.6,g+q*(N+U)+N*.68,wt-M*1.2),z+=wt+U}g+=(Math.min(q,m?0:1)+1)*(N+U)+(d?20:10)}let B=d?32:26,R=s.pairing?Math.round(B*1.4)+12:0;if(s.summary){let M=d?42:32,N=1.38,U=v-R-g-10;a.font=nt(M,400,Zt);let z=Math.max(0,Math.floor(U/(M*N)));if(z>0){let q=be(a,s.summary,u,z,{max:M,min:M,family:Zt});a.fillStyle=o.ink,a.font=nt(q.size,400,Zt);for(let ct of q.lines)g+=Math.round(q.size*N),a.fillText(ct,c,g)}}if(s.pairing){g=v-12;let M=be(a,`With ${s.pairing}`,u,1,{max:B,min:Math.round(B*.8),weight:500});a.fillStyle=o.soft,a.font=nt(M.size,500),a.fillText(M.lines[0],c,g)}a.fillStyle=o.accent,a.fillRect(c,r-p+(d?34:24),56,4),a.font=nt(d?34:28,600,Zt),a.fillStyle=o.soft,a.textAlign="right",a.fillText("Vitola",i-c,r-(d?52:34)),a.textAlign="left"}function Ka(n,s){let t=parseInt(n.slice(1),16);return`rgba(${t>>16&255},${t>>8&255},${t&255},${s})`}var Kr=n=>new Promise((s,t)=>n.toBlob(e=>e?s(e):t(new Error("Could not make the image")),"image/jpeg",.92));function Yr(n,s){return`vitola-${[n.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,61).replace(/-[^-]*$|-$/,(e,i,r)=>r.length>60?"":e),s].filter(Boolean).join("-")}.jpg`}var Jr=["square","story"],Qr=["light","dark"],Ya={square:"Square",story:"Tall (story)"},Zr="vitola.share",Ja={partlycloudy:"Partly cloudy","clear-night":"Clear night","lightning-rainy":"Thunderstorm","snowy-rainy":"Sleet",windy:"Windy","windy-variant":"Windy, cloudy"},vs=new Map;function Qa(n,s){let t=vs.get(s);return t||(t=Gt(n,s,"full").then(async e=>{let i=await fetch(e,{credentials:"same-origin"});if(!i.ok)throw new Error(i.statusText);let r=await i.blob();if("createImageBitmap"in window)return createImageBitmap(r);let a=new Image;return a.src=URL.createObjectURL(r),await a.decode(),a}),t.catch(()=>vs.delete(s)),vs.set(s,t)),t}function Xr(n,s=6){let t=new Map;for(let e of n)for(let i of bt)for(let r of e.thirds[i]?.flavors??[])t.set(r.tag,(t.get(r.tag)??0)+r.intensity);return[...t.entries()].sort((e,i)=>i[1]-e[1]||e[0].localeCompare(i[0])).slice(0,s).map(([e])=>e)}var _s=class extends ${constructor(){super(...arguments);this._shape="square";this._style="light";this._place=!1;this._conditions=!1;this._smoker=!1;this._url="";this._busy=!1;this._note="";this._error="";this._token=0;this._canvas=document.createElement("canvas");this._drawn="";this._for=""}static{this.properties={hass:{attribute:!1},index:{attribute:!1},reviewId:{attribute:!1},cigarId:{attribute:!1},_shape:{state:!0},_style:{state:!0},_photo:{state:!0},_place:{state:!0},_conditions:{state:!0},_smoker:{state:!0},_url:{state:!0},_file:{state:!0},_busy:{state:!0},_note:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback();try{let t=JSON.parse(localStorage.getItem(Zr)??"{}");Jr.includes(t.shape)&&(this._shape=t.shape),Qr.includes(t.style)&&(this._style=t.style)}catch{}}disconnectedCallback(){super.disconnectedCallback(),this._url&&URL.revokeObjectURL(this._url),this._url="",this._drawn=""}get review(){return this.reviewId?this.index.reviews.get(this.reviewId):void 0}get cigar(){let t=this.review?.cigar_id??this.cigarId;return t?this.index.cigars.get(t):void 0}photoChoices(){let t=this.cigar,e=[...this.review?.photo_ids??[],...t?.photo_ids??[],t?.band_photo_id];return[...new Set(e.filter(i=>!!i&&this.index.photos.has(i)))]}smokerName(t){let e=t.smoked_by??t.created_by;if(!e)return null;let i=Object.values(this.hass.states).find(r=>r.entity_id.startsWith("person.")&&r.attributes.user_id===e);return i?.attributes.friendly_name?String(i.attributes.friendly_name):this.hass.user?.id===e?this.hass.user.name:null}conditionsText(t){let e=t.conditions??{};return[e.condition&&(Ja[String(e.condition.value)]??kt("condition",e.condition)),e.temperature&&kt("temperature",e.temperature)].filter(Boolean).join(", ")}scale(){let t=Number(this.index.settings.score_scale);return{scale:t===5?"\u2605 / 5":`/ ${t}`,score:e=>e==null?"":String(G(e*t/100,t===100?0:1))}}content(t){let e=this.cigar,{scale:i,score:r}=this.scale(),a=e?[at(this.hass,e),[S(e.shape),e.box_pressed?"box-pressed":""].filter(Boolean).join(", ")].filter(Boolean).join(" \xB7 "):"",o=this.review;if(o){let m=this._place&&o.place_id?this.index.places.get(o.place_id)?.name??"":"",g=this._smoker?this.smokerName(o):null;return{name:b(e),specs:a,score:r(o.score),scale:i,scoreNote:"",meta:[[D(this.hass,o.started_at.slice(0,10)),m].filter(Boolean).join(" \xB7 "),[this._conditions?this.conditionsText(o):"",g?`Smoked by ${g}`:""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Xr([o]),summary:o.summary.trim(),pairing:o.pairing_drink.trim(),photo:t}}if(!e)return null;let d=this.index.reviewsOf(e.id),c=this.index.averageScore(d),u=d.filter(m=>m.score!=null).length;return{name:b(e),specs:a,score:r(c),scale:i,scoreNote:u?`average of ${u}`:"",meta:[[e.wrapper,e.country_of_origin,e.strength?`${S(e.strength)} strength`:""].filter(Boolean).join(" \xB7 ")].filter(Boolean),flavors:Xr(d),summary:"",pairing:"",photo:t}}willUpdate(){let t=`${this.reviewId??""}|${this.cigarId??""}`;t!==this._for&&(this._for=t,this._place=this._conditions=this._smoker=!1,this._photo=void 0,this._note=""),this._photo===void 0&&this.index&&(this._photo=this.photoChoices()[0]??"")}updated(){let t=JSON.stringify([this.reviewId,this.cigarId,this._shape,this._style,this._photo,this._place,this._conditions,this._smoker,this.review?.updated_at,this.cigar?.updated_at,this.index.settings.score_scale]);t!==this._drawn&&(this._drawn=t,this.redraw())}async redraw(){let t=++this._token;this._busy=!0,this._note="";let e=null;if(this._photo)try{e=await Qa(this.hass,this._photo)}catch{this._note="The photo couldn't be loaded, so the card is laid out without it."}if(t!==this._token)return;let i=this.content(e);if(i)try{Gr(this._canvas,i,this._shape,this._style);let r=await Kr(this._canvas);if(t!==this._token)return;let a=this.review?.started_at.slice(0,10)??"";this._url&&URL.revokeObjectURL(this._url),this._file=new File([r],Yr(i.name,a),{type:r.type}),this._url=URL.createObjectURL(r),this._error=""}catch(r){this._error=y(r)}finally{t===this._token&&(this._busy=!1)}}remember(t){t.shape&&(this._shape=t.shape),t.style&&(this._style=t.style),localStorage.setItem(Zr,JSON.stringify({shape:this._shape,style:this._style}))}get canShare(){try{return!!this._file&&typeof navigator.share=="function"&&!!navigator.canShare?.({files:[this._file]})}catch{return!1}}async share(){if(this._file)try{await navigator.share({files:[this._file]})}catch(t){t?.name!=="AbortError"&&(this._error=`Sharing didn't work here (${y(t)}). Save the image instead.`)}}render(){let t=this.review;if(!this.cigar)return l`<div class="card">This ${this.reviewId?"review":"cigar"} was deleted.</div>`;let e=this.photoChoices(),i=t?.place_id?this.index.places.get(t.place_id):void 0,r=t?this.conditionsText(t):"",a=t?this.smokerName(t):null,o=(d,c,u,m)=>l`<label class="check"><input type="checkbox" .checked=${d} @change=${g=>c(g.target.checked)} />
        <span>${u} <span class="muted">${m}</span></span></label>`;return l`
      ${this._error?l`<div class="error-box">${this._error}</div>`:h}
      <div class="preview ${this._shape}">
        ${this._url?l`<img src=${this._url} alt="The image that will be shared" />`:l`<div class="blank muted">Making the image…</div>`}
      </div>
      ${this._note?l`<p class="muted center">${this._note}</p>`:h}

      <div class="card">
        <div class="actions first">
          ${this.canShare?l`<button class="primary" ?disabled=${this._busy} @click=${this.share}>Share…</button>`:h}
          ${this._url&&this._file?l`<a class="button ${this.canShare?"":"primary"}" href=${this._url} download=${this._file.name}>Save image</a>`:h}
        </div>
        <p class="muted">
          Made on this device; Vitola sends it nowhere. ${/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?"You can also press and hold the picture above to save it to Photos.":""}
        </p>
      </div>

      <div class="card">
        <h3>Shape</h3>
        ${A(Jr,this._shape,d=>d&&this.remember({shape:d}),{clearable:!1,label:d=>Ya[d]})}
        <h3>Style</h3>
        ${A(Qr,this._style,d=>d&&this.remember({style:d}),{clearable:!1})}
        ${e.length?l`<h3>Photo</h3>
              <div class="photos">
                ${e.map(d=>l`<button class="pick" aria-pressed=${this._photo===d?"true":"false"} aria-label="Use this photo" @click=${()=>this._photo=d}>
                    <vitola-photo .hass=${this.hass} .photoId=${d}></vitola-photo>
                  </button>`)}
                <button class="pick none" aria-pressed=${this._photo===""?"true":"false"} @click=${()=>this._photo=""}>No photo</button>
              </div>`:h}
      </div>

      ${t?l`<div class="card">
            <h3>Also show</h3>
            <p class="muted">Off unless you tick them: this picture leaves your home.</p>
            ${i?o(this._place,d=>this._place=d,"Where",`(${i.name})`):h}
            ${r?o(this._conditions,d=>this._conditions=d,"Weather",`(${r})`):h}
            ${a?o(this._smoker,d=>this._smoker=d,"Who smoked it",`(${a})`):h}
            ${!i&&!r&&!a?l`<p class="muted">Nothing else to add for this smoke.</p>`:h}
            <p class="muted">
              Never on the card: coordinates, humidor names, prices, stores, and notes other than the summary.
            </p>
          </div>`:h}
    `}static{this.styles=[C,x`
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
    `]}};k("vitola-share-view",_s);var bs=class extends ${constructor(){super(...arguments);this.narrow=!1;this._error="";this._awaited=new Map}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},_index:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this.hass&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&this.start()}start(){this._unsub||(this._unsub=w.subscribe(this.hass,()=>this.scheduleReload()),this._unsub.catch(t=>this._error=y(t)),this.load())}scheduleReload(){window.clearTimeout(this._reloadTimer),this._reloadTimer=window.setTimeout(()=>this.load(),150)}async load(){try{this._index=new He(await w.data(this.hass)),this._error=""}catch(t){this._error=y(t)}}get current(){return Us(this.route?.path??"")}heading(t){switch(t.view){case"humidors":return"Vitola";case"cigar":return b(this._index?.cigars.get(t.id));case"purchase":return"Add purchase";case"purchase-edit":return"Edit purchase";case"humidor-form":return t.id?"Edit humidor":"Add humidor";case"cigar-form":return"Edit cigar";case"climate":return"Climate";case"journal":case"stats":case"wishlist":return"Vitola";case"wishlist-add":return"Add to wishlist";case"settings":return"Settings";case"import":return"Import from My Humidor";case"place-form":return t.id?"Edit place":"Add place";case"review":{let e=this._index?.reviews.get(t.id);return e?b(this._index?.cigars.get(e.cigar_id)):"Review"}case"review-form":return t.id?"Edit review":"Log a smoke";case"pick":return"What should I smoke?";case"smoke":{let e=this._index?.data.sessions.find(i=>i.id===t.id);return e?b(this._index?.cigars.get(e.cigar_id)):"Smoke"}case"print":return"Print list";case"share":return"Share as image";case"humidor":return this._index?.humidors.get(t.id)?.name??"Humidor";case"box":return t.smoke&&this._index&&Be(this._index,t.id)?"Log a smoke":"Box";case"labels":return"Labels and tags";case"count":return"Stock count";case"count-history":return"Past counts"}}render(){let t=this.current,e=t.view==="humidors"||t.view==="journal"||t.view==="wishlist"||t.view==="stats";return l`
      <header>
        ${e?l`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:l`<button class="icon" aria-label="Back" @click=${()=>F(this)}>
              <svg viewBox="0 0 24 24"><path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" /></svg>
            </button>`}
        <h1>${this.heading(t)}</h1>
        ${e?l`<button class="icon" aria-label="Settings" @click=${()=>f(this,{view:"settings"})}>
              <svg viewBox="0 0 24 24"><path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" /></svg>
            </button>`:h}
      </header>
      ${e?l`<nav class="tabs" role="tablist">
            <button role="tab" aria-selected=${t.view==="humidors"?"true":"false"} @click=${()=>f(this,{view:"humidors"},!0)}>Humidors</button>
            <button role="tab" aria-selected=${t.view==="journal"?"true":"false"} @click=${()=>f(this,{view:"journal"},!0)}>Journal</button>
            <button role="tab" aria-selected=${t.view==="wishlist"?"true":"false"} @click=${()=>f(this,{view:"wishlist"},!0)}>Wishlist</button>
            <button role="tab" aria-selected=${t.view==="stats"?"true":"false"} @click=${()=>f(this,{view:"stats"},!0)}>Stats</button>
          </nav>`:h}
      <main>
        ${this._error?l`<div class="error-box">${this._error}</div>`:h}
        ${this.renderSmokeBar(t)}
        ${this._index?this.renderView(t,this._index):this._error?h:l`<p class="muted">Loading…</p>`}
      </main>
      ${this.renderFab(t)}
    `}renderSmokeBar(t){let e=this._index;if(!e)return h;let i=e.sessionsFor(this.hass.user?.id).filter(r=>t.view!=="smoke"||r.id!==t.id);return i.length?l`<vitola-smoke-bar .hass=${this.hass} .index=${e} .sessions=${i}></vitola-smoke-bar>`:h}renderFab(t){let e=this._index;if(!e)return h;let i=l`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`;return t.view==="humidors"&&e.data.humidors.length?l`<button class="fab primary" @click=${()=>f(this,{view:"purchase"})}>${i} Add purchase</button>`:t.view==="journal"&&e.data.reviews.length?l`<button class="fab primary" @click=${()=>f(this,{view:"review-form"})}>${i} Log a smoke</button>`:t.view==="wishlist"&&e.data.wishlist?.some(r=>!r.bought_on)?l`<button class="fab primary" @click=${()=>f(this,{view:"wishlist-add"})}>${i} Add a cigar</button>`:h}arriving(t,e){if(e)return this._awaited.delete(t),!1;let i=this._awaited.get(t)??Date.now();return this._awaited.has(t)||(this._awaited.set(t,i),window.setTimeout(()=>this.requestUpdate(),3e3)),Date.now()-i<3e3}renderView(t,e){let i=l`<p class="muted">Loading…</p>`;if(t.view==="smoke"&&this.arriving(`s:${t.id}`,e.data.sessions.some(r=>r.id===t.id)))return i;if(t.view==="review-form"&&t.id){let r=e.reviews.has(t.id);if(this.arriving(`r:${t.id}`,r))return i;if(!r)return l`<div class="card">This review was deleted.</div>`}switch(t.view==="box"&&t.smoke||(this._boxSmoke=void 0),t.view){case"humidors":return l`<vitola-humidors-view .hass=${this.hass} .index=${e}></vitola-humidors-view>`;case"cigar":return l`<vitola-cigar-view .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-view>`;case"purchase":return l`<vitola-purchase-form
          .hass=${this.hass}
          .index=${e}
          .cigarId=${t.cigarId}
          .humidorId=${t.humidorId}
          .wishlistId=${t.wishlistId}
        ></vitola-purchase-form>`;case"purchase-edit":return l`<vitola-purchase-edit-form .hass=${this.hass} .index=${e} .purchaseId=${t.id}></vitola-purchase-edit-form>`;case"humidor-form":return l`<vitola-humidor-form .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-humidor-form>`;case"cigar-form":return l`<vitola-cigar-form .hass=${this.hass} .index=${e} .cigarId=${t.id}></vitola-cigar-form>`;case"climate":return l`<vitola-climate-view .hass=${this.hass} .index=${e} .humidorId=${t.id}></vitola-climate-view>`;case"journal":return l`<vitola-journal-view .hass=${this.hass} .index=${e}></vitola-journal-view>`;case"stats":return l`<vitola-stats-view .hass=${this.hass} .index=${e}></vitola-stats-view>`;case"wishlist":return l`<vitola-wishlist-view .hass=${this.hass} .index=${e}></vitola-wishlist-view>`;case"wishlist-add":return l`<vitola-wishlist-add .hass=${this.hass} .index=${e}></vitola-wishlist-add>`;case"import":return l`<vitola-import-view .hass=${this.hass} .index=${e}></vitola-import-view>`;case"settings":return l`<vitola-settings-view .hass=${this.hass} .index=${e}></vitola-settings-view>`;case"place-form":return l`<vitola-place-form .hass=${this.hass} .index=${e} .placeId=${t.id}></vitola-place-form>`;case"pick":return l`<vitola-pick-view .hass=${this.hass} .index=${e}></vitola-pick-view>`;case"print":return l`<vitola-print-view .hass=${this.hass} .index=${e}></vitola-print-view>`;case"share":return l`<vitola-share-view .hass=${this.hass} .index=${e} .reviewId=${t.reviewId} .cigarId=${t.cigarId}></vitola-share-view>`;case"count":return l`<vitola-count-view .hass=${this.hass} .index=${e} .countId=${t.id}></vitola-count-view>`;case"count-history":return l`<vitola-count-history .hass=${this.hass} .index=${e} .humidorId=${t.humidorId}></vitola-count-history>`;case"review":return l`<vitola-review-view .hass=${this.hass} .index=${e} .reviewId=${t.id}></vitola-review-view>`;case"smoke":return Le(t.id,l`<vitola-smoke-view .hass=${this.hass} .index=${e} .sessionId=${t.id}></vitola-smoke-view>`);case"humidor":return l`<vitola-humidors-view .hass=${this.hass} .index=${e} .humidorId=${t.id} .shelf=${t.shelf}></vitola-humidors-view>`;case"box":{let r=this.route?.path??"";t.smoke&&this._boxSmoke?.path!==r&&(this._boxSmoke={path:r,holdingId:Be(e,t.id)?.id});let a=t.smoke?this._boxSmoke?.holdingId:void 0;return a?Le(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${e} .route=${{view:"review-form",holdingId:a}}></vitola-review-form>`):l`<vitola-box-view .hass=${this.hass} .index=${e} .purchaseId=${t.id} ?smoke=${!!t.smoke}></vitola-box-view>`}case"labels":return l`<vitola-labels-view .hass=${this.hass} .index=${e} .humidorId=${t.humidorId}></vitola-labels-view>`;case"review-form":return Le(this.route?.path??"",l`<vitola-review-form .hass=${this.hass} .index=${e} .route=${t}></vitola-review-form>`)}}static{this.styles=[C,x`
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
    `]}};k("vitola-panel",bs);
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
lit-html/directives/unsafe-html.js:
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
