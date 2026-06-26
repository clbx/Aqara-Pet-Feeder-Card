function e(e,t,s,i){var r,n=arguments.length,o=n<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,s,i);else for(var a=e.length-1;a>=0;a--)(r=e[a])&&(o=(n<3?r(o):n>3?r(t,s,o):r(t,s))||o);return n>3&&o&&Object.defineProperty(t,s,o),o}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,s=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let n=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(s&&void 0===e){const s=void 0!==t&&1===t.length;s&&(e=r.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&r.set(t,e))}return e}toString(){return this.cssText}};const o=s?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const s of e.cssRules)t+=s.cssText;return(e=>new n("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,p=globalThis,_=p.trustedTypes,m=_?_.emptyScript:"",g=p.reactiveElementPolyfillSupport,f=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?m:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=null!==e;break;case Number:s=null===e?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch(e){s=null}}return s}},b=(e,t)=>!a(e,t),y={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(e,s,t);void 0!==i&&c(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){const{get:i,set:r}=l(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:i,set(t){const n=i?.call(this);r?.call(this,t),this.requestUpdate(e,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const e=this.properties,t=[...d(e),...h(e)];for(const s of t)this.createProperty(s,e[s])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,s]of t)this.elementProperties.set(e,s)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const s=this._$Eu(e,t);void 0!==s&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const s=new Set(e.flat(1/0).reverse());for(const e of s)t.unshift(o(e))}else void 0!==e&&t.push(o(e));return t}static _$Eu(e,t){const s=t.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,i)=>{if(s)e.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const s of i){const i=document.createElement("style"),r=t.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=s.cssText,e.appendChild(i)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){const s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(void 0!==i&&!0===s.reflect){const r=(void 0!==s.converter?.toAttribute?s.converter:v).toAttribute(t,s.type);this._$Em=e,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){const s=this.constructor,i=s._$Eh.get(e);if(void 0!==i&&this._$Em!==i){const e=s.getPropertyOptions(i),r="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=i;const n=r.fromAttribute(t,e.type);this[i]=n??this._$Ej?.get(i)??n,this._$Em=null}}requestUpdate(e,t,s,i=!1,r){if(void 0!==e){const n=this.constructor;if(!1===i&&(r=this[e]),s??=n.getPropertyOptions(e),!((s.hasChanged??b)(r,t)||s.useDefault&&s.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,s))))return;this.C(e,t,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:r},n){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),!0!==r||void 0!==n)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),!0===i&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,s]of e){const{wrapped:e}=s,i=this[t];!0!==e||this._$AL.has(t)||void 0===i||this.C(t,void 0,s,i)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[f("elementProperties")]=new Map,$[f("finalized")]=new Map,g?.({ReactiveElement:$}),(p.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,w=e=>e,S=x.trustedTypes,A=S?S.createPolicy("lit-html",{createHTML:e=>e}):void 0,E="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,N="?"+C,z=`<${N}>`,k=document,P=()=>k.createComment(""),T=e=>null===e||"object"!=typeof e&&"function"!=typeof e,O=Array.isArray,M="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,U=/-->/g,H=/>/g,j=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,B=/"/g,q=/^(?:script|style|textarea|title)$/i,L=(e=>(t,...s)=>({_$litType$:e,strings:t,values:s}))(1),F=Symbol.for("lit-noChange"),I=Symbol.for("lit-nothing"),W=new WeakMap,V=k.createTreeWalker(k,129);function Z(e,t){if(!O(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const Q=(e,t)=>{const s=e.length-1,i=[];let r,n=2===t?"<svg>":3===t?"<math>":"",o=R;for(let t=0;t<s;t++){const s=e[t];let a,c,l=-1,d=0;for(;d<s.length&&(o.lastIndex=d,c=o.exec(s),null!==c);)d=o.lastIndex,o===R?"!--"===c[1]?o=U:void 0!==c[1]?o=H:void 0!==c[2]?(q.test(c[2])&&(r=RegExp("</"+c[2],"g")),o=j):void 0!==c[3]&&(o=j):o===j?">"===c[0]?(o=r??R,l=-1):void 0===c[1]?l=-2:(l=o.lastIndex-c[2].length,a=c[1],o=void 0===c[3]?j:'"'===c[3]?B:D):o===B||o===D?o=j:o===U||o===H?o=R:(o=j,r=void 0);const h=o===j&&e[t+1].startsWith("/>")?" ":"";n+=o===R?s+z:l>=0?(i.push(a),s.slice(0,l)+E+s.slice(l)+C+h):s+C+(-2===l?t:h)}return[Z(e,n+(e[s]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),i]};class J{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let r=0,n=0;const o=e.length-1,a=this.parts,[c,l]=Q(e,t);if(this.el=J.createElement(c,s),V.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(i=V.nextNode())&&a.length<o;){if(1===i.nodeType){if(i.hasAttributes())for(const e of i.getAttributeNames())if(e.endsWith(E)){const t=l[n++],s=i.getAttribute(e).split(C),o=/([.?@])?(.*)/.exec(t);a.push({type:1,index:r,name:o[2],strings:s,ctor:"."===o[1]?ee:"?"===o[1]?te:"@"===o[1]?se:Y}),i.removeAttribute(e)}else e.startsWith(C)&&(a.push({type:6,index:r}),i.removeAttribute(e));if(q.test(i.tagName)){const e=i.textContent.split(C),t=e.length-1;if(t>0){i.textContent=S?S.emptyScript:"";for(let s=0;s<t;s++)i.append(e[s],P()),V.nextNode(),a.push({type:2,index:++r});i.append(e[t],P())}}}else if(8===i.nodeType)if(i.data===N)a.push({type:2,index:r});else{let e=-1;for(;-1!==(e=i.data.indexOf(C,e+1));)a.push({type:7,index:r}),e+=C.length-1}r++}}static createElement(e,t){const s=k.createElement("template");return s.innerHTML=e,s}}function K(e,t,s=e,i){if(t===F)return t;let r=void 0!==i?s._$Co?.[i]:s._$Cl;const n=T(t)?void 0:t._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),void 0===n?r=void 0:(r=new n(e),r._$AT(e,s,i)),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(t=K(e,r._$AS(e,t.values),r,i)),t}class G{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??k).importNode(t,!0);V.currentNode=i;let r=V.nextNode(),n=0,o=0,a=s[0];for(;void 0!==a;){if(n===a.index){let t;2===a.type?t=new X(r,r.nextSibling,this,e):1===a.type?t=new a.ctor(r,a.name,a.strings,this,e):6===a.type&&(t=new ie(r,this,e)),this._$AV.push(t),a=s[++o]}n!==a?.index&&(r=V.nextNode(),n++)}return V.currentNode=k,i}p(e){let t=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=I,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=K(this,e,t),T(e)?e===I||null==e||""===e?(this._$AH!==I&&this._$AR(),this._$AH=I):e!==this._$AH&&e!==F&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>O(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==I&&T(this._$AH)?this._$AA.nextSibling.data=e:this.T(k.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:s}=e,i="number"==typeof s?this._$AC(e):(void 0===s.el&&(s.el=J.createElement(Z(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{const e=new G(i,this),s=e.u(this.options);e.p(t),this.T(s),this._$AH=e}}_$AC(e){let t=W.get(e.strings);return void 0===t&&W.set(e.strings,t=new J(e)),t}k(e){O(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let s,i=0;for(const r of e)i===t.length?t.push(s=new X(this.O(P()),this.O(P()),this,this.options)):s=t[i],s._$AI(r),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=w(e).nextSibling;w(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,r){this.type=1,this._$AH=I,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=I}_$AI(e,t=this,s,i){const r=this.strings;let n=!1;if(void 0===r)e=K(this,e,t,0),n=!T(e)||e!==this._$AH&&e!==F,n&&(this._$AH=e);else{const i=e;let o,a;for(e=r[0],o=0;o<r.length-1;o++)a=K(this,i[s+o],t,o),a===F&&(a=this._$AH[o]),n||=!T(a)||a!==this._$AH[o],a===I?e=I:e!==I&&(e+=(a??"")+r[o+1]),this._$AH[o]=a}n&&!i&&this.j(e)}j(e){e===I?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ee extends Y{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===I?void 0:e}}class te extends Y{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==I)}}class se extends Y{constructor(e,t,s,i,r){super(e,t,s,i,r),this.type=5}_$AI(e,t=this){if((e=K(this,e,t,0)??I)===F)return;const s=this._$AH,i=e===I&&s!==I||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,r=e!==I&&(s===I||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ie{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){K(this,e)}}const re=x.litHtmlPolyfillSupport;re?.(J,X),(x.litHtmlVersions??=[]).push("3.3.3");const ne=globalThis;class oe extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,s)=>{const i=s?.renderBefore??t;let r=i._$litPart$;if(void 0===r){const e=s?.renderBefore??null;i._$litPart$=r=new X(t.insertBefore(P(),e),e,void 0,s??{})}return r._$AI(e),r})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}oe._$litElement$=!0,oe.finalized=!0,ne.litElementHydrateSupport?.({LitElement:oe});const ae=ne.litElementPolyfillSupport;ae?.({LitElement:oe}),(ne.litElementVersions??=[]).push("4.2.2");const ce=e=>(t,s)=>{void 0!==s?s.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},le={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},de=(e=le,t,s)=>{const{kind:i,metadata:r}=s;let n=globalThis.litPropertyMetadata.get(r);if(void 0===n&&globalThis.litPropertyMetadata.set(r,n=new Map),"setter"===i&&((e=Object.create(e)).wrapped=!0),n.set(s.name,e),"accessor"===i){const{name:i}=s;return{set(s){const r=t.get.call(this);t.set.call(this,s),this.requestUpdate(i,r,e,!0,s)},init(t){return void 0!==t&&this.C(i,void 0,e,t),t}}}if("setter"===i){const{name:i}=s;return function(s){const r=this[i];t.call(this,s),this.requestUpdate(i,r,e,!0,s)}}throw Error("Unsupported decorator location: "+i)};function he(e){return function(e){return(t,s)=>"object"==typeof s?de(e,t,s):((e,t,s)=>{const i=t.hasOwnProperty(s);return t.constructor.createProperty(s,e),i?Object.getOwnPropertyDescriptor(t,s):void 0})(e,t,s)}({...e,state:!0,attribute:!1})}const ue={feed:["feed"],mode:["mode"],serving_size:["serving_size"],portion_weight:["portion_weight"],led_indicator:["led_indicator","led"],child_lock:["child_lock"],feeding_source:["feeding_source"],feeding_size:["feeding_size"],portions_per_day:["portions_per_day"],weight_per_day:["weight_per_day"],error:["error"],schedule:["schedule"]},pe={feed:["select","button"],mode:["select"],serving_size:["number"],portion_weight:["number"],led_indicator:["switch"],child_lock:["switch","lock"],feeding_source:["sensor"],feeding_size:["sensor"],portions_per_day:["sensor","number"],weight_per_day:["sensor"],error:["binary_sensor"],schedule:["sensor","text"]};function _e(e){return e.slice(e.indexOf(".")+1).toLowerCase()}function me(e,t){const s=Boolean(t.debug),i=(...e)=>{s&&console.debug("[aqara-pet-feeder-card]",...e)},r=Boolean(e.entities);i("hass.entities registry present:",r);let n=[],o="none";if(t.device?(n=function(e,t){const s=e.entities;return s?Object.values(s).filter(e=>e.device_id===t).map(e=>e.entity_id):[]}(e,t.device),o="registry",i(`device "${t.device}" -> ${n.length} registry entities`)):i("no `device` configured"),0===n.length&&t.z2m_name){const s=t.z2m_name.toLowerCase().trim().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");n=function(e,t){return t&&e.states?Object.keys(e.states).filter(e=>{const s=_e(e);return s===t||s.startsWith(`${t}_`)}):[]}(e,s),o="slug",i(`falling back to slug "${s}" (from z2m_name "${t.z2m_name}") -> ${n.length} state entities`)}0===n.length?i('no candidate entities found. Set `z2m_name` (e.g. "Rosie Feeder") or use the `entities:` override block.'):i(`candidate entities (via ${o}):`,n);const a={};return Object.keys(ue).forEach(e=>{const s=t.entities?.[e];if(s)return a[e]=s,void i(`${e}: override -> ${s}`);const r=function(e,t){const s=pe[e];for(const i of ue[e]){const e=t.filter(e=>{return!(!_e(e).includes(i)||s&&!s.includes((t=e,t.split(".",1)[0])));var t});if(e.length)return e.sort((e,t)=>e.length-t.length),e[0]}}(e,n);r?(a[e]=r,i(`${e}: matched -> ${r}`)):i(`${e}: NO MATCH`)}),i("resolved entity map:",{...a}),a}function ge(e){if(!e)return[];let t=e;if("string"==typeof t){const e=t.trim();if(""===e||"none"===e.toLowerCase())return[];if(!e.startsWith("[")&&!e.startsWith("{"))return fe(e);if(t=function(e){try{return JSON.parse(e)}catch{}try{const t=e.replace(/'/g,'"').replace(/\bTrue\b/g,"true").replace(/\bFalse\b/g,"false").replace(/\bNone\b/g,"null");return JSON.parse(t)}catch{return}}(e),void 0===t)return fe(e)}return(Array.isArray(t)?t:t?[t]:[]).map(ve).filter(e=>null!==e)}function fe(e){return e?e.split("||").map(e=>{const t=e.split(",").map(e=>e.trim());if(t.length<4)return null;const[s,i,r,n]=t;return ve({days:s,hour:Number(i),minute:Number(r),size:Number(n)})}).filter(e=>null!==e):[]}function ve(e){if(!e||"object"!=typeof e)return null;const t=e,s="string"==typeof t.days?t.days:"everyday",i=Number(t.hour),r=Number(t.minute),n=Number(t.size);return Number.isNaN(i)||Number.isNaN(r)||Number.isNaN(n)?null:{days:s,hour:be(i,0,23),minute:be(r,0,59),size:be(n,1,10),enabled:void 0===t.enabled||Boolean(t.enabled)}}function be(e,t,s){return Math.min(s,Math.max(t,Math.round(e)))}const ye=((e,...t)=>{const s=1===e.length?e[0]:t.reduce((t,s,i)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[i+1],e[0]);return new n(s,e,i)})`
  ha-card {
    overflow: hidden;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
  }

  .pet-image {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    object-fit: cover;
    flex: 0 0 auto;
    background: var(--secondary-background-color);
  }

  .title {
    font-size: 1.2rem;
    font-weight: 500;
    flex: 1 1 auto;
  }

  .error-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--error-color);
    font-size: 0.85rem;
    font-weight: 500;
  }

  .section {
    padding: 4px 16px 16px;
  }

  .section-title {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--secondary-text-color);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin: 8px 0;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 8px;
  }

  .stat {
    background: var(--secondary-background-color);
    border-radius: 12px;
    padding: 10px 12px;
  }

  .stat .value {
    font-size: 1.3rem;
    font-weight: 600;
    line-height: 1.2;
  }

  .stat .label {
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }

  .stat-row {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 16px;
  }

  .today-summary {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    font-size: 0.85rem;
    color: var(--secondary-text-color);
    text-align: left;
  }

  .today-summary b {
    color: var(--primary-text-color);
    font-weight: 600;
  }

  .today-summary .muted {
    opacity: 0.7;
  }

  .feed-row {
    display: flex;
    align-items: stretch;
    gap: 8px;
  }

  .stepper {
    display: flex;
    align-items: center;
    gap: 4px;
    background: var(--secondary-background-color);
    border-radius: 12px;
    padding: 4px;
    flex: 0 0 auto;
  }

  .stepper-button {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: none;
    background: var(--card-background-color, var(--primary-background-color));
    color: var(--primary-text-color);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .stepper-button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .stepper-value {
    min-width: 36px;
    text-align: center;
    font-size: 1.1rem;
    font-weight: 600;
  }

  .stepper-unit {
    font-size: 0.8rem;
    font-weight: 400;
    color: var(--secondary-text-color);
    margin-left: 1px;
  }

  .feed-button {
    flex: 1 1 auto;
    box-sizing: border-box;
    padding: 14px;
    font-size: 1rem;
    font-weight: 500;
    color: var(--text-primary-color, #fff);
    background: var(--primary-color);
    border: none;
    border-radius: 12px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .feed-button:hover {
    opacity: 0.9;
  }

  .feed-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .schedule-row {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 8px 0;
    border-bottom: 1px solid var(--divider-color);
    flex-wrap: nowrap;
  }

  .schedule-row:last-of-type {
    border-bottom: none;
  }

  .schedule-row.row-disabled .days,
  .schedule-row.row-disabled input {
    opacity: 0.4;
  }

  .toggle-enabled {
    color: var(--secondary-text-color);
    flex: 0 0 auto;
  }

  .toggle-enabled.on {
    color: var(--primary-color);
  }

  .schedule-row .icon-button:not(.toggle-enabled) {
    margin-left: auto;
  }

  .schedule-row input[type="time"],
  .schedule-row input[type="number"] {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    padding: 5px 6px;
    font-size: 0.85rem;
    flex: 0 0 auto;
  }

  .schedule-row input[type="number"] {
    width: 42px;
  }

  .icon-button {
    background: transparent;
    border: none;
    color: var(--secondary-text-color);
    cursor: pointer;
    padding: 2px;
    display: inline-flex;
    flex: 0 0 auto;
  }

  .row-actions {
    display: flex;
    gap: 8px;
    margin-top: 8px;
  }

  .secondary-button {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    border: none;
    border-radius: 8px;
    padding: 8px 14px;
    cursor: pointer;
    font-size: 0.9rem;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .secondary-button:disabled {
    cursor: default;
  }

  .save-saved {
    background: var(--success-color, #43a047);
    color: var(--text-primary-color, #fff);
  }

  .save-error {
    background: var(--error-color, #db4437);
    color: var(--text-primary-color, #fff);
  }

  .save-saving ha-icon {
    animation: aqara-spin 1s linear infinite;
  }

  @keyframes aqara-spin {
    to {
      transform: rotate(360deg);
    }
  }

  .settings-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 16px;
    align-items: center;
  }

  .settings-grid .setting-label {
    font-size: 0.9rem;
  }

  details > summary {
    cursor: pointer;
    color: var(--secondary-text-color);
    font-size: 0.95rem;
    padding: 8px 0;
    user-select: none;
  }

  .warning {
    color: var(--warning-color);
    font-size: 0.85rem;
    padding: 8px 16px;
  }
`;var $e,xe;!function(e){e.language="language",e.system="system",e.comma_decimal="comma_decimal",e.decimal_comma="decimal_comma",e.space_comma="space_comma",e.none="none"}($e||($e={})),function(e){e.language="language",e.system="system",e.am_pm="12",e.twenty_four="24"}(xe||(xe={}));const we=[{name:"device",selector:{device:{}}},{name:"name",selector:{text:{}}},{name:"pet_image",selector:{text:{}}},{name:"z2m_name",selector:{text:{}}},{name:"z2m_topic",selector:{text:{}}},{name:"schedule_helper",selector:{entity:{domain:"input_text"}}}],Se={device:"Feeder device",name:"Name (optional)",pet_image:"Pet image URL or /local/ path (optional)",z2m_name:"Zigbee2MQTT friendly name (for schedule saving)",z2m_topic:"Zigbee2MQTT base topic",schedule_helper:"Schedule helper (optional)"},Ae={device:"Pick the Aqara feeder. Its entities are detected automatically.",z2m_name:'Required to push schedules. The device\'s friendly name in Zigbee2MQTT, e.g. "Rosie Feeder".',schedule_helper:"An input_text helper (set max length to 255) to keep disabled feedings between reloads."};let Ee=class extends oe{constructor(){super(...arguments),this._computeLabel=e=>Se[e.name]??e.name,this._computeHelper=e=>Ae[e.name]}set hass(e){this._hass=e}get hass(){return this._hass}setConfig(e){this._config=e}_valueChanged(e){const t={...e.detail.value};Object.keys(t).forEach(e=>{""===t[e]&&delete t[e]}),function(e,t,s,i){i=i||{},s=null==s?{}:s;var r=new Event(t,{bubbles:void 0===i.bubbles||i.bubbles,cancelable:Boolean(i.cancelable),composed:void 0===i.composed||i.composed});r.detail=s,e.dispatchEvent(r)}(this,"config-changed",{config:t})}render(){return this._hass&&this._config?L`
      <ha-form
        .hass=${this._hass}
        .data=${this._config}
        .schema=${we}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:I}};e([he()],Ee.prototype,"_config",void 0),e([he()],Ee.prototype,"_hass",void 0),Ee=e([ce("aqara-pet-feeder-card-editor")],Ee);console.info("%c AQARA-PET-FEEDER-CARD %c v0.1.0 ","color: white; background: #3f7e9c; font-weight: 700;","color: #3f7e9c; background: white; font-weight: 700;");let Ce=class extends oe{constructor(){super(...arguments),this._entities={},this._schedule=[],this._scheduleDirty=!1,this._lastSyncedSchedule="",this._saveState="idle"}static getConfigElement(){return document.createElement("aqara-pet-feeder-card-editor")}static getStubConfig(){return{z2m_topic:"zigbee2mqtt"}}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config=e,this._hass&&this._refreshEntities()}set hass(e){this._hass=e,this._refreshEntities(),this._syncSchedule()}get hass(){return this._hass}getCardSize(){return 8}_refreshEntities(){this._hass&&this._config&&(this._entities=me(this._hass,this._config))}_helperValue(){const e=this._config?.schedule_helper;if(!e||!this._hass)return;const t=this._hass.states[e]?.state;return t&&"unknown"!==t&&"unavailable"!==t?t:void 0}_syncSchedule(){if(this._scheduleDirty)return;const e=this._helperValue(),t=void 0!==e,s=t?e:this._entity("schedule")?.state??"",i=`${t?"helper":"device"}:${s}`;i!==this._lastSyncedSchedule&&(this._lastSyncedSchedule=i,this._schedule=t?function(e){return e&&e.trim()?e.split(";").map(e=>{const t=e.split(",");if(t.length<5)return null;const[s,i,r,n,o]=t;return ve({days:s,hour:Number(i),minute:Number(r),size:Number(n),enabled:"1"===o.trim()})}).filter(e=>null!==e):[]}(s):ge(s),this._config?.debug&&console.debug("[aqara-pet-feeder-card] schedule synced from",t?"helper":"device","raw:",s,"parsed:",this._schedule))}_entity(e){const t=this._entities[e];return t&&this._hass?this._hass.states[t]:void 0}_domainOf(e){const t=this._entities[e];return t?t.split(".",1)[0]:void 0}_servingBounds(){const e=this._entity("serving_size");return{min:Number(e?.attributes.min??1),max:Number(e?.attributes.max??10)}}_feedCount(){const{min:e,max:t}=this._servingBounds(),s=Number(this._entity("serving_size")?.state),i=this._feedPortions??(Number.isNaN(s)?e:s);return Math.min(t,Math.max(e,Math.round(i)))}_adjustFeedCount(e){const{min:t,max:s}=this._servingBounds();this._feedPortions=Math.min(s,Math.max(t,this._feedCount()+e))}async _feed(){if(!this._hass)return;const e=this._entities.feed;if(!e)return;const t=this._entity("serving_size");if(t){const e=this._feedCount();e!==Number(t.state)&&await this._setNumber("serving_size",e)}const s=this._domainOf("feed");"button"===s?this._hass.callService("button","press",{entity_id:e}):"select"===s?this._hass.callService("select","select_option",{entity_id:e,option:"START"}):this._hass.callService("homeassistant","turn_on",{entity_id:e})}_selectOption(e,t){const s=this._entities[e];s&&this._hass&&this._hass.callService("select","select_option",{entity_id:s,option:t})}_setNumber(e,t){const s=this._entities[e];return s&&this._hass?this._hass.callService("number","set_value",{entity_id:s,value:t}):Promise.resolve()}_toggle(e){const t=this._entities[e];if(!t||!this._hass)return;const s=this._domainOf(e)??"homeassistant";this._hass.callService(s,"toggle",{entity_id:t})}async _saveSchedule(){if(!this._hass||!this._config||"saving"===this._saveState)return;const e=this._config.z2m_name;if(e){clearTimeout(this._saveTimer),this._saveState="saving";try{this._config.schedule_helper&&await this._hass.callService("input_text","set_value",{entity_id:this._config.schedule_helper,value:(i=this._schedule,i.map(e=>`${e.days},${be(e.hour,0,23)},${be(e.minute,0,59)},${be(e.size,1,10)},${e.enabled?1:0}`).join(";"))});const r=(t=this._config.z2m_topic??"zigbee2mqtt",s=e,`${(t||"zigbee2mqtt").replace(/\/$/,"")}/${s}/set`),n=function(e){return JSON.stringify({schedule:e.map(e=>({days:e.days,hour:be(e.hour,0,23),minute:be(e.minute,0,59),size:be(e.size,1,10)}))})}(this._schedule.filter(e=>e.enabled));await this._hass.callService("mqtt","publish",{topic:r,payload:n}),this._scheduleDirty=!1,this._saveState="saved"}catch(e){this._saveState="error",console.error("[aqara-pet-feeder-card] schedule save failed:",e)}var t,s,i;this._saveTimer=setTimeout(()=>{this._saveState="idle"},2500)}}_addScheduleRow(){this._schedule=[...this._schedule,{days:"everyday",hour:8,minute:0,size:1,enabled:!0}],this._scheduleDirty=!0}_toggleEnabled(e){this._updateRow(e,{enabled:!this._schedule[e].enabled})}_removeScheduleRow(e){this._schedule=this._schedule.filter((t,s)=>s!==e),this._scheduleDirty=!0}_updateRow(e,t){this._schedule=this._schedule.map((s,i)=>i===e?{...s,...t}:s),this._scheduleDirty=!0}render(){return this._config&&this._hass?this._config.device||this._config.entities?L`
      <ha-card>
        ${this._renderHeader()} ${this._renderFeed()} ${this._renderStats()}
        ${this._renderSchedule()} ${this._renderSettings()}
      </ha-card>
    `:L`<ha-card
        ><div class="warning">
          No feeder configured. Edit the card and select your feeder device.
        </div></ha-card
      >`:I}_renderHeader(){const e="on"===this._entity("error")?.state,t=this._config?.name||this._entity("feeding_source")?.attributes.friendly_name||"Pet Feeder";return L`
      <div class="header">
        ${this._config?.pet_image?L`<img
              class="pet-image"
              src="${this._config.pet_image}"
              alt="Pet"
            />`:I}
        <div class="title">${t}</div>
        ${e?L`<span class="error-badge"
              ><ha-icon icon="mdi:alert-circle"></ha-icon>Error</span
            >`:I}
      </div>
    `}_renderFeed(){if(!this._entities.feed)return I;const e=Boolean(this._entity("serving_size")),{min:t,max:s}=this._servingBounds(),i=this._feedCount();return L`
      <div class="section">
        <div class="feed-row">
          ${e?L`<div
                class="stepper"
                role="group"
                aria-label="Portions per feed"
              >
                <button
                  class="stepper-button"
                  ?disabled=${i<=t}
                  @click=${()=>this._adjustFeedCount(-1)}
                  aria-label="Fewer portions"
                >
                  <ha-icon icon="mdi:minus"></ha-icon>
                </button>
                <div class="stepper-value">
                  ${i}<span class="stepper-unit">×</span>
                </div>
                <button
                  class="stepper-button"
                  ?disabled=${i>=s}
                  @click=${()=>this._adjustFeedCount(1)}
                  aria-label="More portions"
                >
                  <ha-icon icon="mdi:plus"></ha-icon>
                </button>
              </div>`:I}
          <button class="feed-button" @click=${this._feed}>
            <ha-icon icon="mdi:food-drumstick"></ha-icon>Feed now
          </button>
        </div>
      </div>
    `}_lastFedTime(){const e=[this._entity("feeding_size"),this._entity("feeding_source")].map(e=>e?.last_changed).filter(e=>Boolean(e));if(e.length)return e.sort().pop()}_renderStats(){const e=this._entity("portions_per_day"),t=this._entity("weight_per_day"),s=this._entity("feeding_source"),i=this._lastFedTime();return e||t||i?L`
      <div class="section">
        <div class="stat stat-row">
          ${i?L`<div class="last-fed">
                <div class="value">
                  <ha-relative-time
                    .hass=${this._hass}
                    .datetime=${i}
                  ></ha-relative-time>
                </div>
                <div class="label">
                  last fed${s?` · ${s.state}`:""}
                </div>
              </div>`:I}
          ${e||t?L`<div class="today-summary">
                ${e?L`<span><b>${e.state}</b> portions</span>`:I}
                ${t?L`<span><b>${t.state}</b>${this._unit(t)}</span>`:I}
              </div>`:I}
        </div>
      </div>
    `:I}_unit(e){return e.attributes.unit_of_measurement?` ${e.attributes.unit_of_measurement}`:""}_renderSchedule(){const e=Boolean(this._config?.z2m_name);return L`
      <div class="section">
        <div class="section-title">Schedule</div>
        ${this._schedule.map((e,t)=>this._renderScheduleRow(e,t))}
        ${0===this._schedule.length?L`<div class="label">No scheduled feedings.</div>`:I}
        <div class="row-actions">
          <button class="secondary-button" @click=${this._addScheduleRow}>
            <ha-icon icon="mdi:plus"></ha-icon> Add
          </button>
          <button
            class="secondary-button save-button save-${this._saveState}"
            ?disabled=${!e||"saving"===this._saveState}
            @click=${this._saveSchedule}
            title=${e?"Push schedule to feeder":"Set the Z2M friendly name in the card config to enable saving"}
          >
            <ha-icon icon=${this._saveButtonIcon()}></ha-icon>
            ${this._saveButtonLabel()}
          </button>
        </div>
        ${e?I:L`<div class="warning">
              Set the Zigbee2MQTT friendly name in the card config to push
              schedules to the device.
            </div>`}
      </div>
    `}_saveButtonIcon(){switch(this._saveState){case"saving":return"mdi:loading";case"saved":return"mdi:check";case"error":return"mdi:alert-circle";default:return"mdi:content-save"}}_saveButtonLabel(){switch(this._saveState){case"saving":return"Saving…";case"saved":return"Saved!";case"error":return"Failed";default:return"Save to feeder"}}_renderScheduleRow(e,t){return L`
      <div class="schedule-row ${e.enabled?"":"row-disabled"}">
        <button
          class="icon-button toggle-enabled ${e.enabled?"on":""}"
          @click=${()=>this._toggleEnabled(t)}
          title=${e.enabled?"Enabled — click to disable (kept but not fed)":"Disabled — click to enable"}
          aria-pressed=${e.enabled}
        >
          <ha-icon
            icon=${e.enabled?"mdi:check-circle":"mdi:circle-outline"}
          ></ha-icon>
        </button>
        <input
          type="time"
          .value=${`${String(e.hour).padStart(2,"0")}:${String(e.minute).padStart(2,"0")}`}
          @change=${e=>{const[s,i]=e.target.value.split(":");this._updateRow(t,{hour:Number(s),minute:Number(i)})}}
        />
        <input
          type="number"
          min="1"
          max="10"
          .value=${String(e.size)}
          @change=${e=>this._updateRow(t,{size:Number(e.target.value)})}
          title="Portions"
        />
        <button
          class="icon-button"
          @click=${()=>this._removeScheduleRow(t)}
          title="Remove"
        >
          <ha-icon icon="mdi:delete"></ha-icon>
        </button>
      </div>
    `}_renderSettings(){const e=this._entity("mode"),t=this._entity("serving_size"),s=this._entity("portion_weight"),i=this._entity("child_lock"),r=this._entity("led_indicator");return e||t||s||i||r?L`
      <div class="section">
        <details>
          <summary>Settings</summary>
          <div class="settings-grid">
            ${e?this._renderModeSetting(e):I}
            ${t?this._renderNumberSetting("serving_size",t,"Serving size"):I}
            ${s?this._renderNumberSetting("portion_weight",s,"Portion weight (g)"):I}
            ${i?this._renderToggleSetting("child_lock",i,"Child lock"):I}
            ${r?this._renderToggleSetting("led_indicator",r,"LED indicator"):I}
          </div>
        </details>
      </div>
    `:I}_renderModeSetting(e){const t=e.attributes.options??[];return L`
      <div class="setting-label">Mode</div>
      <select
        @change=${e=>this._selectOption("mode",e.target.value)}
      >
        ${t.map(t=>L`<option value=${t} ?selected=${t===e.state}>
              ${t}
            </option>`)}
      </select>
    `}_renderNumberSetting(e,t,s){return L`
      <div class="setting-label">${s}</div>
      <input
        type="number"
        min=${t.attributes.min??1}
        max=${t.attributes.max??100}
        step=${t.attributes.step??1}
        .value=${t.state}
        @change=${t=>this._setNumber(e,Number(t.target.value))}
      />
    `}_renderToggleSetting(e,t,s){const i="on"===t.state||"locked"===t.state;return L`
      <div class="setting-label">${s}</div>
      <ha-switch
        .checked=${i}
        @change=${()=>this._toggle(e)}
      ></ha-switch>
    `}};Ce.styles=ye,e([he()],Ce.prototype,"_config",void 0),e([he()],Ce.prototype,"_hass",void 0),e([he()],Ce.prototype,"_entities",void 0),e([he()],Ce.prototype,"_schedule",void 0),e([he()],Ce.prototype,"_scheduleDirty",void 0),e([he()],Ce.prototype,"_feedPortions",void 0),e([he()],Ce.prototype,"_saveState",void 0),Ce=e([ce("aqara-pet-feeder-card")],Ce),window.customCards=window.customCards||[],window.customCards.push({type:"aqara-pet-feeder-card",name:"Aqara Pet Feeder Card",description:"Control and monitor Aqara pet feeders set up via Zigbee2MQTT."});export{Ce as AqaraPetFeederCard};
